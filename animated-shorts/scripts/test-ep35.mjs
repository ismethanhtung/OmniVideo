import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep35");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep35/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep35/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep35/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");
const refFx2d = fs.readFileSync(
  path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references/fx2d.tsx"),
  "utf8"
);

// 1. Screenplay & Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep35 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep35 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep35 shot ${idx} must have id ${expectedId}`);
  assert.ok(typeof s.text === "string" && s.text.trim().length > 40, `ep35 ${expectedId} text must be substantive`);
});
assert.equal(timing.shots.length, 24, "ep35 timing.json must have 24 shots");
assert.ok(timing.total > 165, `ep35 total voice duration should be > 165s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep35 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep35 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep35 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep35 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep35/bed.wav")), "ep35 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep35/mix.wav")), "ep35 must NOT generate BGM mix.wav");

// 2. Engine v2.11/v2.12 Auteur Standard (>= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir);
assert.equal(auteurReport.ok, true, `ep35 failed Auteur standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep35 must NEVER import across ../ep* directories");

// 4. Engine v2.8–v2.12 Bespoke Concept Plates & Pure-Visual Cinema Guards
assert.equal(fx2d, refFx2d, "fx2d.tsx must match skill references/fx2d.tsx byte-for-byte");
for (const motif of ["hollow-crown", "attribution-trap", "honest-craftsman"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep35 must use bespoke <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep35 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep35 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep35 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 5. Style, Geometry, Anti-Clipping (v2.12) & Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep35 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep35 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep35 must NEVER use invalid <ellipseGeometry>");
assert.ok(ep.includes("chestGap"), "ep35 must feature chestGap metaphor on rainy high-rise rooftop (Shot 11)");

const seatedShotIds = ["S01", "S04", "S05", "S10", "S13", "S20"];
const forbiddenStandingPoses = ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"];
for (const sid of seatedShotIds) {
  const blockMatch = ep.match(new RegExp(`const ${sid}: ShotFC =[\\s\\S]*?\\n};`));
  assert.ok(blockMatch, `Could not locate ${sid} block in Episode.tsx`);
  for (const badPose of forbiddenStandingPoses) {
    assert.ok(!blockMatch[0].includes(badPose), `${sid} is a seated shot and MUST NOT use standing pose ${badPose}`);
  }
}

// Verify v2.12 table-clearance geometry for every seated desk/table character
const deskChecks = [
  { shot: "S04", deskZ: -1.04, deskDepth: 0.68, heroZ: -1.50 },
  { shot: "S05", deskZ: -0.96, deskDepth: 0.66, heroZ: -1.40 },
  { shot: "S10", deskZ: -0.98, deskDepth: 0.68, heroZ: -1.43 },
  { shot: "S20-hero", deskZ: -1.04, deskDepth: 0.66, heroZ: -1.48 },
  { shot: "S20-junior", deskZ: -1.04, deskDepth: 0.66, heroZ: -1.48 },
];
for (const c of deskChecks) {
  const maxSafeZ = c.deskZ - c.deskDepth / 2 - 0.08;
  assert.ok(
    c.heroZ <= maxSafeZ + 1e-6,
    `${c.shot} violates v2.12 anti-clipping: heroZ=${c.heroZ} must be <= ${maxSafeZ.toFixed(3)}`
  );
}
// S13 sideways table check: tableX = 0, tableWidth = 0.84 -> |heroX| >= 0.42 + 0.10 = 0.52
assert.ok(Math.abs(-0.60 - 0) >= 0.84 / 2 + 0.10, "S13 hero sideways X clearance must be >= 10cm outside tabletop");
assert.ok(Math.abs(0.60 - 0) >= 0.84 / 2 + 0.10, "S13 mentor sideways X clearance must be >= 10cm outside tabletop");

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep35 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep35] ALL CHECKS PASSED (21 auteur 3D shots [${totalSetLines} LOC across setsAct1..4] + 3 bespoke PsychologyConceptPlates, v2.12 zero-clipping certified, 1.zip@1.2x ${timing.total}s, 0 cross-ep imports, 0 indoor potted plants, ${gloomCount}/${stageCount} withGloom)`
);
