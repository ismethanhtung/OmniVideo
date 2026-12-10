# TASK-FAST-VIDEO-103 - Full A-to-Z 24-Scene Flagship Episode `ep23` ("Tại sao càng cố làm vừa lòng tất cả mọi người, bạn lại càng ít được tôn trọng?") — ZeroTTS `2.zip` Voice + 24 Bespoke Engine v2.5 Scenes + 24-Still QC + Full HD 1080p Render + Exact Timing Telemetry

## Metadata
- **ID**: `FAST-VIDEO-103`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.134`

## Goal
Produce a museum-grade, end-to-end 24-scene (~2m 45s) 3D Stickman Cinema masterpiece (`ep23`) on Engine v2.5 surpassing `ep22` in visual craft, storytelling originality, living eye acting, Vietnamese typography clarity (`27px` captions, Vietnamese-safe sans/serif stacks), and Full HD `1920×1080` Balanced rendering (full 16-tap optical DOF + 3-ring emissive bloom + pure-black linear ink + melancholic `LING_CINEMA` color grading), while accurately measuring both total end-to-end duration (from prompt `16:28:47`) and render-only duration.

## Acceptance Criteria
1. Synthesize all 24 Vietnamese narration lines via ZeroTTS clone `2.zip` (`animated-shorts/public/ep23/voice.wav`, `episodes/ep23/timing.json`, `src/ep23/spans.ts`), zero BGM.
2. Build 4 bespoke Act 3D diorama modules (`src/ep23/setsAct1.tsx`–`setsAct4.tsx`) + `src/ep23/Episode.tsx` (`Short23`, `Short23Master15`, `Stills23` in `Root.tsx`) featuring 20 brand-new high-density sets (Overloaded Office Desk, Group Round-Table Banquet, Rainy Bus Stop Umbrella, Late-Night Chat Desk, Midnight Balcony, Surreal Giant Seesaw Room, Glass Conference Corridor, Low-Angle 3 Looming Giants Alley, Chameleon Mask Wall, Scarcity Showcase Shopfront, Chalkboard Classroom, Mirror Hallway, Busy Crossing Plaza, Rooftop Chain-Link Sunset, Rainy Cafe Table OTS, Sunset Bokeh Macro, Clean Respectful Desk Callback, Sunlit Walk Avenue, Lantern Equal Tea Table, Continuous Crane-Up Finale) + all 8 unconstrained typography styles from `5.mp4`.
3. Run `tsc --noEmit` (0 errors in touched modules) + automated verification test `animated-shorts/scripts/test-ep23.mjs`.
4. Render all 24 preview stills (`Stills23`), visually inspect EVERY single one of the 24 frames via `read_file`, fix any framing/lighting/text imperfections, and re-verify before final render.
5. Render Full HD `1920×1080` Balanced master (`episode_23_people_pleaser_1080p.mp4` via native 15fps On-Twos `Short23Master15` with full DOF & 3-ring bloom), measure exact render duration & total elapsed duration, clean up `Chrome for Testing`, verify output streams, and close OmniVideo governance (`board.md`, `changelog.md`, patch bump, `guard:version` OK).

## Test Plan
- ZeroTTS voice generation & 24-shot timing sync check.
- `tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in `src/ep23/` & `Root.tsx`.
- `node animated-shorts/scripts/test-ep23.mjs` + `test-ling-v24.mjs` + `test-ling-v25.mjs` → all pass.
- Visual inspection of all 24 rendered `Stills23` frames (contact sheets via `read_file`).
- Full HD `1920×1080` MP4 stream verification (`h264` + `aac 48kHz`) + `npm run guard:version` OK.

## Test Evidence
- ZeroTTS `2.zip` synthesis: `animated-shorts/public/ep23/voice.wav` (`17.8 MB`, `185.6s`, 24 shots synced in `episodes/ep23/timing.json`).
- `node animated-shorts/scripts/test-ling-v24.mjs` + `test-ling-v25.mjs` + `test-ep23.mjs` → ALL CHECKS PASSED.
- `tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in all `ep23`, `engine/`, and `Root.tsx` files.
- Rendered & visually inspected all 24 QC stills (`Stills23`, fixed 5 framing/visibility details on Shots 1, 4, 7, 8, 20, 21 and re-verified 24/24 before final render).
- Rendered Full HD `1920×1080` Balanced master `animated-shorts/episodes/ep23/out/episode_23_people_pleaser_1080p.mp4` (`1920×1080`, `10,803 kb/s` h264, `aac 48kHz stereo 317 kb/s`, `00:03:07.20`, `248 MiB / 260.3 MB`).
- Exact timings: Prompt → Video = `16m 39s` (`16:28:47` → `16:45:26`); Render Start → Video = `3m 35s` (`16:41:51` → `16:45:26`, `192.1s` frames + `8.6s` mux).
- `Chrome for Testing` cleaned up; `npm run guard:version` → `[version-guard] OK` (`v0.11.134`).
