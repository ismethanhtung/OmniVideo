import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  getAnimatedShortEpisode,
  getAnimatedShortsRoot,
  isValidEpisodeId,
  type AnimatedShortMetrics,
} from "./repository";

export type AnimatedShortAction = "voice" | "sound" | "stills" | "render";
export type AnimatedShortRenderQuality = "draft" | "balanced" | "final";

export type AnimatedShortJobProgress = {
  done: number;
  total: number;
  label?: string;
};

export type AnimatedShortJobState = {
  episodeId: string;
  action: AnimatedShortAction;
  status: "running" | "success" | "error" | "stopped";
  startedAt: string;
  finishedAt: string | null;
  durationMs: number;
  progress: AnimatedShortJobProgress | null;
  logs: string[];
  error: string | null;
};

export type RunActionOptions = {
  voice?: string;
  speed?: number;
  shotIds?: number[];
  frame?: number;
  quality?: AnimatedShortRenderQuality;
  music?: boolean;
  /** Optional EC2 GPU worker URL (e.g. http://16.163.29.17:8787) — no token required if EC2 has empty token */
  remoteEndpoint?: string;
  remoteToken?: string;
};

type InternalJobRecord = {
  state: AnimatedShortJobState;
  startedAtMs: number;
  cancelled: boolean;
  children: Set<ChildProcess>;
  remoteEndpoint?: string;
  remoteToken?: string;
};

// Keep concurrency = 1 so 8GB RAM laptops (e.g. MacBook Air M1) avoid Chrome swap thrashing & overheating.
const STILLS_CONCURRENCY = 1;
const jobsByEpisode: Map<string, InternalJobRecord> =
  ((globalThis as typeof globalThis & {
    __omnivideoAnimatedShortJobs?: Map<string, InternalJobRecord>;
  }).__omnivideoAnimatedShortJobs ??= new Map<string, InternalJobRecord>());

export function resolveRemotionGl(): string {
  const configured = process.env.OMNIVIDEO_REMOTION_GL?.trim();
  return configured || "angle";
}

export function resolveRemotionConcurrency(): number {
  const configured = Number(process.env.OMNIVIDEO_REMOTION_CONCURRENCY);
  if (Number.isFinite(configured) && configured >= 1 && configured <= 16) {
    return Math.round(configured);
  }
  return 1;
}

export function listActiveAnimatedShortJobs(): AnimatedShortJobState[] {
  return Array.from(jobsByEpisode.values())
    .filter((rec) => rec.state.status === "running")
    .map((rec) => ({
      ...rec.state,
      durationMs: Math.max(0, Date.now() - rec.startedAtMs),
      logs: [...rec.state.logs],
    }));
}

export function stopAllAnimatedShortJobs(): string[] {
  const stopped: string[] = [];
  for (const [epId, rec] of jobsByEpisode.entries()) {
    if (rec.state.status === "running") {
      const res = stopAnimatedShortJob(epId);
      if (res.ok) stopped.push(epId);
    }
  }
  return stopped;
}

export function resolveCompositionNames(epId: string): {
  short: string;
  shot: string;
  stills: string;
  outFileName: string;
} {
  if (epId === "ep1") {
    return { short: "Short", shot: "Shot", stills: "Stills", outFileName: "episode_1.mp4" };
  }
  if (epId === "ep1long") {
    return { short: "Long", shot: "Shot", stills: "Stills", outFileName: "episode_1_long.mp4" };
  }
  const m = epId.match(/^ep(\d+)$/i);
  if (m) {
    const n = m[1];
    return {
      short: `Short${n}`,
      shot: `Shot${n}`,
      stills: `Stills${n}`,
      outFileName: `episode_${n}.mp4`,
    };
  }
  return {
    short: `Short_${epId}`,
    shot: `Shot_${epId}`,
    stills: `Stills_${epId}`,
    outFileName: `${epId}.mp4`,
  };
}

