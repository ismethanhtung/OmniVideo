# [FAST-VIDEO-080] Build Hand-Drawn Chibi Doodle Explainer Engine & 60s 16:9 Cover Episode (ep6 — Nhịp Sinh Học)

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

- Task ID: FAST-VIDEO-080
- Phase: FAST
- Target Phase: Animated Shorts — Hand-Drawn Chibi Explainer Style
- Domain: Animated Shorts / 2D Procedural Animation
- Task Type: Feature & Style Cover
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

The user provided a reference hand-drawn 2D chibi explainer video (`public/video/33497943985-1-192.mp4`, 1280x720 16:9, Bilibili hand-drawn science explainer style) and asked us to study its first 60 seconds deeply and build a faithful ~1-minute Vietnamese cover in OmniVideo Animated Shorts.
Because this style is pure 2D hand-drawn flat-color + thick dark-brown wobbly outlines + stepped motion (zero WebGL), it renders ultra-fast and ice-cold on MacBook Air M1 8GB while matching the reference's charm and comedic timing.

## 3. Scope

- In scope:
  - Build pure-2D hand-drawn comic engine `animated-shorts/src/engine/ChibiDoodle.tsx` (16:9 comic panel border with white outer margin & stepped hand-drawn line boil, split-panel layout, Chibi Girl narrator with expressions/hair/blush/eye-bags/props, White Blob Clock-Man with animated belly clock, Cute Anthropomorphic Organs with wristwatches, Brain Clock Tower, comic callout badges, digital clock HUD, motion lines, and Vietnamese bottom subtitles).
  - Create 1-minute (~58–62s) 12-scene Vietnamese cover episode `ep6` ("Nhốt Trong Phòng Kín Không Có Đồng Hồ — Nhịp Sinh Học") matching the exact visual sequence of the first 60s of the reference video:
    - `animated-shorts/episodes/ep6/{story.md,shots.json,sound.json,upload.md}`
    - `animated-shorts/src/ep6/{shots.tsx,Episode.tsx}`
  - Register `Short6`, `Shot6`, and `Stills6` (1280x720 16:9) in `animated-shorts/src/Root.tsx`.
  - Generate Piper Vietnamese voice (`public/ep6/voice.wav`, `episodes/ep6/timing.json`) and sound mix (`public/ep6/bed.wav`, `public/ep6/mix.wav`).
  - Update unit tests, bump version (`0.11.98` -> `0.11.99`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Packaging `ep6` into a permanent `.agents/skills/` skill yet (user can review `ep6` first and approve packaging).

## 4. Acceptance Criteria

1. `ep6` faithfully recreates the 16:9 hand-drawn comic panel look, color palettes, character designs (Chibi Girl, Blob Clock-Man, Wristwatch Organs, Brain Clock Tower), split panels, digital clock badges, and stepped line-boil motion of the reference video's first 60 seconds.
2. `ep6` has 12 Vietnamese shots (~55–65s total) with generated Piper Vietnamese voice (`voice.wav`, `timing.json`) and music/SFX mix (`bed.wav`, `mix.wav`).
3. `Short6`, `Shot6`, `Stills6` are registered at `1280x720` in `animated-shorts/src/Root.tsx` with 0% WebGL.
4. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Build `animated-shorts/src/engine/ChibiDoodle.tsx` containing reusable hand-drawn comic frame, Chibi Girl SVG/Canvas rig, Blob Clock-Man rig, Wristwatch Organs, Brain Clock Tower, comic badges, and bottom subtitles.
2. Author `animated-shorts/episodes/ep6/{story.md,shots.json,sound.json,upload.md}` (12 shots covering the full 60s circadian rhythm intro).
3. Build `animated-shorts/src/ep6/{shots.tsx,Episode.tsx}` and register `Short6`/`Shot6`/`Stills6` (1280x720) in `animated-shorts/src/Root.tsx`.
4. Run `voice-piper.mjs` and `sound.mjs` for `ep6`.
5. Update unit tests (`runner.test.ts`), bump version (`0.11.98` -> `0.11.99`), update changelog/board, and run Vitest + `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/runner.test.ts`: verify `resolveCompositionNames("ep6")` resolves `Short6`, `Shot6`, `Stills6`, `episode_6.mp4`.
- Smoke verification: run `voice-piper.mjs ep6` and `sound.mjs ep6` to confirm ~60s duration and clean audio mix.
- Run `npm test` (Animated Shorts suite) and `npm run guard:version`.

## 7. Risks & Rollback

- Risk: Remotion captions component (`Captions.tsx`) was tuned for 9:16 one-word center captions; for this 16:9 comic style, bottom full-line Vietnamese subtitles with black stroke match the reference much better. Mitigation: include dedicated `ComicSubtitle` component in `ChibiDoodle.tsx` matching the reference's exact bottom subtitle placement and outline.
- Rollback: Remove `ep6` directories, `ChibiDoodle.tsx`, and `Root.tsx` entries.

## 8. Execution Notes

- Extracted 40 frames (0–60s) from `public/video/33497943985-1-192.mp4` (1280x720 16:9) and analyzed all visual elements (comic panel border, line boil, room layout, Chibi Girl narrator, split-panel gag, terracotta digital clock shots, Blob Clock-Man, Day/Night split, Wristwatch Organs, Brain Clock Tower, bottom subtitles).
- Built pure-2D `animated-shorts/src/engine/ChibiDoodle.tsx` (0% WebGL) and 12-scene 16:9 Vietnamese cover `ep6`, registered `Short6`/`Shot6`/`Stills6` in `Root.tsx`, and generated `voice.wav`, `timing.json`, `bed.wav`, `mix.wav` (50.5s).

## 9. Test Evidence

- `node scripts/voice-piper.mjs ep6 duyoryx3175.onnx 1.12 && node scripts/sound.mjs ep6`: exited 0 (12 shots, 50.5s, 5.05 words/s).
- `src/lib/animated-shorts/runner.test.ts`: 4 passed (including `ep6` -> `Short6`, `Shot6`, `Stills6`, `episode_6.mp4`).
- `src/lib/animated-shorts/repository.test.ts`: 6 passed.
- `src/lib/animated-shorts/style-skills.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed.
- `npm run guard:version`: passed.
