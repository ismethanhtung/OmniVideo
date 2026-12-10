#!/usr/bin/env node
/**
 * Verifies the v2.11 Auteur World-Building Standard on an episode (`ep30+`):
 * - Every `setsAct1.tsx` .. `setsAct4.tsx` file exists
 * - Total line count >= 600 lines per file
 * - Non-empty, non-comment substantive code lines >= 500 per file (prevents padding with comments/blanks)
 * - Zero `../ep*` cross-episode imports & zero indoor `<LushPottedPlant`
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function analyzeSetFileSource(source, fileName = "setsAct.tsx", minTotalLines = 600, minCodeLines = 500) {
  const lines = source.split(/\r?\n/);
  const totalLines = lines.length;
  let inBlockComment = false;
  let codeLines = 0;

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (inBlockComment) {
      if (trimmed.includes("*/")) {
        inBlockComment = false;
      }
      continue;
    }
    if (trimmed.startsWith("/*")) {
      if (!trimmed.includes("*/")) {
        inBlockComment = true;
      }
      continue;
    }
    if (trimmed.startsWith("//") || trimmed.startsWith("*")) continue;
    codeLines += 1;
  }

  const errors = [];
  if (totalLines < minTotalLines) {
    errors.push(`${fileName}: ${totalLines} total lines < required ${minTotalLines}`);
  }
  if (codeLines < minCodeLines) {
    errors.push(`${fileName}: ${codeLines} substantive code lines < required ${minCodeLines} (no blank/comment padding allowed)`);
  }
  if (/from\s+["']\.\.\/ep\d+/m.test(source)) {
    errors.push(`${fileName}: forbidden cross-episode import '../ep*' detected`);
  }
  if (source.includes("<LushPottedPlant")) {
    errors.push(`${fileName}: forbidden indoor <LushPottedPlant> detected`);
  }

  return { ok: errors.length === 0, fileName, totalLines, codeLines, errors };
}

export function verifyEpisodeAuteurStandard(epDir, opts = {}) {
  const minTotalLines = opts.minTotalLines ?? 600;
  const minCodeLines = opts.minCodeLines ?? 500;
  const actFiles = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"];
  const results = [];
  const errors = [];

  for (const actFile of actFiles) {
    const fullPath = path.join(epDir, actFile);
    if (!fs.existsSync(fullPath)) {
      errors.push(`${actFile}: missing at ${fullPath}`);
      continue;
    }
    const src = fs.readFileSync(fullPath, "utf8");
    const report = analyzeSetFileSource(src, actFile, minTotalLines, minCodeLines);
    results.push(report);
    errors.push(...report.errors);
  }

  return { ok: errors.length === 0, results, errors };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const epId = process.argv[2];
  if (!epId) {
    console.error("Usage: node animated-shorts/scripts/verify-auteur-standard.mjs <epId>");
    process.exit(1);
  }
  const epDir = path.resolve(__dirname, "..", "src", epId);
  const res = verifyEpisodeAuteurStandard(epDir);
  if (!res.ok) {
    console.error(`[verify-auteur-standard] FAILED for ${epId}:\n- ${res.errors.join("\n- ")}`);
    process.exit(1);
  }
  const summary = res.results.map((r) => `${r.fileName}=${r.totalLines}L (${r.codeLines} code)`).join(", ");
  console.log(`[verify-auteur-standard] OK for ${epId}: ${summary}`);
}
