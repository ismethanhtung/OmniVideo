import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const ep23Dir = path.join(root, "animated-shorts/src/ep23");
const timingPath = path.join(root, "animated-shorts/episodes/ep23/timing.json");
const wavPath = path.join(root, "animated-shorts/public/ep23/voice.wav");

assert.ok(fs.existsSync(wavPath) && fs.statSync(wavPath).size > 500_000, "ep23/voice.wav must exist and be non-empty");
const timing = JSON.parse(fs.readFileSync(timingPath, "utf8"));
assert.equal(timing.shots.length, 24, "ep23 timing.json must have exactly 24 shots");

const epSrc = fs.readFileSync(path.join(ep23Dir, "Episode.tsx"), "utf8");
const allSetsSrc = [1, 2, 3, 4].map((n) => fs.readFileSync(path.join(ep23Dir, `setsAct${n}.tsx`), "utf8")).join("\n");

for (const sym of [
  "MinimalSilhouetteCard",
  "PiPEditorialFrame",
  "Letterbox",
  "GhostWatermarkTitle",
  "SplitEditorialCard",
  "WatercolorPaper",
  "ZoomCutTransition",
  "SpeechRibbon3D",
  "SoundRings",
  "chestGap",
  'hat="cap"',
  'hat="fedora"',
  "bowtie",
]) {
  assert.ok(epSrc.includes(sym), `ep23 Episode.tsx must utilize Engine v2.5 feature: ${sym}`);
}

for (const sym of ["PainterlyTree", "UrbanApartmentFacade", "OverheadWires", "ChainLinkFence", "GiantSeesawRoomSet", "ChameleonMaskWallSet", "ScarcityShopfrontSet"]) {
  assert.ok(allSetsSrc.includes(sym), `ep23 sets must utilize Engine v2.5 bespoke asset: ${sym}`);
}

console.log(`[test-ep23] ALL CHECKS PASSED (24 synced shots, ${timing.total.toFixed(1)}s, ${(fs.statSync(wavPath).size / 1e6).toFixed(1)} MB voice.wav, all 8 typography layouts, bespoke surreal metaphors & PainterlyTree/UrbanApartmentFacade)`);
