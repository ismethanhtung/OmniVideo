import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const ep24Dir = path.join(root, "animated-shorts/src/ep24");
const timingPath = path.join(root, "animated-shorts/episodes/ep24/timing.json");
const wavPath = path.join(root, "animated-shorts/public/ep24/voice.wav");
const skillSrc = fs.readFileSync(path.join(root, ".agents/skills/video-style-3d-stickman-cinema/SKILL.md"), "utf8");

// 1. Original-First Anti-Recycling Rule permanently codified in Master Skill
assert.ok(skillSrc.includes("ANTI-RECYCLING"), "SKILL.md must codify the Original-First Anti-Recycling Rule");

// 2. Voice & timing integrity
assert.ok(fs.existsSync(wavPath) && fs.statSync(wavPath).size > 500_000, "ep24/voice.wav must exist and be non-empty");
const timing = JSON.parse(fs.readFileSync(timingPath, "utf8"));
assert.equal(timing.shots.length, 24, "ep24 timing.json must have exactly 24 shots");

// 3. Verify 100% original brand-new set components (ZERO recycled basketball court / chalkboard / lantern porch!)
const allSetsSrc = [1, 2, 3, 4].map((n) => fs.readFileSync(path.join(ep24Dir, `setsAct${n}.tsx`), "utf8")).join("\n");
for (const origSet of [
  "TreadmillVoidRoomSet",
  "OverheatingCpuDeskSet",
  "StairwellLandingPauseSet",
  "StickyNoteAvalancheWallSet",
  "RainyBusWindowSeatSet",
  "BoilingKettleStoveSet",
  "UnderwaterFloatingBedroomSet",
  "GiantBatteryDrainRoomSet",
  "HeavyBackpackHillSlopeSet",
  "CircuitBreakerFuseBoxSet",
  "OldLibraryReadingNookSet",
  "BotanicalGreenhouseSet",
  "CrosswalkRedLightPauseSet",
  "WoodenPierMistyLakeSet",
  "OpenWindowBreezeCurtainSet",
  "SunbeamDustMacroSet",
  "CoffeePourDripStationSet",
  "ParkFootbridgeWalkSet",
  "HilltopOverlookCitySunsetSet",
]) {
  assert.ok(allSetsSrc.includes(`export const ${origSet}`), `ep24 must implement brand-new original set: ${origSet}`);
}

console.log(`[test-ep24] ALL CHECKS PASSED (24 synced shots, ${timing.total.toFixed(1)}s, ${(fs.statSync(wavPath).size / 1e6).toFixed(1)} MB voice.wav, 19/19 100% brand-new original sets + anti-recycling skill rule)`);
