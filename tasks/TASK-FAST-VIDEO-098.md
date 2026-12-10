# TASK-FAST-VIDEO-098 - Deep Study of `public/video/4.mp4` (Slender Proportions, Authentic L-Feet, Natural Walk Kinematics, Wider Framing, Brighter Vibrant Palette, Grey Crowd Contrast) + Engine v2.2 Upgrade + `ep19` Lab + Master Skill v2.2

## Metadata
- **ID**: `FAST-VIDEO-098`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.129`

## Goal
1. Frame-by-frame reverse-engineer `public/video/4.mp4` (*为什么真正的进步，往往伴随痛苦？* — *灵魂手术刀Ling*), focusing on slender body/neck proportions, thin calligraphic limbs, delicate `✕` hands, authentic outward-forward L-shaped feet (`┘ └` / `└ └`), natural knee-lift & drooping-toe walk kinematics, wider breathing camera framing, brighter pastel lighting (cobalt-blue nights & dusk bokeh), matte grey faceless crowd contrast, and split-screen editorial overlays.
2. Upgrade `OrganicStickman3D.tsx`, `poseRig.ts`, and `fx2d.tsx` to Engine v2.2.
3. Build and render verification showcase `ep19` (`episode_19_v4_upgrade_lab.mp4`) recreating 4 iconic shots from `4.mp4` + side-profile bright park walk.
4. Comprehensively update `.agents/skills/video-style-3d-stickman-cinema/` (`SKILL.md`, `STYLE_BIBLE.md`, `references/`) capturing everything learned from `ep17`, `ep18`, and `4.mp4`.

## Acceptance Criteria
1. 55-frame overview + consecutive walking/foot strip extraction from `public/video/4.mp4` documented in `STYLE_BIBLE.md` §5.
2. `OrganicStickman3D.tsx` v2.2: slender proportions (`headR = 0.345`, visible `0.095m` neck gap, thin limbs `r = 0.010–0.0135`, tiny `✕` hands `0.072`), authentic outward-forward L-feet (`lFootTip`/`rFootTip`), soft ground contact shadow disc (`LAYER_FX`), brighter pastel 2-tone cel ramp (`[156, 164, 178]`), and `isBlank` matte crowd mode.
3. `poseRig.ts` v2.2: rebuilt `walkPose()` with crisp outward-forward knee lift, lifted trailing ankle with drooping toe tip, flat grounded stance foot, tucked slender arms, plus `squatDown`, `sitStudyDesk`, `holdStringRight`, `holdBalloonLeft`.
4. `fx2d.tsx` v2.2: added `<SplitEditorialCard>` live half-screen editorial overlay.
5. `ep19` (`Short19` / `Stills19`) passes `tsc`, stills & video frame visually verified, full HD MP4 (`episode_19_v4_upgrade_lab.mp4`) rendered cleanly and `Chrome for Testing` killed.
6. `SKILL.md` v2.2 rewritten with complete 4-act director workflow, all 10 guardrails, camera distance & bright palette tables, and all Engine v2.2 & `ep19` code synced into `references/`.

## Test Evidence
- `animated-shorts/node_modules/.bin/tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in `engine/ling/*`, `ep18/*`, `ep19/*`, `Root.tsx`.
- Visual inspection of `Stills19` (`element-0.png`..`element-4.png`) + verified Shot 4 chair-clearance fix on rendered MP4 frame (`/tmp/ep19_shot4_check.png`).
- Rendered full HD video `animated-shorts/episodes/ep19/out/episode_19_v4_upgrade_lab.mp4` (`1280×720`, 710 frames = 23.7s, `16.1 MB` in `47.6s`) and killed `Chrome for Testing`.
- `npm run guard:version` → `[version-guard] OK` (`0.11.129`).
