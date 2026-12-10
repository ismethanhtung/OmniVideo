# TASK-FAST-VIDEO-099 - Full 24-Scene High-Quality 1080p Episode (`ep20`): "Nghiện thức khuya không phải vì không buồn ngủ — mà là 'trả thù cho một ngày không thuộc về mình'" with ZeroTTS Voice Clone (`2.zip`, No Music) + Seeded Procedural `decor3d.tsx` Library + Skill v2.3

## Metadata
- **ID**: `FAST-VIDEO-099`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.130`

## Goal
Produce a complete, adult-detail 24-scene Full HD 1080p (`1920×1080`, `--scale=1.5 --crf=18`) 3D Stickman Cinema episode (`ep20`) built on Engine v2.2/v2.3 with synced Vietnamese voiceover generated via ZeroTTS voice clone `2.zip` (ZERO background music), expand reusable seeded procedural set-dressing components (`decor3d.tsx` v2.3), and codify Zero Dead-Space, Originality Over Recycling, and Seeded Procedural Asset rules into Master Skill v2.3.

## Acceptance Criteria
1. Synthesize clean Vietnamese voiceover for all 24 shots using ZeroTTS warm daemon + `public/clone /2.zip` (`public/ep20/voice.wav`, `episodes/ep20/timing.json`, 188.1s, no BGM).
2. Build rich, high-density adult production sets across `animated-shorts/src/ep20/` (`setsAct1..4.tsx`, `Episode.tsx`, `spans.ts`) covering all 24 scenes synced to `timing.json`.
3. Create & expand `animated-shorts/src/engine/ling/decor3d.tsx` v2.3 with reusable architectural & seeded procedural components (`ProceduralTree`, `ProceduralNPC`, `LivedInBed`, `WardrobeCabinet`, `DrinkMugProp`, `ParkBenchProp`, `StreetLampProp`, `RoomTrim`, `DetailedCityWindow`, `StuffedBookshelf`, `WallACUnit`, `WallPosterCluster`, `DeskClutterPack`, `LushPottedPlant`) and sync into `.agents/skills/video-style-3d-stickman-cinema/references/decor3d.tsx`.
4. Render & visually inspect all 24 preview stills (`Stills20`), present preview contact sheets (`ep20_preview_review.md`) for user sign-off before rendering full 1080p MP4.
5. Render Full HD 1080p MP4 (`episodes/ep20/out/episode_20_revenge_bedtime_1080p.mp4`), verify `1920×1080` video + `48kHz` AAC voice audio via `ffprobe`, and kill `Chrome for Testing`.
6. Update `SKILL.md` to v2.3 with user-mandated density/originality/procedural rules, update `tasks/board.md` & `changelog/changelog.md`, bump patch version, and pass `npm run guard:version`.

## Test Evidence
- ZeroTTS `2.zip` synthesis (`voice-zerotts.mjs ep20 2.zip 1.0` via warm daemon) → 24/24 shots (`188.1s`, `4.10 words/s`, `public/ep20/voice.wav`).
- `animated-shorts/node_modules/.bin/tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in `decor3d.tsx`, `engine/ling/*`, `ep20/*`, `Root.tsx`.
- Visual QC of all 24 high-detail stills (`ep20_preview_act1_2.png` & `ep20_preview_act3_4.png`) reviewed and approved by user.
- Rendered Full HD 1080p master `animated-shorts/episodes/ep20/out/episode_20_revenge_bedtime_1080p.mp4` (`5,675 frames = 3m 09s`, `278.1 MB` in `6m 25s`), verified via `remotion ffprobe` (`h264 1920×1080 30fps` + `aac 48000Hz` voice), and killed `Chrome for Testing`.
- `npm run guard:version` → `[version-guard] OK` (`0.11.130`).
