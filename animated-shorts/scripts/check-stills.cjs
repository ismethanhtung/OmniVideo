const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = process.argv[2];
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort();

(async () => {
  for (const f of files) {
    const p = path.join(dir, f);
    const img = sharp(p);
    const meta = await img.metadata();
    const { data, info } = await img.resize(80, 45, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true });
    const n = info.width * info.height;
    let sum = 0, min = 255, max = 0;
    let rs = 0, gs = 0, bs = 0;
    const lums = [];
    const colors = new Set();
    for (let i = 0; i < n; i++) {
      const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
      const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      lums.push(l);
      sum += l;
      if (l < min) min = l;
      if (l > max) max = l;
      rs += r; gs += g; bs += b;
      colors.add(`${r >> 4},${g >> 4},${b >> 4}`);
    }
    const mean = sum / n;
    const sd = Math.sqrt(lums.reduce((a, v) => a + (v - mean) ** 2, 0) / n);
    // edge energy: mean abs diff between neighbours
    let edge = 0, ec = 0;
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width - 1; x++) {
        const i = y * info.width + x;
        edge += Math.abs(lums[i] - lums[i + 1]);
        ec++;
      }
    }
    const meanRGB = [rs / n, gs / n, bs / n].map((v) => Math.round(v));
    const dark = lums.filter((l) => l < 12).length / n;
    const bright = lums.filter((l) => l > 235).length / n;
    console.log(
      `${f} ${meta.width}x${meta.height} mean=${mean.toFixed(1)} sd=${sd.toFixed(1)} min=${min.toFixed(0)} max=${max.toFixed(0)} rgb=${meanRGB.join(",")} colors=${colors.size} edge=${(edge / ec).toFixed(2)} dark=${(dark * 100).toFixed(0)}% bright=${(bright * 100).toFixed(0)}% size=${(fs.statSync(p).size / 1024).toFixed(0)}KB`
    );
  }
})();
