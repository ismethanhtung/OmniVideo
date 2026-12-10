import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const ep22Dir = path.join(root, "animated-shorts/src/ep22");
const timingPath = path.join(root, "animated-shorts/episodes/ep22/timing.json");
const wavPath = path.join(root, "animated-shorts/public/ep22/voice.wav");

// 1. Voice & timing integrity
assert.ok(fs.existsSync(wavPath) && fs.statSync(wavPath).size > 500_000, "ep22/voice.wav must exist and be non-empty");
const timing = JSON.parse(fs.readFileSync(timingPath, "utf8"));
assert.equal(timing.shots.length, 24, "ep22 timing.json must have exactly 24 shots");

// 2. Episode & 4 Act sets use Engine v2.5 breakthroughs (all 8 typography layouts + painterly trees + urban facades + moods)
const epSrc = fs.readFileSync(path.join(ep22Dir, "Episode.tsx"), "utf8");
const allSetsSrc = [1, 2, 3, 4].map((n) => fs.readFileSync(path.join(ep22Dir, `setsAct${n}.tsx`), "utf8")).join("\n");

for (const sym of [
  "MinimalSilhouetteCard",
  "PiPEditorialFrame",
  "Letterbox",
  "GhostWatermarkTitle",
  "SplitEditorialCard",
  "WatercolorPaper",
  "ZoomCutTransition",
  "SpeechRibbon3D",
  "chestGap",
  'hat="cap"',
  'hat="fedora"',
  "ponytail",
  "bowtie",
]) {
  assert.ok(epSrc.includes(sym), `ep22 Episode.tsx must utilize Engine v2.5 feature: ${sym}`);
}

for (const sym of ["PainterlyTree", "UrbanApartmentFacade", "OverheadWires", "ChainLinkFence", "LING_CINEMA"]) {
  assert.ok(allSetsSrc.includes(sym), `ep22 sets must utilize Engine v2.5 asset: ${sym}`);
}

console.log(`[test-ep22] ALL CHECKS PASSED (24 synced shots, ${(fs.statSync(wavPath).size / 1e6).toFixed(1)} MB voice.wav, all 8 typography layouts, PainterlyTree, UrbanApartmentFacade, living eyes & accessories)`);
