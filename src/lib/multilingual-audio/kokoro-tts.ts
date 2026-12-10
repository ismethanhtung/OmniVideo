import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

import { getAnimatedShortsRoot } from "@/lib/animated-shorts/repository";

export class KokoroTtsError extends Error {
  code: string;
  category: "validation" | "dependency" | "execution" | "timeout";
  status: number;

  constructor(options: {
    errorCode: string;
    message: string;
    category?: "validation" | "dependency" | "execution" | "timeout";
    status?: number;
  }) {
    super(options.message);
    this.name = "KokoroTtsError";
    this.code = options.errorCode;
    this.category = options.category ?? "execution";
    this.status = options.status ?? 500;
  }
}

export const KOKORO_VOICE_OPTIONS = [
  { id: "am_michael", label: "am_michael (US Male)" },
  { id: "am_adam", label: "am_adam (US Male)" },
  { id: "af_heart", label: "af_heart (US Female)" },
  { id: "af_bella", label: "af_bella (US Female)" },
  { id: "bf_emma", label: "bf_emma (UK Female)" },
  { id: "bm_george", label: "bm_george (UK Male)" },
] as const;

export type KokoroTtsGenerateInput = {
  text: string;
  voice?: string;
  speed?: number;
  gapSec?: number;
  timeoutMs?: number;
  baseDir?: string;
};

export type KokoroTtsGenerateResult = {
  audioBase64: string;
  mimeType: "audio/wav";
  extension: "wav";
  byteLength: number;
  durationMs: number;
  sampleRate: number;
  modelLoadMs: number;
  synthesisMs: number;
  generationDurationMs: number;
  lineCount: number;
  voice: string;
  speed: number;
};

export type KokoroRunnerFn = (options: {
  cwd: string;
  scriptPath: string;
  payload: {
    text: string;
    voice: string;
    speed: number;
    gapSec: number;
  };
  timeoutMs: number;
}) => Promise<{ stdout: string; stderr: string; exitCode: number | null }>;

export function sanitizeKokoroVoice(voice?: string): string {
  const cleaned = (voice || "am_michael").replace(/[^a-zA-Z0-9_-]/g, "");
  return cleaned || "am_michael";
}

export function clampKokoroSpeed(speed?: number): number {
  if (typeof speed !== "number" || !Number.isFinite(speed)) {
    return 1.15;
  }
  return Math.max(0.5, Math.min(2.0, Number(speed.toFixed(2))));
}

export function clampKokoroGap(gapSec?: number): number {
  if (typeof gapSec !== "number" || !Number.isFinite(gapSec)) {
    return 0.06;
  }
  return Math.max(0, Math.min(1.0, Number(gapSec.toFixed(3))));
}

function defaultKokoroRunner(options: {
  cwd: string;
  scriptPath: string;
  payload: { text: string; voice: string; speed: number; gapSec: number };
  timeoutMs: number;
}): Promise<{ stdout: string; stderr: string; exitCode: number | null }> {
  return new Promise((resolve, reject) => {
    const child = spawn("node", [options.scriptPath], {
      cwd: options.cwd,
      env: process.env,
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
      setTimeout(() => {
        if (child.exitCode === null) child.kill("SIGKILL");
      }, 1500);
    }, options.timeoutMs);

    child.stdout.on("data", (chunk) => {
      stdout += String(chunk);
    });
    child.stderr.on("data", (chunk) => {
      stderr += String(chunk);
    });
    child.on("error", (err) => {
      clearTimeout(timer);
      reject(err);
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      if (timedOut) {
        reject(
          new KokoroTtsError({
            errorCode: "KOKORO_TTS_TIMEOUT",
            message: `Kokoro TTS timed out after ${Math.round(options.timeoutMs / 1000)}s.`,
            category: "timeout",
            status: 504,
          }),
        );
        return;
      }
      resolve({ stdout, stderr, exitCode: code });
    });

    child.stdin.write(JSON.stringify(options.payload));
    child.stdin.end();
  });
}

export async function generateKokoroSpeech(
  input: KokoroTtsGenerateInput,
  deps?: {
    runner?: KokoroRunnerFn;
    existsSyncFn?: (filePath: string) => boolean;
  },
): Promise<KokoroTtsGenerateResult> {
  const text = (input.text || "").trim();
  if (!text) {
    throw new KokoroTtsError({
      errorCode: "KOKORO_TTS_EMPTY_TEXT",
      message: "Synthesis text is required.",
      category: "validation",
      status: 400,
    });
  }

  const root = getAnimatedShortsRoot(input.baseDir);
  const scriptPath = path.join(root, "scripts", "kokoro-benchmark.mjs");
  const kokoroPkgPath = path.join(root, "node_modules", "kokoro-js");
  const checkExists = deps?.existsSyncFn ?? existsSync;

  if (!checkExists(scriptPath)) {
    throw new KokoroTtsError({
      errorCode: "KOKORO_TTS_SCRIPT_MISSING",
      message: `Kokoro benchmark script not found at ${scriptPath}.`,
      category: "dependency",
      status: 500,
    });
  }

  if (!checkExists(kokoroPkgPath)) {
    throw new KokoroTtsError({
      errorCode: "KOKORO_TTS_RUNTIME_MISSING",
      message:
        "kokoro-js is not installed in animated-shorts/node_modules. Run `npm install` inside animated-shorts/.",
      category: "dependency",
      status: 500,
    });
  }

  const voice = sanitizeKokoroVoice(input.voice);
  const speed = clampKokoroSpeed(input.speed);
  const gapSec = clampKokoroGap(input.gapSec);
  const timeoutMs = input.timeoutMs ?? 120_000;
  const runner = deps?.runner ?? defaultKokoroRunner;

  const { stdout, stderr, exitCode } = await runner({
    cwd: root,
    scriptPath,
    payload: { text, voice, speed, gapSec },
    timeoutMs,
  });

  let parsed: {
    ok?: boolean;
    data?: KokoroTtsGenerateResult;
    errorCode?: string;
    error?: string;
  } | null = null;

  try {
    parsed = JSON.parse(stdout.trim());
  } catch {
    parsed = null;
  }

  if (!parsed || !parsed.ok || !parsed.data) {
    const detail = parsed?.error || stderr.trim() || `Kokoro TTS exited with code ${exitCode}.`;
    throw new KokoroTtsError({
      errorCode: parsed?.errorCode || "KOKORO_TTS_EXECUTION_FAILED",
      message: detail,
      category: "execution",
      status: 500,
    });
  }

  return parsed.data;
}
