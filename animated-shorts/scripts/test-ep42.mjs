import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep42");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep42/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep42/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep42/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep42 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep42 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep42 shot ${idx} must have id ${expectedId}`);
  assert.ok(
    typeof s.text === "string" && s.text.trim().length > 55,
    `ep42 ${expectedId} text must be > 55 chars of literary Vietnamese (got ${s.text?.trim().length})`
  );
});
assert.equal(timing.shots.length, 24, "ep42 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep42 total timing duration must be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep42 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep42 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep42 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep42 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep42/bed.wav")), "ep42 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep42/mix.wav")), "ep42 must NOT generate BGM mix.wav");

// 2. Engine v3.0 Strict Auteur World-Building Standard (>= 620 total lines & >= 520 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 620, minCodeLines: 520 });
assert.equal(auteurReport.ok, true, `ep42 failed Auteur v3.0 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep42 must NEVER import across ../ep* directories");

// 4. Engine v3.0 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["diverging-dinner-shadows", "invisible-glass-wall", "packed-inner-suitcase"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep42 must use <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep42 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep42 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep42 should have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Engine v3.0 Multi-Waypoint Camera, Multi-Beat Choreography, 100% Locked Carried Props & Zero Hats
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 8, `ep42 must have >= 8 multi-waypoint continuous camera shots, got ${waypointCount}`);

const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 5, `ep42 must have >= 5 multi-beat choreographPath() shots, got ${choreoCount}`);

const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 6, `ep42 must use <CarriedProp> on all carried props (>= 6), got ${carriedCount}`);
for (const carryKey of [
  "CARRY_UPPER.twoHandsTray",
  "CARRY_UPPER.rightHandMug",
  "CARRY_UPPER.twoHandsBox",
  "CARRY_UPPER.rightHandUmbrella",
  "CARRY_UPPER.rightHandSuitcase",
  "CARRY_UPPER.hugKeepsakeToChest",
]) {
  assert.ok(ep.includes(carryKey), `ep42 must lock hands using ${carryKey}`);
}

// Strict Zero-Hats Rule (ep41+)
assert.ok(!/\bhat\s*=/.test(all), "ep42 must have ZERO hat= props anywhere (use hair, ponytail, glasses & woven scarf)");

// 6. Surreal Psychological Mindscapes & Hyper-Expressive v3.0 Micro-Acting (>= 14 v3.0 FACES)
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
  assert.ok(all.includes(v3Asset), `ep42 must weave v3.0 asset ${v3Asset} into its sets/episode`);
}

const v3Faces = [
  "numbDisconnect",
  "hollowExhausted",
  "forcedFine",
  "bitterSmile",
  "holdingBackTears",
  "bitingLip",
  "quietRegret",
  "lonelyAche",
  "coldDismissive",
  "tenderVulnerability",
  "wistfulNostalgia",
  "silentSob",
  "softCatharsis",
  "sereneAcceptance",
  "startledRecognition",
  "warmConfession",
  "guardedSideEye",
];
const usedV3Faces = v3Faces.filter((fn) => ep.includes(`FACES.${fn}`));
assert.ok(
  usedV3Faces.length >= 14,
  `ep42 must use >= 14 distinct v3.0 FACES, got ${usedV3Faces.length} (${usedV3Faces.join(", ")})`
);

// 7. Style, Geometry, Balanced v2.13.1 Gouache Palette & Zero Furniture/Table Body Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep42 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep42 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep42 must NEVER use invalid <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep42 must NEVER render hard-edged <coneGeometry> light triangles");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep42 exterior sets must use 68x24 sky backdrop planes");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep42 must use balanced withGloom(l, 0.92) grade");
assert.ok(ep.includes('const AN_HEAD = "#EBE4D7"'), "ep42 AN_HEAD must use warm paper-cream #EBE4D7");
assert.ok(ep.includes('const HA_HEAD = "#EFE8DC"'), "ep42 HA_HEAD must use warm paper-cream #EFE8DC");

for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!setsOnly.includes(darkMud), `ep42 sets must NEVER use pitch-dark charcoal albedo ${darkMud}`);
}

// Verify dining/desk/noodle-table anti-clipping coordinates & pure seated poses in all seated blocks
assert.ok(ep.includes("pos={[-1.12, 0.10, -0.82]}"), "ep42 dining table left seat (-1.12) must sit 16cm outside table left edge (-0.96)");
assert.ok(ep.includes("pos={[1.12, 0.10, -0.82]}"), "ep42 dining table right seat (+1.12) must sit 16cm outside table right edge (+0.96)");
assert.ok(ep.includes("pos={[0.92, 0.10, -1.31]}"), "ep42 S14 study desk seat (-1.31) must sit 12cm behind desk back edge (-1.19)");
assert.ok(ep.includes("pos={[-0.68, 0.10, -1.13]}"), "ep42 S20 diner table seat (-1.13) must sit 12cm behind table back edge (-1.01)");

for (const seatedShot of ["const S01:", "const S04:", "const S07:", "const S08:", "const S10:", "const S14:", "const S17:", "const S20:"]) {
  const start = ep.indexOf(seatedShot);
  assert.ok(start > 0, `ep42 must define ${seatedShot}`);
  const end = ep.indexOf("/** Shot", start + 10);
  const block = ep.slice(start, end > start ? end : undefined);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!block.includes(standingPose), `${seatedShot} must NEVER use standing ${standingPose} while seated`);
  }
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep42 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep42] ALL CHECKS PASSED (21 auteur v3.0 3D shots [${totalSetLines} LOC across setsAct1..4], ${waypointCount} cam.waypoints shots, ${choreoCount} choreographPath shots, ${carriedCount} locked CarriedProps, ${usedV3Faces.length} v3.0 FACES, 0 hats, 0 furniture clipping, ${gloomCount}/${stageCount} withGloom)`
);
