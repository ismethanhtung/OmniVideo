import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep29");
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep29/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep29/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"].map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const refFx2d = fs.readFileSync(path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx"), "utf8");

// 1. Voice Lab exact alignment & Voice-Only checks
assert.equal(timing.shots.length, 24, "ep29 must have 24 shots");
assert.ok(timing.total > 170, `ep29 total voice duration should be > 170s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep29 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep29 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep29 voice seed must be 42, got ${timing.seed}`);
assert.ok(fs.statSync(wav).size > 500_000, "ep29 voice.wav must be synthesized");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep29/bed.wav")), "ep29 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep29/mix.wav")), "ep29 must NOT generate BGM mix.wav");

// 2. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep29 must NEVER import across ../ep* directories");

// 3. Engine v2.8–v2.10 Bespoke Concept Plates & Pure-Visual Cinema Guards
assert.equal(fx2d, refFx2d, "fx2d.tsx must match skill references/fx2d.tsx byte-for-byte");
for (const motif of ["looking-glass", "spotlight-stage", "unwatched-terrace"]) {
  assert.ok(ep.includes(`motif="${motif}"`), `ep29 must use bespoke <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep29 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep29 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep29 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 4. Style & Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep29 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep29 must NEVER call raw uncoupled walkPose()");
const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep29 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

console.log(`[test-ep29] ALL CHECKS PASSED (21 pure-visual 3D shots + 3 bespoke PsychologyConceptPlates, 1.zip@1.2x ${timing.total}s, 0 cross-ep imports, 0 indoor potted plants, ${gloomCount}/${stageCount} withGloom)`);
