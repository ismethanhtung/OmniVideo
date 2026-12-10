import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep27");
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep27/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep27/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"].map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const refFx2d = fs.readFileSync(path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx"), "utf8");
const skill = fs.readFileSync(path.join(root, ".agents/skills/video-style-3d-stickman-cinema/SKILL.md"), "utf8");

assert.equal(timing.shots.length, 24, "ep27 must have 24 shots");
assert.ok(timing.total > 180, `ep27 total voice duration should be > 180s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep27 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep27 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep27 voice seed must be 42, got ${timing.seed}`);
assert.ok(fs.statSync(wav).size > 500_000, "ep27 voice.wav must be synthesized");

// Engine v2.8 Guards:
// 1. Byte-for-byte sync + PsychologyConceptPlate + NO broken upright vertical text
assert.equal(fx2d, refFx2d, "fx2d.tsx must match skill references/fx2d.tsx byte-for-byte");
assert.ok(fx2d.includes("export const PsychologyConceptPlate"), "PsychologyConceptPlate must exist in fx2d.tsx");
assert.ok(!fx2d.includes('textOrientation: "upright"'), "upright vertical text must be removed so Vietnamese never breaks into letter ladders");
assert.ok(skill.includes("CẤM CHỮ DỌC TIẾNG VIỆT") && skill.includes("PsychologyConceptPlate"), "SKILL.md §0 Rule 6 must be codified");

// 2. Pure Visual Storytelling Guard: ZERO fillText inside 3D sets, ZERO PiP/Split/Watermark/Letterbox text clutter, ONLY 3 PsychologyConceptPlates!
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep27 must NEVER paint text labels onto props (pure visual cinema only!)");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep27 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep27 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 3. 21/24 Pure 3D Visual Shots, all wrapped in withGloom, 0 indoor potted plants, 0 raw walkPose
assert.ok(!all.includes("LushPottedPlant"), "ep27 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep27 must NEVER call raw uncoupled walkPose()");
const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep27 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

console.log(`[test-ep27] ALL CHECKS PASSED (21 pure-visual 3D shots + 3 PsychologyConceptPlates, 0 text-on-props, 0 vertical broken text, ${gloomCount}/${stageCount} withGloom)`);
