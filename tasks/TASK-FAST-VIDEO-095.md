# TASK-FAST-VIDEO-095: Episode 16 — “Tại Sao Ta Luôn Chuẩn Bị Cho Điều Tồi Tệ Nhất?” (14-shot 3D Stickman Cinema, 80.4s, 16:9)

## Metadata
- **Task ID**: `FAST-VIDEO-095`
- **Title**: Full 14-shot 3D Stickman Cinema episode `ep16` — “Tại Sao Ta Luôn Chuẩn Bị Cho Điều Tồi Tệ Nhất?” + **10 brand-new sets**
- **Phase**: `Phase 2 / Video Production`
- **Target Phase**: `Phase 2 / 3D Stickman Cinema`
- **Domain**: `VIDEO`
- **Task Type**: `Feature / Content Production`
- **Owner**: AI Agent
- **Status**: `In Progress`
- **Priority**: `P1`
- **Target Version**: `0.11.127`
- **Created**: 2026-12-04

## Progress Stamp
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [ ] Stills visually verified (14/14)
- [ ] Tests / render evidence captured
- [ ] Docs updated (skill notes if impacted)
- [ ] Changelog updated
- [ ] Ready for review
- [ ] Done

## Goal

Produce a complete 16:9 (1280×720 @ 30fps) 3D Stickman Cinema short on the theme
**“Tại Sao Ta Luôn Chuẩn Bị Cho Điều Tồi Tệ Nhất?”** — a person who rehearses every worst case,
packs an umbrella into sunshine and writes a will while waiting for test results, then discovers
the worst never arrived and the best years were spent in a defensive posture.

Final duration: **80.38s (2,412 frames)** across **14 shots**. Narration **79.582s / 319 words**.

## Context

- Built with the `video-style-3d-stickman-cinema` skill (`Stage`, `Look`, `CamKeys`, `LAYER_FX`, `LingStickman3D`).
- **No set is reused.** All 10 dioramas are new for ep16. ep11/ep12/ep15 sets were used only as a *style reference*
  (chunky low-poly boxes, one real key light, ink edges, DOF), per the user's explicit instruction.
- New dioramas: `Bedroom12F`, `LobbyMorning`, `OpenOffice810`, `CornerCafe`, `BasementParking`,
  `ClinicWaiting`, `ClassroomPast`, `KitchenPast`, `RainStreet`, `RooftopNight`.
- Only the engine and the `LingStickman3D` rig are shared. The rig has no lying pose, so shots 1–2 stage the
  character **sitting up in bed** to keep the face readable and the emotion frontal.
- `ep15` is `FAST-VIDEO-094`, `ep14` is `FAST-VIDEO-093`, so this episode uses `ep16`.

## Scope

### In scope
- `animated-shorts/src/ep16/setKit.tsx`: shared canvas-texture helpers, `Note`, `GlowPlane`, `Silhouette`,
  `Rain`, `CityWindows`, plus 11 `Look` presets (night bedroom → rooftop).
- `animated-shorts/src/ep16/setsA.tsx`: `Bedroom12FSet`, `LobbyMorningSet`, `OpenOffice810Set`, `CornerCafeSet`,
  `BasementParkingSet` (+ in-car driver staging).
- `animated-shorts/src/ep16/setsB.tsx`: `ClinicWaitingSet`, `ClassroomPastSet`, `KitchenPastSet`,
  `RainStreetSet`, `RooftopNightSet`.
- `animated-shorts/src/ep16/ui.tsx`: hand-broken `SUBS` map (14 shots), word-accurate `SyncedSubtitle`,
  `MonoPill`, 2D watercolor `TitleCard` (umbrella under a sun), `ClosingQuote`.
- `animated-shorts/src/ep16/shotsA.tsx` / `shotsB.tsx`: the 14 shot components.
- `animated-shorts/src/ep16/Episode.tsx`: `Episode16`, `ShotStill16`, `StillsSequence16`, audio wiring.
- `animated-shorts/src/ep16/spans.ts`: frame math from `timing.json`.
- Registration of `Short16`, `Shot16`, `Stills16` in `animated-shorts/src/Root.tsx`.
- Script, voice, timing, sound mix and render artifacts under `animated-shorts/episodes/ep16/`.

### Out of scope
- Touching `ep15` / `FAST-VIDEO-094` files.
- Changing shared ep11/ep12 sets or the rig's behaviour.
- Reusing any existing diorama.
- Skill rewrite (only append notes if a genuinely reusable pattern appeared).

## Acceptance Criteria

1. `episodes/ep16/timing.json` reports a total narration duration of **79.58s ± 0.3s** at **30 fps**
   (2,375 narration frames; composition 2,412 frames with the 0.8s tail).
2. `Short16` renders 14 distinct shots in the fixed order: Bedroom → Bedroom(ceiling cinema) → Lobby → Office(cold) →
   Office(warm) → Title card → Classroom → Kitchen → Café → Basement → Clinic → Rain street → Rooftop → Rooftop wide.
3. **All 10 dioramas are new**; `src/ep16/**` imports no set from `ep11`/`ep12`/`ep15`.
4. Every narration line appears on screen as a **single subtitle line** (no orphan lead/trail word), synchronised
   from `timing.json` word timestamps via the `SUBS` map.
