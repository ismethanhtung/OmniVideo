// Reference-video frame extractor for deep style study.
// Usage: node extract-ref.mjs <video#> <startSec> <endSec> <stepSec> <outName> [cols] [tileW]
// - Seeks with the Remotion-bundled ffmpeg (minimal build: no fps/tile filters), saves frames,
//   then composes a labeled contact sheet with sharp.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = "/Users/thanhtung/Downloads/tung/OmniVideo";
const require = createRequire(path.join(ROOT, "package.json"));
const sharp = require("sharp");
const RM = path.join(ROOT, "animated-shorts/node_modules/.bin/remotion");
const OUT = "/Users/thanhtung/.gemini/antigravity/brain/7fef201f-a2d4-4342-b371-b2c5da0d7928/scratch/ref";

const [v, a, b, step, name, colsArg, tileArg] = process.argv.slice(2);
const start = parseFloat(a), end = parseFloat(b), dt = parseFloat(step);
const cols = parseInt(colsArg || "4", 10);
const tileW = parseInt(tileArg || "320", 10);
const tileH = Math.round((tileW * 9) / 16);
const tmp = path.join(OUT, "tmp", name);
fs.mkdirSync(tmp, { recursive: true });

const times = [];
for (let t = start; t <= end + 1e-6; t += dt) times.push(+t.toFixed(3));

const files = [];
for (const t of times) {
  const f = path.join(tmp, `${t.toFixed(3).padStart(8, "0")}.png`);
  if (!fs.existsSync(f)) {
    execFileSync(RM, ["ffmpeg", "-v", "error", "-y", "-ss", String(t), "-i", path.join(ROOT, `public/video/${v}.mp4`),
      "-frames:v", "1", "-vf", `scale=${tileW}:${tileH}`, f]);
  }
  files.push({ f, t });
}

const rows = Math.ceil(files.length / cols);
const labelH = 18;
const W = cols * tileW, H = rows * (tileH + labelH);
const comps = [];
for (let i = 0; i < files.length; i++) {
  const x = (i % cols) * tileW, y = Math.floor(i / cols) * (tileH + labelH);
  comps.push({ input: files[i].f, left: x, top: y + labelH });
  const mm = Math.floor(files[i].t / 60), ss = (files[i].t % 60).toFixed(2).padStart(5, "0");
  const svg = Buffer.from(`<svg width="${tileW}" height="${labelH}"><rect width="100%" height="100%" fill="#111"/><text x="4" y="13" font-size="12" font-family="Menlo" fill="#ffd54a">v${v} ${mm}:${ss}</text></svg>`);
  comps.push({ input: svg, left: x, top: y });
}
await sharp({ create: { width: W, height: H, channels: 3, background: "#000" } })
  .composite(comps).png().toFile(path.join(OUT, `${name}.png`));
console.log(`${name}.png  ${files.length} frames  ${W}x${H}`);
