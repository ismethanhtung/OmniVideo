// ZeroTTS Voice Lab-Exact Narration Script for Animated Shorts (Engine v2.9).
// Replicates 100% of http://localhost:3000/zerotts-voice-lab configuration & untouched 48kHz neural audio pipeline:
//   - Voice: /Users/thanhtung/Downloads/tung/OmniVideo/public/clone /1.zip (default "1.zip")
//   - Speech Speed: 1.2x (pitch-preserving FFmpeg atempo=1.2000)
//   - Normalize VI Text: true
//   - Model Target: zeroweight-ai/ZeroTTS
//   - Sentence Silence: 0.2s
//   - Voice Match Strength (CFG): 1.0
//   - Random Seed: 42 (temperature=0.8, topP=0.95, audioRepetitionPenalty=1.2)
//   - Single-process batch synthesis (NO port 50123 daemon required, NO trimSilence consonant clipping!)
//
// Usage (from animated-shorts/ or repo root):
//   node scripts/voice-zerotts.mjs <ep> [voiceOrZip=1.zip] [speed=1.2] [seed=42] [sentenceSilence=0.2]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const animatedShortsDir = path.resolve(scriptDir, "..");
const repoRoot = path.resolve(animatedShortsDir, "..");

const ep = process.argv[2] || "ep27";
const rawVoice = (process.argv[3] || "1.zip").replace(/^zerotts:/, "").trim();
const speedNum = Number(process.argv[4] || 1.2);
const speed = Number.isFinite(speedNum) ? Math.max(0.5, Math.min(2.0, speedNum)) : 1.2;
const seedNum = Number(process.argv[5] ?? 42);
const seed = Number.isFinite(seedNum) ? Math.trunc(seedNum) : 42;
const silenceNum = Number(process.argv[6] ?? 0.2);
const sentenceSilence = Number.isFinite(silenceNum) ? Math.max(0.05, Math.min(2.0, silenceNum)) : 0.2;

const MODEL_ID = "zeroweight-ai/ZeroTTS";
const CFG_SCALE = 1.0;
const TEMPERATURE = 0.8;
const TOP_P = 0.95;
const AUDIO_REPETITION_PENALTY = 1.2;

function resolveVoiceTarget(input) {
  if (fs.existsSync(input)) return path.resolve(input);
  const searchDirs = [
    path.join(repoRoot, "public", "clone "),
    path.join(repoRoot, "public", "clone"),
    path.join(repoRoot, "zerotts_voices"),
    path.join(repoRoot, "voices"),
  ];
  for (const dir of searchDirs) {
    const candidate = path.join(dir, input);
    if (fs.existsSync(candidate)) return candidate;
  }
  return input || "maichi";
}

function resolvePythonBin() {
  const candidates = [
    process.env.ZEROTTS_PYTHON_PATH,
    process.env.PYTHON_BIN,
    path.join(repoRoot, ".venv", "bin", "python3"),
    path.join(repoRoot, "piper", ".venv", "bin", "python3"),
  ].filter(Boolean);
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return "python3";
}

function main() {
  const shotsJsonPath = path.join(animatedShortsDir, "episodes", ep, "shots.json");
  if (!fs.existsSync(shotsJsonPath)) {
    throw new Error(`Missing shots.json at ${shotsJsonPath}`);
  }

  const outputWavPath = path.join(animatedShortsDir, "public", ep, "voice.wav");
  const timingOutputPath = path.join(animatedShortsDir, "episodes", ep, "timing.json");
  const voiceTarget = resolveVoiceTarget(rawVoice);
  const pythonBin = resolvePythonBin();
  const runnerScript = path.join(repoRoot, "src", "lib", "multilingual-audio", "zerotts-runner.py");

  console.log(
    `[voice-zerotts] Synthesizing ${ep} via ZeroTTS Voice Lab exact config:\n` +
      `  voice   = ${voiceTarget}\n` +
      `  speed   = ${speed}x | seed = ${seed} | cfg = ${CFG_SCALE} | silence = ${sentenceSilence}s | normalizeVi = true`,
  );

  const stdout = execFileSync(
    pythonBin,
    [
      runnerScript,
      "--action",
      "synthesize-shots",
      "--shots-json",
      shotsJsonPath,
      "--output",
      outputWavPath,
      "--timing-output",
      timingOutputPath,
      "--voice",
      voiceTarget,
      "--voice-label",
      `zerotts:${path.basename(voiceTarget)}`,
      "--model-id",
      MODEL_ID,
      "--speed",
      String(speed),
      "--normalize-vi",
      "--temperature",
      String(TEMPERATURE),
      "--top-p",
      String(TOP_P),
      "--cfg-scale",
      String(CFG_SCALE),
      "--audio-repetition-penalty",
      String(AUDIO_REPETITION_PENALTY),
      "--seed",
      String(seed),
      "--sentence-silence",
      String(sentenceSilence),
    ],
    { encoding: "utf8", maxBuffer: 50 * 1024 * 1024 },
  );

  const lastLine = stdout.trim().split("\n").pop() || "{}";
  const parsed = JSON.parse(lastLine);
  if (!parsed?.ok) {
    throw new Error(parsed?.error || "ZeroTTS batch shot synthesis failed.");
  }

  const timing = JSON.parse(fs.readFileSync(timingOutputPath, "utf8"));
  for (const s of timing.shots) {
    const dur = s.end - s.start;
    console.log(`  ${s.id}  ${dur.toFixed(2)}s  [${s.start.toFixed(2)}s -> ${s.end.toFixed(2)}s]`);
  }
  console.log(
    `[voice-zerotts] DONE -> ${outputWavPath} (${timing.total.toFixed(2)}s @ ${parsed.data.sampleRate}Hz, ${(parsed.data.generationDurationMs / 1000).toFixed(1)}s elapsed, zero daemon port needed)`,
  );
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
