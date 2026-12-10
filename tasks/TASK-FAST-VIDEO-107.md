# TASK-FAST-VIDEO-107 - Original 24-Scene Full HD Episode `ep27` ("Tại sao càng lớn, ta lại càng khó kết thêm một người bạn thật sự?") + 8 Natural Crowd Scenes + Physics-Locked Dual-Character Walk

## Metadata
- **ID**: `FAST-VIDEO-107`
- **Status**: `Done`
- **Version**: `0.11.138`
- **Target Phase**: `Phase Setup / Creative Engine`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`

## Goal
1. Write a deeply moving, psychologically insightful 24-scene Vietnamese screenplay for **"Tại sao càng lớn, ta lại càng khó kết thêm một người bạn thật sự?"** (`ep27`) and synthesize natural ZeroTTS `2.zip` narration (zero BGM).
2. Build 20 brand-new 3D sets across 4 Acts (`setsAct1.tsx`–`setsAct4.tsx` + `Episode.tsx`) with:
   - `20/20` 3D `<Stage>` shots wrapped in `withGloom()` (authentic *灵魂手术刀Ling* amber ↔ dusty slate-blue gouache palette).
   - `0` indoor potted plants (`LushPottedPlant`).
   - `0` recycled room layouts from `ep22`–`ep26`.
   - `8` natural multi-person / crowd scenes (office elevator lobby, rooftop networking mixer, evening supermarket checkout, defensive shells plaza, multi-level diverging escalators atrium, neighborhood badminton hall, weekend book-café courtyard, autumn riverside two-friends walk).
   - `100%` physics-coupled locomotion via `walkAlongPath()` and `ProceduralNPC` `lane` (`>= 26m` span) — ZERO "đi mà đứng yên" (walk-in-place), ZERO sliding, ZERO moonwalking, and grounded chair/stool heights (`pos[1] = 0.11` on `y = 0.45` stools).
3. Perform mandatory 24-still visual QC (`Stills27`) before rendering Full HD `1920×1080` Balanced master `episode_27_adult_friendship_1080p.mp4`.

## Scope
- **In**: `animated-shorts/episodes/ep27/`, `animated-shorts/public/ep27/voice.wav`, `animated-shorts/src/ep27/`, `animated-shorts/src/Root.tsx`, `animated-shorts/scripts/test-ep27.mjs`, governance files.
- **Out**: `ep15` and `ep16` (untouched).

## Acceptance Criteria
1. `ep27` ZeroTTS `2.zip` voice synthesized (`voice.wav` + `timing.json` + `spans.ts`), ~3–3.5 minutes.
2. `ep27` (`Short27`, `Short27Master15`, `Stills27`) compiles cleanly (`tsc --noEmit` 0 errors in `ep27`/`engine`/`Root.tsx`), `20/20` Stages wrapped in `withGloom`, `0` `LushPottedPlant`, `0` raw `walkPose(`, `8` natural crowd scenes.
3. `scripts/test-ep27.mjs` passes all static & runtime physics checks.
4. All 24 stills rendered & visually inspected via high-res contact sheets; any framing/lighting/grounding issues fixed and re-verified before final render.
5. Full HD `1920×1080` Balanced MP4 rendered (`episode_27_adult_friendship_1080p.mp4`), verified with `ffmpeg -i`, `Chrome for Testing` cleaned up, version bumped & `npm run guard:version` passed.

## Test Plan
- `node animated-shorts/scripts/test-ep27.mjs` + `test-ep26.mjs` + `test-ling-v24.mjs` + `test-ling-v25.mjs`.
- `tsc --noEmit` typecheck.
- 24-still contact-sheet visual QC (`ep27_preview_act1_2.png`, `ep27_preview_act3_4.png`).
- `ffmpeg -i` stream verification + `npm run guard:version`.

## Test Evidence
- `node animated-shorts/scripts/test-ep27.mjs`: ALL CHECKS PASSED (21 pure-visual full-screen 3D shots + 3 `<PsychologyConceptPlate>` terminology plates at Shots 3/9/12, 0 text-on-props, 0 upright vertical broken Vietnamese text, 21/21 Stages withGloom, 0 indoor potted plants, 0 raw walkPose).
- `node animated-shorts/scripts/test-ep26.mjs`, `test-ling-v24.mjs`, `test-ling-v25.mjs`: ALL CHECKS PASSED.
- `tsc --noEmit`: 0 errors in `ep27`, `engine/ling`, `Root.tsx`.
- 24-still Visual QC (`Stills27` → `ep27_preview_act1_2.png`, `ep27_preview_act3_4.png`): verified all 24 shots (pure visual cinema across 21/24 shots including pure-visual 3D finale Shot 24 + 3 horizontal classical book-plate terminology spreads).
- Full HD Master Render (`Short27Master15`, `--scale=1.5 --crf=18`, `quality: "balanced"`): output `animated-shorts/episodes/ep27/out/episode_27_adult_friendship_1080p.mp4` (`315 MiB`, `00:03:47.61`, `1920×1080` h264 `11,288 kb/s` @ 15fps On-Twos + `aac 48kHz stereo 317 kb/s`).
- `npm run guard:version`: `[version-guard] OK` (`v0.11.138`).
