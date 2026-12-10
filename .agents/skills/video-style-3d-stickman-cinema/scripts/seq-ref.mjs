// Consecutive-frame sequence extractor for motion / line-boil study.
// Usage: node seq-ref.mjs <video#> <startSec> <nFrames> <every> <crop "w:h:x:y"> <outName> [cols] [tileW]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = "/Users/thanhtung/Downloads/tung/OmniVideo";
const require = createRequire(path.join(ROOT, "package.json"));
const sharp = require("sharp");
const RM = path.join(ROOT, "animated-shorts/node_modules/.bin/remotion");
const OUT = "/Users/thanhtung/.gemini/antigravity/brain/7fef201f-a2d4-4342-b371-b2c5da0d7928/scratch/ref";

const [v, startArg, nArg, everyArg, crop, name, colsArg, tileArg] = process.argv.slice(2);
const n = parseInt(nArg, 10), every = parseInt(everyArg, 10);
const cols = parseInt(colsArg || "4", 10);
const [cw, ch] = crop.split(":").map(Number);
const tileW = parseInt(tileArg || String(cw), 10);
const tileH = Math.round((tileW * ch) / cw);
const tmp = path.join(OUT, "tmp", name);
fs.rmSync(tmp, { recursive: true, force: true });
fs.mkdirSync(tmp, { recursive: true });

// Decode n*every consecutive frames from start, keep every `every`-th
execFileSync(RM, ["ffmpeg", "-v", "error", "-y", "-ss", startArg, "-i", path.join(ROOT, `public/video/${v}.mp4`),
  "-frames:v", String(n * every), "-vf", `crop=${crop},scale=${tileW}:${tileH}`, path.join(tmp, "f%04d.png")]);

const all = fs.readdirSync(tmp).filter((f) => f.endsWith(".png")).sort();
const picked = all.filter((_, i) => i % every === 0).slice(0, n);
const labelH = 16;
const rows = Math.ceil(picked.length / cols);
const comps = [];
picked.forEach((f, i) => {
  const x = (i % cols) * tileW, y = Math.floor(i / cols) * (tileH + labelH);
  comps.push({ input: path.join(tmp, f), left: x, top: y + labelH });
  const svg = Buffer.from(`<svg width="${tileW}" height="${labelH}"><rect width="100%" height="100%" fill="#111"/><text x="4" y="12" font-size="11" font-family="Menlo" fill="#7fe0ff">v${v} +${i * every}f</text></svg>`);
  comps.push({ input: svg, left: x, top: y });
});
await sharp({ create: { width: cols * tileW, height: rows * (tileH + labelH), channels: 3, background: "#000" } })
  .composite(comps).png().toFile(path.join(OUT, `${name}.png`));
console.log(`${name}.png ${picked.length} frames`);
