import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep36");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep36/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep36/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep36/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const refFx2d = fs.readFileSync(
  path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx"),
  "utf8"
);

// 1. Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots) && shots.length === 24, "ep36 shots.json must be a top-level array of 24 items");
assert.equal(timing.shots.length, 24, "ep36 timing.json must have 24 shots");
assert.ok(timing.total > 165, `ep36 total voice duration should be > 165s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep36 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep36 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep36 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep36 voice.wav must be > 500KB when synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep36/bed.wav")), "ep36 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep36/mix.wav")), "ep36 must NOT generate BGM mix.wav");

// 2. Engine v2.11–v2.12 Auteur Standard (>= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir);
assert.equal(auteurReport.ok, true, `ep36 failed Auteur v2.12 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep36 must NEVER import across ../ep* directories");

// 4. Engine v2.8–v2.12 Bespoke Concept Plates & Pure-Visual Cinema Guards
assert.equal(fx2d, refFx2d, "fx2d.tsx must match skill references/fx2d.tsx byte-for-byte");
for (const motif of ["midnight-tribunal", "replay-projector", "kind-witness"]) {
  assert.ok(ep.includes(`motif="${motif}"`), `ep36 must use bespoke <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep36 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep36 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep36 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 5. Style, Geometry & Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep36 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep36 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep36 must NEVER use <ellipseGeometry>");
const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep36 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
const totalCodeLines = auteurReport.results.reduce((s, r) => s + r.codeLines, 0);
console.log(
  `[test-ep36] ALL CHECKS PASSED (21 auteur 3D shots [${totalSetLines} LOC / ${totalCodeLines} code lines across setsAct1..4] + 3 bespoke PsychologyConceptPlates, 1.zip@1.2x ${timing.total}s, 0 cross-ep imports, 0 indoor potted plants, ${gloomCount}/${stageCount} withGloom)`
);
