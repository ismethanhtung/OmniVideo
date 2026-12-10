import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep34");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep34/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep34/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep34/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep34 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep34 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep34 shot ${idx} must have id ${expectedId}`);
  assert.ok(typeof s.text === "string" && s.text.trim().length > 40, `ep34 ${expectedId} text must be substantive`);
});
assert.equal(timing.shots.length, 24, "ep34 timing.json must have 24 shots");
assert.ok(timing.total > 165, `ep34 total voice duration should be > 165s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep34 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep34 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep34 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep34 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep34/bed.wav")), "ep34 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep34/mix.wav")), "ep34 must NOT generate BGM mix.wav");

// 2. Engine v2.11–v2.12 Auteur Standard (>= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir);
assert.equal(auteurReport.ok, true, `ep34 failed Auteur v2.12 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep34 must NEVER import across ../ep* directories");

// 4. Engine v2.8–v2.12 Bespoke Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["choice-labyrinth", "opportunity-shadow", "chosen-garden"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep34 must use bespoke <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep34 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep34 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep34 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 5. Style, Geometry & v2.12 Anti-Clipping Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep34 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep34 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep34 must NEVER use invalid <ellipseGeometry>");
assert.ok(ep.includes("chestGap"), "ep34 must feature chestGap metaphor on rainy overpass (Shot 11)");
assert.ok(!ep.includes("POSES.handsCheeks"), "ep34 must use seated POSES.sitHandsCheeks at desks, never standing POSES.handsCheeks");

// Verify exact v2.12 anti-clipping hero coordinates in seated desk/table shots (S05, S08, S14, S18)
assert.ok(ep.includes("pos={[0.22, 0.10, -1.40]}"), "S05 hero must sit >= 8cm behind study desk back edge (-1.29)");
assert.ok(ep.includes("pos={[-0.58, 0.10, -1.26]}"), "S08 hero must sit >= 8cm behind cafe table back edge (-1.16)");
assert.ok(ep.includes("pos={[0.12, 0.10, -1.36]}"), "S14 hero must sit >= 8cm behind reading table back edge (-1.25)");
assert.ok(ep.includes("pos={[-0.72, 0.10, -0.92]}") && ep.includes("pos={[0.72, 0.10, -0.92]}"), "S18 diners must sit >= 10cm outside table side edges (±0.58)");

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep34 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep34] ALL CHECKS PASSED (21 auteur 3D shots [${totalSetLines} LOC across setsAct1..4] + 3 bespoke PsychologyConceptPlates, 1.zip@1.2x ${timing.total}s, 0 cross-ep imports, 0 furniture clipping, 0 indoor potted plants, ${gloomCount}/${stageCount} withGloom)`
);
