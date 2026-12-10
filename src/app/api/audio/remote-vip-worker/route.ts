import { execFile, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { NextResponse } from "next/server";

const execFileAsync = promisify(execFile);
const VALID_INSTANCE_ID = /^i-[0-9a-f]{8,17}$/i;
const VALID_AWS_REGION = /^[a-z]{2}-[a-z]+-\d+$/;
const VALID_INSTANCE_TYPE = /^[a-z][a-z0-9-]*\.[a-z0-9]+$/;

type AwsSpotPriceItem = {
    instanceType: string;
    spotPriceUsd: number | null;
    availabilityZone: string | null;
    vcpu: number | null;
    memoryGiB: number | null;
    arch: string | null;
    gpu: string | null;
    gpuMemoryGiB: number | null;
    canRunNow: boolean;
    quotaNote: string;
};

async function fetchQuotaValue(region: string, quotaCode: string): Promise<number | null> {
    try {
        const { stdout } = await execFileAsync(
            "aws",
            [
                "service-quotas",
                "get-service-quota",
                "--region",
                region,
                "--service-code",
                "ec2",
                "--quota-code",
                quotaCode,
                "--query",
                "Quota.Value",
                "--output",
                "text",
            ],
            { timeout: 12_000 },
        );
        const val = Number(stdout.trim());
        return Number.isFinite(val) ? val : null;
    } catch {
        return null;
    }
}

async function fetchLiveAwsSpotPrices(region: string): Promise<{
    region: string;
    updatedAt: string;
    quotas: { standardSpotVcpu: number | null; gVtSpotVcpu: number | null };
    items: AwsSpotPriceItem[];
}> {
    const startTime = new Date(Date.now() - 20 * 60 * 1000).toISOString();
    const [pricesRes, standardSpotVcpu, gVtSpotVcpu] = await Promise.all([
        execFileAsync(
            "aws",
            [
                "ec2",
                "describe-spot-price-history",
                "--region",
                region,
                "--product-descriptions",
                "Linux/UNIX",
                "--start-time",
                startTime,
                "--output",
                "json",
            ],
            { timeout: 30_000, maxBuffer: 20 * 1024 * 1024 },
        ),
        fetchQuotaValue(region, "L-34B43A08"), // All Standard (A, C, D, H, I, M, R, T, Z) Spot Instance Requests
        fetchQuotaValue(region, "L-3819A6DF"), // All G and VT Spot Instance Requests
    ]);

    const priceJson = JSON.parse(pricesRes.stdout || "{}") as {
        SpotPriceHistory?: Array<{
            InstanceType?: string;
            SpotPrice?: string;
            AvailabilityZone?: string;
            Timestamp?: string;
        }>;
    };

    const bestPriceByType = new Map<
        string,
        { price: number; az: string; ts: number }
    >();
    for (const row of priceJson.SpotPriceHistory ?? []) {
        const type = row.InstanceType;
        const price = Number(row.SpotPrice);
        if (!type || !Number.isFinite(price)) continue;
        const ts = row.Timestamp ? Date.parse(row.Timestamp) : 0;
        const prev = bestPriceByType.get(type);
        if (!prev || price < prev.price || (price === prev.price && ts > prev.ts)) {
            bestPriceByType.set(type, {
                price,
                az: row.AvailabilityZone ?? "",
                ts,
            });
        }
    }

    const allTypes = Array.from(bestPriceByType.keys());
    const specByType = new Map<
        string,
        {
            vcpu: number | null;
            memoryGiB: number | null;
            arch: string | null;
            gpu: string | null;
            gpuMemoryGiB: number | null;
        }
    >();

    // AWS describe-instance-types accepts up to 100 types per request
    const chunks: string[][] = [];
    for (let i = 0; i < allTypes.length; i += 90) {
        chunks.push(allTypes.slice(i, i + 90));
    }
    await Promise.all(
        chunks.map(async (chunk) => {
            try {
                const { stdout } = await execFileAsync(
                    "aws",
                    [
                        "ec2",
                        "describe-instance-types",
                        "--region",
                        region,
                        "--instance-types",
                        ...chunk,
                        "--output",
                        "json",
                    ],
                    { timeout: 25_000, maxBuffer: 20 * 1024 * 1024 },
                );
                const specJson = JSON.parse(stdout || "{}") as {
                    InstanceTypes?: Array<{
                        InstanceType?: string;
                        VCpuInfo?: { DefaultVCpus?: number };
                        MemoryInfo?: { SizeInMiB?: number };
                        ProcessorInfo?: { SupportedArchitectures?: string[] };
                        GpuInfo?: {
                            TotalGpuMemoryInMiB?: number;
                            Gpus?: Array<{
                                Name?: string;
                                Manufacturer?: string;
                                Count?: number;
                            }>;
                        };
                        InferenceAcceleratorInfo?: {
                            Accelerators?: Array<{
                                Name?: string;
                                Count?: number;
                            }>;
                        };
                    }>;
                };
                for (const st of specJson.InstanceTypes ?? []) {
                    if (!st.InstanceType) continue;
                    const g0 = st.GpuInfo?.Gpus?.[0];
                    const inf0 = st.InferenceAcceleratorInfo?.Accelerators?.[0];
                    const gpuLabel = g0?.Name
                        ? `${g0.Count ?? 1}× ${g0.Manufacturer ? `${g0.Manufacturer} ` : ""}${g0.Name}`
                        : inf0?.Name
                          ? `${inf0.Count ?? 1}× ${inf0.Name} (ASIC)`
                          : null;
                    const gpuMemGiB =
                        typeof st.GpuInfo?.TotalGpuMemoryInMiB === "number"
                            ? Math.round((st.GpuInfo.TotalGpuMemoryInMiB / 1024) * 10) / 10
                            : null;
                    specByType.set(st.InstanceType, {
                        vcpu: st.VCpuInfo?.DefaultVCpus ?? null,
                        memoryGiB:
                            typeof st.MemoryInfo?.SizeInMiB === "number"
                                ? Math.round((st.MemoryInfo.SizeInMiB / 1024) * 10) / 10
                                : null,
                        arch: st.ProcessorInfo?.SupportedArchitectures?.[0] ?? null,
                        gpu: gpuLabel,
                        gpuMemoryGiB: gpuMemGiB,
                    });
                }
            } catch {
                // ignore partial batch failure
            }
        }),
    );

    const items: AwsSpotPriceItem[] = allTypes
        .map((type) => {
            const p = bestPriceByType.get(type);
            const s = specByType.get(type);
            const family = type.split(".")[0] ?? "";
            const vcpu = s?.vcpu ?? null;
            const isGvt = /^(g\d|vt\d)/i.test(family);
            const isP = /^p\d/i.test(family);
            const isInf = /^(inf|trn)/i.test(family);
            const isStandard = /^[acdhimrtz]/i.test(family);

            let canRunNow = false;
            let quotaNote = "Kiểm tra quota AWS";
            if (isStandard) {
                if (standardSpotVcpu !== null && vcpu !== null) {
                    canRunNow = vcpu <= standardSpotVcpu;
                    quotaNote = canRunNow
                        ? `✓ Chạy được ngay (Quota ${standardSpotVcpu} vCPU)`
                        : `✗ Vượt quota (${vcpu} > ${standardSpotVcpu} vCPU)`;
                } else {
                    canRunNow = true;
                    quotaNote = "✓ Standard CPU Spot";
                }
            } else if (isGvt) {
                if (gVtSpotVcpu !== null && vcpu !== null) {
                    canRunNow = vcpu <= gVtSpotVcpu;
                    quotaNote = canRunNow
                        ? `✓ GPU chạy được (Quota ${gVtSpotVcpu} vCPU)`
                        : `✗ Cần duyệt GPU Quota (hiện ${gVtSpotVcpu} vCPU)`;
                } else {
                    quotaNote = "GPU (cần kiểm tra quota G/VT)";
                }
            } else if (isInf) {
                quotaNote = "Chip Inferentia (không hỗ trợ CUDA/WebGL)";
            } else if (isP) {
                quotaNote = "GPU P-series (cần quota P riêng)";
            }

            return {
                instanceType: type,
                spotPriceUsd: p ? p.price : null,
                availabilityZone: p?.az || null,
                vcpu,
                memoryGiB: s?.memoryGiB ?? null,
                arch: s?.arch ?? null,
                gpu: s?.gpu ?? null,
                gpuMemoryGiB: s?.gpuMemoryGiB ?? null,
                canRunNow,
                quotaNote,
            };
        })
        .sort((a, b) => {
            if (a.spotPriceUsd === null && b.spotPriceUsd === null) return 0;
            if (a.spotPriceUsd === null) return 1;
            if (b.spotPriceUsd === null) return -1;
            return a.spotPriceUsd - b.spotPriceUsd;
        });

    return {
        region,
        updatedAt: new Date().toISOString(),
        quotas: { standardSpotVcpu, gVtSpotVcpu },
        items,
    };
}

type Ec2LaunchJobState = {
    status: "idle" | "running" | "success" | "error";
    mode: "cpu" | "gpu";
    script: string;
    startedAt: string | null;
    finishedAt: string | null;
    workerUrl: string | null;
    instanceId: string | null;
    logs: string[];
    error: string | null;
};

function getLaunchStore(): Ec2LaunchJobState {
    const g = globalThis as typeof globalThis & {
        __omnivideoEc2LaunchJob?: Ec2LaunchJobState;
    };
    if (!g.__omnivideoEc2LaunchJob) {
        g.__omnivideoEc2LaunchJob = {
            status: "idle",
            mode: "cpu",
            script: "omnivideo-shorts-cpu-spot.sh",
            startedAt: null,
            finishedAt: null,
            workerUrl: null,
            instanceId: null,
            logs: [],
            error: null,
        };
    }
    return g.__omnivideoEc2LaunchJob;
}

function appendLaunchLog(store: Ec2LaunchJobState, raw: string) {
    const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
    for (const line of lines) {
        store.logs.push(line);
        const urlMatch = line.match(/Worker URL\s*:\s*(https?:\/\/\S+)/i);
        if (urlMatch?.[1]) {
            store.workerUrl = urlMatch[1].trim();
        }
        const idMatch = line.match(
            /(?:Instance ID\s*:|Instance launched\s*:)\s*(i-[0-9a-f]{8,17})/i,
        );
        if (idMatch?.[1]) {
            store.instanceId = idMatch[1].trim();
        }
    }
    if (store.logs.length > 80) {
        store.logs = store.logs.slice(store.logs.length - 80);
    }
}

type AwsEc2InstanceSummary = {
    instanceId: string;
    name: string;
    instanceType: string;
    state: string;
    publicIp: string | null;
    availabilityZone: string | null;
    launchTime: string | null;
    region: string;
};

async function listOmniVideoAwsInstances(
    region: string,
): Promise<AwsEc2InstanceSummary[]> {
    const { stdout } = await execFileAsync(
        "aws",
        [
            "ec2",
            "describe-instances",
            "--region",
            region,
            "--filters",
            "Name=tag:Project,Values=omnivideo",
            "Name=instance-state-name,Values=pending,running,stopping,stopped",
            "--output",
            "json",
        ],
        { timeout: 15_000 },
    );
    const parsed = JSON.parse(stdout || "{}") as {
        Reservations?: Array<{
            Instances?: Array<{
                InstanceId?: string;
                InstanceType?: string;
                State?: { Name?: string };
                PublicIpAddress?: string;
                Placement?: { AvailabilityZone?: string };
                LaunchTime?: string;
                Tags?: Array<{ Key?: string; Value?: string }>;
            }>;
        }>;
    };
    const items: AwsEc2InstanceSummary[] = [];
    for (const res of parsed.Reservations ?? []) {
        for (const inst of res.Instances ?? []) {
            if (!inst.InstanceId) continue;
            const nameTag = inst.Tags?.find((t) => t.Key === "Name")?.Value;
            items.push({
                instanceId: inst.InstanceId,
                name: nameTag || "omnivideo-ec2",
                instanceType: inst.InstanceType || "unknown",
                state: inst.State?.Name || "unknown",
                publicIp: inst.PublicIpAddress || null,
                availabilityZone: inst.Placement?.AvailabilityZone || null,
                launchTime: inst.LaunchTime || null,
                region,
            });
        }
    }
    return items.sort((a, b) =>
        (b.launchTime || "").localeCompare(a.launchTime || ""),
    );
}

export const runtime = "nodejs";

const DEFAULT_REMOTE_WORKER_PROXY_TIMEOUT_MS = 8000;
const MAX_REMOTE_WORKER_PROXY_TIMEOUT_MS = 25000;
const MIN_REMOTE_WORKER_PROXY_TIMEOUT_MS = 1000;

function normalizeEndpoint(endpoint: string) {
    return endpoint.replace(/\/+$/u, "");
}

function resolveEndpoint(request: Request) {
    const url = new URL(request.url);
    return (
        url.searchParams.get("endpoint")?.trim() ||
        process.env.OMNIVIDEO_REMOTE_VIP_WORKER_URL?.trim() ||
        ""
    );
}

function resolveToken() {
    return process.env.OMNIVIDEO_REMOTE_VIP_TOKEN?.trim() || "";
}

function resolveCallerToken(request: Request) {
    return (
        request.headers.get("x-omnivideo-remote-vip-token")?.trim() ||
        resolveToken()
    );
}

function resolveProxyTimeoutMs() {
    const configured = Number(
        process.env.OMNIVIDEO_REMOTE_WORKER_PROXY_TIMEOUT_MS,
    );
    if (!Number.isFinite(configured) || configured <= 0) {
        return DEFAULT_REMOTE_WORKER_PROXY_TIMEOUT_MS;
    }
    return Math.min(
        MAX_REMOTE_WORKER_PROXY_TIMEOUT_MS,
        Math.max(MIN_REMOTE_WORKER_PROXY_TIMEOUT_MS, Math.round(configured)),
    );
}

function getErrorDetail(error: unknown) {
    if (!(error instanceof Error)) return String(error);
    const cause = (error as Error & { cause?: unknown }).cause;
    if (cause instanceof Error) {
        const code =
            "code" in cause && typeof cause.code === "string"
                ? ` (${cause.code})`
                : "";
        return `${error.message}: ${cause.message}${code}`;
    }
    if (cause && typeof cause === "object") {
        const record = cause as Record<string, unknown>;
        const message =
            typeof record.message === "string" ? record.message : "";
        const code = typeof record.code === "string" ? ` (${record.code})` : "";
        return message ? `${error.message}: ${message}${code}` : error.message;
    }
    return error.message;
}

function buildUnavailableResponse(input: {
    endpoint: string;
    method: string;
    detail: string;
    timeoutMs: number;
}) {
    return NextResponse.json(
        {
            ok: false,
            errorCode: "SYS_DUBBING_MUX_FAILED",
            error: `Remote VIP worker is unavailable at ${input.endpoint}. Check whether the EC2 worker is running, then refresh manually.`,
            detail: input.detail,
            timeoutMs: input.timeoutMs,
        },
        { status: 502 },
    );
}

async function proxyRemoteVipWorker(request: Request, method: "GET" | "DELETE") {
    const endpoint = resolveEndpoint(request);
    if (!endpoint) {
        return NextResponse.json(
            {
                ok: false,
                errorCode: "SYS_DUBBING_MUX_FAILED",
                error: "Remote VIP worker endpoint is not configured.",
            },
            { status: 400 },
        );
    }

    const url = new URL(request.url);
    const jobId = url.searchParams.get("jobId")?.trim();
    const remoteUrl = new URL(
        `${normalizeEndpoint(endpoint)}/api/audio/video-vip-voice-render`,
    );
    if (jobId) remoteUrl.searchParams.set("jobId", jobId);

    const token = resolveCallerToken(request);
    const timeoutMs = resolveProxyTimeoutMs();
    let response: Response;
    try {
        response = await fetch(remoteUrl, {
            method,
            headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
            signal: AbortSignal.timeout(timeoutMs),
        });
    } catch (error) {
        return buildUnavailableResponse({
            endpoint: normalizeEndpoint(endpoint),
            method,
            detail: getErrorDetail(error),
            timeoutMs,
        });
    }
    const payload = await response.json().catch(() => null);
    return NextResponse.json(
        payload ?? {
            ok: false,
            errorCode: "SYS_DUBBING_MUX_FAILED",
            error: `Remote VIP worker ${method} returned non-JSON response.`,
        },
        { status: response.status },
    );
}

export async function GET(request: Request) {
    const url = new URL(request.url);
    if (url.searchParams.get("spotPrices") === "1") {
        const region = url.searchParams.get("region")?.trim() || "ap-east-1";
        if (!VALID_AWS_REGION.test(region)) {
            return NextResponse.json(
                { ok: false, error: `Invalid AWS region: ${region}` },
                { status: 400 },
            );
        }
        try {
            const pricing = await fetchLiveAwsSpotPrices(region);
            return NextResponse.json({ ok: true, ...pricing });
        } catch (error) {
            return NextResponse.json(
                {
                    ok: false,
                    error:
                        error instanceof Error
                            ? error.message
                            : "Không thể lấy giá EC2 Spot từ AWS CLI.",
                },
                { status: 500 },
            );
        }
    }
    if (url.searchParams.get("listEc2") === "1") {
        const region = url.searchParams.get("region")?.trim() || "ap-east-1";
        if (!VALID_AWS_REGION.test(region)) {
            return NextResponse.json(
                { ok: false, error: `Invalid AWS region: ${region}` },
                { status: 400 },
            );
        }
        try {
            const instances = await listOmniVideoAwsInstances(region);
            return NextResponse.json({
                ok: true,
                region,
                instances,
            });
        } catch (error) {
            return NextResponse.json(
                {
                    ok: false,
                    error:
                        error instanceof Error
                            ? error.message
                            : "Không thể truy vấn danh sách EC2 từ AWS CLI.",
                    instances: [],
                },
                { status: 500 },
            );
        }
    }
    if (url.searchParams.get("launchStatus") === "1") {
        const store = getLaunchStore();
        return NextResponse.json({
            ok: true,
            launch: { ...store, logs: [...store.logs] },
        });
    }
    return await proxyRemoteVipWorker(request, "GET");
}

export async function DELETE(request: Request) {
    return await proxyRemoteVipWorker(request, "DELETE");
}

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as {
            action?: string;
            mode?: "cpu" | "gpu";
            instanceType?: string;
            region?: string;
            instanceId?: string;
        };

        if (body.action === "launch") {
            const store = getLaunchStore();
            if (store.status === "running") {
                return NextResponse.json({
                    ok: true,
                    launch: { ...store, logs: [...store.logs] },
                });
            }
            const customType = body.instanceType?.trim() || "";
            if (customType && !VALID_INSTANCE_TYPE.test(customType)) {
                return NextResponse.json(
                    { ok: false, error: `Invalid instanceType: ${customType}` },
                    { status: 400 },
                );
            }
            const isGpuType = /^(g4dn|g5|g6)\./.test(customType);
            const mode: "cpu" | "gpu" =
                body.mode === "gpu" || isGpuType ? "gpu" : "cpu";
            const script =
                mode === "gpu"
                    ? "omnivideo-shorts-gpu-spot.sh"
                    : "omnivideo-shorts-cpu-spot.sh";
            const scriptPath = path.join(process.cwd(), script);
            if (!fs.existsSync(scriptPath)) {
                return NextResponse.json(
                    { ok: false, error: `Script not found: ${script}` },
                    { status: 404 },
                );
            }

            store.status = "running";
            store.mode = mode;
            store.script = customType ? `${script} (${customType})` : script;
            store.startedAt = new Date().toISOString();
            store.finishedAt = null;
            store.workerUrl = null;
            store.instanceId = null;
            store.logs = [
                customType
                    ? `$ INSTANCE_TYPE=${customType} bash ${script}`
                    : `$ bash ${script}`,
            ];
            store.error = null;

            const childEnv: NodeJS.ProcessEnv = { ...process.env };
            if (customType) {
                childEnv.INSTANCE_TYPE = customType;
            }
            if (body.region?.trim() && VALID_AWS_REGION.test(body.region.trim())) {
                childEnv.REGION = body.region.trim();
            }

            const child = spawn("bash", [scriptPath], {
                cwd: process.cwd(),
                env: childEnv,
            });
            child.stdout.on("data", (chunk) =>
                appendLaunchLog(store, String(chunk)),
            );
            child.stderr.on("data", (chunk) =>
                appendLaunchLog(store, String(chunk)),
            );
            child.on("error", (err) => {
                store.status = "error";
                store.finishedAt = new Date().toISOString();
                store.error = err.message;
                appendLaunchLog(store, `ERROR: ${err.message}`);
            });
            child.on("close", (code) => {
                store.finishedAt = new Date().toISOString();
                if (code === 0) {
                    store.status = "success";
                } else {
                    store.status = "error";
                    store.error = `Script ${script} exited with code ${code}`;
                }
            });

            return NextResponse.json({
                ok: true,
                launch: { ...store, logs: [...store.logs] },
            });
        }

        if (body.action !== "terminate") {
            return NextResponse.json(
                { ok: false, error: "Unsupported action. Use action='launch' or action='terminate'." },
                { status: 400 },
            );
        }
        const instanceId = body.instanceId?.trim() || "";
        const region = body.region?.trim() || "ap-east-1";
        if (!VALID_INSTANCE_ID.test(instanceId)) {
            return NextResponse.json(
                { ok: false, error: `Invalid EC2 instance ID: ${instanceId}` },
                { status: 400 },
            );
        }
        if (!VALID_AWS_REGION.test(region)) {
            return NextResponse.json(
                { ok: false, error: `Invalid AWS region: ${region}` },
                { status: 400 },
            );
        }

        const { stdout } = await execFileAsync(
            "aws",
            [
                "ec2",
                "terminate-instances",
                "--region",
                region,
                "--instance-ids",
                instanceId,
                "--output",
                "json",
            ],
            { timeout: 25_000 },
        );
        const parsed = JSON.parse(stdout || "{}") as {
            TerminatingInstances?: Array<{
                InstanceId?: string;
                CurrentState?: { Name?: string };
            }>;
        };
        const currentState =
            parsed.TerminatingInstances?.[0]?.CurrentState?.Name ??
            "shutting-down";

        return NextResponse.json({
            ok: true,
            instanceId,
            region,
            state: currentState,
        });
    } catch (error) {
        return NextResponse.json(
            {
                ok: false,
                error:
                    error instanceof Error
                        ? error.message
                        : "Failed to terminate EC2 instance.",
            },
            { status: 500 },
        );
    }
}
