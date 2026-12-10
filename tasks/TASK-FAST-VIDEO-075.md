# [FAST-VIDEO-075] Optimize Animated Shorts Thermal & Speed for MacBook Air M1 8GB (Draft/Balanced/Final Presets + 1-Boot Stills)

## 0. Progress Stamp

- [x] DoR checklist completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added/updated (if code changed)
- [x] Version guard passed (if runtime changed)
- [x] Docs updated (if impacted)
- [x] Changelog updated
- [x] Ready for review
- [x] Done

## 1. Metadata

- Task ID: FAST-VIDEO-075
- Phase: FAST
- Target Phase: Animated Shorts Performance & Thermal Optimization
- Domain: Animated Shorts / Rendering Pipeline
- Task Type: Performance Optimization
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

Rendering stills and full MP4 videos in Animated Shorts caused severe thermal throttling and high heat on a fanless MacBook Air M1 (8GB RAM) because:
1. `Stage.tsx` rendered at `SS = 1.5` (4.66M pixels/frame), `4096x4096` shadow map, and a 32-tap DoF bokeh shader on every pixel.
2. Stills spawned `STILLS_CONCURRENCY = 4` concurrent headless Chrome instances and cold-booted Chrome 20 separate times (exhausting 8GB RAM and thrashing swap).
3. Video render always ran full 1080p `--crf=18` PNG-capture without a fast/cool Draft preview preset.

## 3. Scope

- In scope:
  - Add `RenderQuality = "draft" | "balanced" | "final"` support in `animated-shorts/src/engine/Stage.tsx` scaling supersampling (`1.0 / 1.0 / 1.25`), shadow map resolution (`1024 / 2048 / 2048`), and DoF bokeh taps (`0 / 16 / 24`).
  - Pass `quality` prop through `Episode` / `ShotStill` and add 1-boot `Stills` / `Stills2` / `Stills3` sequence compositions (using Remotion `<Freeze frame={20}>`) in `ep1/Episode.tsx`, `ep2/Episode.tsx`, `ep3/Episode.tsx`, and `Root.tsx`.
  - Update `src/lib/animated-shorts/runner.ts`:
    - Add `resolveRenderPreset(quality, outFileName)` supporting `draft` (540p, ultrafast, jpeg, `*_draft.mp4`), `balanced` (1080p, fast, jpeg, M1-friendly), and `final` (1080p, crf 18, medium).
    - Render full stills via a single 1-boot `remotion render <bundle> StillsN --sequence --scale=0.5 --concurrency=1` and rename output frames to `sNN.png`; render single-shot re-renders with `--scale=0.5` and `quality: "draft"`.
  - Add Render Quality selector (`Draft 540p — Review nhanh & mát` default, `Balanced 1080p — Mát cho M1`, `Final 1080p — Xuất bản`) in `src/features/animated-shorts/animated-shorts-panel.tsx` and forward `quality` in `POST /api/animated-shorts/episodes/[id]/run`.
  - Update unit tests, bump version (`0.11.93` -> `0.11.94`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Setting up a remote cloud EC2 Remotion render cluster.

## 4. Acceptance Criteria

1. `Stage.tsx` accepts `quality?: "draft" | "balanced" | "final"` and adjusts SS, shadow map size, and DoF shader taps accordingly.
2. `ep1`, `ep2`, `ep3` register `Stills`, `Stills2`, `Stills3` 1-boot sequence compositions in `Root.tsx`.
3. `runner.ts` uses 1-boot `--sequence` at `--scale=0.5 --concurrency=1` for full stills preview, keeping RAM usage low on 8GB machines.
4. `AnimatedShortsPanel` exposes the 3 render quality presets (defaulting to `draft` for fast, cool review) and passes `quality` to `/run`.
5. Unit tests cover `resolveRenderPreset`, `resolveCompositionNames` (including `stills`), and panel quality controls.
6. `npm run guard:version` passes.

## 5. Technical Plan

1. Upgrade `animated-shorts/src/engine/Stage.tsx` with `RenderQuality` presets (SS, shadow map size, dynamic `dofSamples` uniform).
2. Add `quality` prop and `StillsSequence` (`<Freeze>`) to `ep1/Episode.tsx`, `ep2/Episode.tsx`, `ep3/Episode.tsx`, and register `Stills`, `Stills2`, `Stills3` in `Root.tsx`.
3. Update `src/lib/animated-shorts/runner.ts`, `src/app/api/animated-shorts/episodes/[id]/run/route.ts`, and `src/features/animated-shorts/animated-shorts-panel.tsx`.
4. Update unit tests (`runner.test.ts`, `animated-shorts-panel.test.ts`) and run Vitest.
5. Bump version (`0.11.93` -> `0.11.94`), update `changelog/changelog.md`, `tasks/board.md`, and pass `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/runner.test.ts`: test `resolveCompositionNames` (`stills` field) and `resolveRenderPreset` for `draft`, `balanced`, `final`.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: verify Render Quality selector options exist in panel.
- Run `npm test` (Animated Shorts suite) and `npm run guard:version`.

## 7. Risks & Rollback

- Risk: Remotion `--sequence` filename numbering varies slightly by frame count (`element-0.png` vs `element-00.png`). Mitigation: sort numeric filenames in temp dir and map index `i` directly to `episode.shots[i].id` (`sNN.png`).
- Rollback: Revert modified files.

## 8. Execution Notes

- Added `RenderQuality` (`draft | balanced | final`) to `Stage.tsx` eliminating `SS=1.5 + 4096 shadow + 32-tap DoF` overhead in Draft/Balanced modes.
- Added 1-boot `Stills` / `Stills2` / `Stills3` sequence compositions in `ep1/ep2/ep3` + `Root.tsx` and switched full stills rendering in `runner.ts` to `--sequence --scale=0.5 --concurrency=1`.
- Added Render Quality selector (`Draft 540p` default for review, `Balanced 1080p`, `Final 1080p`) in `AnimatedShortsPanel`.

## 9. Test Evidence

- `src/lib/animated-shorts/runner.test.ts`: 4 passed (`resolveCompositionNames` with `stills`, `resolveRenderPreset` for `draft`/`balanced`/`final`, `resolveVoiceCommand`, `stopAnimatedShortJob`).
- `src/lib/animated-shorts/repository.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed (including Draft/Balanced/Final quality presets).
- `npm run guard:version`: passed.
