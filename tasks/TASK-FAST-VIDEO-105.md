# TASK-FAST-VIDEO-105 - Skill v2.6 Style Lock (`withGloom` "u ám hơn một chút", No Indoor Potted Plants, Crowd Scenes) + Original 24-Scene Episode `ep25` ("Làm sao để kiên trì trong những ngày nỗ lực mà chẳng có bất kỳ phản hồi nào?") + Full HD 1080p

## Metadata
- **ID**: `FAST-VIDEO-105`
- **Status**: `Done`
- **Version**: `0.11.136`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`

## Goal
1. Lock user style feedback permanently: `withGloom()` subtle melancholic grade in `moods.ts`, ban indoor `LushPottedPlant`, forbid off-palette hues (teal/bright), and require natural crowd scenes — codified in `SKILL.md` §0.
2. Produce `ep25` with a stronger, more creative script and 20 brand-new sets (no reuse of ep22–ep24 layouts), including ~8 natural crowd scenes (night market, station concourse, marathon, award audience, umbrella sea, open-mic café, dawn commuters, thousand-windows city).
3. ZeroTTS `2.zip` narration, 24-still QC, Full HD `1920×1080` master.

## Acceptance Criteria
1. `withGloom` exported + synced to skill references; `SKILL.md` §0 rules 3–4 added.
2. `ep25` voice/timing/spans, 4 Act set files + `Episode.tsx` (`Short25`, `Short25Master15`, `Stills25`), every Stage wrapped in `withGloom`, zero `LushPottedPlant`, `tsc` clean.
3. `scripts/test-ep25.mjs` passes (24 shots, no potted plants, withGloom usage, crowd sets present).
4. 24/24 stills inspected and fixed before final render.
5. Full HD master rendered, Chrome cleaned, governance closed.

## Test Plan
- `node animated-shorts/scripts/test-ep25.mjs` + `test-ling-v24/v25`.
- `tsc --noEmit` (0 errors in ep25/engine/Root).
- Visual QC of `Stills25` contact sheets.
- ffmpeg stream check of final MP4 + `npm run guard:version`.

## Test Evidence
- `node animated-shorts/scripts/test-ep25.mjs`: ALL CHECKS PASSED (24 shots, 181.5s voice, 20/20 Stages wrapped in `withGloom`, 0 `LushPottedPlant`, 8 natural crowd sets).
- `node animated-shorts/scripts/test-ling-v24.mjs` & `test-ling-v25.mjs`: ALL CHECKS PASSED.
- `tsc --noEmit`: 0 errors in `ep25`, `engine/ling`, `Root.tsx`.
- 24-still Visual QC (`Stills25` → `ep25_preview_act1_2.png`, `ep25_preview_act3_4.png`): inspected all 24 shots, fixed 6 framing/lighting items (Shots 2, 10, 15, 17, 18, 20), re-rendered & verified 24/24 clean.
- Full HD Master Render (`Short25Master15`, `--scale=1.5 --crf=18`, `quality: "balanced"`): `17:19:35` → `17:22:59` (`3m 24s`), output `animated-shorts/episodes/ep25/out/episode_25_no_feedback_1080p.mp4` (`230 MiB / 240.8 MB`, `00:03:03.15`, `1920×1080` h264 `10,198 kb/s` @ 15fps On-Twos + `aac 48kHz stereo 317 kb/s`), Chrome cleaned up.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.136`).
