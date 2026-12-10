import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep44");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep44/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep44/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep44/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment + Voice-Only checks
assert.ok(Array.isArray(shots) && shots.length === 24, "ep44 shots.json must be a 24-item top-level array");
for (let i = 0; i < 24; i++) {
  const expectedId = `s${String(i + 1).padStart(2, "0")}`;
  assert.equal(shots[i].id, expectedId, `shots[${i}].id must be ${expectedId}`);
  assert.ok(
    typeof shots[i].text === "string" && shots[i].text.trim().length > 55,
    `shots[${i}].text must be rich literary prose > 55 chars (got ${shots[i]?.text?.length})`
  );
}
assert.equal(timing.shots.length, 24, "ep44 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep44 total duration must be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep44 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep44 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep44 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep44 voice.wav must be > 500KB when present");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep44/bed.wav")), "ep44 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep44/mix.wav")), "ep44 must NOT generate BGM mix.wav");

// 2. Engine v3.0 Auteur World-Building Standard (>= 620 total lines & >= 520 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 620, minCodeLines: 520 });
assert.equal(auteurReport.ok, true, `ep44 failed Auteur v3.0 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep44 must NEVER import across ../ep* directories");

// 4. Engine v3.0 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["passing-twilight-trains", "unburied-contact-ghost", "paper-lantern-release"]) {
  assert.ok(ep.includes(`motif="${motif}"`), `ep44 must use living <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep44 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep44 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep44 should have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Style, Palette, Zero-Hat, Anti-Clipping & Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep44 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep44 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("ellipseGeometry"), "ep44 must NEVER use non-existent <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep44 must NEVER use light-triangle <coneGeometry>");
assert.ok(!/\bhat\s*=/.test(all), "ep44 must have ZERO hat= props anywhere");
for (const darkHex of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!all.toUpperCase().includes(darkHex), `ep44 must NEVER use pitch-dark mud hex ${darkHex}`);
}
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep44 outdoor sky planes must use wide 68x24 backdrop");

// 6. Engine v3.0 Multi-Waypoint Camera, ChoreographPath, Locked Props, Surreal Mindscapes & 14+ v3.0 FACES
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 8, `ep44 must have >= 8 multi-waypoint camera shots, got ${waypointCount}`);
const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 8, `ep44 must have >= 8 choreographPath multi-beat shots, got ${choreoCount}`);
const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 8, `ep44 must lock hand-carried props with <CarriedProp>, got ${carriedCount}`);
assert.ok(ep.includes("CARRY_UPPER."), "ep44 must lock upper-body arms via CARRY_UPPER");

for (const v3Asset of [
  "CommuterTrainCar3D",
  "TransitHandStrap",
  "SurrealMirrorWaterFloor",
  "SurrealClockworkGears",
  "SurrealFloatingFrames",
  "AtmosphericParticles3D",
  "VintageBicycleProp",
]) {
  assert.ok(all.includes(v3Asset), `ep44 must utilize Engine v3.0 asset ${v3Asset}`);
}

const v3Faces = [
  "startledRecognition",
  "holdingBackTears",
  "bitterSmile",
  "wistfulNostalgia",
  "lonelyAche",
  "quietRegret",
  "bitingLip",
  "hollowExhausted",
  "forcedFine",
  "numbDisconnect",
  "tenderVulnerability",
  "gentleClosed",
  "softCatharsis",
  "sereneAcceptance",
  "empatheticListen",
  "warmConfession",
];
const usedV3Faces = v3Faces.filter((f) => ep.includes(`FACES.${f}`));
assert.ok(usedV3Faces.length >= 14, `ep44 must use >= 14 v3.0 FACES, got ${usedV3Faces.length}`);

// 7. Strict v2.12 Anti-Clipping behind-table hero Z coordinates & 21/21 withGloom Stages
assert.ok(ep.includes("pos={[0.0, 0.10, -1.38]}"), "S07 hero must sit >= 13cm behind cafe table back edge (-1.25)");
assert.ok(ep.includes("[0.18, 0.10, -1.49]"), "S11 hero must sit >= 12cm behind office desk back edge (-1.37)");
assert.ok(ep.includes("pos={[-1.35, 0.10, -1.49]}"), "S11 coworker must sit >= 12cm behind office desk back edge (-1.37)");
assert.ok(ep.includes("pos={[-0.04, 0.10, -1.44]}"), "S16 hero must sit >= 13cm behind study desk back edge (-1.31)");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep44 must calibrate gloom grade via withGloom(l, 0.92)");

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep44 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
const totalCodeLines = auteurReport.results.reduce((s, r) => s + r.codeLines, 0);
console.log(
  `[test-ep44] ALL CHECKS PASSED (21 Engine v3.0 3D shots [${totalSetLines} LOC / ${totalCodeLines} code lines across setsAct1..4], ${waypointCount} multi-waypoint cameras, ${choreoCount} choreographPath shots, ${usedV3Faces.length} v3.0 FACES, 0 hats, 0 clipping, 3 living PsychologyConceptPlates)`
);
