# TASK-FAST-VIDEO-106 - Engine v2.7 Distance-Locked Locomotion (`walkAlongPath` & `crowdLaneState` — Zero Walk-in-Place / Zero Sliding / Zero Moonwalk) + Original 24-Scene Full HD Episode `ep26` ("Nghịch lý của sự cầu toàn: Tại sao càng muốn làm mọi thứ thật hoàn hảo, bạn lại càng không dám bắt đầu?")

## Metadata
- **ID**: `FAST-VIDEO-106`
- **Status**: `Done`
- **Version**: `0.11.137`
- **Target Phase**: `Phase Setup / Creative Engine`
- **Owner**: `AI Agent`
- **Created**: `2026-12-04`

## Goal
1. Permanently eliminate locomotion & grounding artifacts ("đi mà đứng yên" / walk-in-place, foot sliding, wrong facing `rotY` / moonwalking, mid-frame NPC modulo teleports, and seated foot-sinking) by adding physics-coupled helpers `walkAlongPath()` and `crowdLaneState()` to `animated-shorts/src/engine/ling/poseRig.ts`, syncing into `.agents/skills/video-style-3d-stickman-cinema/references/poseRig.ts` and codifying Rule 5 in `SKILL.md` §0.
2. Write a deeply moving, original 24-scene screenplay and synthesize natural Vietnamese voiceover via ZeroTTS `2.zip` (zero BGM) for Topic #15: **"Nghịch lý của sự cầu toàn: Tại sao càng muốn làm mọi thứ thật hoàn hảo, bạn lại càng không dám bắt đầu?"** (`ep26`).
3. Build 20 brand-new 3D sets across 4 Acts (`setsAct1.tsx`–`setsAct4.tsx` + `Episode.tsx`) with:
   - `20/20` 3D `<Stage>` shots wrapped in `withGloom()` (authentic *灵魂手术刀Ling* amber ↔ dusty slate-blue melancholic tone).
   - `0` indoor potted plants (`LushPottedPlant`).
   - `0` recycled room layouts from `ep22`–`ep25`.
   - `7` natural multi-person / crowd scenes (art studio class, museum gallery crowd, bookstore aisle shoppers, co-working café, pottery studio class, subway platform commuters, twilight city bridge promenade).
   - `100%` of moving characters & walking NPCs driven by `walkAlongPath()` or `crowdLaneState()` so stride phase is locked to real world distance (`~0.85m/cycle`) and `rotY = atan2(dx, dz)`.
4. Run 24-still visual QC (`Stills26`) + automated motion/physics verification (`test-ep26.mjs`, including multi-frame displacement checks on walking shots!) BEFORE rendering Full HD `1920×1080` Balanced master `episode_26_perfectionism_paradox_1080p.mp4`.

## Scope
- **In**: `animated-shorts/src/engine/ling/poseRig.ts`, `.agents/skills/video-style-3d-stickman-cinema/` (`SKILL.md` + `references/poseRig.ts`), `animated-shorts/episodes/ep26/`, `animated-shorts/public/ep26/voice.wav`, `animated-shorts/src/ep26/`, `animated-shorts/src/Root.tsx`, `animated-shorts/scripts/test-ep26.mjs`, governance files.
- **Out**: `ep15` and `ep16` (untouched).

## Acceptance Criteria
1. `walkAlongPath` & `crowdLaneState` exported in `poseRig.ts`, synced byte-for-byte to skill `references/poseRig.ts`, and tested for both moving (`dist > 0` → `atan2(dx, dz)` + distance-coupled stride) and stopped (`u < walkStart` or `u > walkEnd` or `from == to` → pure `stopPose`, zero leg pumping!).
2. `ep26` ZeroTTS `2.zip` narration synthesized (`voice.wav` + `timing.json` + `spans.ts`), ~3 minutes, natural pacing.
3. 24-scene `ep26` (`Short26`, `Short26Master15`, `Stills26`) compiles cleanly (`tsc --noEmit` 0 errors in `ep26`/`engine`/`Root.tsx`), 20/20 Stages wrapped in `withGloom`, 0 `LushPottedPlant`, 0 raw uncoupled `walkPose(` in `ep26/`, 7 natural crowd scenes.
4. All 24 stills rendered & visually inspected via high-res contact sheets; any framing/lighting/grounding issues fixed and re-verified before final render.
5. Full HD `1920×1080` Balanced MP4 rendered (`episode_26_perfectionism_paradox_1080p.mp4`), verified with `ffmpeg -i`, `Chrome for Testing` cleaned up, version bumped & `npm run guard:version` passed.

## Technical Plan
1. Upgrade `poseRig.ts` with `walkAlongPath()` & `crowdLaneState()` + sync skill `references/poseRig.ts` & `SKILL.md` §0 Rule 5.
2. Author 24-shot screenplay `episodes/ep26/shots.json` and run ZeroTTS `2.zip` synthesis (`voice.wav` + `timing.json`), then generate `src/ep26/spans.ts`.
3. Implement `setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, `setsAct4.tsx`, `Episode.tsx`, and register `Short26`, `Short26Master15`, `Stills26` in `Root.tsx`.
4. Write `animated-shorts/scripts/test-ep26.mjs` (covering happy + failure cases of `walkAlongPath`/`crowdLaneState`, zero static-pos walk-in-place, `withGloom`, zero potted plants, crowd count, byte-for-byte skill sync).
5. Render 24 `Stills26` PNGs + multi-frame motion strip on walking scenes to visually prove zero walk-in-place, fix any polish items, then render Full HD `1920×1080` master.

## Test Plan
- Unit + Failure tests in `animated-shorts/scripts/test-ep26.mjs` (including `walkAlongPath` zero-distance guard returning `stopPose` with zero leg lift, `walkEnd` stop transition, `atan2(dx, dz)` heading accuracy, out-of-frustum crowd wrap span `>= 24m`).
- Regression suites `test-ling-v24.mjs` & `test-ling-v25.mjs`.
- `tsc --noEmit` typecheck.
- 24-still contact-sheet QC + walking-shot motion strip QC.
- `ffmpeg -i` stream verification + `npm run guard:version`.

## Test Evidence
- `node animated-shorts/scripts/test-ep26.mjs`: ALL CHECKS PASSED (24 shots, `218.5s` voice, `20/20` Stages withGloom, `0` indoor potted plants, `0` raw `walkPose`, runtime physics unit & failure-case guards verified).
- `tsc --noEmit`: 0 errors in `ep26`, `engine/ling`, `Root.tsx`.
- 24-still Visual QC (`Stills26` → `ep26_preview_act1_2.png`, `ep26_preview_act3_4.png`): inspected all 24 shots, refined 8 framing/lighting/mist/card items across Shots 3, 4, 7, 11, 13, 14, 16, 17, 19, 20, 22, 23, re-rendered & verified 24/24 clean.
- Full HD Master Render (`Short26Master15`, `--scale=1.5 --crf=18`, `quality: "balanced"`): `18:08:33` → `18:12:48` (`4m 15s`), output `animated-shorts/episodes/ep26/out/episode_26_perfectionism_paradox_1080p.mp4` (`275 MiB / 287.9 MB`, `00:03:40.14`, `1920×1080` h264 `10,140 kb/s` @ 15fps On-Twos + `aac 48kHz stereo 317 kb/s`), Chrome cleaned up.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.137`).
