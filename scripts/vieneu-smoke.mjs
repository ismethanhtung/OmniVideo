// Explicit local integration test. Uses the VieNeu SDK sample, independent of ZeroTTS.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";

const origin = "http://localhost:3000";
const url = origin + "/api/audio/vieneu";
const headers = { origin, "x-vieneu": "lab" };
const sample = ".vendor/vieneu/lib/python3.12/site-packages/vieneu/assets/samples/Đoan (nữ miền Nam).wav";
const mp3 = execFileSync("node_modules/ffmpeg-static/ffmpeg", [
  "-v", "error", "-i", sample, "-f", "mp3", "pipe:1",
]);

async function render(saved = "", id = crypto.randomUUID()) {
  const body = new FormData();
  const args = !saved
    ? { action: "enroll", mode: "turbo", offset: 0.3, length: 5, clean: process.argv.includes("--clean") }
    : { mode: "turbo", compare: true, threads: 2, speed: 1, saved,
    text: "Một buổi sáng bình yên, tôi pha một tách trà." };
  for (const [key, value] of Object.entries(args)) body.set(key, value);
  if (!saved) {
    body.set("name", "Smoke " + id);
    body.set("file", new Blob([mp3]), "sample.mp3");
  }
  const res = await fetch(url, { method: "POST", body, headers: { ...headers, "x-job": id } });
  const data = await res.json();
  if (!res.ok) return data.error;
  return data;
}

const first = await render();
assert.ok(first.voiceId, String(first));
try {
  const list = await (await fetch(url, { headers })).json();
  assert.ok(list.some(v => v.id === first.voiceId));
  const again = await render(first.voiceId);
  assert.ok(!first.audio && first.seconds > 0 && first.memory > 0);
  console.log("Enrolled", first.seconds, first.memory);
  {
    const result = again;
    assert.ok(result.rtf > 0 && result.memory > 0, String(result));
    const bytes = Buffer.from(result.audio, "base64");
    const filtered = Buffer.from(result.filteredAudio, "base64");
    assert.equal(filtered.readUInt32LE(24), 48000);
    const pcm = wav => {
      for (let i = 12; i + 8 <= wav.length;) {
        const size = wav.readUInt32LE(i + 4);
        if (wav.toString("ascii", i, i + 4) === "data") return wav.subarray(i + 8, i + 8 + size);
        i += 8 + size + (size % 2);
      }
      throw new Error("Missing WAV data chunk");
    };
    assert.equal(pcm(filtered).length, pcm(bytes).length);
    assert.ok(!pcm(filtered).equals(pcm(bytes)));
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
    assert.equal(bytes.readUInt32LE(24), 48000);
    console.log(result.seconds, result.duration, result.memory);
  }
  const id = crypto.randomUUID();
  const pending = render(first.voiceId, id);
  await wait(350);
  assert.equal(await render(first.voiceId), "BUSY");
  const stop = await fetch(url + "?job=" + id, { method: "DELETE", headers });
  assert.ok(stop.ok);
  assert.equal(await pending, "STOPPED");
} finally {
  const del = await fetch(url + "?voice=" + first.voiceId, { method: "DELETE", headers });
  assert.ok(del.ok);
}
assert.equal(await render(first.voiceId), "MISSING");
console.log("VieNeu smoke OK");
