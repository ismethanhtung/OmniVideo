import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep46");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep46/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep46/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep46/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const decor3d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/decor3d.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep46 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep46 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep46 shot ${idx} must have id ${expectedId}`);
  assert.ok(
    typeof s.text === "string" && s.text.trim().length > 65,
    `ep46 ${expectedId} text must be > 65 chars of literary Vietnamese (got ${s.text?.trim().length})`
  );
});
assert.equal(timing.shots.length, 24, "ep46 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep46 total timing duration must be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep46 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep46 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep46 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep46 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep46/bed.wav")), "ep46 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep46/mix.wav")), "ep46 must NOT generate BGM mix.wav");

// 2. Engine v3.1 Strict Auteur World-Building Standard (>= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 650, minCodeLines: 530 });
assert.equal(auteurReport.ok, true, `ep46 failed Auteur v3.1 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep46 must NEVER import across ../ep* directories");

// 4. Engine v3.1 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["gyges-invisible-ring", "panopticon-dark-switch", "inner-compass-lantern"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep46 must use <PsychologyConceptPlate motif="${motif}" />`);
}
for (const idxStr of ['index="01"', 'index="02"', 'index="03"']) {
  assert.ok(ep.includes(idxStr), `ep46 must pass ${idxStr} to <PsychologyConceptPlate>`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep46 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep46 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep46 should have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Engine v3.1 Multi-Waypoint Camera, Multi-Beat Choreography, 100% Locked Carried Props & Zero Hats
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 9, `ep46 must have >= 9 multi-waypoint continuous camera shots, got ${waypointCount}`);

const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 6, `ep46 must have >= 6 multi-beat choreographPath() shots, got ${choreoCount}`);

const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 6, `ep46 must use <CarriedProp> on all carried props (>= 6), got ${carriedCount}`);
for (const carryKey of [
  "CARRY_UPPER.rightHandSuitcase",
  "CARRY_UPPER.rightHandMug",
  "CARRY_UPPER.rightHandUmbrella",
  "CARRY_UPPER.twoHandsBox",
  "CARRY_UPPER.rightHandLantern",
  "CARRY_UPPER.hugKeepsakeToChest",
  "CARRY_UPPER.twoHandsTray",
]) {
  assert.ok(ep.includes(`${carryKey}.arms`), `ep46 must lock hands using ${carryKey}.arms`);
  assert.ok(ep.includes(`${carryKey}.anchor`), `ep46 must anchor CarriedProp using ${carryKey}.anchor`);
}

// Strict Zero-Hats Rule (ep41+)
assert.ok(!/\bhat\s*=/.test(all), "ep46 must have ZERO hat= props anywhere (use hair, glasses & woven scarf)");

// 6. Engine v3.1 SurveillanceCameraProp, Surreal Mindscapes & Hyper-Expressive v3.0 Micro-Acting (>= 15 v3.0 FACES)
assert.ok(decor3d.includes("SurveillanceCameraProp"), "decor3d.tsx must export SurveillanceCameraProp");
for (const v3Asset of [
  "SurveillanceCameraProp",
  "AtmosphericParticles3D",
  "SurrealMirrorWaterFloor",
  "SurrealClockworkGears",
  "SurrealFloatingFrames",
  "SuitcaseProp",
  "CommuterTrainCar3D",
  "StreetNoodleCartProp",
  "VintageBicycleProp",
  "DomeUmbrellaProp",
]) {
  assert.ok(all.includes(v3Asset), `ep46 must weave v3.0/v3.1 asset ${v3Asset} into its sets/episode`);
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
  "bitingLip",
  "sereneAcceptance",
];
const usedV3Faces = v3Faces.filter((fn) => ep.includes(`FACES.${fn}`));
assert.ok(
  usedV3Faces.length >= 15,
  `ep46 must use >= 15 distinct v3.0 FACES, got ${usedV3Faces.length} (${usedV3Faces.join(", ")})`
);

// 7. Style, Geometry, Balanced v2.13.1 Gouache Palette & Zero Furniture/Table Body Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep46 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep46 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep46 must NEVER use invalid <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep46 must NEVER render hard-edged <coneGeometry> light triangles");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep46 exterior sets must use 68x24 sky backdrop planes");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep46 must use balanced withGloom(l, 0.92) grade");
assert.ok(ep.includes('const KHAI_HEAD = "#EBE4D7"'), "ep46 KHAI_HEAD must use warm paper-cream #EBE4D7");
assert.ok(ep.includes('const ELDER_HEAD = "#EFE8DC"'), "ep46 ELDER_HEAD must use warm paper-cream #EFE8DC");

for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!setsOnly.includes(darkMud), `ep46 sets must NEVER use pitch-dark charcoal albedo ${darkMud}`);
}

// Verify vitrine/workbench/desk/noodle-table anti-clipping coordinates & pure seated poses in all seated blocks
assert.ok(ep.includes("pos={[0.0, 0.10, -1.24]}"), "ep46 S04 vitrine seat (-1.24) must sit 13cm behind vitrine back edge (-1.11)");
assert.ok(ep.includes("pos={[-0.36, 0.10, -1.38]}"), "ep46 S15 grandfather workbench seat (-1.38) must sit 13cm behind back edge (-1.25)");
assert.ok(ep.includes("pos={[0.42, 0.08, -1.38]}"), "ep46 S15 young Khải workbench seat (-1.38) must sit 13cm behind back edge (-1.25)");
assert.ok(ep.includes("pos={[0.18, 0.10, -1.34]}"), "ep46 S16 study desk seat (-1.34) must sit 13cm behind desk back edge (-1.21)");
assert.ok(ep.includes("pos={[-0.86, 0.10, -1.18]}"), "ep46 S20 diner table left seat (-1.18) must sit 13cm behind table back edge (-1.05)");
assert.ok(ep.includes("pos={[-0.24, 0.10, -1.18]}"), "ep46 S20 diner table right seat (-1.18) must sit 13cm behind table back edge (-1.05)");

for (const seatedShot of ["const S04:", "const S15:", "const S16:", "const S20:"]) {
  const start = ep.indexOf(seatedShot);
  assert.ok(start > 0, `ep46 must define ${seatedShot}`);
  const end = ep.indexOf("/** Shot", start + 10);
  const block = ep.slice(start, end > start ? end : undefined);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!block.includes(standingPose), `${seatedShot} must NEVER use standing ${standingPose} while seated`);
  }
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep46 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep46] ALL CHECKS PASSED (21 auteur v3.1 3D shots [${totalSetLines} LOC across setsAct1..4], ${waypointCount} cam.waypoints shots, ${choreoCount} choreographPath shots, ${carriedCount} locked CarriedProps, ${usedV3Faces.length} v3.0 FACES, 0 hats, 0 furniture clipping, ${gloomCount}/${stageCount} withGloom)`
);
