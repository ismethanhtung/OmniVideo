import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep52");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep52/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep52/timing.json"), "utf8"));
const story = fs.readFileSync(path.join(root, "animated-shorts/episodes/ep52/story.md"), "utf8");
const upload = fs.readFileSync(path.join(root, "animated-shorts/episodes/ep52/upload.md"), "utf8");
const wav = path.join(root, "animated-shorts/public/ep52/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const decor3d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/decor3d.tsx"), "utf8");

// 1. Screenplay, Story/Upload docs & Voice Lab exact alignment + Voice-Only checks
assert.ok(story.includes("Abraham Wald") && story.includes("Survivorship Bias"), "ep52 story.md must document Abraham Wald & Survivorship Bias");
assert.ok(upload.includes("ep52") && upload.includes("#survivorshipbias"), "ep52 upload.md must include ep52 publishing metadata");
assert.ok(Array.isArray(shots), "ep52 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep52 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep52 shot ${idx} must have id ${expectedId}`);
  assert.ok(
    typeof s.text === "string" && s.text.trim().length > 65,
    `ep52 ${expectedId} text must be > 65 chars of literary Vietnamese (got ${s.text?.trim().length})`
  );
});
assert.equal(timing.shots.length, 24, "ep52 timing.json must have 24 shots");
assert.equal(timing.total, 180.0, `ep52 total timing duration must be 180.0s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep52 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep52 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep52 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep52 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep52/bed.wav")), "ep52 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep52/mix.wav")), "ep52 must NOT generate BGM mix.wav");

// 2. Engine v3.1 Strict Auteur World-Building Standard (>= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir, { minTotalLines: 650, minCodeLines: 530 });
assert.equal(auteurReport.ok, true, `ep52 failed Auteur v3.1 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep52 must NEVER import across ../ep* directories");

// 4. Engine v3.1 Living Animated Concept Plates (Shots 03, 09, 12) & Pure-Visual Cinema Guards
for (const [idxStr, motif] of [
  ["01", "wald-red-bullet-plane"],
  ["02", "glass-floor-graveyard"],
  ["03", "map-of-silent-wrecks"],
]) {
  assert.ok(ep.includes(`index="${idxStr}"`), `ep52 must declare PsychologyConceptPlate index="${idxStr}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep52 must use <PsychologyConceptPlate motif="${motif}" />`);
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep52 must NEVER paint text labels onto props");
assert.ok(!all.includes("vertical-rl") && !all.includes("vertical-lr"), "ep52 must NEVER use vertical Vietnamese text");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep52 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep52 must have exactly 3 terminology plates (Shots 03, 09, 12), got ${plateCount}`);

// 5. Engine v3.1 Multi-Waypoint Camera (>= 9), Multi-Beat Choreography (>= 6), 100% Locked Carried Props (>= 6) & Zero Hats
const waypointCount = (ep.match(/waypoints:\s*\[/g) || []).length;
assert.ok(waypointCount >= 9, `ep52 must have >= 9 multi-waypoint continuous camera shots, got ${waypointCount}`);

const choreoCount = (ep.match(/choreographPath\(/g) || []).length;
assert.ok(choreoCount >= 6, `ep52 must have >= 6 multi-beat choreographPath() shots, got ${choreoCount}`);

const carriedCount = (ep.match(/<CarriedProp[\s\n]/g) || []).length;
assert.ok(carriedCount >= 6, `ep52 must use <CarriedProp> on all carried props (>= 6), got ${carriedCount}`);
for (const carryKey of [
  "CARRY_UPPER.rightHandUmbrella",
  "CARRY_UPPER.twoHandsTray",
  "CARRY_UPPER.rightHandLantern",
  "CARRY_UPPER.twoHandsBox",
  "CARRY_UPPER.rightHandSuitcase",
  "CARRY_UPPER.rightHandMug",
  "CARRY_UPPER.hugKeepsakeToChest",
]) {
  assert.ok(ep.includes(carryKey), `ep52 must lock hands using ${carryKey}`);
}

// Strict Zero-Hats Rule
assert.ok(!/\bhat\s*=/.test(all), "ep52 must have ZERO hat= props anywhere (use hair, ponytail, glasses, bowtie & woven scarf)");

// 6. Signature Ep52 1943 Bomber Props, Surreal Mindscapes & Hyper-Expressive v3.0 Micro-Acting (>= 15 v3.0 FACES)
assert.ok(setsOnly.includes("VintageBomberModel3D"), "ep52 sets must integrate VintageBomberModel3D");
assert.ok(setsOnly.includes("showRedHits={true}"), "ep52 1943 hangar must render VintageBomberModel3D with showRedHits={true}");
assert.ok(setsOnly.includes("brokenWing={true}"), "ep52 graveyard vault/marsh must render VintageBomberModel3D with brokenWing={true}");
assert.ok(decor3d.includes("export const VintageBomberModel3D"), "decor3d.tsx must export VintageBomberModel3D");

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
  assert.ok(all.includes(v3Asset), `ep52 must weave v3.0/v3.1 asset ${v3Asset} into its sets/episode`);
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
  `ep52 must use >= 15 distinct v3.0 FACES, got ${usedV3Faces.length} (${usedV3Faces.join(", ")})`
);

// 7. Style, Geometry, Balanced v2.13.1 Gouache Palette & Zero Furniture/Drafting-Table Body Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep52 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep52 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("ellipseGeometry"), "ep52 must NEVER use invalid <ellipseGeometry>");
assert.ok(!all.includes("<coneGeometry"), "ep52 must NEVER render hard-edged <coneGeometry> light triangles");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep52 exterior sets must use 68x24 sky backdrop planes");
assert.ok(ep.includes("withGloom(l, 0.92)"), "ep52 must use balanced withGloom(l, 0.92) grade");
assert.ok(ep.includes('const MINH_HEAD = "#EBE4D7"'), "ep52 MINH_HEAD must use warm paper-cream #EBE4D7");
assert.ok(ep.includes('const WALD_HEAD = "#EFE8DC"'), "ep52 WALD_HEAD must use warm paper-cream #EFE8DC");

for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!all.toUpperCase().includes(darkMud), `ep52 sets must NEVER use pitch-dark charcoal albedo ${darkMud}`);
}

// Verify drafting-table / studio-desk / train-bench / workbench / noodle-table anti-clipping coordinates & pure seated poses
assert.ok(ep.includes("pos={[-0.24, 0.10, -1.38]}"), "ep52 S04 Wald drafting seat (-1.38) must sit 12cm behind table back edge (-1.26)");
assert.ok(ep.includes("pos={[0.0, 0.10, -1.49]}"), "ep52 S06 studio desk seat (-1.49) must sit 12cm behind desk back edge (-1.37)");
assert.ok(ep.includes("pos={[-0.32, 0.10, -1.02]}"), "ep52 S15 train longitudinal seat must sit cleanly facing open aisle");
assert.ok(ep.includes("pos={[0.0, 0.10, -1.42]}"), "ep52 S17 workbench seat (-1.42) must sit 12cm behind bench back edge (-1.30)");
assert.ok(ep.includes("pos={[-0.72, 0.12, -1.18]}"), "ep52 S18 noodle table left seat (-1.18) must sit 12cm behind table back edge (-1.06)");
assert.ok(ep.includes("pos={[-0.10, 0.12, -1.18]}"), "ep52 S18 noodle table right seat (-1.18) must sit 12cm behind table back edge (-1.06)");

for (const seatedShot of ["const S04:", "const S06:", "const S07:", "const S15:", "const S17:", "const S18:"]) {
  const start = ep.indexOf(seatedShot);
  assert.ok(start > 0, `ep52 must define ${seatedShot}`);
  const end = ep.indexOf("/** Shot", start + 10);
  const block = ep.slice(start, end > start ? end : undefined);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!block.includes(standingPose), `${seatedShot} must NEVER use standing ${standingPose} while seated`);
  }
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep52 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
const totalCodeLines = auteurReport.results.reduce((s, r) => s + r.codeLines, 0);
console.log(
  `[test-ep52] ALL CHECKS PASSED (21 auteur v3.1 3D shots [${totalSetLines} LOC / ${totalCodeLines} code lines across setsAct1..4], ${waypointCount} cam.waypoints shots, ${choreoCount} choreographPath shots, ${carriedCount} locked CarriedProps, ${usedV3Faces.length} v3.0 FACES, 0 hats, 0 furniture clipping, ${gloomCount}/${stageCount} withGloom)`
);