export function selectEpisodeRenderTarget(
  rootSource: string,
  baseShortComp: string,
  quality: AnimatedShortRenderQuality,
): { compId: string; is720pBase: boolean } {
  const master15Id = `${baseShortComp}Master15`;
  const fastId = `${baseShortComp}Fast`;
  const hasComp = (cid: string) =>
    new RegExp(`<Composition\\b[^>]*\\bid=["']${cid}["']`).test(rootSource);

  let compId = baseShortComp;
  if (hasComp(master15Id)) {
    compId = master15Id;
  } else if (quality === "draft" && hasComp(fastId)) {
    compId = fastId;
  }

  const compLine =
    rootSource
      .split(/\r?\n/)
      .find((line) => new RegExp(`<Composition\\b[^>]*\\bid=["']${compId}["']`).test(line)) ?? "";
  const is720pBase = /width=\{1280\}/.test(compLine) && /height=\{720\}/.test(compLine);

  return { compId, is720pBase };
}

export function resolveRenderPreset(
  qualityInput: AnimatedShortRenderQuality | undefined,
  baseOutFileName: string,
  options?: { music?: boolean; is720pBase?: boolean },
): {
  quality: AnimatedShortRenderQuality;
  outFileName: string;
  label: string;
  remotionArgs: string[];
} {
  const quality: AnimatedShortRenderQuality =
    qualityInput === "draft" || qualityInput === "final" ? qualityInput : "balanced";
  // Voice-Only rule: music defaults strictly to false so MP4 render NEVER requires mix.wav / bed.wav!
  const includeMusic = Boolean(options?.music);
  const is720pBase = Boolean(options?.is720pBase);

  const gl = resolveRemotionGl();
  const concurrency = String(resolveRemotionConcurrency());
  const finalCrf = process.env.OMNIVIDEO_SHORT_RENDER_CRF?.trim() || "18";
  const finalPreset = process.env.OMNIVIDEO_SHORT_RENDER_PRESET?.trim() || "medium";

  if (quality === "draft") {
    const outFileName = baseOutFileName.replace(/\.mp4$/i, "_draft.mp4");
    return {
      quality,
      outFileName,
      label: "Draft Preview",
      remotionArgs: [
        "--codec=h264",
        "--scale=0.5",
        "--crf=28",
        "--x264-preset=ultrafast",
        "--image-format=jpeg",
        "--jpeg-quality=78",
        `--gl=${gl}`,
        "--chrome-mode=chrome-for-testing",
        `--concurrency=${concurrency}`,
        `--props=${JSON.stringify({ captions: true, music: includeMusic, quality: "draft" })}`,
      ],
    };
  }

  if (quality === "final") {
    const outFileName = is720pBase
      ? baseOutFileName.replace(/\.mp4$/i, "_1080p.mp4")
      : baseOutFileName;
    return {
      quality,
      outFileName,
      label: "Final 1080p",
      remotionArgs: [
        "--codec=h264",
        is720pBase ? "--scale=1.5" : "--scale=1",
        `--crf=${finalCrf}`,
        `--x264-preset=${finalPreset}`,
        "--image-format=jpeg",
        "--jpeg-quality=95",
        `--gl=${gl}`,
        "--chrome-mode=chrome-for-testing",
        `--concurrency=${concurrency}`,
        `--props=${JSON.stringify({ captions: true, music: includeMusic, quality: "balanced" })}`,
      ],
    };
  }

  return {
    quality: "balanced",
    outFileName: baseOutFileName,
    label: is720pBase ? "Balanced 720p" : "Balanced 1080p",
    remotionArgs: [
      "--codec=h264",
      "--scale=1",
      "--crf=22",
      "--x264-preset=fast",
      "--image-format=jpeg",
      "--jpeg-quality=90",
      `--gl=${gl}`,
      "--chrome-mode=chrome-for-testing",
      `--concurrency=${concurrency}`,
      `--props=${JSON.stringify({ captions: true, music: includeMusic, quality: "balanced" })}`,
    ],
  };
}

