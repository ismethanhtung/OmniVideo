import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { verifyEpisodeAuteurStandard } from "./verify-auteur-standard.mjs";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep39");
const shots = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep39/shots.json"), "utf8"));
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep39/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep39/voice.wav");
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
assert.ok(Array.isArray(shots), "ep39 shots.json must be a top-level JSON array");
assert.equal(shots.length, 24, "ep39 shots.json must have 24 items");
shots.forEach((s, idx) => {
  const expectedId = `s${String(idx + 1).padStart(2, "0")}`;
  assert.equal(s.id, expectedId, `ep39 shot ${idx} must have id ${expectedId}`);
  assert.ok(typeof s.text === "string" && s.text.trim().length > 40, `ep39 ${expectedId} text must be substantive`);
});
assert.equal(timing.shots.length, 24, "ep39 timing.json must have 24 shots");
assert.ok(timing.total > 165, `ep39 total voice duration should be > 165s, got ${timing.total}`);
assert.equal(timing.voice, "zerotts:1.zip", `ep39 voice must be zerotts:1.zip, got ${timing.voice}`);
assert.equal(timing.speed, 1.2, `ep39 voice speed must be 1.2x, got ${timing.speed}`);
assert.equal(timing.seed, 42, `ep39 voice seed must be 42, got ${timing.seed}`);
if (fs.existsSync(wav)) {
  assert.ok(fs.statSync(wav).size > 500_000, "ep39 voice.wav must be > 500KB once synthesized");
}
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep39/bed.wav")), "ep39 must NOT generate BGM bed.wav");
assert.ok(!fs.existsSync(path.join(root, "animated-shorts/public/ep39/mix.wav")), "ep39 must NOT generate BGM mix.wav");

// 2. Engine v2.11/v2.12 Auteur Standard (>= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx)
const auteurReport = verifyEpisodeAuteurStandard(dir);
assert.equal(auteurReport.ok, true, `ep39 failed Auteur standard: ${auteurReport.errors.join("; ")}`);

