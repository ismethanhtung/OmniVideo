# TASK-FAST-VIDEO-094: Episode 15 — “Thời Gian Tiết Kiệm Được Đi Đâu?” (14-shot 3D Stickman Cinema, 84.9s, 16:9)

## Metadata
- **Task ID**: `FAST-VIDEO-094`
- **Title**: Full 14-shot 3D Stickman Cinema episode `ep15` — “Thời Gian Tiết Kiệm Được Đi Đâu?” + new `MinuteRoomSet` jar-vault diorama
- **Phase**: `Phase 2 / Video Production`
- **Target Phase**: `Phase 2 / 3D Stickman Cinema`
- **Domain**: `VIDEO`
- **Task Type**: `Feature / Content Production`
- **Owner**: AI Agent
- **Status**: `In Progress`
- **Priority**: `P1`
- **Target Version**: `0.11.125`
- **Created**: 2026-12-03

## Progress Stamp
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Stills visually verified (14/14)
- [ ] Tests / render evidence captured
- [ ] Docs updated (skill notes if impacted)
- [ ] Changelog updated
- [ ] Ready for review
- [ ] Done

## Goal

Produce a complete 16:9 (1280×720 @ 30fps) 3D Stickman Cinema short on the theme
**“Thời Gian Tiết Kiệm Được Đi Đâu?”** — a person who optimises every minute into jars
but never opens them, and only learns at the end that the most expensive thing traded
away was an evening that needed no optimising.

Final duration: **84.949s (2,573 frames)** across **14 shots**.

## Context

- Built with the `video-style-3d-stickman-cinema` skill (`Stage`, `Look`, `CamKeys`, `LAYER_FX`, `LingStickman3D`).
- Reuses four verified dioramas: `SubwayPlatformSet`, `StudyDeskSet` (ep12), `BathroomMirrorSet`, `RiversideBenchSet` (ep11).
- Adds one new diorama: **`MinuteRoomSet`** — a jar vault: 4 shelf walls of labelled minute jars, a giant
  hourglass on a plinth, dust motes, warm valley lighting and a cool rim (`timeVaultLook` / `timeVaultWarmLook`).
- `ep14` is reserved by `FAST-VIDEO-093`, so this episode uses `ep15`.

## Scope

### In scope
- `animated-shorts/src/ep15/setsTime.tsx`: `Jar`, `GiantHourglass`, `DustMotes`, `MinuteRoomSet`, vault looks.
- `animated-shorts/src/ep15/Episode.tsx`: 14 shot components, hand-broken subtitle map (`SUBS`), `ClockHUD`,
  `NotificationStack`, `MemoryTag`, watercolor `TitleCard`, `Episode15`, `ShotStill15`, `StillsSequence15`.
- Non-breaking rig additions in `animated-shorts/src/ep11/LingStickman3D.tsx`: `run` and `reach` poses.
- Registration of `Short15`, `Shot15`, `Stills15` in `animated-shorts/src/Root.tsx`.
- Script, voice, timing, sound mix and render artifacts under `animated-shorts/episodes/ep15/`.

### Out of scope
- Touching `ep14` / `FAST-VIDEO-093` files.
- Changing shared ep11/ep12 sets beyond additive, non-breaking props.
- Skill rewrite (only append notes if a genuinely reusable pattern appeared).

## Acceptance Criteria

1. `episodes/ep15/timing.json` reports a total narration duration of **84.9s ± 0.3s** at **30 fps** (2,573 frames ± 3).
2. `Short15` renders 14 distinct shots in the fixed order Subway → Desk → Desk → Vault → Subway → Title card →
   Vault → Mirror → Mirror → Bench → Bench → Memory cards → Bench → Closing card.
3. Every narration line appears on screen as a **single subtitle line** (no lead/trail dangling word), synchronised
   from `timing.json` word timestamps via the `SUBS` map.
