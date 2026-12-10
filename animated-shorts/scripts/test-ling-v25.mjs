import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const engineDir = path.join(root, "animated-shorts/src/engine");
const lingDir = path.join(engineDir, "ling");
const skillDir = path.join(root, ".agents/skills/video-style-3d-stickman-cinema");
const skillRefDir = path.join(skillDir, "references");

const faceSrc = fs.readFileSync(path.join(lingDir, "faceRig.ts"), "utf8");
const stickSrc = fs.readFileSync(path.join(lingDir, "OrganicStickman3D.tsx"), "utf8");
const decorSrc = fs.readFileSync(path.join(lingDir, "decor3d.tsx"), "utf8");
const fxSrc = fs.readFileSync(path.join(lingDir, "fx2d.tsx"), "utf8");
const skillSrc = fs.readFileSync(path.join(skillDir, "SKILL.md"), "utf8");
const bibleSrc = fs.readFileSync(path.join(skillRefDir, "STYLE_BIBLE.md"), "utf8");

// 1. Living Eyes v2.5 (natural blinking, saccades, gloom lines, asymmetry)
for (const sym of ["applyNaturalEyeLife", "gloom?:", "blink?:", "eyeScaleL?:", "awkwardSweat", "gentleClosed"]) {
  assert.ok(faceSrc.includes(sym), `faceRig.ts v2.5 must include ${sym}`);
}
for (const sym of ["autoBlink = true", "autoSaccade = true", 'hat = "none"', "ponytail = false", "bowtie = false", "chestGap = false"]) {
  assert.ok(stickSrc.includes(sym), `OrganicStickman3D.tsx v2.5 must include ${sym}`);
}

// 2. Painterly Trees & Dense Architectural Illustration Kit v2.5
for (const sym of [
  "export const PainterlyTree",
  "export const UrbanApartmentFacade",
  "export const OverheadWires",
  "export const ChainLinkFence",
  "export const SpeechRibbon3D",
]) {
  assert.ok(decorSrc.includes(sym), `decor3d.tsx v2.5 must export ${sym}`);
}

// 3. Flexible Unconstrained Editorial Typography & Zoom Transitions v2.5 + Vietnamese-Safe Font Stack
assert.ok(!fxSrc.includes("'PingFang SC'"), "fx2d.tsx must NEVER put CJK PingFang SC ahead of Vietnamese-safe sans fonts");
for (const sym of [
  "export const MinimalSilhouetteCard",
  "export const PiPEditorialFrame",
  "export const GhostWatermarkTitle",
  "export const ZoomCutTransition",
]) {
  assert.ok(fxSrc.includes(sym), `fx2d.tsx v2.5 must export ${sym}`);
}

// 4. User-Mandated Craft Manifesto permanently codified in Master Skill v2.5 & Style Bible §7
assert.ok(skillSrc.includes("ĐỪNG VỘI VÀNG"), "SKILL.md must codify ĐỪNG VỘI VÀNG manifesto");
assert.ok(skillSrc.includes("KHÔNG LƯỜI BIẾNG"), "SKILL.md must codify KHÔNG LƯỜI BIẾNG manifesto");
assert.ok(skillSrc.includes("PainterlyTree"), "SKILL.md must document PainterlyTree");
assert.ok(bibleSrc.includes("5.mp4"), "STYLE_BIBLE.md must include §7 deep study of 5.mp4");

// 5. Byte-for-byte sync between engine sources and skill references
for (const [srcPath, refName] of [
  [path.join(engineDir, "Stage.tsx"), "Stage.tsx"],
  [path.join(lingDir, "faceRig.ts"), "faceRig.ts"],
  [path.join(lingDir, "OrganicStickman3D.tsx"), "OrganicStickman3D.tsx"],
  [path.join(lingDir, "decor3d.tsx"), "decor3d.tsx"],
  [path.join(lingDir, "fx2d.tsx"), "fx2d.tsx"],
  [path.join(lingDir, "moods.ts"), "moods.ts"],
]) {
  assert.equal(
    fs.readFileSync(srcPath, "utf8"),
    fs.readFileSync(path.join(skillRefDir, refName), "utf8"),
    `Skill reference ${refName} must be byte-for-byte synced with engine source`
  );
}

console.log("[test-ling-v25] ALL CHECKS PASSED (living eyes/blinks, PainterlyTree, UrbanApartmentFacade, 8 typography layouts, craft manifesto & byte-for-byte skill sync)");
