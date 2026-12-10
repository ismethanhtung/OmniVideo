import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const dir = path.join(root, "animated-shorts/src/ep25");
const timing = JSON.parse(fs.readFileSync(path.join(root, "animated-shorts/episodes/ep25/timing.json"), "utf8"));
const wav = path.join(root, "animated-shorts/public/ep25/voice.wav");
const all = ["Episode.tsx", "setsAct1.tsx", "setsAct2.tsx", "setsAct3.tsx", "setsAct4.tsx"].map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n");
const ep = fs.readFileSync(path.join(dir, "Episode.tsx"), "utf8");
const moods = fs.readFileSync(path.join(root, "animated-shorts/src/engine/ling/moods.ts"), "utf8");
const skill = fs.readFileSync(path.join(root, ".agents/skills/video-style-3d-stickman-cinema/SKILL.md"), "utf8");

assert.equal(timing.shots.length, 24, "24 shots");
assert.ok(fs.statSync(wav).size > 500_000, "voice.wav present");
assert.ok(moods.includes("export function withGloom"), "withGloom exported");
assert.ok(skill.includes("CẤM CHẬU CÂY CẢNH TRONG NHÀ") && skill.includes("withGloom"), "skill v2.6 style lock rules");
assert.ok(!all.includes("LushPottedPlant"), "ep25 must never use indoor potted plants");
const stageCount = (ep.match(/<Stage\s/g) || []).length;
const gloomCount = (ep.match(/look=\{G\(/g) || []).length;
assert.equal(gloomCount, stageCount, `every Stage must be wrapped in withGloom (${gloomCount}/${stageCount})`);
for (const crowd of ["NightMarketStallSet", "StationConcourseCrowdSet", "MarathonCrowdRoadSet", "AwardCeremonyAudienceSet", "UmbrellaSeaTopDownSet", "OpenMicCafeSmallCrowdSet", "DawnCommuterTramStreetSet", "ThousandWindowsRooftopSet"]) {
  assert.ok(all.includes(`export const ${crowd}`), `crowd set ${crowd}`);
}
console.log(`[test-ep25] ALL CHECKS PASSED (24 shots, ${timing.total.toFixed(1)}s, ${gloomCount}/${stageCount} Stages withGloom, 0 potted plants, 8 crowd sets)`);
