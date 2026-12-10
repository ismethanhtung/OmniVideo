# TASK-FAST-VIDEO-096 - Deep Frame-by-Frame Reverse Engineering of 灵魂手术刀Ling (`1.mp4`, `2.mp4`, `3.mp4`), Engine v2 Upgrade (`OnTwos`, Line Boil, Brush-Pen Face Rig, 2-Tone Cel, 2D/3D FX), `ep17` Ling Style Lab Showcase & Master Skill v2

## Metadata
- **ID**: `FAST-VIDEO-096`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.127`

## Goal
Reverse-engineer every micro-detail of `public/video/1.mp4`, `public/video/2.mp4`, and `public/video/3.mp4` (*灵魂手术刀Ling*) via exact frame extraction and pixel-diff analysis, upgrade `animated-shorts/src/engine/` (`Stage.tsx` + `engine/ling/`) to match the authentic hand-drawn 2D/3D look, render a verification showcase (`ep17` — `episode_17_ling_style_lab.mp4`), and package all findings, scripts, and reference modules into `.agents/skills/video-style-3d-stickman-cinema/`.

## Acceptance Criteria
1. Quantitative frame-by-frame analysis of `1.mp4`, `2.mp4`, `3.mp4` documented in `.agents/skills/video-style-3d-stickman-cinema/references/STYLE_BIBLE.md` + reusable extraction/measurement scripts in `scripts/`.
2. `Stage.tsx` supports stepped post-process ink line boil (`boil`, `boilFps`) + watercolor paper FBM mottling & stepped grain (`paper`, `grain`).
3. `engine/ling/` upgraded with `<OnTwos>` 15fps cadence, tapered brush-pen `faceRig.ts` v2 (zero white eye-fill, leaf brows, `> <` laugh chevrons, watery `shine` pupils, `anger` vein, `teeth`, clean D-mouth clip, snappy `snap` transitions), 2-tone cel shading + variable-thickness boiling outline in `OrganicStickman3D.tsx` (synchronous `useMemo` CanvasTexture draw), expanded `poseRig.ts`, and `fx2d.tsx` (`SoundRings`, `SpeedLines`, `WhiteFlash`, `IrritationOrbs`, `Letterbox`, `WatercolorPaper`, `ThesisWord`, `LingSubtitle`).
4. `ep17` ("Ling Style Lab", 8 iconic recreated shots, 30.6s @ 30fps) passes `tsc`, renders 8 clean stills and full HD `episode_17_ling_style_lab.mp4`.
5. `.agents/skills/video-style-3d-stickman-cinema/SKILL.md` and `references/` updated with all v2 engine modules, `ep17` sets/episode templates, and engineering guardrails.

## Test Evidence
- `animated-shorts/node_modules/.bin/tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in `Stage.tsx`, `engine/ling/*`, `ep17/*`, and `Root.tsx`.
- Visual inspection of all 8 stills (`animated-shorts/episodes/ep17/stills/element-0.png` .. `element-7.png`) verified clean expressions, D-mouth clip, Vietnamese `CÔ ĐƠN` serif rendering, sunset alley, wall shadow, POV phone arms, manga speed lines, and watery `shine` pupils.
- Rendered full HD video `animated-shorts/episodes/ep17/out/episode_17_ling_style_lab.mp4` (`1280×720`, 918 frames = 30.6s, `17.9 MB` in `56.7s` on MacBook Air M1) and cleaned up `Chrome for Testing`.
- Quantitative frame-to-frame pixel-diff verification on `episode_17_ling_style_lab.mp4 @5.0s` confirmed exact `HOLD (0.020) -> STEP+BOIL (0.660..3.010) -> HOLD (0.005..0.020)` 15fps "On Twos" cadence + line boil.
- `npm run guard:version` → `[version-guard] OK` (`0.11.127`).
