import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep47");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep47/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep47/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep47/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");

// 1. Screenplay (>65 chars literary Vietnamese), Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep47 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep47 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep47 shot ${idx} must have id ${expectedId}`);
  assert.ok(
    typeof s.text === "string" && s.text.trim().length > 65,
    `ep47 ${expectedId} text must be > 65 chars of literary Vietnamese (got ${s.text?.trim().length})`
  );
});
assert.equal(timing.shots.length, 24, "ep47 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep47 total timing duration must be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep47 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep47 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep47 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep47 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep47/bed.wav")), "ep47 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep47/mix.wav")), "ep47 must NOT generate BGM mix.wav");

// 2. Engine v3.1 Strict Auteur World-Building Standard (>= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 650, minCodeLines: 530 });
assert.equal(auteurReport.ok, true, `ep47 failed Auteur v3.1 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep47 must NEVER import across ../ep* directories");

// 4. Engine v3.1 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const [idxStr, motif] of [
  ["01", "mimetic-triangle-gaze"],
  ["02", "proximity-balcony-glare"],
  ["03", "own-horizon-window"],
]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`index="${idxStr}"`), `ep47 must pass index="${idxStr}" to <PsychologyConceptPlate>`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep47 must use <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep47 must NEVER paint text labels onto props");
assert.ok(!/vertical-(rl|lr)/i.test(all), "ep47 must NEVER use vertical Vietnamese text");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep47 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep47 should have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Engine v3.1 Multi-Waypoint Camera (>= 9), Multi-Beat Choreography (>= 6), 100% Locked Carried Props (>= 6) & Zero Hats
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 9, `ep47 must have >= 9 multi-waypoint continuous camera shots, got ${waypointCount}`);

const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 6, `ep47 must have >= 6 multi-beat choreographPath() shots, got ${choreoCount}`);

const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 6, `ep47 must use <CarriedProp> on all carried props (>= 6), got ${carriedCount}`);
for (const carryKey of [
  "CARRY_UPPER.rightHandMug",
  "CARRY_UPPER.twoHandsBox",
  "CARRY_UPPER.rightHandUmbrella",
  "CARRY_UPPER.twoHandsTray",
  "CARRY_UPPER.rightHandSuitcase",
  "CARRY_UPPER.hugKeepsakeToChest",
]) {
  assert.ok(ep.includes(carryKey), `ep47 must lock hands using ${carryKey}`);
}

// Strict Zero-Hats Rule (ep41+)
assert.ok(!/\bhat\s*=/.test(all), "ep47 must have ZERO hat= props anywhere (use hair, ponytail, glasses & woven scarf)");

// 6. Surreal Psychological Mindscapes & Hyper-Expressive v3.0 Micro-Acting (>= 15 distinct v3.0 FACES)
for (const v3Asset of [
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
  assert.ok(all.includes(v3Asset), `ep47 must weave v3.0 asset ${v3Asset} into its sets/episode`);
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
  "bitingLip",
  "sereneAcceptance",
];
const usedV3Faces = v3Faces.filter((fn) => ep.includes(`FACES.${fn}`));
assert.ok(
  usedV3Faces.length >= 15,
  `ep47 must use >= 15 distinct v3.0 FACES, got ${usedV3Faces.length} (${usedV3Faces.join(", ")})`
);

// 7. Style, Geometry, Balanced v2.13.1 Gouache Palette & Zero Furniture/Table Body Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep47 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep47 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep47 must NEVER use invalid <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep47 must NEVER render hard-edged <coneGeometry> light triangles");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep47 exterior sets must use 68x24 sky backdrop planes");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep47 must use balanced withGloom(l, 0.92) grade");
assert.ok(ep.includes('const MINH_HEAD = "#EBE4D7"'), "ep47 MINH_HEAD must use warm paper-cream #EBE4D7");
assert.ok(ep.includes('const KHOI_HEAD = "#EFE8DC"'), "ep47 KHOI_HEAD must use warm paper-cream #EFE8DC");

for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!setsOnly.includes(darkMud), `ep47 sets must NEVER use pitch-dark charcoal albedo ${darkMud}`);
}

// Verify twin-desk / woodshop-workbench / street-noodle-table anti-clipping coordinates & pure seated poses
assert.ok(ep.includes("pos={[-1.08, 0.10, -1.38]}"), "ep47 S05 left desk seat (-1.38) must sit 13cm behind desk back edge (-1.25)");
assert.ok(ep.includes("pos={[1.08, 0.10, -1.38]}"), "ep47 S05/S22 right desk seat (-1.38) must sit 13cm behind desk back edge (-1.25)");
assert.ok(ep.includes("pos={[0.0, 0.10, -1.52]}"), "ep47 S10 woodshop workbench seat (-1.52) must sit 13cm behind bench back edge (-1.39)");
assert.ok(ep.includes("pos={[-0.78, 0.10, -0.92]}"), "ep47 S17 noodle table left seat (-0.78) must sit 16cm outside table left edge (-0.62)");
assert.ok(ep.includes("pos={[0.78, 0.10, -0.92]}"), "ep47 S17 noodle table right seat (+0.78) must sit 16cm outside table right edge (+0.62)");

for (const seatedShot of ["const S05:", "const S10:", "const S17:", "const S21:"]) {
  const start = ep.indexOf(seatedShot);
  assert.ok(start > 0, `ep47 must define ${seatedShot}`);
  const end = ep.indexOf("/** Shot", start + 10);
  const block = ep.slice(start, end > start ? end : undefined);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!block.includes(standingPose), `${seatedShot} must NEVER use standing ${standingPose} while seated`);
  }
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep47 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep47] ALL CHECKS PASSED (21 auteur v3.1 3D shots [${totalSetLines} LOC across setsAct1..4], ${waypointCount} cam.waypoints shots, ${choreoCount} choreographPath shots, ${carriedCount} locked CarriedProps, ${usedV3Faces.length} v3.0 FACES, 0 hats, 0 furniture clipping, ${gloomCount}/${stageCount} withGloom)`
);
