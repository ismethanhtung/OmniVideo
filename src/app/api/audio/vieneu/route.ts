import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { access, copyFile, mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { requireWriteAccess } from "@/lib/access-control/route-guards";

export const runtime = "nodejs";
const root = path.join(process.cwd(), ".vendor", "vieneu");
const voices = path.join(root, "voices");
const sampleFile = path.join(process.cwd(), "public", "voice", "1.mp3");
const limit = 12 * 1024 * 1024;
const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const validPresets = new Set(["story_pro", "story", "faithful", "default"]);
const state = globalThis as typeof globalThis & { vieJob?: { id: string; controller: AbortController } };
const fail = (error: string, status = 400) => Response.json({ error }, { status });

async function exists(p: string) {
  try { await access(p); return true; } catch { return false; }
}

function denied(req: Request) {
  const host = req.headers.get("host");
  const origin = req.headers.get("origin");
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded && !["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(forwarded))
    return fail("LOCAL", 403);
  if (!host || !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) ||
      req.headers.get("x-vieneu") !== "lab" ||
      (origin && !["http://" + host, "https://" + host].includes(origin)) ||
      (req.method !== "GET" && !origin)) return fail("LOCAL", 403);
  return requireWriteAccess(req);
}

function parseOptionalNumber(form: FormData, key: string, min: number, max: number): number | undefined | null {
  const raw = form.get(key);
  if (raw === null || raw === "") return undefined;
  const val = Number(raw);
  if (!Number.isFinite(val) || val < min || val > max) return null;
  return val;
}

function parseOptionalBool(form: FormData, key: string): boolean | undefined {
  const raw = form.get(key);
  if (raw === null || raw === "") return undefined;
  return raw === "true";
}

export async function GET(req: Request) {
  const guard = denied(req);
  if (guard) return guard;
  const query = new URL(req.url).searchParams;

  const previewId = query.get("preview") || "";
  if (previewId) {
    if (!uuid.test(previewId)) return fail("MISSING", 404);
    const wavPath = path.join(voices, previewId, "ref_preview.wav");
    if (!(await exists(wavPath))) return fail("MISSING", 404);
    const buf = await readFile(wavPath);
    return new Response(buf, {
      headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" },
    });
  }

  if (query.get("sample") === "1") {
    if (!(await exists(sampleFile))) return fail("MISSING", 404);
    const buf = await readFile(sampleFile);
    return new Response(buf, {
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
    });
  }

  await mkdir(voices, { recursive: true, mode: 0o700 });
  const ids = (await readdir(voices)).filter(id => uuid.test(id));
  const list = await Promise.all(ids.map(async id => {
    const dir = path.join(voices, id);
    const info = JSON.parse(await readFile(path.join(dir, "info.json"), "utf8"));
    const hasPreview = await exists(path.join(dir, "ref_preview.wav"));
    return { ...info, id, hasPreview };
  }));
  return Response.json(
    list.filter(voice => voice.mode === "turbo"),
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function PATCH(req: Request) {
  const guard = denied(req);
  if (guard) return guard;
  if (state.vieJob) return fail("BUSY", 409);
  const body = await req.json().catch(() => null);
  const id = String(body?.id || "");
  const name = String(body?.name || "").trim();
  if (!uuid.test(id) || !name || name.length > 48) return fail("INPUT");
  const infoPath = path.join(voices, id, "info.json");
  if (!(await exists(infoPath))) return fail("MISSING", 404);
  const info = JSON.parse(await readFile(infoPath, "utf8"));
  info.name = name;
  await writeFile(infoPath, JSON.stringify(info), "utf8");
  return Response.json({ ok: true, id, name });
}

export async function DELETE(req: Request) {
  const guard = denied(req);
  if (guard) return guard;
  const query = new URL(req.url).searchParams;
  const id = query.get("voice") || "";
  if (uuid.test(id)) {
    if (state.vieJob) return fail("BUSY", 409);
    await rm(path.join(voices, id), { recursive: true, force: true });
  } else if (state.vieJob && query.get("job") === state.vieJob.id) {
    state.vieJob.controller.abort();
  } else return fail("MISSING", 404);
  return Response.json({ ok: true });
}

function run(work: string, signal: AbortSignal, timeoutMs: number): Promise<string> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const child = spawn(path.join(root, "bin/python"), [path.join(process.cwd(), "scripts/vieneu-lab.py"), work], {
      detached: true, stdio: ["ignore", "pipe", "ignore"],
    });
    const stop = () => {
      if (child.pid) {
        try { process.kill(-child.pid, "SIGKILL"); } catch { /* already exited */ }
      }
    };
    const timer = setTimeout(stop, timeoutMs);
    signal.addEventListener("abort", stop, { once: true });
    let output = "";
    child.stdout.on("data", data => { output += data; });
    child.on("error", reject);
    child.on("close", () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", stop);
      resolve(output);
    });
  });
}

