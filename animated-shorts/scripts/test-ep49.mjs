import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep49");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep49/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep49/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep49/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const decor3d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/decor3d.tsx"), "utf8");

// 1. Screenplay (>65 chars literary Vietnamese per shot), Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep49 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep49 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep49 shot ${idx} must have id ${expectedId}`);
  assert.ok(
    typeof s.text === "string" && s.text.trim().length > 65,
    `ep49 ${expectedId} text must be > 65 chars of literary Vietnamese (got ${s.text?.trim().length})`
  );
});
assert.equal(timing.shots.length, 24, "ep49 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep49 total timing duration must be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep49 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep49 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep49 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep49 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep49/bed.wav")), "ep49 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep49/mix.wav")), "ep49 must NOT generate BGM mix.wav");

// 2. Engine v3.1 Strict Auteur World-Building Standard (>= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 650, minCodeLines: 530 });
assert.equal(auteurReport.ok, true, `ep49 failed Auteur v3.1 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep49 must NEVER import across ../ep* directories");

// 4. Engine v3.1 Living Animated Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["marionette-office-theater", "exhaustion-status-badge", "unplugged-clock-exit"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep49 must use <PsychologyConceptPlate motif="${motif}" />`);
}
for (const idxTag of ['index="01"', 'index="02"', 'index="03"']) {
  assert.ok(ep.includes(idxTag), `ep49 <PsychologyConceptPlate> must use ${idxTag}`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep49 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep49 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep49 should have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Engine v3.1 Multi-Waypoint Camera (>= 9), Multi-Beat Choreography (>= 6), 100% Locked Carried Props (>= 6) & Zero Hats
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 9, `ep49 must have >= 9 multi-waypoint continuous camera shots, got ${waypointCount}`);

const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 6, `ep49 must have >= 6 multi-beat choreographPath() shots, got ${choreoCount}`);

const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 6, `ep49 must use <CarriedProp> on all carried props (>= 6), got ${carriedCount}`);
for (const carryKey of [
  "CARRY_UPPER.rightHandMug",
  "CARRY_UPPER.rightHandSuitcase",
  "CARRY_UPPER.twoHandsTray",
  "CARRY_UPPER.twoHandsBox",
  "CARRY_UPPER.rightHandUmbrella",
  "CARRY_UPPER.hugKeepsakeToChest",
]) {
  assert.ok(ep.includes(carryKey), `ep49 must lock hands using ${carryKey}`);
}

// Strict Zero-Hats Rule (ep41+)
assert.ok(!/\bhat\s*=/.test(all), "ep49 must have ZERO hat= props anywhere (use hair, ponytail, bowtie, glasses & woven scarf)");

// 6. Surreal Psychological Mindscapes (`MarionetteStrings3D` + `cutProgress`) & Hyper-Expressive v3.0 Micro-Acting (>= 15 v3.0 FACES)
assert.ok(decor3d.includes("export const MarionetteStrings3D"), "decor3d.tsx must export MarionetteStrings3D");
assert.ok(setsOnly.includes("<MarionetteStrings3D"), "ep49 sets must weave <MarionetteStrings3D> into surreal mindscapes");
assert.ok(all.includes("cutProgress={cutProgress}"), "ep49 must animate MarionetteStrings3D cutProgress 0->1 during catharsis");

