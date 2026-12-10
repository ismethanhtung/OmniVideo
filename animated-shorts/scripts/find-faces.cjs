const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = process.argv[2] || "episodes/ep16/stills";
const files = fs.readdirSync(dir).filter((f) => /^b\d+\.png$/.test(f)).sort();

(async () => {
  for (const f of files) {
    const W = 320, H = 180;
    const { data, info } = await sharp(path.join(dir, f))
      .resize(W, H, { fit: "fill" })
      .raw()
      .toBuffer({ resolveWithObject: true });
    const mask = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) {
      const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (r > 195 && g > 185 && b > 170 && mx - mn < 42) mask[i] = 1;
    }
    const seen = new Uint8Array(W * H);
    const blobs = [];
    for (let i = 0; i < W * H; i++) {
      if (!mask[i] || seen[i]) continue;
      let q = [i]; seen[i] = 1; let n = 0, sx = 0, sy = 0, minx = W, maxx = 0, miny = H, maxy = 0;
      while (q.length) {
        const j = q.pop(); n++;
        const x = j % W, y = (j / W) | 0;
        sx += x; sy += y;
        if (x < minx) minx = x; if (x > maxx) maxx = x;
        if (y < miny) miny = y; if (y > maxy) maxy = y;
        const nb = [x - 1 + y * W, x + 1 + y * W, x + (y - 1) * W, x + (y + 1) * W];
        for (const k of nb) {
          if (k >= 0 && k < W * H && mask[k] && !seen[k]) { seen[k] = 1; q.push(k); }
        }
      }
      blobs.push({ n, cx: sx / n / W, cy: sy / n / H, w: (maxx - minx + 1) / W, h: (maxy - miny + 1) / H });
    }
    blobs.sort((a, b) => b.n - a.n);
    const top = blobs.slice(0, 3).map((b) => `n=${((b.n / (W * H)) * 100).toFixed(1)}%@(${b.cx.toFixed(2)},${b.cy.toFixed(2)}) ${b.w.toFixed(2)}x${b.h.toFixed(2)}`);
    console.log(`${f}: ${top.join(" | ")}`);
  }
})();
