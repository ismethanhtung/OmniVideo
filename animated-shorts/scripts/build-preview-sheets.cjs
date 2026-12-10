#!/usr/bin/env node
// Fast 12-Scenes-Per-Sheet Preview Contact Sheet Builder for Animated Shorts.
// Usage: node scripts/build-preview-sheets.cjs <epId>
// Outputs: episodes/<epId>/stills/preview_sheet_1.png, preview_sheet_2.png, ... (up to 12 shots per image).

const fs = require("node:fs");
const path = require("node:path");

const animatedShortsDir = path.resolve(__dirname, "..");
const repoRoot = path.resolve(animatedShortsDir, "..");

function loadSharp() {
  const candidates = [
    path.join(repoRoot, "node_modules", "sharp"),
    path.join(animatedShortsDir, "node_modules", "sharp"),
    "sharp",
  ];
  for (const c of candidates) {
    try {
      return require(c);
    } catch {
      // try next
    }
  }
  throw new Error("sharp package not found.");
}

function findStillForIndex(stillsDir, zeroIdx, shotId) {
  const oneIdx = Number.isInteger(shotId) && shotId > 0 ? shotId : zeroIdx + 1;
  const candidates = [
    path.join(stillsDir, `s${String(oneIdx).padStart(2, "0")}.png`),
    path.join(stillsDir, `s${oneIdx}.png`),
    path.join(stillsDir, `element-${String(zeroIdx).padStart(2, "0")}.png`),
    path.join(stillsDir, `element-${String(zeroIdx).padStart(3, "0")}.png`),
    path.join(stillsDir, `element-${zeroIdx}.png`),
  ].filter((p) => fs.existsSync(p));
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return candidates[0];
}

async function main() {
  const epId = process.argv[2];
  if (!epId || !/^[a-zA-Z0-9_-]+$/.test(epId)) {
    throw new Error("Usage: node scripts/build-preview-sheets.cjs <epId>");
  }

  const sharp = loadSharp();
  const epDir = path.join(animatedShortsDir, "episodes", epId);
  const stillsDir = path.join(epDir, "stills");
  if (!fs.existsSync(stillsDir)) {
    throw new Error(`Stills directory not found: ${stillsDir}`);
  }

  const shotsPath = path.join(epDir, "shots.json");
  const rawShots = fs.existsSync(shotsPath)
    ? JSON.parse(fs.readFileSync(shotsPath, "utf8"))
    : [];

  const items = [];
  if (Array.isArray(rawShots) && rawShots.length > 0) {
    rawShots.forEach((s, idx) => {
      const numericId =
        typeof s.id === "number"
          ? s.id
          : Number.parseInt(String(s.id || "").replace(/\D+/g, ""), 10) || idx + 1;
      const file = findStillForIndex(stillsDir, idx, numericId);
      if (file) {
        // Always sync canonical sNN.png from the freshest rendered still
        const canonical = path.join(stillsDir, `s${String(numericId).padStart(2, "0")}.png`);
        if (path.resolve(file) !== path.resolve(canonical)) {
          fs.copyFileSync(file, canonical);
        }
        items.push({ labelNum: numericId, file: canonical });
      }
    });
  } else {
    const pngs = fs
      .readdirSync(stillsDir)
      .filter((f) => /^(?:s\d+|element-\d+)\.png$/i.test(f))
      .sort((a, b) => {
        const na = Number.parseInt(a.match(/(\d+)/)?.[1] || "0", 10);
        const nb = Number.parseInt(b.match(/(\d+)/)?.[1] || "0", 10);
        return na - nb;
      });
    pngs.forEach((f, idx) => {
      items.push({ labelNum: idx + 1, file: path.join(stillsDir, f) });
    });
  }

  if (items.length === 0) {
    throw new Error(`No still PNGs found in ${stillsDir}`);
  }

  const firstMeta = await sharp(items[0].file).metadata();
  const isPortrait = (firstMeta.height || 720) > (firstMeta.width || 1280);
  const tileW = isPortrait ? 270 : 480;
  const tileH = isPortrait ? 480 : 270;
  const cols = isPortrait ? 4 : 3;
  const perSheet = 12;

  // Clean old preview_sheet_*.png first
  for (const existing of fs.readdirSync(stillsDir)) {
    if (/^preview_sheet_\d+\.png$/i.test(existing)) {
      fs.rmSync(path.join(stillsDir, existing), { force: true });
    }
  }

  const totalSheets = Math.ceil(items.length / perSheet);
  const writtenSheets = [];

  for (let sheetIdx = 0; sheetIdx < totalSheets; sheetIdx++) {
    const chunk = items.slice(sheetIdx * perSheet, (sheetIdx + 1) * perSheet);
    const rows = Math.max(1, Math.ceil(chunk.length / cols));
    const headerH = 40;
    const width = cols * tileW;
    const height = headerH + rows * tileH;
    const firstNum = chunk[0].labelNum;
    const lastNum = chunk[chunk.length - 1].labelNum;

    const headerSvg = Buffer.from(
      `<svg width="${width}" height="${headerH}">
        <rect width="${width}" height="${headerH}" fill="#0c0e14"/>
        <text x="16" y="26" font-family="-apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="16" font-weight="700" fill="#f3efe6">${epId.toUpperCase()} · PREVIEW TỔNG HỢP (${sheetIdx + 1}/${totalSheets}) — CẢNH ${String(firstNum).padStart(2, "0")} ĐẾN ${String(lastNum).padStart(2, "0")}</text>
      </svg>`,
    );

    const composites = [{ input: headerSvg, left: 0, top: 0 }];

    for (let i = 0; i < chunk.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = col * tileW;
      const y = headerH + row * tileH;

      const resizedBuf = await sharp(chunk[i].file)
        .resize(tileW, tileH, { fit: "cover" })
        .png()
        .toBuffer();
      composites.push({ input: resizedBuf, left: x, top: y });

      const badgeSvg = Buffer.from(
        `<svg width="92" height="26">
          <rect width="92" height="26" rx="4" fill="rgba(10,12,18,0.82)" stroke="rgba(255,216,107,0.45)" stroke-width="1"/>
          <text x="9" y="18" font-family="monospace" font-size="14" font-weight="700" fill="#ffd86b">Cảnh ${String(chunk[i].labelNum).padStart(2, "0")}</text>
        </svg>`,
      );
      composites.push({ input: badgeSvg, left: x + 8, top: y + 8 });
    }

    const sheetName = `preview_sheet_${sheetIdx + 1}.png`;
    const outPath = path.join(stillsDir, sheetName);
    await sharp({
      create: {
        width,
        height,
        channels: 3,
        background: { r: 10, g: 12, b: 16 },
      },
    })
      .composite(composites)
      .png()
      .toFile(outPath);

    writtenSheets.push(sheetName);
  }

  console.log(
    JSON.stringify({
      ok: true,
      epId,
      sheetCount: writtenSheets.length,
      sheets: writtenSheets,
      shotCount: items.length,
    }),
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
