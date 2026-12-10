const sharp = require("sharp");
const fs = require("fs");
const ep = process.argv[2];
const art = "/Users/thanhtung/.gemini/antigravity/brain/7fef201f-a2d4-4342-b371-b2c5da0d7928";
async function sheet(a, b, name) {
  const tw = 480, th = 270, cols = 3, comps = [];
  for (let i = a; i < b; i++) {
    const l = i - a;
    const p2 = `animated-shorts/episodes/${ep}/stills/element-${String(i).padStart(2, "0")}.png`;
    const p = fs.existsSync(p2) ? p2 : `animated-shorts/episodes/${ep}/stills/element-${i}.png`;
    const x = (l % cols) * tw, y = Math.floor(l / cols) * th;
    comps.push({ input: await sharp(p).resize(tw, th).png().toBuffer(), left: x, top: y });
    comps.push({ input: Buffer.from(`<svg width="86" height="24"><rect width="86" height="24" rx="4" fill="rgba(10,12,16,0.78)"/><text x="8" y="17" font-family="monospace" font-size="14" font-weight="bold" fill="#ffd86b">Cảnh ${String(i + 1).padStart(2, "0")}</text></svg>`), left: x + 6, top: y + 6 });
  }
  const out = `animated-shorts/episodes/${ep}/${name}`;
  await sharp({ create: { width: cols * tw, height: 4 * th, channels: 3, background: { r: 10, g: 10, b: 14 } } }).composite(comps).png().toFile(out);
  fs.copyFileSync(out, `${art}/${name}`);
}
(async () => {
  await sheet(0, 12, `${ep}_preview_act1_2.png`);
  await sheet(12, 24, `${ep}_preview_act3_4.png`);
  console.log("sheets ok");
})();
