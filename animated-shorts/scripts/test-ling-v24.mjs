import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const stagePath = path.join(root, "animated-shorts/src/engine/Stage.tsx");
const stickmanPath = path.join(root, "animated-shorts/src/engine/ling/OrganicStickman3D.tsx");
const moodsPath = path.join(root, "animated-shorts/src/engine/ling/moods.ts");
const skillRefDir = path.join(root, ".agents/skills/video-style-3d-stickman-cinema/references");

const stageSrc = fs.readFileSync(stagePath, "utf8");
const stickmanSrc = fs.readFileSync(stickmanPath, "utf8");
const moodsSrc = fs.readFileSync(moodsPath, "utf8");

// 1. Linear-space pure-black ink law (never brown/tan outlines!)
const inkMatch = stageSrc.match(/vec3\s+inkc\s*=\s*vec3\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)/);
assert.ok(inkMatch, "Stage.tsx inkFrag must declare vec3 inkc = vec3(r, g, b)");
const [r, g, b] = [Number(inkMatch[1]), Number(inkMatch[2]), Number(inkMatch[3])];
assert.ok(r <= 0.01 && g <= 0.01 && b <= 0.01, `Linear inkc (${r},${g},${b}) must be <= 0.01 to avoid gamma-lifted brown outlines`);
assert.ok(stageSrc.includes("notInk"), "Stage.tsx finalFrag must protect black ink from shadow tint washout");
assert.ok(stageSrc.includes("smoothstep(0.92, 2.0, bl)"), "Stage.tsx bloom must threshold strictly on true emissive highlights");
assert.ok(stageSrc.includes("shadowDepth"), "Stage.tsx must support shadowDepth uniform");

// 2. Cool slate-blue 2-tone cel shading terminator
assert.ok(stickmanSrc.includes("128, 140, 162"), "OrganicStickman3D.tsx must use cool slate-blue 2-tone shadow [128, 140, 162]");

// 3. Canonical melancholic moods.ts exports & invariants
for (const sym of [
  "LING_CINEMA",
  "GOUACHE",
  "melancholyAlleyLook",
  "lonelyNightRoomLook",
  "rainyDuskStreetLook",
  "mutedOfficeLook",
  "nostalgicDuskLook",
  "chiaroscuroWallLook",
]) {
  assert.ok(moodsSrc.includes(`export const ${sym}`), `moods.ts must export ${sym}`);
}

// 4. Skill references byte-for-byte sync check
for (const [src, refName] of [
  [stagePath, "Stage.tsx"],
  [stickmanPath, "OrganicStickman3D.tsx"],
  [moodsPath, "moods.ts"],
]) {
  const refPath = path.join(skillRefDir, refName);
  assert.equal(
    fs.readFileSync(src, "utf8"),
    fs.readFileSync(refPath, "utf8"),
    `Skill reference ${refName} must stay byte-for-byte synced with engine source`
  );
}

console.log("[test-ling-v24] ALL CHECKS PASSED (linear pure-black ink, bloom threshold, slate-blue 2-tone, moods.ts presets, skill sync)");
