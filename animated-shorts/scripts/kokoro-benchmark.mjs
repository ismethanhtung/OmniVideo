// Standalone Kokoro TTS synthesis script for Feature Sandbox Voice Benchmark.
// Reads JSON from stdin: { text: string, voice?: string, speed?: number, gapSec?: number }
// Writes JSON to stdout: { ok: true, data: { audioBase64, mimeType, extension, byteLength, durationMs, sampleRate, modelLoadMs, synthesisMs, generationDurationMs, lineCount, voice, speed } }
import { KokoroTTS } from "kokoro-js";

const SR = 24000;

function readStdin() {
  return new Promise((resolve, reject) => {
    const chunks = [];
    process.stdin.on("data", (chunk) => chunks.push(chunk));
    process.stdin.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    process.stdin.on("error", reject);
  });
}

function env(x) {
  const F = SR / 100;
  const n = Math.floor(x.length / F);
  const e = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < F; j++) s += x[i * F + j] ** 2;
    e[i] = Math.sqrt(s / F);
  }
  return e;
}

function trimSilence(x) {
  if (!x || x.length === 0) return new Float32Array(0);
  const e = env(x);
  if (e.length === 0) return x;
  let peak = 0;
  for (let i = 0; i < e.length; i++) if (e[i] > peak) peak = e[i];
  const th = peak * 0.04;
  let a = 0;
  let b = e.length - 1;
  while (a < b && e[a] < th) a++;
  while (b > a && e[b] < th) b--;
  const s = Math.max(0, Math.floor(((a - 2) * SR) / 100));
  const t = Math.min(x.length, Math.floor(((b + 4) * SR) / 100));
  return x.slice(s, t);
}

function encodeWav16(samples, sampleRate) {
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
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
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

async function main() {
  // Keep stdout strictly for our JSON payload; route any library console.log to stderr.
  const writeStdout = process.stdout.write.bind(process.stdout);
  console.log = (...args) => console.error(...args);

  const raw = (await readStdin()).trim();
  const payload = raw ? JSON.parse(raw) : {};
  const text = String(payload.text || "").trim();
  if (!text) {
    writeStdout(
      JSON.stringify({
        ok: false,
        errorCode: "KOKORO_TTS_EMPTY_TEXT",
        error: "Synthesis text is required.",
      }),
    );
    process.exit(1);
  }

  const voice = String(payload.voice || "am_michael").replace(/[^a-zA-Z0-9_-]/g, "") || "am_michael";
  const speedNum = Number(payload.speed);
  const speed = Number.isFinite(speedNum) ? Math.max(0.5, Math.min(2.0, speedNum)) : 1.15;
  const gapNum = Number(payload.gapSec);
  const gapSec = Number.isFinite(gapNum) ? Math.max(0, Math.min(1.0, gapNum)) : 0.06;

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const startedAt = Date.now();
  const loadStart = Date.now();
  const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", {
    dtype: "q8",
    device: "cpu",
  });
  const modelLoadMs = Date.now() - loadStart;

  const synthStart = Date.now();
  const parts = [];
  const gapSamples = Math.round(gapSec * SR);
  for (let i = 0; i < lines.length; i++) {
    const out = await tts.generate(lines[i], { voice, speed });
    const trimmed = trimSilence(out.audio);
    parts.push(trimmed);
    if (i < lines.length - 1 && gapSamples > 0) {
      parts.push(new Float32Array(gapSamples));
    }
  }
  const synthesisMs = Date.now() - synthStart;

  const totalLen = parts.reduce((acc, p) => acc + p.length, 0);
  const combined = new Float32Array(totalLen);
  let offset = 0;
  for (const p of parts) {
    combined.set(p, offset);
    offset += p.length;
  }

  const wavBuf = encodeWav16(combined, SR);
  const generationDurationMs = Date.now() - startedAt;
  const durationMs = Math.round((combined.length / SR) * 1000);

  writeStdout(
    JSON.stringify({
      ok: true,
      data: {
        audioBase64: wavBuf.toString("base64"),
        mimeType: "audio/wav",
        extension: "wav",
        byteLength: wavBuf.length,
        durationMs,
        sampleRate: SR,
        modelLoadMs,
        synthesisMs,
        generationDurationMs,
        lineCount: lines.length,
        voice,
        speed,
      },
    }),
  );
}

main().catch((err) => {
  process.stdout.write(
    JSON.stringify({
      ok: false,
      errorCode: "KOKORO_TTS_EXECUTION_FAILED",
      error: err instanceof Error ? err.message : String(err),
    }),
  );
  process.exit(1);
});