export function resolveVoiceCommand(
  epId: string,
  voiceInput?: string,
  speedInput?: number,
): { script: string; args: string[]; detail: string } {
  // Default to exact /zerotts-voice-lab voice: zerotts:1.zip @ 1.2x
  const rawVoice = (voiceInput || "zerotts:1.zip").trim();
  const defaultSpeed = rawVoice.startsWith("zerotts:") ? 1.2 : 1.15;
  const speed = Number.isFinite(speedInput) ? Number(speedInput) : defaultSpeed;

  if (rawVoice.startsWith("piper:")) {
    const modelName =
      rawVoice.slice("piper:".length).replace(/[^a-zA-Z0-9_.-]/g, "") ||
      "duyoryx3175.onnx";
    return {
      script: "scripts/voice-piper.mjs",
      args: ["scripts/voice-piper.mjs", epId, modelName, String(speed)],
      detail: `piper:${modelName} @ ${speed}x`,
    };
  }

  if (rawVoice.startsWith("zerotts:")) {
    const voiceTarget =
      rawVoice.slice("zerotts:".length).replace(/[^a-zA-Z0-9_.-]/g, "") ||
      "1.zip";
    return {
      script: "scripts/voice-zerotts.mjs",
      args: ["scripts/voice-zerotts.mjs", epId, voiceTarget, String(speed)],
      detail: `zerotts:${voiceTarget} @ ${speed}x`,
    };
  }

  const voice = rawVoice.replace(/[^a-zA-Z0-9_-]/g, "") || "am_michael";
  return {
    script: "scripts/voice.mjs",
    args: ["scripts/voice.mjs", epId, voice, String(speed)],
    detail: `${voice} @ ${speed}x`,
  };
}

export function buildFastStillsRenderArgs(options: {
  publicDir: string;
  stillsComp: string;
  seqDir: string;
  shotCount: number;
  frame: number;
}): string[] {
  const lastFrame = Math.max(0, options.shotCount - 1);
  return [
    "render",
    "src/index.ts",
    options.stillsComp,
    options.seqDir,
    "--sequence",
    `--frames=0-${lastFrame}`,
    "--image-format=png",
    "--scale=0.5",
    `--public-dir=${options.publicDir}`,
    "--gl=angle",
    "--chrome-mode=chrome-for-testing",
    "--concurrency=1",
    `--props=${JSON.stringify({ previewFrame: options.frame, quality: "draft", captions: true })}`,
    "--log=error",
  ];
}

export function resolveRemotionCommand(root: string): {
  cmd: string;
  prefixArgs: string[];
} {
  const localBin = path.join(
    root,
    "node_modules",
    ".bin",
    process.platform === "win32" ? "remotion.cmd" : "remotion",
  );
  if (fs.existsSync(localBin)) {
    return { cmd: localBin, prefixArgs: [] };
  }
  return { cmd: "npx", prefixArgs: ["remotion"] };
}

function cleanupChromeForTesting() {
  if (process.platform === "win32") return;
  try {
    execFileSync("pkill", ["-f", "Chrome for Testing"], { stdio: "ignore" });
  } catch {
    // no lingering Chrome for Testing process
  }
}

export function getAnimatedShortJob(epId: string): AnimatedShortJobState | null {
  const rec = jobsByEpisode.get(epId);
  if (!rec) return null;
  if (rec.state.status === "running") {
    rec.state.durationMs = Math.max(0, Date.now() - rec.startedAtMs);
  }
  return { ...rec.state, logs: [...rec.state.logs] };
}

function appendLog(rec: InternalJobRecord, chunk: string) {
  const lines = chunk
    .replace(/\r/g, "\n")
    .split("\n")
    .map((l) => l.trimEnd())
    .filter((l) => l.length > 0);
  if (lines.length === 0) return;

  for (const line of lines) {
    const m = line.match(/Rendering frames\s+(\d+)\/(\d+)/i);
    if (m) {
      rec.state.progress = {
        done: Number.parseInt(m[1] || "0", 10),
        total: Number.parseInt(m[2] || "0", 10),
        label: "frames",
      };
    }
  }

  rec.state.logs.push(...lines);
  if (rec.state.logs.length > 200) {
    rec.state.logs.splice(0, rec.state.logs.length - 200);
  }
}

function persistActionMetric(
  root: string,
  epId: string,
  action: AnimatedShortAction,
  durationMs: number,
  detail?: string,
) {
  const metricsPath = path.join(root, "episodes", epId, "metrics.json");
  let current: AnimatedShortMetrics = {};
  try {
    if (fs.existsSync(metricsPath)) {
      current = JSON.parse(fs.readFileSync(metricsPath, "utf8")) as AnimatedShortMetrics;
    }
  } catch {
    current = {};
  }
  current[action] = {
    durationMs,
    updatedAt: new Date().toISOString(),
    ...(detail ? { detail } : {}),
  };
  fs.writeFileSync(metricsPath, JSON.stringify(current, null, 2), "utf8");
}

