import assert from "node:assert/strict";
import { analyzeSetFileSource } from "./verify-auteur-standard.mjs";

// 1. Happy path: >= 600 total lines and >= 500 substantive code lines passes cleanly
const validLines = Array.from(
  { length: 620 },
  (_, idx) => `  <Box key={${idx}} pos={[0, ${(idx * 0.01).toFixed(2)}, 0]} size={[0.2, 0.1, 0.2]} color="#5A524C" />`
).join("\n");
const validReport = analyzeSetFileSource(validLines, "setsAct1.tsx");
assert.equal(validReport.ok, true, `Expected valid 620-line set file to pass, got: ${validReport.errors.join("; ")}`);
assert.equal(validReport.totalLines, 620);
assert.equal(validReport.codeLines, 620);

// 2. Failure case: < 600 lines is rejected
const shortLines = Array.from({ length: 420 }, (_, idx) => `const x${idx} = ${idx};`).join("\n");
const shortReport = analyzeSetFileSource(shortLines, "setsAct1.tsx");
assert.equal(shortReport.ok, false);
assert.ok(shortReport.errors.some((e) => e.includes("< required 600")));

// 3. Failure case: >= 600 lines padded with comments/blanks (< 500 substantive code lines) is rejected
const paddedLines = [
  ...Array.from({ length: 250 }, (_, idx) => `const prop${idx} = ${idx};`),
  ...Array.from({ length: 400 }, () => "// padding comment that adds zero 3D detail"),
].join("\n");
const paddedReport = analyzeSetFileSource(paddedLines, "setsAct2.tsx");
assert.equal(paddedReport.ok, false);
assert.ok(paddedReport.errors.some((e) => e.includes("no blank/comment padding allowed")));

// 4. Failure case: cross-episode import or LushPottedPlant is rejected even if >= 600 lines
const crossImportLines = `import { Foo } from "../ep29/setsAct1";\n${validLines}`;
const crossReport = analyzeSetFileSource(crossImportLines, "setsAct3.tsx");
assert.equal(crossReport.ok, false);
assert.ok(crossReport.errors.some((e) => e.includes("forbidden cross-episode import")));

console.log("[verify-auteur-standard.test] ALL 4 ASSERTIONS PASSED");
