import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep50");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep50/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep50/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep50/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const decor3d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/decor3d.tsx"), "utf8");

// 1. Screenplay (>65 chars literary Vietnamese per shot), Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep50 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep50 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep50 shot ${idx} must have id ${expectedId}`);
  assert.ok(
    typeof s.text === "string" && s.text.trim().length > 65,
    `ep50 ${expectedId} text must be > 65 chars of literary Vietnamese (got ${s.text?.trim().length})`
  );
  assert.ok(/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(s.text), `ep50 ${expectedId} must have rich Vietnamese diacritics`);
});
assert.equal(timing.shots.length, 24, "ep50 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep50 total timing duration must be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep50 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep50 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep50 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep50 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep50/bed.wav")), "ep50 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep50/mix.wav")), "ep50 must NOT generate BGM mix.wav");

// 2. Engine v3.1 Strict Auteur World-Building Standard (>= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 650, minCodeLines: 530 });
assert.equal(auteurReport.ok, true, `ep50 failed Auteur v3.1 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep50 must NEVER import across ../ep* directories");

// 4. Engine v3.1 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["glass-elevator-unmasking", "magnifying-crown-core", "unguarded-steward-key"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep50 must use <PsychologyConceptPlate motif="${motif}" />`);
}
for (const idxStr of ['index="01"', 'index="02"', 'index="03"']) {
  assert.ok(ep.includes(idxStr), `ep50 PsychologyConceptPlate must declare ${idxStr}`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep50 must NEVER paint text labels onto props");
assert.ok(!all.includes("vertical-rl") && !all.includes("vertical-lr"), "ep50 must NEVER use vertical Vietnamese text");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep50 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep50 should have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Engine v3.1 Multi-Waypoint Camera (>= 9), Multi-Beat Choreography (>= 6), 100% Locked Carried Props (>= 6) & Zero Hats
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 9, `ep50 must have >= 9 multi-waypoint continuous camera shots, got ${waypointCount}`);

const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 6, `ep50 must have >= 6 multi-beat choreographPath() shots, got ${choreoCount}`);

const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 6, `ep50 must use <CarriedProp> on all carried props (>= 6), got ${carriedCount}`);
for (const carryKey of [
  "CARRY_UPPER.twoHandsBox",
  "CARRY_UPPER.twoHandsTray",
  "CARRY_UPPER.rightHandSuitcase",
  "CARRY_UPPER.rightHandMug",
  "CARRY_UPPER.rightHandUmbrella",
  "CARRY_UPPER.rightHandLantern",
  "CARRY_UPPER.hugKeepsakeToChest",
]) {
  assert.ok(ep.includes(carryKey), `ep50 must lock hands using ${carryKey}`);
}

// Strict Zero-Hats Rule (ep41+)
assert.ok(!/\bhat\s*=/.test(all), "ep50 must have ZERO hat= props anywhere (use hair, ponytail, glasses & woven scarf)");

// 6. Engine v3.1 GlassElevatorCar3D, Surreal Psychological Mindscapes & Hyper-Expressive v3.0 Micro-Acting (>= 15 FACES)
assert.ok(decor3d.includes("export const GlassElevatorCar3D"), "decor3d.tsx must export GlassElevatorCar3D");
for (const v31Asset of [
  "GlassElevatorCar3D",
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
  assert.ok(all.includes(v31Asset), `ep50 must weave v3.0/v3.1 asset ${v31Asset} into its sets/episode`);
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
  `ep50 must use >= 15 distinct v3.0 FACES, got ${usedV3Faces.length} (${usedV3Faces.join(", ")})`
);

// 7. Style, Geometry, Balanced v2.13.1 Gouache Palette & Zero Furniture/Boardroom-Table/Desk Body Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep50 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep50 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep50 must NEVER use invalid <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep50 must NEVER render hard-edged <coneGeometry> light triangles");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep50 exterior sets must use 68x24 sky backdrop planes");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep50 must use balanced withGloom(l, 0.92) grade");
assert.ok(ep.includes('const KHAI_HEAD = "#EBE4D7"'), "ep50 KHAI_HEAD must use warm paper-cream #EBE4D7");
assert.ok(ep.includes('const THAO_HEAD = "#EFE8DC"'), "ep50 THAO_HEAD must use warm paper-cream #EFE8DC");

for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!setsOnly.includes(darkMud), `ep50 sets must NEVER use pitch-dark charcoal albedo ${darkMud}`);
}

// Verify boardroom/cubicle/gatehouse/executive-desk anti-clipping coordinates & pure seated poses in all seated blocks
assert.ok(ep.includes("pos={[-1.18, 0.10, -0.82]}"), "ep50 S08 boardroom left seat (-1.18) must sit 16cm outside table left edge (-1.02)");
assert.ok(ep.includes("pos={[1.18, 0.10, -0.82]}"), "ep50 S08 boardroom right seat (+1.18) must sit 16cm outside table right edge (+1.02)");
assert.ok(ep.includes("pos={[-0.38, 0.10, -1.28]}"), "ep50 S08 rear board seat (-1.28) must sit 12cm behind table back edge (-1.16)");
assert.ok(ep.includes("pos={[dx, 0.10, -2.91]}"), "ep50 S11 lower cubicle seat (-2.91) must sit 14cm behind desk back edge (-2.77)");
assert.ok(ep.includes("pos={[-0.55, 0.10, -1.32]}"), "ep50 S16 gatehouse desk seat (-1.32) must sit 12cm behind counter back edge (-1.20)");
assert.ok(ep.includes("pos={[0.0, 0.10, -1.29]}"), "ep50 S18 executive desk seat (-1.29) must sit 12cm behind desk back edge (-1.17)");

for (const seatedShot of ["const S08:", "const S11:", "const S14:", "const S16:", "const S18:"]) {
  const start = ep.indexOf(seatedShot);
  assert.ok(start > 0, `ep50 must define ${seatedShot}`);
  const end = ep.indexOf("/** Shot", start + 10);
  const block = ep.slice(start, end > start ? end : undefined);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!block.includes(standingPose), `${seatedShot} must NEVER use standing ${standingPose} while seated`);
  }
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep50 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep50] ALL CHECKS PASSED (21 auteur v3.1 3D shots [${totalSetLines} LOC across setsAct1..4], ${waypointCount} cam.waypoints shots, ${choreoCount} choreographPath shots, ${carriedCount} locked CarriedProps, ${usedV3Faces.length} v3.0 FACES, 0 hats, 0 furniture clipping, ${gloomCount}/${stageCount} withGloom)`
);
