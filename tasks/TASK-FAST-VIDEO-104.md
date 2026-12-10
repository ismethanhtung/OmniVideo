# TASK-FAST-VIDEO-104 - Anti-Recycling Original-First Rule in Master Skill v2.5 + 100% Fresh Original 24-Scene Engine v2.5 Episode `ep24` ("Trì hoãn đôi khi không phải lười biếng — mà chỉ là bạn đang đứng tại chỗ để thở") + ZeroTTS `2.zip` + 24-Still QC + Full HD 1080p Master

## Metadata
- **ID**: `FAST-VIDEO-104`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.135`

## Goal
1. Permanently codify the **Original-First, Anti-Recycling Rule** in Master Skill v2.5 (`SKILL.md` §0): prioritize designing brand-new spaces & bespoke visual metaphors per topic instead of recycling previous episode layouts.
2. Prove it immediately by building `ep24` (*"Trì hoãn đôi khi không phải lười biếng — mà chỉ là bạn đang đứng tại chỗ để thở"*) with **20/20 completely brand-new 3D mini-dioramas** (ZERO basketball court, ZERO chalkboard classroom, ZERO mirror hallway, ZERO lantern porch, ZERO 3-giants alley, ZERO checkerboard museum, ZERO yellow-stripe plaza!):
   - `TreadmillVoidRoomSet`, `OverheatingCpuDeskSet`, `StairwellLandingPauseSet`, `StickyNoteAvalancheWallSet`, `RainyBusWindowSeatSet`, `BoilingKettleStoveSet`, `UnderwaterFloatingBedroomSet`, `GiantBatteryDrainRoomSet`, `HeavyBackpackHillSlopeSet`, `CircuitBreakerFuseBoxSet`, `OldLibraryReadingNookSet`, `BotanicalGreenhouseSet`, `CrosswalkRedLightPauseSet`, `WoodenPierMistyLakeSet`, `OpenWindowBreezeCurtainSet`, `SunbeamDustMacroSet`, `CoffeePourDripStationSet`, `ParkFootbridgeWalkSet`, `FreshBlankNotebookDeskSet`, `HilltopOverlookCitySunsetSet`.
3. Synthesize 24 Vietnamese narration lines via ZeroTTS `2.zip` (zero BGM), run 24-still visual QC (`Stills24`), polish any issues, and render Full HD `1920×1080` Balanced master (`episode_24_breathe_pause_1080p.mp4`).

## Acceptance Criteria
1. Master Skill `SKILL.md` §0 updated with Original-First Anti-Recycling Rule.
2. ZeroTTS `2.zip` narration (`animated-shorts/public/ep24/voice.wav`, `episodes/ep24/timing.json`, `src/ep24/spans.ts`).
3. 4 modular bespoke Act files (`src/ep24/setsAct1.tsx`–`setsAct4.tsx`) + `Episode.tsx` (`Short24`, `Short24Master15`, `Stills24` in `Root.tsx`) with 0 recycled layouts from `ep22`/`ep23`, all 8 unconstrained typography styles, living eyes, and `tsc --noEmit` = 0 errors.
4. Automated test `animated-shorts/scripts/test-ep24.mjs` + full 24-still visual QC via `read_file` before final render.
5. Full HD `1920×1080` Balanced render (`episode_24_breathe_pause_1080p.mp4`), `Chrome for Testing` cleaned up, and OmniVideo governance closed (`board.md`, `changelog.md`, patch bump, `guard:version` OK).

## Test Plan
- `node animated-shorts/scripts/test-ep24.mjs` + `test-ling-v24.mjs` + `test-ling-v25.mjs`.
- `tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in `src/ep24/` & `Root.tsx`.
- Visual QC of all 24 `Stills24` frames via `read_file`.
- Full HD `1920×1080` stream check + `npm run guard:version` OK.

## Test Evidence
- `test-ling-v24.mjs`, `test-ling-v25.mjs`, `test-ep24.mjs` → ALL CHECKS PASSED; `tsc --noEmit` → 0 errors in `ep24`/`engine`/`Root.tsx`.
- ZeroTTS `2.zip` voice: `animated-shorts/public/ep24/voice.wav` (`17.4 MB`, `181.7s`).
- 24/24 QC stills inspected; fixed Shot 6 (bus cabin light) & Shot 14 (face/book occlusion).
- Full HD master `animated-shorts/episodes/ep24/out/episode_24_breathe_pause_1080p.mp4` (`1920×1080`, h264 + aac 48kHz, `232.8 MB`, render `3m 25s`).
- User feedback captured into Skill v2.6 (`withGloom`, no indoor potted plants, crowd scenes) in follow-up `FAST-VIDEO-105`.
