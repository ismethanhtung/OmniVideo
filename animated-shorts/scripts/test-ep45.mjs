import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep45");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep45/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep45/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep45/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment + Voice-Only checks
assert.ok(Array.isArray(shots) && shots.length === 24, "ep45 shots.json must be a 24-item top-level array");
for (let i = 0; i < 24; i++) {
  const expectedId = `s${String(i + 1).padStart(2, "0")}`;
  assert.equal(shots[i].id, expectedId, `shots[${i}].id must be ${expectedId}`);
  assert.ok(
    typeof shots[i].text === "string" && shots[i].text.trim().length > 55,
    `shots[${i}].text must be > 55 chars of rich cinematic prose`
  );
}
assert.equal(timing.shots.length, 24, "ep45 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep45 total duration should be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep45 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep45 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep45 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep45 voice.wav must be > 500KB when present");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep45/bed.wav")), "ep45 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep45/mix.wav")), "ep45 must NOT generate BGM mix.wav");

// 2. Engine v3.0 Strict Auteur World-Building Standard (>= 620 total lines & >= 520 substantive code lines per setsAct*.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 620, minCodeLines: 520 });
assert.equal(auteurReport.ok, true, `ep45 failed Auteur v3.0 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep45 must NEVER import across ../ep* directories");

// 4. Engine v3.0 Living Animated Concept Plates (Shots 03, 09, 12) & Pure-Visual Cinema Guards
for (const motif of ["web-of-familiar-masks", "parallel-night-train-seats", "steaming-noodle-confession"]) {
  assert.ok(ep.includes(`motif="${motif}"`), `ep45 must use <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep45 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep45 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep45 must have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Engine v3.0 Multi-Stage Waypoint Camera, Choreography, Hand-Locked Props, Zero Hats & Surreal Mindscapes
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 8, `ep45 must have >= 8 multi-waypoint camera shots, got ${waypointCount}`);
const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 8, `ep45 must have >= 8 choreographPath() multi-beat character sequences, got ${choreoCount}`);
const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 8, `ep45 must lock carried props via <CarriedProp>, got ${carriedCount}`);
assert.ok(ep.includes("CARRY_UPPER.rightHandSuitcase"), "ep45 must use CARRY_UPPER.rightHandSuitcase");
assert.ok(ep.includes("CARRY_UPPER.twoHandsTray"), "ep45 must use CARRY_UPPER.twoHandsTray");
assert.ok(ep.includes("CARRY_UPPER.rightHandMug"), "ep45 must use CARRY_UPPER.rightHandMug");
assert.ok(!/\bhat\s*=/.test(all), "ep45 must have ZERO hat= props anywhere");

for (const v3Asset of [
  "StreetNoodleCartProp",
  "CommuterTrainCar3D",
  "TransitHandStrap",
  "SurrealMirrorWaterFloor",
  "SurrealFloatingFrames",
  "SurrealClockworkGears",
  "AtmosphericParticles3D",
]) {
  assert.ok(setsOnly.includes(v3Asset), `ep45 sets must integrate Engine v3.0 asset ${v3Asset}`);
}

const requiredV3Faces = [
  "forcedFine",
  "hollowExhausted",
  "holdingBackTears",
  "bitterSmile",
  "guardedSideEye",
  "bitingLip",
  "warmConfession",
  "empatheticListen",
  "tenderVulnerability",
  "lonelyAche",
  "wistfulNostalgia",
  "softCatharsis",
  "sereneAcceptance",
  "numbDisconnect",
];
for (const faceName of requiredV3Faces) {
  assert.ok(ep.includes(`FACES.${faceName}`), `ep45 Episode.tsx must showcase v3.0 micro-expression FACES.${faceName}`);
}

// 6. Style, Palette, Geometry & Anti-Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep45 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep45 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("ellipseGeometry"), "ep45 must NEVER use non-existent <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep45 must NEVER use harsh <coneGeometry light cones");
for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!all.toUpperCase().includes(darkMud), `ep45 must NEVER use pitch-dark mud hex ${darkMud}`);
}
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep45 outdoor sky planes must use wide 68x24 backdrop");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep45 must calibrate look grade with withGloom(l, 0.92)");

// Verify v2.12/v3.0 Anti-Clipping behind-table / parallel-bench seated coordinates
assert.ok(ep.includes("pos={[-0.38, 0.08, -0.64]}"), "Noodle stall hero must sit >= 12cm behind folding table back edge (-0.52)");
assert.ok(ep.includes("pos={[0.48, 0.08, -0.64]}"), "Noodle stall stranger must sit parallel >= 12cm behind table back edge (-0.52)");
assert.ok(ep.includes("pos={[-0.38, 0.10, -1.36]}"), "S04 reunion hero must sit >= 14cm behind banquet table back edge (-1.22)");
assert.ok(ep.includes("pos={[0.04, 0.10, -1.49]}"), "S07 bedroom hero must sit >= 12cm behind study desk back edge (-1.37)");
assert.ok(ep.includes("pos={[-0.44, 0.10, -1.02]}"), "S11/S18 train hero must sit cleanly on longitudinal bench facing open aisle");
assert.ok(ep.includes("pos={[-0.28, 0.10, -1.39]}"), "S22 breakfast hero must sit >= 12cm behind courtyard table back edge (-1.27)");

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep45 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
const totalCodeLines = auteurReport.results.reduce((s, r) => s + r.codeLines, 0);
console.log(
  `[test-ep45] ALL CHECKS PASSED (21 v3.0 3D shots [${totalSetLines} LOC / ${totalCodeLines} code lines across setsAct1..4], ${waypointCount} waypoint cams, ${choreoCount} choreo paths, ${carriedCount} locked CarriedProps, 0 hats, 3 living PsychologyConceptPlates, 21/21 withGloom(0.92))`
);