4. `npx tsc --noEmit` reports **no errors** in `src/ep15/**`, `src/Root.tsx`, or `LingStickman3D.tsx`.
5. All 14 stills are rendered from the **main `Short15` composition** at global frames and visually inspected
   (face readable, jar/hourglass/mirror framed, no camera clipping, no blown-out frame).
6. Voice track sits **−17 dB** with the BGM bed at **18 dB under** in `public/ep15/mix.wav`.
7. A preview MP4 and a balanced HD MP4 exist under `episodes/ep15/out/` and are playable (duration ≈ 84.9s).
8. Final MP4 audio and subtitle timing stay in sync at the 25%, 50%, 75% and 100% checkpoints.

## Technical Plan

1. Write `episodes/ep15/shots.json` (14 narration lines) and `story.md`; generate Piper voice
   (`node scripts/voice-piper.mjs ep15 model.onnx 1.12`) → `voice.wav` + `timing.json`.
2. Author `sound.json` (bed + timed SFX) and run `node scripts/sound.mjs ep15` → `mix.wav`.
3. Build `src/ep15/setsTime.tsx` (jar, hourglass, vault) and `src/ep15/Episode.tsx` (14 shots).
4. Register compositions in `src/Root.tsx`; typecheck.
5. Render stills from `Short15` at shot midpoints, inspect, and iterate framing/lighting.
6. Render draft preview, then balanced HD; verify audio/subtitle sync.
7. Write evidence here, update `tasks/board.md` and `changelog/changelog.md`.

## Test Plan

| # | Case | Method | Expected |
|---|------|--------|----------|
| 1 | Composition registration | `npx tsc --noEmit` | 0 errors in ep15/Root/rig |
| 2 | Shot count & timing | read `timing.json` | 14 shots, 84.9s, 2,573 frames |
| 3 | Subtitle line integrity | read `SUBS` map vs `timing.json` words | no orphan first/last word per line |
| 4 | Visual framing | 14 stills at global frames | all subjects readable, no clipping |
| 5 | Audio balance | inspect mix config + listen at checkpoints | voice forward, bed under |
| 6 | Full render | play preview + HD MP4 | 84.9s, no black frames, sync holds |
| 7 | Regression | `Short11`/`Short12`/`Short13` still render | unchanged output |

## Observability

- Remotion render logs (`--log=info`) checked for dropped frames / audio errors.
- Frame-by-frame spot checks at 4 timeline positions in the final MP4.

## Risks & Rollback

- **Risk**: flat front-facing face plane makes turned-away characters read as blank spheres.
  Mitigation: keep emotional beats frontal/3-4; darken `headColor` for deliberate back views.
- **Risk**: volumetric lamp cone washing out bench shots. Mitigation: cool fill + reduced exposure.
- **Rollback**: delete `src/ep15/`, `episodes/ep15/`, and the three `Root.tsx` registrations; no shared code depends on ep15.

## Deliverables

- `animated-shorts/src/ep15/Episode.tsx`, `animated-shorts/src/ep15/setsTime.tsx`
- `animated-shorts/episodes/ep15/{shots.json,story.md,timing.json,sound.json,stills2/*.png,out/*.mp4}`
- `animated-shorts/public/ep15/{voice.wav,mix.wav}`
- `animated-shorts/src/Root.tsx` registration
- Board + changelog updates

## Changelog Note

`FAST-VIDEO-094` — Full 14-shot 3D Stickman Cinema episode `ep15` (“Thời Gian Tiết Kiệm Được Đi Đâu?”) with a new
`MinuteRoomSet` jar-vault diorama, hand-broken synced subtitles, Piper voiceover and BGM/SFX mix.

## Execution Notes

- Stills must be shot from the **main `Short15`** composition at global frames; `Stills15`/`Freeze` resolves a
  different camera state and does not match the video.
- Render flags on this Mac: `--gl=angle --chrome-mode=chrome-for-testing --concurrency=1`.
- `voice-piper.mjs` needs the local `piper/model.onnx` (the skill’s named model no longer exists).

## Test Evidence

(filled in when renders complete)
