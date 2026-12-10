// Produce an amplified difference image between two frames (to see WHERE pixels change: line boil vs camera move).
// Usage: node diff-img.mjs <video#> <tA> <tB> <outName>
import { execFileSync } from "node:child_process";
import path from "node:path";
import { createRequire } from "node:module";
const ROOT = "/Users/thanhtung/Downloads/tung/OmniVideo";
const require = createRequire(path.join(ROOT, "package.json"));
const sharp = require("sharp");
const RM = path.join(ROOT, "animated-shorts/node_modules/.bin/remotion");
const OUT = "/Users/thanhtung/.gemini/antigravity/brain/7fef201f-a2d4-4342-b371-b2c5da0d7928/scratch/ref";
const [v, tA, tB, name] = process.argv.slice(2);
const grab = (t, f) => execFileSync(RM, ["ffmpeg", "-v", "error", "-y", "-ss", t, "-i", path.join(ROOT, `public/video/${v}.mp4`), "-frames:v", "1", f]);
const fa = `/tmp/${name}_a.png`, fb = `/tmp/${name}_b.png`;
grab(tA, fa); grab(tB, fb);
const A = await sharp(fa).greyscale().raw().toBuffer({ resolveWithObject: true });
const B = await sharp(fb).greyscale().raw().toBuffer();
const out = Buffer.alloc(A.data.length);
for (let i = 0; i < out.length; i++) out[i] = Math.min(255, Math.abs(A.data[i] - B[i]) * 6);
const diff = await sharp(out, { raw: { width: A.info.width, height: A.info.height, channels: 1 } }).png().toBuffer();
const half = (b) => sharp(b).resize(640, 360).png().toBuffer();
await sharp({ create: { width: 1280, height: 720, channels: 3, background: "#000" } })
  .composite([
    { input: await half(fa), left: 0, top: 0 },
    { input: await half(fb), left: 640, top: 0 },
    { input: await sharp(diff).resize(1280, 360, { fit: "contain" }).png().toBuffer(), left: 0, top: 360 },
  ]).png().toFile(path.join(OUT, `${name}.png`));
console.log(name);