for (const v3Asset of [
  "MarionetteStrings3D",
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
  assert.ok(all.includes(v3Asset), `ep49 must weave v3.1 asset ${v3Asset} into its sets/episode`);
}

const v3Faces = [
  "guardedSideEye",
  "forcedFine",
  "cynicalArmor",
  "hollowExhausted",
  "numbDisconnect",
  "coldDismissive",
  "bitterSmile",
  "quietRegret",
  "holdingBackTears",
  "bitingLip",
  "lonelyAche",
  "wistfulNostalgia",
  "startledRecognition",
  "tenderVulnerability",
  "softCatharsis",
  "sereneAcceptance",
  "warmConfession",
  "empatheticListen",
  "defensiveSnap",
];
const usedV3Faces = v3Faces.filter((fn) => ep.includes(`FACES.${fn}`));
assert.ok(
  usedV3Faces.length >= 15,
  `ep49 must use >= 15 distinct v3.0 FACES, got ${usedV3Faces.length} (${usedV3Faces.join(", ")})`
);

// 7. Style, Geometry, Balanced v2.13.1 Gouache Palette & Zero Furniture/Desk/Cubicle Body Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep49 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep49 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep49 must NEVER use invalid <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep49 must NEVER render hard-edged <coneGeometry> light triangles");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep49 exterior sets must use 68x24 sky backdrop planes");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep49 must use balanced withGloom(l, 0.92) grade");
assert.ok(ep.includes('const MINH_HEAD = "#EBE4D7"'), "ep49 MINH_HEAD must use warm paper-cream #EBE4D7");
assert.ok(ep.includes('const LINH_HEAD = "#EFE8DC"'), "ep49 LINH_HEAD must use warm paper-cream #EFE8DC");

for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!setsOnly.includes(darkMud), `ep49 sets must NEVER use pitch-dark charcoal albedo ${darkMud}`);
}

// Verify office desk, boardroom table, bedroom desk & noodle-table anti-clipping coordinates (13-18cm clear!)
assert.ok(ep.includes("pos={[0.0, 0.10, -1.48]}"), "ep49 S01 hero desk seat (-1.48) must sit 13cm behind desk back edge (-1.35)");
assert.ok(ep.includes("pos={[-0.96, 0.10, -1.34]}"), "ep49 S02 left workstation seat (-1.34) must sit 13cm behind desk back edge (-1.21)");
assert.ok(ep.includes("pos={[0.96, 0.10, -1.34]}"), "ep49 S02 right workstation seat (-1.34) must sit 13cm behind desk back edge (-1.21)");
assert.ok(ep.includes("pos={[0.0, 0.18, -1.34]}"), "ep49 S04 marionette stage seat (-1.34) must sit 13cm behind desk back edge (-1.21)");
assert.ok(ep.includes("pos={[1.36, 0.10, -1.34]}"), "ep49 S07 cubicle seat (-1.34) must sit 13cm behind desk back edge (-1.21)");
assert.ok(ep.includes("pos={[-1.42, 0.10, -1.18]}"), "ep49 S11 boardroom left end seat (-1.42) must sit 18cm outside table left edge (-1.24)");
assert.ok(ep.includes("pos={[0.86, 0.10, -1.34]}"), "ep49 S14 bedroom desk seat (-1.34) must sit 13cm behind desk back edge (-1.21)");
assert.ok(ep.includes("pos={[1.68, 0.10, -1.64]}"), "ep49 S19 office right desk seat (-1.64) must sit 13cm behind desk back edge (-1.51)");
assert.ok(ep.includes("pos={[-0.68, 0.10, -1.15]}"), "ep49 S21 noodle table seat (-1.15) must sit 13cm behind table back edge (-1.02)");

for (const seatedShot of ["const S01:", "const S02:", "const S04:", "const S07:", "const S14:", "const S16:", "const S21:"]) {
  const start = ep.indexOf(seatedShot);
  assert.ok(start > 0, `ep49 must define ${seatedShot}`);
  const end = ep.indexOf("/** Shot", start + 10);
  const block = ep.slice(start, end > start ? end : undefined);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!block.includes(standingPose), `${seatedShot} must NEVER use standing ${standingPose} while seated`);
  }
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep49 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep49] ALL CHECKS PASSED (21 auteur v3.1 3D shots [${totalSetLines} LOC across setsAct1..4], ${waypointCount} cam.waypoints shots, ${choreoCount} choreographPath shots, ${carriedCount} locked CarriedProps, ${usedV3Faces.length} v3.0 FACES, 0 hats, 0 furniture clipping, ${gloomCount}/${stageCount} withGloom)`
);
