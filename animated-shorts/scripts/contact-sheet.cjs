const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = process.argv[2] || "episodes/ep16/stills";
const prefix = process.argv[3] || "b";
const out = process.argv[4] || "episodes/ep16/contact-sheet.png";

const files = fs
  .readdirSync(dir)
  .filter((f) => f.startsWith(prefix) && f.endsWith(".png"))
  .sort();

(async () => {
  const cw = 480;
  const ch = 270;
  const cols = 4;
  const rows = Math.ceil(files.length / cols);
  const comps = [];
  for (let i = 0; i < files.length; i++) {
    const img = await sharp(path.join(dir, files[i]))
      .resize(cw, ch, { fit: "cover" })
      .toBuffer();
    const x = (i % cols) * cw;
    const y = Math.floor(i / cols) * ch;
    comps.push({ input: img, left: x, top: y });
    const label = files[i].replace(".png", "").toUpperCase();
    const svg = `<svg width="${cw}" height="${ch}"><rect x="8" y="8" width="110" height="30" rx="6" fill="rgba(0,0,0,0.72)"/><text x="20" y="30" font-family="Menlo, monospace" font-size="18" fill="#ffe9b8">${label}</text></svg>`;
    comps.push({ input: Buffer.from(svg), left: x, top: y });
  }
  await sharp({
    create: {
      width: cols * cw,
      height: rows * ch,
      channels: 3,
      background: "#000",
    },
  })
    .composite(comps)
    .png()
    .toFile(out);
  console.log("wrote", out, `${cols * cw}x${rows * ch}`);
})();
