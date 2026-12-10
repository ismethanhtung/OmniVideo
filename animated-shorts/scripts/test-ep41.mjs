import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep41");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep41/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep41/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep41/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment + Voice-Only checks
assert.ok(Array.isArray(shots) && shots.length === 24, "ep41 shots.json must be a 24-item top-level array");
for (let i = 0; i < 24; i++) {
  const expectedId = `s${String(i + 1).padStart(2, "0")}`;
  assert.equal(shots[i].id, expectedId, `shots[${i}].id must be ${expectedId}`);
  assert.ok(
    typeof shots[i].text === "string" && shots[i].text.trim().length > 55,
    `shots[${i}].text must be rich literary prose > 55 chars`
  );
}
assert.equal(timing.shots.length, 24, "ep41 timing.json must have 24 shots");
assert.ok(timing.total >= 180, `ep41 total voice duration should be >= 180s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep41 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep41 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep41 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep41 voice.wav must be > 500KB when present");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep41/bed.wav")), "ep41 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep41/mix.wav")), "ep41 must NOT generate BGM mix.wav");

// 2. Engine v3.0 Auteur World-Building Standard (>= 620 total lines & >= 520 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 620, minCodeLines: 520 });
assert.equal(auteurReport.ok, true, `ep41 failed Auteur v3.0 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep41 must NEVER import across ../ep* directories");

// 4. Engine v3.0 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["hedgehog-armor-heart", "preemptive-rejection-shield", "midnight-unarmoring"]) {
  assert.ok(ep.includes(`motif="${motif}"`), `ep41 must use <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep41 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep41 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep41 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 5. Engine v3.0 Multi-Waypoint Camera, Choreography, Locked Carried Props, Zero Hats, Surreal Mindscapes & 14+ v3.0 FACES
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 8, `ep41 must have >= 8 multi-waypoint camera shots, got ${waypointCount}`);
const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 5, `ep41 must use multi-beat choreographPath() across shots, got ${choreoCount}`);
const carriedPropCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedPropCount >= 8, `ep41 must lock carried props via <CarriedProp>, got ${carriedPropCount}`);
assert.ok(ep.includes("CARRY_UPPER."), "ep41 must lock upper-body carry arms via CARRY_UPPER.*");
assert.ok(!/\bhat\s*=/.test(all), "ep41 must have ZERO hat= props (Zero Ugly Hats rule)");

for (const surrealComp of [
  "SurrealMirrorWaterFloor",
  "SurrealClockworkGears",
  "SurrealFloatingFrames",
  "AtmosphericParticles3D",
]) {
  assert.ok(setsOnly.includes(surrealComp), `ep41 sets must weave Engine v3.0 surreal mindscape component ${surrealComp}`);
}

const v3Faces = [
  "cynicalArmor",
  "coldDismissive",
  "bitterSmile",
  "forcedFine",
  "holdingBackTears",
  "hollowExhausted",
  "numbDisconnect",
  "wistfulNostalgia",
  "tenderVulnerability",
  "quietRegret",
  "guardedSideEye",
  "softCatharsis",
  "startledRecognition",
  "lonelyAche",
  "warmConfession",
  "empatheticListen",
  "defensiveSnap",
  "silentSob",
  "bitingLip",
  "sereneAcceptance",
];
const usedV3Faces = v3Faces.filter((fn) => ep.includes(`FACES.${fn}`));
assert.ok(
  usedV3Faces.length >= 14,
  `ep41 must use at least 14 distinct v3.0 FACES, got ${usedV3Faces.length} (${usedV3Faces.join(", ")})`
);

// 6. Style, Geometry, Balanced v2.13.1 Gouache Palette, Anti-Clipping & Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep41 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep41 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("ellipseGeometry"), "ep41 must NEVER use non-existent <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep41 must NEVER use fake <coneGeometry> light triangles");
for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!all.toUpperCase().includes(darkMud), `ep41 must NEVER use pitch-black mud color ${darkMud}`);
}
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep41 outdoor sky planes must use wide 68x24 backdrop");

// Verify strict Anti-Clipping behind-table hero Z coordinates in all seated workbench/desk/table shots (S04, S14, S15, S18, S20)
assert.ok(ep.includes("[-0.08, 0.38, -1.54]"), "S04 hero must sit 12cm behind dais workbench back edge (-1.42)");
assert.ok(ep.includes("[-0.06, 0.10, -1.51]"), "S14 hero must sit 12cm behind attic desk back edge (-1.39)");
assert.ok(ep.includes("pos={[0, 0.10, -1.38]}"), "S15 hero must sit 14cm behind craft bench back edge (-1.24)");
assert.ok(ep.includes("pos={[0.52, 0.10, -1.22]}"), "S18 hero must sit 14cm behind noodle table back edge (-1.08)");
assert.ok(ep.includes("pos={[-0.08, 0.10, -1.50]}"), "S20 hero must sit 13cm behind dawn desk back edge (-1.37)");

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep41 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
const totalCodeLines = auteurReport.results.reduce((s, r) => s + r.codeLines, 0);
console.log(
  `[test-ep41] ALL CHECKS PASSED (21 auteur 3D shots [${totalSetLines} LOC / ${totalCodeLines} code lines across setsAct1..4], ${waypointCount} multi-waypoint cameras, ${choreoCount} choreographPath shots, ${carriedPropCount} locked CarriedProps, ${usedV3Faces.length}/20 v3.0 FACES, 0 hats, 0 table clipping, ${gloomCount}/${stageCount} withGloom)`
);