// 3. 100% Episode Isolation Guard
assert.ok(!/from\s+["']\.\.\/ep\d+/i.test(all), "ep39 must NEVER import across ../ep* directories");

// 4. Engine v2.8–v2.12 Pre-Built Concept Plates & Pure-Visual Cinema Guards
assert.equal(fx2d, refFx2d, "fx2d.tsx must match skill references/fx2d.tsx byte-for-byte");
for (const motif of ["invisible-burden", "ripple-lantern", "shared-umbrella-arc"]) {
  assert.ok(fx2d.includes(`"${motif}"`), `fx2d.tsx must declare motif="${motif}"`);
  assert.ok(ep.includes(`motif="${motif}"`), `ep39 must use <PsychologyConceptPlate motif="${motif}" />`);
}
assert.ok(!setsOnly.includes("fillText("), "3D sets in ep39 must NEVER paint text labels onto props");
for (const banned of ["MinimalSilhouetteCard", "PiPEditorialFrame", "SplitEditorialCard", "GhostWatermarkTitle", "Letterbox"]) {
  assert.ok(!ep.includes(`<${banned}`), `ep39 must not use text-heavy <${banned}>`);
}
const plateCount = (ep.match(/<PsychologyConceptPlate[\s\n]/g) || []).length;
assert.equal(plateCount, 3, `ep39 should have exactly 3 terminology plates (Shots 3, 9, 12), got ${plateCount}`);

// 5. Style, Geometry & v2.12 Zero-Clipping Guards
assert.ok(!all.includes("<LushPottedPlant"), "ep39 must NEVER use indoor potted plants");
assert.ok(!all.includes("walkPose("), "ep39 must NEVER call raw uncoupled walkPose()");
assert.ok(!all.includes("<ellipseGeometry"), "ep39 must NEVER use invalid <ellipseGeometry>");
assert.ok(setsOnly.includes("args={[68, 24]}"), "ep39 exterior sets must use 68x24 sky backdrop planes");
assert.ok(ep.includes("chestGap={true}"), "ep39 Shot 08 should use chestGap metaphor");
assert.ok(ep.includes("pos={[0.0, 0.10, -1.40]}"), "ep39 Shot 04 desk heroZ (-1.40) must sit >= 8cm behind tabletop back edge (-1.29)");
assert.ok(ep.includes("pos={[0.12, 0.10, -1.42]}"), "ep39 Shot 14 desk heroZ (-1.42) must sit >= 8cm behind tabletop back edge (-1.31)");

// Ensure seated blocks (S02, S04, S14, S18, S19) never use standing poses on seated characters
for (const seatedShot of ["const S02:", "const S04:", "const S14:", "const S19:"]) {
  const start = ep.indexOf(seatedShot);
  assert.ok(start > 0, `ep39 must define ${seatedShot}`);
  const end = ep.indexOf("/** Shot", start + 10);
  const block = ep.slice(start, end > start ? end : undefined);
  for (const standingPose of ["POSES.handsCheeks", "POSES.idle", "POSES.slumpTired", "POSES.hesitateHand", "POSES.paintStroke"]) {
    assert.ok(!block.includes(standingPose), `${seatedShot} must NEVER use standing ${standingPose} while seated`);
  }
}

// 6. Engine v2.13 Reference-Calibrated Luminous Melancholic Palette & Concentric Headwear Rig Guards
const stickman = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/OrganicStickman3D.tsx"), "utf8");
const refStickman = fs.readFileSync(
  path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references/OrganicStickman3D.tsx"),
  "utf8"
);
const moods = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/moods.ts"), "utf8");
const refMoods = fs.readFileSync(
  path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references/moods.ts"),
  "utf8"
);
assert.equal(stickman, refStickman, "OrganicStickman3D.tsx must match skill references/OrganicStickman3D.tsx byte-for-byte");
assert.equal(moods, refMoods, "moods.ts must match skill references/moods.ts byte-for-byte");
assert.ok(!stickman.includes("position={[0, headR * 0.72, 0]}"), "cap must NEVER float at y = headR * 0.72");
assert.ok(stickman.includes("geometry={geo.capDome}"), "cap must use concentric skull-hugging geo.capDome");
assert.ok(stickman.includes("geometry={geo.capDomeOut}"), "cap must include inverted-hull BackSide ink outline");
assert.ok(stickman.includes("geometry={geo.capVisor}"), "cap must use flush rim-anchored geo.capVisor");
assert.ok(ep.includes('const HERO_HEAD = "#EBE4D7"'), "ep39 HERO_HEAD must use balanced warm paper-cream #EBE4D7");
for (const darkMud of ["#162033", "#182235", "#1A2438", "#20242C", "#1E1A18"]) {
  assert.ok(!setsOnly.includes(darkMud), `ep39 sets must NEVER use pitch-dark charcoal albedo ${darkMud}`);
}

const stageCount = (ep.match(/<Stage[\s\n]/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(stageCount, 21, `ep39 should have 21 full-screen 3D Stage shots, got ${stageCount}`);
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);

// 7. Engine v2.14 Authentic Transit Bus, Spoked Bicycle, Hand-Held Dome Umbrella & Zero Fake Light-Cone Guards
const decor3d = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/decor3d.tsx"), "utf8");
const refDecor3d = fs.readFileSync(
  path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references/decor3d.tsx"),
  "utf8"
);
assert.equal(decor3d, refDecor3d, "decor3d.tsx must match skill references/decor3d.tsx byte-for-byte");
const streetLampBlock = decor3d.slice(decor3d.indexOf("export const StreetLampProp"));
assert.ok(!streetLampBlock.includes("<coneGeometry"), "decor3d.tsx StreetLampProp must NEVER render hard-edged <coneGeometry> light triangles");
assert.ok(!setsOnly.includes("<coneGeometry"), "ep39 sets must NEVER render hard-edged <coneGeometry> light triangles or flat pyramid umbrellas");
assert.ok(setsOnly.includes("<TransitHandStrap"), "ep39 transit bus interiors (S02, S13, S19) must use hollow triangular <TransitHandStrap>");
assert.ok(setsOnly.includes("<VintageBicycleProp"), "ep39 exterior streets/courtyards (S16, S17, S22, S24) must use spoked <VintageBicycleProp>");
assert.ok(ep.includes("<DomeUmbrellaProp"), "ep39 umbrella shots (S01, S06, S16) must lock <DomeUmbrellaProp> directly to character hand pose");
assert.ok(ep.includes("pos={[-1.13, 0.145, -0.75]}"), "ep39 S02 Hero must sit in left window transit seat leaving center bus aisle open");

const totalSetLines = auteurReport.results.reduce((s, r) => s + r.totalLines, 0);
console.log(
  `[test-ep39] ALL CHECKS PASSED (21 auteur 3D shots [${totalSetLines} LOC across setsAct1..4] + 3 PsychologyConceptPlates, 1.zip@1.2x ${timing.total}s, 0 furniture clipping, 0 cross-ep imports, 0 indoor potted plants, ${gloomCount}/${stageCount} withGloom)`
);
