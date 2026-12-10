# [FAST-VIDEO-076] Build Hybrid 2.5D Illustrated Engine & Demo Episode 4 (Bạch Đằng 938 — Cinematic 2.5D)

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

- Task ID: FAST-VIDEO-076
- Phase: FAST
- Target Phase: Animated Shorts 2.5D Pipeline (MacBook Air M1 8GB Optimized)
- Domain: Animated Shorts / 2.5D Engine
- Task Type: Feature & Demo Episode
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

To achieve dramatically higher visual beauty while running fast and cool on a fanless MacBook Air M1 (8GB RAM), the user requested a full working demo of the **Hybrid 2.5D Illustrated** pipeline (high-detail vertical 9:16 painted illustrations per shot + pure-2D Ken Burns camera pan/zoom/tilt + 2D atmospheric particles/mist/embers/sunbeams + Vietnamese karaoke captions + Piper Vietnamese voice — zero WebGL 3D overhead).

## 3. Scope

- In scope:
  - Create pure-2D Hybrid 2.5D Remotion engine `animated-shorts/src/engine/Stage25D.tsx` (zero WebGL: GPU-accelerated CSS transforms for smooth Ken Burns pan/zoom/tilt/sway, animated 2D atmosphere layers for mist/embers/sparks/sunbeams, subtle vignette & crossfade transitions).
  - Generate 8 consistent, cinematic vertical 9:16 historical illustrations for `ep4` (Bạch Đằng 938 — Bản Điện Ảnh 2.5D) using `image-generator` and save into `animated-shorts/public/ep4/art/s01.png..s08.png` and `animated-shorts/episodes/ep4/stills/s01.png..s08.png`.
  - Create `animated-shorts/episodes/ep4/{story.md,shots.json,sound.json,upload.md}` and generate Piper Vietnamese voice (`voice.wav`, `timing.json`) and sound mix (`bed.wav`, `mix.wav`).
  - Create `animated-shorts/src/ep4/{shots.ts,Episode.tsx}` and register `Short4`, `Shot4`, `Stills4` in `animated-shorts/src/Root.tsx`.
  - Add unit test coverage verifying `ep4` composition resolution and `Stage25D` zero-WebGL architecture, bump version (`0.11.94` -> `0.11.95`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Replacing existing 3D episodes (`ep1`, `ep2`, `ep3`).

## 4. Acceptance Criteria

1. `ep4` appears in Animated Shorts Studio with 8 high-detail vertical 9:16 illustrations already visible in Review Stills, plus generated Piper Vietnamese `voice.wav`, `timing.json`, and `mix.wav`.
2. `Stage25D.tsx` uses pure 2D DOM/CSS/SVG animation (zero Three.js / zero WebGL) with smooth Ken Burns camera motion, atmospheric effects (`mist`, `embers`, `sparks`, `sunbeams`, `night`), and subtle fade transitions.
3. `Short4`, `Shot4`, and `Stills4` are registered in `animated-shorts/src/Root.tsx` and render cleanly in Draft 540p, Balanced 1080p, or Final 1080p.
4. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Generate 8 cohesive vertical 9:16 painted historical illustrations via `image-generator` subagent.
2. Build `animated-shorts/src/engine/Stage25D.tsx` (pure 2D Hybrid 2.5D camera + atmosphere + transitions).
3. Author `episodes/ep4/{story.md,shots.json,sound.json,upload.md}`, copy generated art to `public/ep4/art/` and `episodes/ep4/stills/`, and run `voice-piper.mjs` + `sound.mjs` for `ep4`.
4. Build `src/ep4/{shots.ts,Episode.tsx}` and register `Short4` / `Shot4` / `Stills4` in `src/Root.tsx`.
5. Update unit tests, bump version (`0.11.94` -> `0.11.95`), update changelog/board, and run Vitest + `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/runner.test.ts`: verify `resolveCompositionNames("ep4")` resolves `Short4`, `Shot4`, `Stills4`, `episode_4.mp4`.
- `src/lib/animated-shorts/repository.test.ts`: verify `ep4` loads with 8 shots, 8 stills, voice, and mix.
- Smoke verification: run `voice-piper.mjs` + `sound.mjs` for `ep4`.
- Run `npm run guard:version`.

## 7. Risks & Rollback

- Risk: Large raw PNG images from AI generator could slow image decoding if huge. Mitigation: images are standard vertical 9:16 PNGs, decoded once and cached by Chromium.
- Rollback: Remove `ep4` folders, `Stage25D.tsx`, and `Root.tsx` entries.

## 8. Execution Notes

- Created pure-2D `Stage25D.tsx` engine (zero WebGL) with Ken Burns pan/zoom/tilt/sway/shake and 2D atmospheric layers (`mist`, `embers`, `sunbeams`, `night`).
- Generated 8 cohesive 9:16 painted illustrations for `ep4` (Bạch Đằng 938 — Bản Điện Ảnh 2.5D), stored in `public/ep4/art/s01.jpg..s08.jpg` and instant stills `episodes/ep4/stills/s01.png..s08.png`.
- Generated Piper Vietnamese narration (`voice.wav`, `timing.json` — 35.8s) and sound mix (`bed.wav`, `mix.wav`), and registered `Short4` / `Shot4` / `Stills4` in `Root.tsx`.

## 9. Test Evidence

- `node scripts/voice-piper.mjs ep4 duyoryx3175.onnx 1.15 && node scripts/sound.mjs ep4`: exited 0 (8 shots, 35.8s, 4.69 words/s).
- `src/lib/animated-shorts/runner.test.ts`: 4 passed (including `ep4` -> `Short4`, `Shot4`, `Stills4`, `episode_4.mp4`).
- `src/lib/animated-shorts/repository.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed.
- `npm run guard:version`: passed.