5. `npx tsc --noEmit` reports **no errors** in `src/ep16/**` or `src/Root.tsx`.
6. All 14 stills are rendered from the **main `Short16` composition** at global frames and inspected
   (face readable, subject framed, no camera clipping, no blown-out or black frame).
7. Voice track sits **−17 dB** with the BGM bed at **18 dB under** in `public/ep16/mix.wav`.
8. A draft preview MP4 and a balanced HD MP4 exist under `episodes/ep16/out/` and are playable (≈80.4s).
9. Final MP4 audio and subtitle timing stay in sync at the 25%, 50%, 75% and 100% checkpoints.

## Technical Plan

1. Write `episodes/ep16/shots.json` (14 narration lines) and `story.md`; generate Piper voice
   (`node scripts/voice-piper.mjs ep16 model.onnx 1.12`) → `voice.wav` + `timing.json`.
2. Author `sound.json` (bed + timed SFX) and run `node scripts/sound.mjs ep16` → `mix.wav`.
3. Build `src/ep16/setKit.tsx`, `setsA.tsx`, `setsB.tsx` (10 new dioramas + looks).
4. Build `src/ep16/ui.tsx`, `shotsA.tsx`, `shotsB.tsx`, `Episode.tsx`; register in `src/Root.tsx`.
5. Typecheck, render 14 stills from `Short16` at shot midpoints, inspect, iterate framing/lighting.
6. Render draft preview, then balanced HD; verify audio/subtitle sync.
7. Write evidence here, update `tasks/board.md` and `changelog/changelog.md`.

## Test Plan

| # | Case | Method | Expected |
|---|------|--------|----------|
| 1 | Composition registration | `npx tsc --noEmit` | 0 errors in ep16/Root |
| 2 | Shot count & timing | read `timing.json` | 14 shots, 79.58s, 2,412 frames total |
| 3 | New-set guarantee | grep `import` in `src/ep16` | no ep11/ep12/ep15 set imports (rig only) |
| 4 | Subtitle line integrity | read `SUBS` map vs `timing.json` words | sums equal word count per shot |
| 5 | Visual framing | 14 stills at global frames | subjects readable, no clipping/blank |
| 6 | Audio balance | inspect mix config + listen at checkpoints | voice forward, bed under |
| 7 | Full render | play preview + HD MP4 | 80.4s, no black frames, sync holds |
| 8 | Regression | `Short15` still renders | unchanged output |

## Observability

- Remotion render logs (`--log=info`) checked for dropped frames / audio errors.
- Frame-by-frame spot checks at 4 timeline positions in the final MP4.
- Stills verified for luminance spread, colour variety and edge energy with `scripts/check-stills.cjs`
  (no blank/black/over-exposed frames), plus direct visual review.

## Risks & Rollback

- **Risk**: flat front-facing face plane makes turned-away characters read as blank spheres.
  Mitigation: keep emotional beats frontal/3-4; darken `headColor` for deliberate back views (shot 14 exit).
- **Risk**: neon rain street over-blooming. Mitigation: negative-style glows on `LAYER_FX`, low exposure, fog.
- **Risk**: 10 new sets drifting into reused layouts. Mitigation: each set has a distinct silhouette anchor
  (bed/fan, mailbox wall, desk grid, rainy glass, car cutaway, seat row, chalkboard, formica table, awning, water tank).
- **Rollback**: delete `src/ep16/`, `episodes/ep16/`, `public/ep16/`, and the three `Root.tsx` registrations;
  no shared code depends on ep16.

## Deliverables

- `animated-shorts/src/ep16/{setKit.tsx,setsA.tsx,setsB.tsx,ui.tsx,shotsA.tsx,shotsB.tsx,Episode.tsx,spans.ts}`
- `animated-shorts/episodes/ep16/{shots.json,story.md,timing.json,sound.json,stills/*.png,out/*.mp4}`
- `animated-shorts/public/ep16/{voice.wav,mix.wav,bed.wav}`
- `animated-shorts/src/Root.tsx` registration
- Board + changelog updates

## Changelog Note

`FAST-VIDEO-095` — Full 14-shot 3D Stickman Cinema episode `ep16` (“Tại Sao Ta Luôn Chuẩn Bị Cho Điều Tồi Tệ Nhất?”)
built on **10 brand-new mini-dioramas**, with hand-broken synced subtitles, a watercolor umbrella title card,
Piper voiceover and a BGM/SFX mix.

## Execution Notes

- Stills must be shot from the **main `Short16`** composition at global frames; `Stills16`/`Freeze` resolves a
  different camera state and does not match the video.
- Render flags on this Mac: `--gl=angle --chrome-mode=chrome-for-testing --concurrency=1`.
- `voice-piper.mjs` needs the local `piper/model.onnx` (the skill's named model no longer exists).
- `draft` quality halves the Stage output resolution and disables DOF; inspect stills at `balanced`.
- Global still frames (30fps): 70, 272, 465, 646, 821, 899, 1082, 1244, 1500, 1671, 1826, 2039, 2220, 2340.

## Test Evidence

(filled in when renders complete)
