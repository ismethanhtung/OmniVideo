// Measures frame-to-frame pixel difference on a static region to detect "line boil" cadence.
// Usage: node boil-measure.mjs <video#> <startSec> <nFrames> <crop w:h:x:y>
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = "/Users/thanhtung/Downloads/tung/OmniVideo";
const require = createRequire(path.join(ROOT, "package.json"));
const sharp = require("sharp");
const RM = path.join(ROOT, "animated-shorts/node_modules/.bin/remotion");
const [v, start, nArg, crop] = process.argv.slice(2);
const n = parseInt(nArg, 10);
const tmp = `/tmp/boil_${v}_${start}`;
fs.rmSync(tmp, { recursive: true, force: true });
fs.mkdirSync(tmp, { recursive: true });
execFileSync(RM, ["ffmpeg", "-v", "error", "-y", "-ss", start, "-i", path.join(ROOT, `public/video/${v}.mp4`),
  "-frames:v", String(n), "-vf", `crop=${crop},format=gray`, path.join(tmp, "f%04d.png")]);
const files = fs.readdirSync(tmp).sort();
let prev = null;
const diffs = [];
for (const f of files) {
  const { data } = await sharp(path.join(tmp, f)).greyscale().raw().toBuffer({ resolveWithObject: true });
  if (prev) {
    let s = 0, big = 0;
    for (let i = 0; i < data.length; i++) { const d = Math.abs(data[i] - prev[i]); s += d; if (d > 18) big++; }
    diffs.push({ mean: s / data.length, bigPct: (100 * big) / data.length });
  }
  prev = data;
}
console.log(`v${v} @${start}s crop ${crop}`);
console.log(diffs.map((d, i) => `${i + 1}:${d.mean.toFixed(2)}/${d.bigPct.toFixed(2)}%`).join("  "));
