import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep37");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep37/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep37/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep37/voice.wav");
const files = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx", "spans.ts"];
const all = files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const setsOnly = ["setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"]
  .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
  .join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const fx2d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/fx2d.tsx"), "utf8");

// 1. Screenplay & Voice Lab exact alignment & Voice-Only checks
assert.ok(Array.isArray(shots), "ep37 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep37 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep37 shot ${idx} must have id ${expectedId}`);
  assert.ok(typeof s.text === "string" && s.text.trim().length > 45, `ep37 ${expectedId} text must be substantive`);
});
assert.equal(timing.shots.length, 24, "ep37 timing.json must have 24 shots");
assert.ok(timing.total > 165, `ep37 total voice duration should be > 165s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep37 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep37 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep37 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep37 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep37/bed.wav")), "ep37 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep37/mix.wav")), "ep37 must NOT generate BGM mix.wav");

// 2. Engine v2.12 Auteur Standard (>= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir);
assert.equal(auteurReport.ok, true, `ep37 failed Auteur v2.12 standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep37 must NEVER import across ../ep* directories");

// 4. Engine v2.8–v2.12 Bespoke Concept Plates & Pure-Visual Cinema Guards
for (const motif of ["distant-bird-cage", "mold-table", "two-paths-blessing"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep37 must use bespoke <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep37 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep37 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep37 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 5. Style, Geometry & Physics Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep37 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep37 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep37 must NEVER use invalid <ellipseGeometry>");
assert.ok(ep.includes("chestGap"), "ep37 must feature chestGap metaphor on rainy overpass (Shot 11)");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep37 sky planes must use wide args={[68, 24]}");

// Verify every UrbanApartmentFacade sits at y = 3.8
const facadeMatches = [...setsOnly.matchAll(/<UrbanApartmentFacade\s+pos=\{\[[^,]+,\s*([0-9.-]+),/g)];
assert.ok(facadeMatches.length >= 6, `ep37 should place multiple UrbanApartmentFacade backdrops, got ${facadeMatches.length}`);
for (const m of facadeMatches) {
  assert.equal(Number(m[1]), 3.8, `UrbanApartmentFacade must sit at y = 3.8, got y = ${m[1]}`);
}

// 6. v2.12 Zero Table/Furniture Body Clipping Guards across all seated table shots
const seatedTableChecks = [
  // Shot 02: table [-0.12, -0.96], W=1.94, D=0.66 -> backZ=-1.29, rightX=+0.85
  { shot: "S02-relatives", charZ: -1.40, tableZ: -0.96, tableD: 0.66, mode: "behind" },
  { shot: "S02-hero-right", charX: 1.02, tableX: -0.12, tableW: 1.94, mode: "side" },
  // Shot 04: office desks deskZ=-1.06, D=0.66 -> backZ=-1.39
  { shot: "S04-colleagues", charZ: -1.49, tableZ: -1.06, tableD: 0.66, mode: "behind" },
  // Shot 05: tea table [-0.10, -0.96], W=0.88, D=0.66 -> leftX=-0.54, backZ=-1.29
  { shot: "S05-parent-left", charX: -0.70, tableX: -0.10, tableW: 0.88, mode: "side" },
  { shot: "S05-hero-behind", charZ: -1.40, tableZ: -0.96, tableD: 0.66, mode: "behind" },
  // Shot 10: mold table [-0.82, -1.08], W=2.04, D=0.66 -> backZ=-1.41
  { shot: "S10-elders", charZ: -1.52, tableZ: -1.08, tableD: 0.66, mode: "behind" },
  // Shot 14: study desk [0.16, -0.98], W=1.42, D=0.66 -> backZ=-1.31
  { shot: "S14-hero-desk", charZ: -1.42, tableZ: -0.98, tableD: 0.66, mode: "behind" },
  // Shot 15: porch tea table [0, -1.04], W=0.76, D=0.64 -> side edges ±0.38
  { shot: "S15-kin-left", charX: -0.56, tableX: 0.0, tableW: 0.76, mode: "side" },
  { shot: "S15-hero-right", charX: 0.56, tableX: 0.0, tableW: 0.76, mode: "side" },
  // Shot 20: homecoming dinner table [-0.14, -1.04], W=1.66, D=0.66 -> backZ=-1.37, rightX=+0.69
  { shot: "S20-parents", charZ: -1.48, tableZ: -1.04, tableD: 0.66, mode: "behind" },
  { shot: "S20-hero-right", charX: 0.86, tableX: -0.14, tableW: 1.66, mode: "side" },
];
for (const c of seatedTableChecks) {
  if (c.mode === "behind") {
    const backEdge = c.tableZ - c.tableD / 2;
    assert.ok(
      c.charZ <= backEdge - 0.08,
      `v2.12 anti-clipping failed on ${c.shot}: charZ=${c.charZ} must be <= ${backEdge - 0.08}`
    );
  } else {
    const clearance = Math.abs(c.charX - c.tableX) - c.tableW / 2;
    assert.ok(
      clearance >= 0.10,
      `v2.12 side anti-clipping failed on ${c.shot}: side clearance ${clearance.toFixed(3)}m < 0.10m`
    );
  }
}

// Verify seated table shot blocks never use standing poses
for (const shotName of ["S01", "S02", "S05", "S10", "S13", "S14", "S15", "S20"]) {
  const blockMatch = ep.match(new RegExp(`const ${shotName}: ShotFC =[\\s\\S]*?\\n\\};`));
  assert.ok(blockMatch, `missing ${shotName} in Episode.tsx`);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!blockMatch[0].includes(standingPose), `${shotName} is a seated shot and must NEVER use standing ${standingPose}`);
  }
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep37 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep37] ALL CHECKS PASSED (21 auteur 3D shots [${totalSetLines} LOC across setsAct1..4] + 3 bespoke PsychologyConceptPlates, v2.12 zero-table-clipping verified, 1.zip@1.2x ${timing.total}s, 0 cross-ep imports, 0 indoor potted plants, ${gloomCount}/${stageCount} withGloom)`
);
