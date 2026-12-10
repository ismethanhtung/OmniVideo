# TASK-FAST-VIDEO-100 - Deep Scientific Audit of `1.mp4`–`4.mp4` Melancholic Aesthetic ("hơi đượm đượm buồn") vs `ep20` + Engine v2.4 Atmosphere & Cinematography Restoration + Visual Calibration Showcase (`ep21`) + Skill v2.4 Update

## Metadata
- **ID**: `FAST-VIDEO-100`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.131`

## Goal
Quantitatively and visually audit ALL 4 reference videos (`public/video/1.mp4`, `2.mp4`, `3.mp4`, `4.mp4`) against `ep20` to diagnose why `ep20` lost the signature melancholic, atmospheric, painterly *灵魂手术刀Ling* mood ("hơi đượm đượm buồn"). Restore the authentic color science, lighting contrast, chiaroscuro shadow ratios, soft warm bloom, optical DOF, camera angles/framing, and painterly paper texture in `Stage.tsx` + `OrganicStickman3D.tsx` + `LING_CINEMA` presets — while KEEPING all our v2.2/v2.3 gains (slender limbs, L-feet, natural walk, rich adult set density, seeded procedural `decor3d.tsx`). Prove the restored look with a direct before/after comparison & calibrated verification showcase (`ep21`) and permanently codify every rule in Master Skill v2.4 & `STYLE_BIBLE.md`.

## Acceptance Criteria
1. Quantitative pixel telemetry comparing `1.mp4`, `2.mp4`, `3.mp4`, `4.mp4` vs `ep20` (mean luminance, shadow/highlight percentiles, saturation, vignette falloff, color temperature split) + visual 24-frame Mood & Composition Atlas across all 4 reference videos.
2. Root-cause diagnosis and calibrated Engine v2.4 upgrades (`Stage.tsx` painterly tonal curve / soft highlight bloom / ambient-occlusion vignette / warm-cool split toning, `OrganicStickman3D.tsx` authentic melancholic 2-tone cel contrast, calibrated `LING_CINEMA` Look presets replacing over-bright `LING_BRIGHT`).
3. Calibrated visual showcase `ep21` (re-grading key `ep20` scenes + iconic `1.mp4`–`4.mp4` melancholic shots with restored lighting, camera angles, DOF & palette) with visual QC comparison against reference frames (`Stills21` + optional short verification MP4).
4. Master Skill v2.4 (`SKILL.md`), `STYLE_BIBLE.md` §6, and `references/` updated so future episodes automatically nail the exact "đượm buồn mà tinh tế" look while preserving rich detail and slender L-feet animation.
5. `tasks/board.md`, `changelog/changelog.md`, patch version bump, and `npm run guard:version` pass cleanly.

## Test Plan
- Quantitative pixel telemetry script proving `ep21` luminance/saturation/vignette/contrast sits squarely inside `1.mp4`–`4.mp4` measured envelope.
- `tsc --noEmit` → 0 errors in touched modules.
- Automated Engine v2.4 invariant & skill sync check (`node animated-shorts/scripts/test-ling-v24.mjs`).
- Visual side-by-side verification of `ep21` stills vs `1.mp4`–`4.mp4` atlas + brown-ink before/after fix.
- `npm run guard:version` → `[version-guard] OK`.

## Test Evidence
- `node animated-shorts/scripts/test-ling-v24.mjs` → `[test-ling-v24] ALL CHECKS PASSED` (verified linear pure-black `inkc = vec3(0.002, 0.002, 0.003)`, `notInk` shadow-tint protection, `smoothstep(0.92, 2.0, bl)` bloom threshold, `shadowDepth`, `[128, 140, 162]` slate-blue 2-tone terminator, all 6 `moods.ts` presets + `GOUACHE`, and byte-for-byte skill reference sync).
- `animated-shorts/node_modules/.bin/tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in all touched files (`Stage.tsx`, `OrganicStickman3D.tsx`, `moods.ts`, `ep21/Episode.tsx`, `Root.tsx`).
- Pixel telemetry on `ep21` calibrated stills (`Stills21`): `edgeRatio = 0.611` (matching `1–4.mp4` average `0.635` vs over-bright `ep20` `0.753`), daytime/interior `meanL = 0.350–0.438` (matching `1–4.mp4` average `0.370`), midnight shots `meanL = 0.118–0.205`.
- Rendered & visually verified `animated-shorts/episodes/ep21/ep21_melancholic_sheet.png` (6 shots, pure-black crisp ink outlines & clean 2-tone cel face) and full 22s HD verification video `animated-shorts/episodes/ep21/out/episode_21_melancholic_master.mp4` (`660 frames`, `17.5 MB`, rendered in `41.8s`).
- `npm run guard:version` → `[version-guard] OK` (`v0.11.131`).
