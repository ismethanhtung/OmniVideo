import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep43");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep43/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep43/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep43/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment + Voice-Only checks
assert.ok(Array.isArray(shots) && shots.length === 24, "ep43 shots.json must be a 24-item top-level array");
for (let i = 0; i < 24; i++) {
  const expectedId = `s${String(i + 1).padStart(2, "0")}`;
  assert.equal(shots[i].id, expectedId, `shots[${i}].id must be ${expectedId}`);
  assert.ok(
    typeof shots[i].text === "string" && shots[i].text.trim().length > 55,
    `shots[${i}].text must be rich literary prose > 55 chars`
  );
}
assert.equal(timing.shots.length, 24, "ep43 timing.json must have 24 shots");
assert.ok(timing.total >= 180, `ep43 total voice duration should be >= 180s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep43 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep43 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep43 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep43 voice.wav must be > 500KB when present");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep43/bed.wav")), "ep43 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep43/mix.wav")), "ep43 must NOT generate BGM mix.wav");

// 2. Engine v3.0 Auteur World-Building Standard (>= 620 total lines & >= 520 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 620, minCodeLines: 520 });
assert.equal(auteurReport.ok, true, `ep43 failed Auteur v3.0 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep43 must NEVER import across ../ep* directories");

// 4. Engine v3.0 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["storm-shelter-bond", "peacetime-drift-corridor", "relearning-gentle-fire"]) {
  assert.ok(ep.includes(`motif="${motif}"`), `ep43 must use bespoke <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep43 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep43 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep43 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 5. Engine v3.0 Multi-Waypoint Camera, choreographPath, Locked CarriedProp & Zero-Hat Guards
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 8, `ep43 must have >= 8 multi-waypoint continuous camera shots, got ${waypointCount}`);
const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 8, `ep43 must have >= 8 choreographPath() multi-beat character sequences, got ${choreoCount}`);
const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 8, `ep43 must use <CarriedProp> for all hand-carried objects, got ${carriedCount}`);
assert.ok(ep.includes("CARRY_UPPER."), "ep43 must lock carried upper-body arms via CARRY_UPPER.*");
assert.ok(!/\bhat\s*=/.test(all), "ep43 must have ZERO hat= props (Zero Ugly Hats rule)");
assert.ok(setsOnly.includes("<VintageBicycleProp"), "ep43 must use authentic spoked <VintageBicycleProp />");
for (const mindscape of [
  "SurrealMirrorWaterFloor",
  "SurrealClockworkGears",
  "SurrealFloatingFrames",
  "AtmosphericParticles3D",
  "StreetNoodleCartProp",
]) {
  assert.ok(setsOnly.includes(mindscape), `ep43 sets must weave Engine v3.0 ${mindscape}`);
}

// 6. Style, Geometry, Palette, Anti-Clipping & Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep43 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep43 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("ellipseGeometry"), "ep43 must NEVER use non-existent <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep43 must NEVER use fake <coneGeometry> light triangles");
for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!all.toUpperCase().includes(darkMud), `ep43 must NEVER use pitch-dark mud color ${darkMud}`);
}
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep43 outdoor sky planes must use wide 68x24 backdrop");

// Verify strict v2.12 Anti-Clipping seated coordinates across all table shots (S02, S10, S14, S20, S22)
assert.ok(ep.includes("pos={[-1.22, 0.10, -1.05]}"), "S02 Minh must sit >= 14cm outside left dining table end (-1.08)");
assert.ok(ep.includes("pos={[1.22, 0.10, -1.05]}"), "S02 An must sit >= 14cm outside right dining table end (+1.08)");
assert.ok(ep.includes("pos={[-1.38, 0.10, -1.46]}"), "S10 Minh must sit >= 11cm behind left study desk back edge (-1.35)");
assert.ok(ep.includes("pos={[1.38, 0.10, -1.46]}"), "S10 An must sit >= 11cm behind right study desk back edge (-1.35)");
assert.ok(ep.includes("pos={[-0.64, 0.0, -0.96]}"), "S14 Minh must sit >= 20cm outside low attic table left end (-0.44)");
assert.ok(ep.includes("pos={[-0.08, 0.10, -1.36]}"), "S20 Minh must sit >= 12cm behind noodle table back edge (-1.24)");
assert.ok(ep.includes("pos={[-0.80, 0.10, -1.04]}"), "S22 Minh must sit >= 14cm outside terrace bistro table left end (-0.66)");

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep43 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
const totalCodeLines = auteurReport.results.reduce((s, r) => s + r.codeLines, 0);
console.log(
  `[test-ep43] ALL CHECKS PASSED (21 Engine v3.0 3D shots [${totalSetLines} LOC / ${totalCodeLines} code lines across setsAct1..4, ${waypointCount} multi-waypoint cameras, ${choreoCount} choreographPath sequences, ${carriedCount} locked CarriedProps, 0 hats] + 3 living PsychologyConceptPlates, 1.zip@1.2x ${timing.total}s, 0 cross-ep imports, 0 clipping, ${gloomCount}/${stageCount} withGloom)`
);
