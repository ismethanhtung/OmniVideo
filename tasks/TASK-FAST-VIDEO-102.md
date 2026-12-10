# TASK-FAST-VIDEO-102 - Full 24-Scene Masterpiece Episode (`ep22`: "Tại sao đôi khi phải 'mất đi một thứ rất quan trọng', con người mới thực sự tỉnh giấc?") Built on Engine v2.5 + ZeroTTS `2.zip` Voice + 24-Scene Preview QC + 1080p Full HD Master

## Metadata
- **ID**: `FAST-VIDEO-102`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.133`

## Goal
Produce our flagship 24-scene (~3m 15s, 4 Acts) 3D Stickman Cinema film `ep22` showcasing every Engine v2.4 & v2.5 breakthrough without rushing:
- Authentic melancholic "đượm đượm buồn" lighting (`moods.ts` `LING_CINEMA`, linear pure-black ink, 3-ring emissive bloom, cool slate-blue 2-tone cel face).
- Living eye acting (`autoBlink`, `autoSaccade`, `gloom` forehead lines, `awkwardSweat`, `gentleClosed`, `shine`, `tears`) + accessories (`cap`, `fedora`, `ponytail`, `bowtie`, glowing `chestGap`).
- Museum-grade bespoke 3D mini-dioramas across all 4 acts using `<PainterlyTree>`, `<UrbanApartmentFacade>` (iron grilles, AC, laundry, rolling shutters), `<OverheadWires>`, `<ChainLinkFence>`, `<SpeechRibbon3D>`, surreal "Museum of Things Taken For Granted", Subway Carriage, Rainy Laundromat OTS, Extreme Low-Angle 3 Towering Grey Figures Alley, Giant Hourglass Square, Chalkboard Classroom, and Continuous Crane-Up Golden Avenue.
- All 8 unconstrained editorial typography & transition layouts from `5.mp4` (`MinimalSilhouetteCard`, `PiPEditorialFrame`, `Letterbox`, `GhostWatermarkTitle`, `SplitEditorialCard`, `WatercolorPaper`, `ZoomCutTransition`).
- Synthesized Vietnamese narration via ZeroTTS clone `2.zip` (zero BGM), exact per-shot timing sync, full 24-scene preview contact sheet inspection & user review before final 1080p render.

## Acceptance Criteria
1. Synthesize all 24 Vietnamese voiceover lines using ZeroTTS clone `2.zip` (`animated-shorts/public/ep22/voice.wav`, `episodes/ep22/timing.json`, `src/ep22/spans.ts`).
2. Build 4 modular act set files (`src/ep22/setsAct1.tsx`..`setsAct4.tsx`) + `src/ep22/Episode.tsx` (`Short22`, `Stills22` registered in `Root.tsx`) with zero dead space, zero recycled bare rooms, all 8 typography styles, and rich micro-acting.
3. Verify `tsc --noEmit` (0 errors in touched modules) + automated `ep22` structural/style test script (`scripts/test-ep22.mjs`).
4. Render all 24 preview stills (`Stills22`), visually inspect EVERY single frame for ink crispness, head lighting, face visibility, typography legibility, and Vietnamese diacritics; fix any imperfections and present high-res contact sheets to the user.
5. After preview approval (or on user go-ahead), render Full HD 1080p master (`--scale=1.5 --crf=18`, `--public-dir=...`), clean up `Chrome for Testing`, and close OmniVideo governance (`board.md`, `changelog.md`, version bump, `guard:version`).

## Test Plan
- ZeroTTS voice generation verification (`voice.wav` non-empty, 24 synced spans in `spans.ts`).
- `tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in `src/ep22/` & `Root.tsx`.
- `node animated-shorts/scripts/test-ep22.mjs` → verifies 24 scenes, all 8 typography styles, `PainterlyTree`, `UrbanApartmentFacade`, `moods.ts` usage, and voice sync.
- Visual QC of all 24 rendered `Stills22` frames via `read_file` + fixed Vietnamese font verification.
- Fast 15fps draft MP4 stream verification (`640×360`, h264 + aac 48kHz) + `npm run guard:version` OK.

## Test Evidence
- ZeroTTS `2.zip` synthesis: `animated-shorts/public/ep22/voice.wav` (`14.9 MB`, `155.5s`, 24 shots synced in `episodes/ep22/timing.json`).
- `node animated-shorts/scripts/test-ling-v24.mjs` → `[test-ling-v24] ALL CHECKS PASSED`.
- `node animated-shorts/scripts/test-ling-v25.mjs` → `[test-ling-v25] ALL CHECKS PASSED` (incl. Vietnamese-safe sans font guard preventing `'PingFang SC'` before system sans).
- `node animated-shorts/scripts/test-ep22.mjs` → `[test-ep22] ALL CHECKS PASSED`.
- `tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in all `ep22`, `engine/`, and `Root.tsx` files.
- Visually inspected all 24 preview stills (`Stills22`) + re-verified Vietnamese diacritics on Shots 3 & 9 (`HIỂN NHIÊN`, `ĐÁNH MẤT`) + refined `27px` subtitles.
- Rendered turbo 15fps draft preview `animated-shorts/episodes/ep22/out/episode_22_draft_fast.mp4` (`640×360`, 15fps native On-Twos, `00:02:37.08`, `18 MB`, h264 + aac 48kHz stereo, rendered in `230.5s`) and cleaned up `Chrome for Testing`.
- `npm run guard:version` → `[version-guard] OK` (`v0.11.133`).