function spawnStep(
  cwd: string,
  cmd: string,
  args: string[],
  rec: InternalJobRecord,
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (rec.cancelled) {
      reject(new Error("Stopped by user"));
      return;
    }
    appendLog(rec, `$ ${path.basename(cmd)} ${args.join(" ")}`);
    const child = spawn(cmd, args, { cwd, env: process.env });
    rec.children.add(child);

    child.stdout.on("data", (d) => appendLog(rec, String(d)));
    child.stderr.on("data", (d) => appendLog(rec, String(d)));
    child.on("error", (err) => {
      rec.children.delete(child);
      reject(err);
    });
    child.on("close", (code) => {
      rec.children.delete(child);
      if (rec.cancelled) {
        reject(new Error("Stopped by user"));
      } else if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${path.basename(cmd)} exited with code ${code}`));
      }
    });
  });
}

export function stopAnimatedShortJob(
  epId: string,
): { ok: true; job: AnimatedShortJobState } | { ok: false; error: string } {
  const rec = jobsByEpisode.get(epId);
  if (!rec || rec.state.status !== "running") {
    return { ok: false, error: `Không có job nào đang chạy cho tập ${epId}.` };
  }

  rec.cancelled = true;
  for (const child of rec.children) {
    try {
      child.kill("SIGTERM");
      setTimeout(() => {
        try {
          if (child.exitCode === null) child.kill("SIGKILL");
        } catch {
          // already exited
        }
      }, 1500);
    } catch {
      // ignore
    }
  }
  cleanupChromeForTesting();

  if (rec.remoteEndpoint) {
    const base = rec.remoteEndpoint.replace(/\/+$/u, "");
    const headers: Record<string, string> = {};
    if (rec.remoteToken) {
      headers.Authorization = `Bearer ${rec.remoteToken}`;
    }
    void fetch(`${base}/api/animated-shorts/episodes/${encodeURIComponent(epId)}/run`, {
      method: "DELETE",
      headers,
      signal: AbortSignal.timeout(8000),
    }).catch(() => {
      // ignore remote stop network error
    });
  }

  rec.state.status = "stopped";
  rec.state.finishedAt = new Date().toISOString();
  rec.state.durationMs = Math.max(0, Date.now() - rec.startedAtMs);
  rec.state.error = "Stopped by user";
  appendLog(rec, `⏹ Stopped "${rec.state.action}" by user.`);

  return { ok: true, job: { ...rec.state, logs: [...rec.state.logs] } };
}

function collectEpisodeSyncFiles(
  root: string,
  epId: string,
  includeVoiceWav: boolean,
): Array<{ relPath: string; contentBase64: string }> {
  const files: Array<{ relPath: string; contentBase64: string }> = [];
  const pushFile = (relPath: string) => {
    const abs = path.join(root, relPath);
    if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return;
    files.push({
      relPath,
      contentBase64: fs.readFileSync(abs).toString("base64"),
    });
  };

  pushFile("src/Root.tsx");
  for (const name of ["shots.json", "timing.json", "story.md", "upload.md"]) {
    pushFile(`episodes/${epId}/${name}`);
  }
  const srcEpDir = path.join(root, "src", epId);
  if (fs.existsSync(srcEpDir)) {
    for (const entry of fs.readdirSync(srcEpDir)) {
      const abs = path.join(srcEpDir, entry);
      if (fs.statSync(abs).isFile()) {
        pushFile(`src/${epId}/${entry}`);
      }
    }
  }
  if (includeVoiceWav) {
    pushFile(`public/${epId}/voice.wav`);
  }
  return files;
}

async function downloadRemoteSyncFile(
  baseEndpoint: string,
  headers: Record<string, string>,
  epId: string,
  relPath: string,
  root: string,
): Promise<number> {
  const url = `${baseEndpoint}/api/animated-shorts/episodes/${encodeURIComponent(epId)}/sync?file=${encodeURIComponent(relPath)}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(10 * 60 * 1000) });
  if (!res.ok) {
    throw new Error(`Không tải được ${relPath} từ EC2 (HTTP ${res.status}).`);
  }
  const target = path.join(root, relPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(target, buf);
  return buf.byteLength;
}

async function runSingleRemoteStep(
  baseEndpoint: string,
  headers: Record<string, string>,
  epId: string,
  stepAction: AnimatedShortAction,
  stepOptions: RunActionOptions,
  rec: InternalJobRecord,
): Promise<void> {
  const runUrl = `${baseEndpoint}/api/animated-shorts/episodes/${encodeURIComponent(epId)}/run`;
  const cleanOptions: RunActionOptions = { ...stepOptions };
  delete cleanOptions.remoteEndpoint;
  delete cleanOptions.remoteToken;

  appendLog(rec, `[EC2 GPU] Gửi lệnh "${stepAction}" lên ${baseEndpoint}...`);
  const startRes = await fetch(runUrl, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ action: stepAction, options: cleanOptions }),
    signal: AbortSignal.timeout(30_000),
  });
  const startData = (await startRes.json().catch(() => null)) as {
    ok?: boolean;
    error?: string;
  } | null;
  if (!startRes.ok || !startData?.ok) {
    throw new Error(
      startData?.error || `EC2 từ chối lệnh "${stepAction}" (HTTP ${startRes.status}).`,
    );
  }

  let seenLogCount = 0;
  while (!rec.cancelled) {
    await new Promise((r) => setTimeout(r, 2000));
    if (rec.cancelled) throw new Error("Stopped by user");

    const pollRes = await fetch(runUrl, {
      headers,
      signal: AbortSignal.timeout(15_000),
    });
    const pollData = (await pollRes.json().catch(() => null)) as {
      ok?: boolean;
      job?: AnimatedShortJobState | null;
    } | null;
    const remoteJob = pollData?.job;
    if (!remoteJob) continue;

    if (remoteJob.progress) {
      rec.state.progress = remoteJob.progress;
    }
    if (Array.isArray(remoteJob.logs) && remoteJob.logs.length > seenLogCount) {
      for (const line of remoteJob.logs.slice(seenLogCount)) {
        appendLog(rec, `[EC2] ${line}`);
      }
      seenLogCount = remoteJob.logs.length;
    }

    if (remoteJob.status === "success") {
      return;
    }
    if (remoteJob.status === "error" || remoteJob.status === "stopped") {
      throw new Error(remoteJob.error || `EC2 job "${stepAction}" ${remoteJob.status}.`);
    }
  }
  throw new Error("Stopped by user");
}

