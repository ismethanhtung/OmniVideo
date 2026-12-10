# TASK-FAST-VIDEO-087: Build Asset #1 Stickman Cinema Engine & Full 20-Shot Psychology Episode (`ep10`)

## Metadata
- **Task ID**: `FAST-VIDEO-087`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / Animated Shorts`
- **Target Version**: `0.11.109`

## Progress Stamp
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added/updated
- [x] Docs updated (if impacted)
- [x] Changelog updated
- [x] Ready for review
- [x] Done

## Goal
Build a reusable Pure-2D 16:9 **Stickman Cinema** Remotion engine (`animated-shorts/src/engine/StickmanCinema.tsx`, 0% WebGL) starring the **Asset #1 (`ClassmatesEyesWidget`)** characters with 2-tone cinematic cel-shading, 12 psychological expressions, and 10 moody perspective sets — and produce **`ep10`** (*Tại Sao Bỗng Nhiên Bạn Lại Khó Chịu Với Người Bạn Thân?*, 20 shots, 1280×720 30fps) faithfully recreating the visual storytelling, lighting, and metaphors of the uploaded 3-minute reference video (`1.mp4`).

## Scope
- **In Scope**:
  - `animated-shorts/src/engine/StickmanCinema.tsx` (Asset #1 cel-shaded stickman cast, 12 expressions, 10 sketchy perspective sets, visual metaphors, camera rig, cinema subtitles).
  - `animated-shorts/episodes/ep10/` (`shots.json`, `sound.json`, `story.md`, `upload.md`, `timing.json`).
  - `animated-shorts/src/ep10/shots.tsx` & `animated-shorts/src/ep10/Episode.tsx`.
  - `animated-shorts/src/Root.tsx` (register `Short10`, `Shot10`, `Stills10` at 1280×720 30fps).
  - Unit test verification, version bump (`0.11.109`), and changelog.
- **Out of Scope**:
  - Heavy WebGL/3D Blender pipelines (100% Pure-2D SVG/Remotion for M1 MacBook Air speed).

## Acceptance Criteria
1. `StickmanCinema.tsx` implements all 6 Asset #1 head/hair/glasses designs mounted on articulated stickman bodies with 2-tone cel-shading and 12 psychological expressions.
2. `ep10` contains all 20 Vietnamese shots covering all 4 Acts (Hook, Sensory Overload, Transference Projection, People-Pleasing & Healing) and registers cleanly as `Short10`/`Shot10`/`Stills10` in `Root.tsx`.
3. `ep10` is discoverable by OmniVideo's `Animated Shorts` repository (`getAnimatedShortEpisode("ep10")`) with valid timing, sound, and shot metadata.
4. TypeScript check, Vitest suite, and `npm run guard:version` pass at `0.11.109`.

## Technical Plan
1. Create `animated-shorts/src/engine/StickmanCinema.tsx` with Asset #1 cast, cel-shading, expressions, 10 sets, and visual metaphors.
2. Create `animated-shorts/episodes/ep10/` metadata (`shots.json`, `sound.json`, `story.md`, `upload.md`, `timing.json`).
3. Create `animated-shorts/src/ep10/shots.tsx` and `animated-shorts/src/ep10/Episode.tsx` and register in `animated-shorts/src/Root.tsx`.
4. Verify with `tsc`, `vitest`, and `npm run guard:version`.

## Test Plan
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts`
- `npm run guard:version`

## Test Evidence
- `cd animated-shorts && ./node_modules/.bin/tsc --noEmit`: **0 errors** across `StickmanCinema.tsx`, `ep10/shots.tsx`, `ep10/Episode.tsx`, and `Root.tsx`.
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts`: **2 files, 11 tests passed** (including real `ep10` discovery & 20-shot integrity).
- `npm run guard:version`: **OK** at version `0.11.109`.

## Residual Risks
- Audio files (`ep10/voice.wav`, `ep10/mix.wav`) are generated on demand inside OmniVideo's Animated Shorts studio via 1-click Voice → Sound → Stills → Render MP4.
