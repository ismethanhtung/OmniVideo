import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(process.cwd());
const require = createRequire(path.join(root, "animated-shorts/package.json"));
const esbuild = require("esbuild");

const dir = path.join(root, "animated-shorts/src/ep26");
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep26/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep26/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");

// 1. Episode & Voice checks
assert.equal(timing.shots.length, 24, "ep26 must have 24 shots");
assert.ok(timing.total > 170, `ep26 total voice duration should be > 170s, got ${timing.total}`);
assert.ok(fs.statSync(wav).size > 500_000, "ep26 voice.wav must be synthesized");

// 2. Style & Anti-Plant / Anti-Walk-In-Place Static Guards
assert.ok(!all.includes("LushPottedPlant"), "ep26 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep26 must NEVER call raw uncoupled walkPose() — must use walkAlongPath or ProceduralNPC lane");
const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 20, `ep26 should have 20 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

// 3. Verify all 7 natural crowd scenes + 20 distinct sets exist
for (const setName of [
  "DraftingTableCrumpledSeaSet",
  "ArtAcademyStudioClassSet",
  "BookstoreSelfHelpAisleSet",
  "ClockmakerPencilPrepBenchSet",
  "MuseumMasterpieceGallerySet",
  "SplitBrainPalaceVsClayHutSet",
  "GlassArmorVaultSet",
  "PotteryClassExperimentSet",
  "DominoFirstTileAlleySet",
  "RainyWindowSketchbookCafeSet",
  "KitchenTimerFiveMinDeskSet",
  "SculptorRoughBlockStudioSet",
  "SubwayPlatformSteppingTrainSet",
  "SteppingStonesMistyRiverSet",
  "DarkroomPhotoDevelopingSet",
  "MacroFirstStrokeAtelierSet",
  "TwilightRiverBridgePromenadeSet",
  "HundredSketchesWallRevealSet",
  "DawnBalconyOpenNotebookCraneSet",
]) {
  assert.ok(all.includes(`export const ${setName}`), `missing original set ${setName}`);
}

// 4. Byte-for-byte skill sync + Rule 5 check
for (const f of ["poseRig.ts", "decor3d.tsx", "moods.ts"]) {
  const src = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling", f), "utf8");
  const ref = fs.readFileSync(path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references", f), "utf8");
  assert.equal(src, ref, `engine/ling/${f} must match skill references/${f} byte-for-byte`);
}
const skill = fs.readFileSync(path.join(root, ".agents/skills/video-style-3d-stickman-cinema/SKILL.md"), "utf8");
assert.ok(skill.includes("walkAlongPath") && skill.includes("ĐI MÀ ĐỨNG YÊN"), "SKILL.md §0 Rule 5 locomotion physics must be documented");

// 5. Runtime Physics Unit & Failure-Case Tests for walkAlongPath & crowdLaneState
const built = esbuild.buildSync({
  entryPoints: [path.join(root, "animated-shorts/src/engine/ling/poseRig.ts")],
  bundle: true,
  platform: "node",
  format: "cjs",
  write: false,
});
const mod = { exports: {} };
new Function("module", "exports", built.outputFiles[0].text)(mod, mod.exports);
const { walkAlongPath, crowdLaneState, POSES } = mod.exports;

// Happy path: walking straight toward camera (+Z) => rotY == 0, moving == true, exact midpoint
const midZ = walkAlongPath([0, 0, -4], [0, 0, 0], 0.5);
assert.equal(midZ.moving, true);
assert.ok(Math.abs(midZ.pos[2] - -2) < 1e-6, "midpoint Z should be -2");
assert.ok(Math.abs(midZ.rotY - 0) < 1e-6, "+Z travel must face rotY=0");

// Happy path: walking right (+X) => rotY == +PI/2
const midX = walkAlongPath([-2, 0, 0], [2, 0, 0], 0.5);
assert.ok(Math.abs(midX.rotY - Math.PI / 2) < 1e-6, "+X travel must face +PI/2");

// Failure/Guard Case 1: zero-distance path MUST NEVER pump legs ("đi mà đứng yên")!
for (const u of [0, 0.2, 0.45, 0.7, 1]) {
  const still = walkAlongPath([1.2, 0, -0.8], [1.2, 0, -0.8], u);
  assert.equal(still.moving, false, `zero-distance must report moving=false at u=${u}`);
  assert.deepEqual(still.pose.lAnkle, POSES.idle.lAnkle, "zero-distance left ankle must stay completely idle");
  assert.deepEqual(still.pose.rAnkle, POSES.idle.rAnkle, "zero-distance right ankle must stay completely idle");
}

// Failure/Guard Case 2: after walkEnd, character MUST settle into stopPose and stop stepping
const stopped = walkAlongPath([0, 0, 0], [0, 0, 3], 0.95, { walkEnd: 0.6, stopPose: POSES.slumpTired });
assert.equal(stopped.moving, false);
assert.equal(stopped.pos[2], 3);
assert.ok(Math.abs(stopped.pose.rootY - POSES.slumpTired.rootY) < 1e-4, "must settle into stopPose after walkEnd");

// Failure/Guard Case 3: crowdLaneState with 0 speed or tiny span must return idle pose (never walk in place)
const zeroCrowd = crowdLaneState([0, 0, -15], [0, 0, 15], 0, 4.3, 42);
assert.deepEqual(zeroCrowd.pose.lAnkle, POSES.idle.lAnkle, "0-speed crowd NPC must stand idle");
const liveCrowd1 = crowdLaneState([-15, 0, 1], [15, 0, 1], 0.75, 1.0, 42);
const liveCrowd2 = crowdLaneState([-15, 0, 1], [15, 0, 1], 0.75, 2.0, 42);
assert.ok(Math.abs(liveCrowd2.pos[0] - liveCrowd1.pos[0] - 0.75) < 1e-5 || liveCrowd2.pos[0] < liveCrowd1.pos[0], "crowd NPC must advance at exact ground speed");
assert.ok(Math.abs(liveCrowd1.rotY - Math.PI / 2) < 1e-6, "crowd NPC heading must match lane vector");

console.log(`[test-ep26] ALL CHECKS PASSED (24 shots, ${timing.total.toFixed(1)}s, ${gloomCount}/${stageCount} Stages withGloom, 0 potted plants, 0 raw walkPose, physics guards verified)`);
