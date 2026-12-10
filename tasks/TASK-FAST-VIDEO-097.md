# TASK-FAST-VIDEO-097 - Full 24-Scene 3D Stickman Cinema Episode (`ep18`): "Tại sao càng lớn, nỗi buồn của đàn ông lại không thể kể cho bạn thân nghe?" + Engine v2.1 Acting & FX Upgrades

## Metadata
- **ID**: `FAST-VIDEO-097`
- **Status**: `Done`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`
- **Version**: `0.11.128`

## Goal
Produce a full-length (~3m 00s, 24 completely distinct scenes, no voice/music per user request) 16:9 HD 3D Stickman Cinema episode (`ep18`) built on Engine v2 (`OnTwos`, 3-layer Line Boil, tapered brush-pen faces with snappy 4–8 frame transitions + head-pop squash/stretch, 2-tone cel shading, watercolor paper grain, 2D/3D hybrid FX), showcasing living character animation across 20 unique 3D Mini-Dioramas and 4 gouache/Polaroid 2D interludes. Sync all reusable upgrades back into `.agents/skills/video-style-3d-stickman-cinema/`.

## Acceptance Criteria
1. Upgrade `engine/ling/poseRig.ts` with 12 expressive storytelling poses (`sitTable`, `raiseGlass`, `sitSlumpHandsDown`, `sitCarSteer`, `sitGamer`, `patBack`, `hammerRepairUp`, `hammerRepairDown`, `holdBoulder`, `holdCanToCheek`, `leanRailing`, `waveSensor`) + `addHeadPop()`, `addTalkGesture()`, and `mirrorPose()`.
2. Upgrade `engine/ling/fx2d.tsx` with Vietnamese-safe serif stack in `Letterbox`, reusable `RainOverlay`, and `PolaroidCard`.
3. Build `animated-shorts/src/ep18/` (`setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, `setsAct4.tsx`, `Episode.tsx`) covering all 24 approved scenes with distinct 3D sets, background NPCs/life, and expressive character acting.
4. Register `Short18` and `Stills18` in `animated-shorts/src/Root.tsx`; verify 0 TypeScript errors in `engine/*`, `ep18/*`, `Root.tsx`.
5. Visually inspect all 24 preview stills (`episodes/ep18/stills/element-00..23.png`), fix all framing/camera issues, and render full HD MP4 (`episodes/ep18/out/episode_18_men_friendship.mp4`).
6. Sync all new reusable poses, 2D FX, and skill docs into `.agents/skills/video-style-3d-stickman-cinema/`, update `tasks/board.md` & `changelog/changelog.md`, bump patch version, and pass `npm run guard:version`.

## Test Evidence
- `animated-shorts/node_modules/.bin/tsc -p animated-shorts/tsconfig.json --noEmit` → 0 errors in `ep18/*`, `engine/ling/*`, `Root.tsx`.
- Rendered & visually inspected all 24 stills (`element-00.png`..`element-23.png`), caught and fixed 6 framing/prop polish details (Shot 2 POV phone framing, Shot 5 elevator macro height, Shot 6 steering wheel clearance, Shot 8 park duo separation & dog walker depth, Shot 10 wrench clearance, Shot 15 overpass 3/4 face & highway angle, Shot 23 riverside walk separation), and re-verified fixed stills.
- Rendered full HD video `animated-shorts/episodes/ep18/out/episode_18_men_friendship.mp4` (`1280×720`, 5,380 frames = 2m 59.3s @ 30fps, `101.9 MB` / `97M` in `5m 31s`) and killed `Chrome for Testing`.
- Synced `poseRig.ts`, `fx2d.tsx`, and `SKILL.md` into `.agents/skills/video-style-3d-stickman-cinema/`.
- `npm run guard:version` → `[version-guard] OK` (`0.11.128`).
