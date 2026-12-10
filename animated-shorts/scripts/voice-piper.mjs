// Fast local Vietnamese narration with OmniVideo Piper TTS.
// Usage: node scripts/voice-piper.mjs <ep> [modelName] [speed]
// Example: node scripts/voice-piper.mjs ep3 duyoryx3175.onnx 1.15
// Reads episodes/<ep>/shots.json, writes:
//   public/<ep>/voice.wav       full narration, trimmed & normalized
//   episodes/<ep>/timing.json   per shot start/end + proportional word timings for captions
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ep = process.argv[2] || "ep3";
const rawModel = (process.argv[3] || "duyoryx3175.onnx").replace(/^piper:/, "");
const speedNum = Number(process.argv[4] || 1.15);
const speed = Number.isFinite(speedNum) ? Math.max(0.5, Math.min(2.0, speedNum)) : 1.15;
const lengthScale = Number(Math.max(0.55, Math.min(1.8, 1 / speed)).toFixed(3));
const GAP = 0.08;

const repoRoot = path.resolve(process.cwd(), "..");
const piperDir = path.join(repoRoot, "piper");
const venvPiperBin = path.join(piperDir, ".venv", "bin", "piper");
const fallbackPiperBin = path.join(piperDir, "piper");
const piperBin = fs.existsSync(venvPiperBin) ? venvPiperBin : fallbackPiperBin;
const espeakData = path.join(piperDir, "espeak-ng-data");
const modelFile = rawModel.endsWith(".onnx") ? rawModel : `${rawModel}.onnx`;
const modelPath = path.join(piperDir, modelFile);
const configPath = `${modelPath}.json`;

if (!fs.existsSync(piperBin)) {
  console.error(`Piper binary not found at ${piperBin}`);
  process.exit(1);
}
if (!fs.existsSync(modelPath) || !fs.existsSync(configPath)) {
  console.error(`Piper model/config not found: ${modelPath}`);
  process.exit(1);
}

const shots = JSON.parse(fs.readFileSync(path.join("episodes", ep, "shots.json"), "utf8"));

function readWavMono(filePath) {
  const b = fs.readFileSync(filePath);
  let o = 12;
  let sr = 22050;
  let ch = 1;
  let data = null;
  while (o < b.length - 8) {
    const id = b.toString("ascii", o, o + 4);
    const sz = b.readUInt32LE(o + 4);
    if (id === "fmt ") {
      ch = b.readUInt16LE(o + 10);
      sr = b.readUInt32LE(o + 12);
    }
    if (id === "data") {
      data = b.subarray(o + 8, o + 8 + sz);
    }
    o += 8 + sz + (sz % 2);
  }
  if (!data) return { samples: new Float32Array(0), sr };
  const n = Math.floor(data.length / 2 / ch);
  const samples = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let c = 0; c < ch; c++) sum += data.readInt16LE((i * ch + c) * 2);
    samples[i] = sum / ch / 32768;
  }
  return { samples, sr };
}

function trimSilence(x, sr) {
  const F = Math.max(1, Math.floor(sr / 100));
  const n = Math.floor(x.length / F);
  if (n <= 2) return x;
  const e = new Float32Array(n);
  let peak = 0;
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < F; j++) s += x[i * F + j] ** 2;
    e[i] = Math.sqrt(s / F);
    if (e[i] > peak) peak = e[i];
  }
  const th = peak * 0.035;
  let a = 0;
  let b = n - 1;
  while (a < b && e[a] < th) a++;
  while (b > a && e[b] < th) b--;
  const start = Math.max(0, (a - 2) * F);
  const end = Math.min(x.length, (b + 4) * F);
  return x.slice(start, end);
}

function estimateWordTimings(text, shotStart, shotDur) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const weights = words.map((w) => {
    const clean = w.replace(/[.,!?;:"'()—–-]+/g, "");
    const base = Math.max(1.5, clean.length);
    const pauseBoost = /[.,!?;:…]$/.test(w) ? 2.2 : 0;
    return base + pauseBoost;
  });
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;
  let cursor = shotStart;
  return words.map((w, idx) => {
    const dur = (weights[idx] / totalWeight) * shotDur;
    const start = cursor;
    const end = idx === words.length - 1 ? shotStart + shotDur : cursor + dur;
    cursor = end;
    return {
      w,
      start: +start.toFixed(3),
      end: +Math.max(start + 0.05, end).toFixed(3),
    };
  });
}

function encodeWav16(samples, sr) {
  let pk = 0;
  for (let i = 0; i < samples.length; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > pk) pk = abs;
  }
  const k = pk > 0 ? 0.89 / pk : 1;
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sr, 24);
  buf.writeUInt32LE(sr * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) {
    buf.writeInt16LE(
      Math.max(-32768, Math.min(32767, Math.round(samples[i] * k * 32767))),
      44 + i * 2,
    );
  }
  return buf;
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), `piper-shorts-${ep}-`));
const parts = [];
const timing = [];
let t = 0;
let sampleRate = 22050;

try {
  for (const s of shots) {
    const speakText = (s.say ?? s.text).replace(/_/g, " ").trim();
    const outWav = path.join(tempDir, `shot_${s.id}.wav`);
    const args = [
      "--model",
      modelPath,
      "--config",
      configPath,
      "--output_file",
      outWav,
      "--length_scale",
      String(lengthScale),
      "--sentence_silence",
      "0.08",
    ];
    if (piperBin === fallbackPiperBin && fs.existsSync(espeakData)) {
      args.push("--espeak_data", espeakData);
    }

    execFileSync(piperBin, args, {
      input: `${speakText}\n`,
      cwd: piperDir,
      stdio: ["pipe", "pipe", "pipe"],
    });

    const { samples, sr } = readWavMono(outWav);
    sampleRate = sr;
    const x = trimSilence(samples, sr);
    const dur = x.length / sr;
    const words = estimateWordTimings(s.text, t, dur);

    timing.push({
      id: s.id,
      start: +t.toFixed(3),
      end: +(t + dur).toFixed(3),
      words,
    });
    parts.push(x, new Float32Array(Math.round(GAP * sr)));
    t += dur + GAP;
    console.log(s.id, `${dur.toFixed(2)}s`, s.text);
  }

  const totalSamples = parts.reduce((acc, p) => acc + p.length, 0);
  const all = new Float32Array(totalSamples);
  let offset = 0;
  for (const p of parts) {
    all.set(p, offset);
    offset += p.length;
  }

  fs.mkdirSync(path.join("public", ep), { recursive: true });
  fs.writeFileSync(path.join("public", ep, "voice.wav"), encodeWav16(all, sampleRate));
  fs.writeFileSync(
    path.join("episodes", ep, "timing.json"),
    JSON.stringify(
      {
        voice: `piper:${modelFile}`,
        speed,
        total: +t.toFixed(3),
        shots: timing,
      },
      null,
      1,
    ),
  );
  const totalWords = timing.reduce((a, s) => a + s.words.length, 0);
  console.log(
    `total ${t.toFixed(1)}s, ${(totalWords / Math.max(0.1, t)).toFixed(2)} words/s, voice piper:${modelFile}`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