export function startAnimatedShortJob(
  epId: string,
  action: AnimatedShortAction,
  options: RunActionOptions = {},
  baseDir = process.cwd(),
): { ok: true; job: AnimatedShortJobState } | { ok: false; error: string } {
  if (!isValidEpisodeId(epId)) {
    return { ok: false, error: "Invalid episode ID." };
  }

  const existing = jobsByEpisode.get(epId);
  if (existing && existing.state.status === "running") {
    return {
      ok: false,
      error: `Tập ${epId} đang chạy lệnh "${existing.state.action}". Bấm Stop Job nếu muốn dừng.`,
    };
  }

  const episode = getAnimatedShortEpisode(epId, baseDir);
  if (!episode) {
    return { ok: false, error: `Không tìm thấy tập ${epId}.` };
  }

  const root = getAnimatedShortsRoot(baseDir);
  const publicDir = path.join(root, "public");
  const remoteEndpoint = options.remoteEndpoint?.trim().replace(/\/+$/u, "") || "";
  const remoteToken = options.remoteToken?.trim() || "";

  if (!remoteEndpoint && action === "render" && !episode.hasVoice) {
    return {
      ok: false,
      error: `Tập ${epId} chưa có file voice.wav. Bạn chỉ cần bấm "Tạo Voice" trước là có thể Render Video MP4 ngay (không cần Nhạc/SFX hay Preview).`,
    };
  }

  const comp = resolveCompositionNames(epId);
  const remotion = resolveRemotionCommand(root);
  const startedAtMs = Date.now();

  const rec: InternalJobRecord = {
    startedAtMs,
    cancelled: false,
    children: new Set(),
    remoteEndpoint: remoteEndpoint || undefined,
    remoteToken: remoteToken || undefined,
    state: {
      episodeId: epId,
      action,
      status: "running",
      startedAt: new Date(startedAtMs).toISOString(),
      finishedAt: null,
      durationMs: 0,
      progress: null,
      logs: [],
      error: null,
    },
  };
  jobsByEpisode.set(epId, rec);

  const runAsync = async () => {
    try {
      let detail: string | undefined;

      if (remoteEndpoint) {
        const headers: Record<string, string> = {};
        if (remoteToken) {
          headers.Authorization = `Bearer ${remoteToken}`;
        }

        const syncFiles = collectEpisodeSyncFiles(
          root,
          epId,
          action === "render" && episode.hasVoice,
        );
        appendLog(
          rec,
          `[EC2 GPU] Đồng bộ ${syncFiles.length} file tập ${epId} lên ${remoteEndpoint}...`,
        );
        const syncRes = await fetch(
          `${remoteEndpoint}/api/animated-shorts/episodes/${encodeURIComponent(epId)}/sync`,
          {
            method: "POST",
            headers: { ...headers, "Content-Type": "application/json" },
            body: JSON.stringify({ files: syncFiles }),
            signal: AbortSignal.timeout(120_000),
          },
        );
        const syncData = (await syncRes.json().catch(() => null)) as {
          ok?: boolean;
          error?: string;
        } | null;
        if (!syncRes.ok || !syncData?.ok) {
          throw new Error(
            syncData?.error ||
              `Không thể đồng bộ code lên EC2 (${remoteEndpoint}, HTTP ${syncRes.status}). Hãy kiểm tra EC2 đang chạy.`,
          );
        }

        // If user clicks "Render Video MP4 ngay" on EC2 without voice.wav yet, synthesize voice on EC2 GPU first!
        if (action === "render" && !episode.hasVoice) {
          appendLog(
            rec,
            `[EC2 GPU] Tập ${epId} chưa có voice.wav -> tự động chạy ZeroTTS GPU (1.zip @ 1.2x) trước khi render MP4...`,
          );
          await runSingleRemoteStep(
            remoteEndpoint,
            headers,
            epId,
            "voice",
            { voice: options.voice || "zerotts:1.zip", speed: options.speed ?? 1.2 },
            rec,
          );
        }

        await runSingleRemoteStep(remoteEndpoint, headers, epId, action, options, rec);

        // Fetch manifest and download finished outputs back to local Mac
        const manifestRes = await fetch(
          `${remoteEndpoint}/api/animated-shorts/episodes/${encodeURIComponent(epId)}/sync`,
          { headers, signal: AbortSignal.timeout(30_000) },
        );
        const manifest = (await manifestRes.json().catch(() => null)) as {
          ok?: boolean;
          voice?: { relPath: string; size: number } | null;
          timing?: { relPath: string; size: number } | null;
          videos?: Array<{ relPath: string; size: number }>;
          stills?: Array<{ relPath: string; size: number }>;
        } | null;

        if (!manifest?.ok) {
          throw new Error("Không đọc được danh sách file kết quả từ EC2.");
        }

        if (action === "voice" || (action === "render" && !episode.hasVoice)) {
          if (manifest.voice) {
            const bytes = await downloadRemoteSyncFile(
              remoteEndpoint,
              headers,
              epId,
              manifest.voice.relPath,
              root,
            );
            appendLog(
              rec,
              `[EC2 GPU] Đã tải về ${manifest.voice.relPath} (${(bytes / (1024 * 1024)).toFixed(1)} MB).`,
            );
          }
          if (manifest.timing) {
            await downloadRemoteSyncFile(
              remoteEndpoint,
              headers,
              epId,
              manifest.timing.relPath,
              root,
            );
          }
        }

        if (action === "stills" && Array.isArray(manifest.stills)) {
          for (const st of manifest.stills) {
            await downloadRemoteSyncFile(remoteEndpoint, headers, epId, st.relPath, root);
          }
          appendLog(rec, `[EC2 GPU] Đã tải về ${manifest.stills.length} ảnh preview.`);
          detail = `EC2 GPU · ${manifest.stills.length} stills`;
        }

        if (action === "render") {
          const latestVideo = manifest.videos?.[0];
          if (!latestVideo) {
            throw new Error("EC2 render xong nhưng không tìm thấy file MP4 đầu ra.");
          }
          appendLog(
            rec,
            `[EC2 GPU] Đang tải video ${latestVideo.relPath} (${(latestVideo.size / (1024 * 1024)).toFixed(1)} MB) về máy...`,
          );
          const bytes = await downloadRemoteSyncFile(
            remoteEndpoint,
            headers,
            epId,
            latestVideo.relPath,
            root,
          );
          const mb = (bytes / (1024 * 1024)).toFixed(1);
          appendLog(rec, `[EC2 GPU] ✓ Đã lưu ${latestVideo.relPath} (${mb} MB) về máy!`);
          detail = `EC2 GPU · ${mb} MB`;
        } else if (action === "voice") {
          detail = `EC2 GPU · ${options.voice || "zerotts:1.zip"}`;
        }
      } else if (action === "voice") {
        const voiceCmd = resolveVoiceCommand(epId, options.voice, options.speed);
        detail = voiceCmd.detail;
        await spawnStep(root, "node", voiceCmd.args, rec);
      } else if (action === "sound") {
        await spawnStep(root, "node", ["scripts/sound.mjs", epId], rec);
      } else if (action === "stills") {
        const stillsDir = path.join(root, "episodes", epId, "stills");
        fs.mkdirSync(stillsDir, { recursive: true });

        const isSingleSubset = Boolean(options.shotIds && options.shotIds.length > 0);
        const ids = isSingleSubset
          ? options.shotIds!.filter((n) => Number.isInteger(n) && n > 0)
          : episode.shots.map((s) => s.id);
        const shotCount = Math.max(1, ids.length);
        const frame = Number.isInteger(options.frame) ? Number(options.frame) : 20;
        const expectedSheets = Math.ceil(episode.shots.length / 12) || 1;
        detail = isSingleSubset
          ? `${ids.length} still(s)`
          : `${expectedSheets} ảnh gộp (${shotCount} cảnh)`;
        rec.state.progress = { done: 0, total: shotCount, label: "stills" };

        if (!isSingleSubset && comp.stills) {
          // Ultra-fast single-pass sequence render of ONLY frames 0..(shotCount-1) (NEVER 400 frames!)
          const seqDir = path.join(root, "out", `stills_seq_${epId}`);
          fs.rmSync(seqDir, { recursive: true, force: true });
          fs.mkdirSync(seqDir, { recursive: true });

          try {
            await spawnStep(
              root,
              remotion.cmd,
              [
                ...remotion.prefixArgs,
                ...buildFastStillsRenderArgs({
                  publicDir,
                  stillsComp: comp.stills,
                  seqDir,
                  shotCount,
                  frame,
                }),
              ],
              rec,
            );
          } finally {
            cleanupChromeForTesting();
          }

          const seqFiles = fs
            .readdirSync(seqDir)
            .filter((f) => f.toLowerCase().endsWith(".png"))
            .sort((a, b) => {
              const na = Number.parseInt(a.match(/(\d+)/)?.[1] || "0", 10);
              const nb = Number.parseInt(b.match(/(\d+)/)?.[1] || "0", 10);
              return na - nb;
            });

          seqFiles.forEach((fileName, idx) => {
            const shotId = ids[idx] ?? idx + 1;
            const target = path.join(stillsDir, `s${String(shotId).padStart(2, "0")}.png`);
            fs.copyFileSync(path.join(seqDir, fileName), target);
          });
          fs.rmSync(seqDir, { recursive: true, force: true });

          // Stitch into 2 crisp 12-scene preview contact sheets (< 1.5s via sharp)
          await spawnStep(
            root,
            "node",
            ["scripts/build-preview-sheets.cjs", epId],
            rec,
          );
          rec.state.progress = { done: shotCount, total: shotCount, label: "stills" };
        } else {
          // Re-render specific single shot(s): use StillsN --frames=(shotIdx) if StillsN exists, else ShotN
          const rootTsxPath = path.join(root, "src", "Root.tsx");
          const rootSource = fs.existsSync(rootTsxPath)
            ? fs.readFileSync(rootTsxPath, "utf8")
            : "";
          const hasStillsComp = new RegExp(
            `<Composition\\b[^>]*\\bid=["']${comp.stills}["']`,
          ).test(rootSource);

          let completed = 0;
          try {
            for (let i = 0; i < ids.length; i += STILLS_CONCURRENCY) {
              if (rec.cancelled) throw new Error("Stopped by user");
              const batch = ids.slice(i, i + STILLS_CONCURRENCY);
              await Promise.all(
                batch.map(async (shotId) => {
                  const outPng = path.join(
                    stillsDir,
                    `s${String(shotId).padStart(2, "0")}.png`,
                  );
                  const zeroIdx = Math.max(
                    0,
                    episode.shots.findIndex((s) => s.id === shotId),
                  );
                  if (hasStillsComp) {
                    await spawnStep(
                      root,
                      remotion.cmd,
                      [
                        ...remotion.prefixArgs,
                        "still",
                        "src/index.ts",
                        comp.stills,
                        outPng,
                        `--frame=${zeroIdx}`,
                        "--scale=0.5",
                        `--public-dir=${publicDir}`,
                        "--gl=angle",
                        "--chrome-mode=chrome-for-testing",
                        "--concurrency=1",
                        `--props=${JSON.stringify({ previewFrame: frame, quality: "draft", captions: true })}`,
                        "--log=error",
                      ],
                      rec,
                    );
                  } else {
                    await spawnStep(
                      root,
                      remotion.cmd,
                      [
                        ...remotion.prefixArgs,
                        "still",
                        "src/index.ts",
                        comp.shot,
                        outPng,
                        "--scale=0.5",
                        `--public-dir=${publicDir}`,
                        "--gl=angle",
                        "--chrome-mode=chrome-for-testing",
                        "--concurrency=1",
                        `--props=${JSON.stringify({ id: shotId, quality: "draft" })}`,
                        `--frame=${frame}`,
                        "--log=error",
                      ],
                      rec,
                    );
                  }
                  completed += 1;
                  rec.state.progress = { done: completed, total: ids.length, label: "stills" };
                }),
              );
            }
          } finally {
            cleanupChromeForTesting();
          }

          await spawnStep(
            root,
            "node",
            ["scripts/build-preview-sheets.cjs", epId],
            rec,
          );
        }
      } else if (action === "render") {
        const outDir = path.join(root, "episodes", epId, "out");
        fs.mkdirSync(outDir, { recursive: true });
        const rootTsxPath = path.join(root, "src", "Root.tsx");
        const rootSource = fs.existsSync(rootTsxPath)
          ? fs.readFileSync(rootTsxPath, "utf8")
          : "";
        const target = selectEpisodeRenderTarget(
          rootSource,
          comp.short,
          options.quality ?? "balanced",
        );
        const preset = resolveRenderPreset(options.quality, comp.outFileName, {
          music: Boolean(options.music && episode.hasMix),
          is720pBase: target.is720pBase,
        });
        const outFile = path.join(outDir, preset.outFileName);
        try {
          await spawnStep(
            root,
            remotion.cmd,
            [
              ...remotion.prefixArgs,
              "render",
              "src/index.ts",
              target.compId,
              outFile,
              `--public-dir=${publicDir}`,
              ...preset.remotionArgs,
            ],
            rec,
          );
        } finally {
          cleanupChromeForTesting();
        }
        if (fs.existsSync(outFile)) {
          const mb = (fs.statSync(outFile).size / (1024 * 1024)).toFixed(1);
          detail = `${preset.label} · ${mb} MB`;
        } else {
          detail = preset.label;
        }
      }

      if (rec.cancelled) return;
      const durationMs = Math.max(0, Date.now() - rec.startedAtMs);
      rec.state.durationMs = durationMs;
      rec.state.status = "success";
      rec.state.finishedAt = new Date().toISOString();
      persistActionMetric(root, epId, action, durationMs, detail);
      appendLog(
        rec,
        `✓ Completed "${action}" for ${epId} in ${(durationMs / 1000).toFixed(1)}s.`,
      );
    } catch (err) {
      if (rec.cancelled) return;
      const durationMs = Math.max(0, Date.now() - rec.startedAtMs);
      rec.state.durationMs = durationMs;
      rec.state.status = "error";
      rec.state.finishedAt = new Date().toISOString();
      rec.state.error = err instanceof Error ? err.message : "Command failed.";
      appendLog(rec, `✗ Error: ${rec.state.error}`);
    }
  };

  void runAsync();
  return { ok: true, job: { ...rec.state, logs: [...rec.state.logs] } };
}