export async function POST(req: Request) {
  const guard = denied(req);
  if (guard) return guard;
  if (state.vieJob) return fail("BUSY", 409);
  const size = Number(req.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size < 1 || size > limit + 32768) return fail("SIZE", 413);
  const id = req.headers.get("x-job") || "";
  if (!uuid.test(id)) return fail("INPUT");
  const controller = new AbortController();
  const cancel = () => controller.abort();
  state.vieJob = { id, controller };
  req.signal.addEventListener("abort", cancel);
  let work: string | undefined;
  try {
    const form = await req.formData().catch(() => null);
    if (!form) return fail("INPUT");
    const action = form.get("action") ?? "synthesize";
    const enroll = action === "enroll";
    if (!enroll && action !== "synthesize") return fail("INPUT");
    const clean = form.get("clean") === "true";
    const compare = form.get("compare") === "true";
    if ((clean && !enroll) || (compare && enroll)) return fail("INPUT");
    const length = Number(form.get("length") ?? 7);
    const mode = String(form.get("mode"));
    const preset = String(form.get("preset") || "story_pro");
    const text = String(form.get("text") || "").trim();
    const speed = Number(form.get("speed") ?? 1);
    const threads = Number(form.get("threads") ?? 2);
    const offset = Number(form.get("offset") ?? 0);
    const saved = String(form.get("saved") || "");
    const anchorVoiceId = String(form.get("anchorVoiceId") || "");
    const name = String(form.get("name") || "").trim();
    const file = form.get("file");

    const temperature = parseOptionalNumber(form, "temperature", 0.3, 1.2);
    const top_k = parseOptionalNumber(form, "top_k", 5, 80);
    const top_p = parseOptionalNumber(form, "top_p", 0.5, 1.0);
    const repetition_penalty = parseOptionalNumber(form, "repetition_penalty", 1.0, 1.5);
    const gap_s = parseOptionalNumber(form, "gap_s", 0.15, 1.2);
    const seed = parseOptionalNumber(form, "seed", 0, 999999);
    const merge_lines = parseOptionalBool(form, "merge_lines");
    const match_rms = parseOptionalBool(form, "match_rms");
    const master = parseOptionalBool(form, "master");

    if (!["turbo", "zero"].includes(mode) || !validPresets.has(preset) || text.length > 3000 ||
        [temperature, top_k, top_p, repetition_penalty, gap_s, seed].some(v => v === null) ||
        (enroll ? (!name || saved || text || mode === "zero") : !text) ||
        !(length >= 3 && length <= 8) ||
        ![1, 2, 3, 4].includes(threads) ||
        !(speed >= 0.8 && speed <= 1.4) || !(offset >= 0 && offset <= 3600) ||
        name.length > 48 || (saved && (!uuid.test(saved) || name)) ||
        (anchorVoiceId && (!enroll || !uuid.test(anchorVoiceId))) ||
        (mode === "zero" && (name || saved || file || compare))) return fail("INPUT");

    await mkdir(voices, { recursive: true, mode: 0o700 });
    work = await mkdtemp(path.join(root, "run-"));
    if (saved) {
      const dir = path.join(voices, saved);
      const info = await readFile(path.join(dir, "info.json"), "utf8").catch(() => "");
      if (!info || JSON.parse(info).mode !== mode) return fail("MISSING", 404);
      await copyFile(path.join(dir, "reference.npz"), path.join(work, "reference.npz"));
    } else if (mode !== "zero") {
      if (!(file instanceof File) || !file.size || file.size > limit || !/\.(mp3|wav)$/i.test(file.name))
        return fail("REFERENCE");
      await writeFile(path.join(work, "input"), new Uint8Array(await file.arrayBuffer()));
      if (enroll && anchorVoiceId) {
        const basePath = path.join(voices, anchorVoiceId, "reference.npz");
        if (await exists(basePath)) {
          await copyFile(basePath, path.join(work, "base_reference.npz"));
        }
      }
    }

    const jobPayload: Record<string, unknown> = {
      mode, preset, text, speed, threads, offset, length, enroll, clean, compare,
      saved: Boolean(saved), save: Boolean(name), anchor_base: Boolean(enroll && anchorVoiceId),
    };
    if (typeof temperature === "number") jobPayload.temperature = temperature;
    if (typeof top_k === "number") jobPayload.top_k = Math.round(top_k);
    if (typeof top_p === "number") jobPayload.top_p = top_p;
    if (typeof repetition_penalty === "number") jobPayload.repetition_penalty = repetition_penalty;
    if (typeof gap_s === "number") jobPayload.gap_s = gap_s;
    if (typeof seed === "number") jobPayload.seed = Math.round(seed);
    if (merge_lines !== undefined) jobPayload.merge_lines = merge_lines;
    if (match_rms !== undefined) jobPayload.match_rms = match_rms;
    if (master !== undefined) jobPayload.master = master;

    await writeFile(path.join(work, "job.json"), JSON.stringify(jobPayload));
    if (req.signal.aborted) cancel();
    const timeoutMs = !enroll && text.length > 800 ? 190_000 : 130_000;
    const output = await run(work, controller.signal, timeoutMs);
    if (controller.signal.aborted) return fail("STOPPED", 409);
    const metrics = JSON.parse(output);
    if (metrics.error) return fail(metrics.error, 422);
    const audio = enroll ? undefined : await readFile(path.join(work, "voice.wav"));
    const filteredAudio = metrics.filtered
      ? (await readFile(path.join(work, "filtered.wav"))).toString("base64")
      : undefined;
    let voiceId = saved;
    if (name) {
      voiceId = randomUUID();
      const staged = path.join(work, "profile");
      await mkdir(staged);
      await rename(path.join(work, "reference.npz"), path.join(staged, "reference.npz"));
      const previewSrc = path.join(work, "ref_preview.wav");
      const hasPreview = await exists(previewSrc);
      if (hasPreview) await rename(previewSrc, path.join(staged, "ref_preview.wav"));
      await writeFile(path.join(staged, "info.json"), JSON.stringify({
        name, mode, clean, offset, length,
        refDuration: metrics.refDuration,
        sourceDuration: metrics.sourceDuration,
        hybridFullEmb: Boolean(metrics.hybridFullEmb),
        lufs20: Boolean(metrics.lufs20),
        createdAt: new Date().toISOString(),
      }));
      await rename(staged, path.join(voices, voiceId));
      return Response.json({ ...metrics, voiceId, hasPreview }, { headers: { "Cache-Control": "no-store" } });
    }
    return Response.json({ ...metrics, voiceId, filteredAudio, audio: audio?.toString("base64") },
      { headers: { "Cache-Control": "no-store" } });
  } catch {
    return fail(controller.signal.aborted ? "STOPPED" : "ENGINE", 500);
  } finally {
    req.signal.removeEventListener("abort", cancel);
    delete state.vieJob;
    if (work) await rm(work, { recursive: true, force: true });
  }
}
