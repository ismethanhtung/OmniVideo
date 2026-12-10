# [FAST-VIDEO-074] Create Episode 3 (Trận Bạch Đằng 938) with Rich 3D Sets and Piper Vietnamese TTS Support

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

- Task ID: FAST-VIDEO-074
- Phase: FAST
- Target Phase: Animated Shorts Production
- Domain: Animated Shorts / Audio / 3D Storytelling
- Task Type: Feature & Episode Production
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

The user wants a new Vietnamese history Animated Short (`ep3`) that tells a compelling, surprising story with significantly richer, more detailed 3D sets, varied cinematic lighting, custom characters, and structured storytelling — while using local Piper TTS (Vietnamese) for fast voice generation instead of slow per-word Kokoro DTW.

## 3. Scope

- In scope:
  - Add `animated-shorts/scripts/voice-piper.mjs` to synthesize `shots.json` via OmniVideo's local Piper binary/models (`piper/duyoryx3175.onnx` or `piper/model.onnx`) and generate `public/<ep>/voice.wav` + `episodes/<ep>/timing.json` in seconds.
  - Wire Piper voice selection (`piper:duyoryx3175.onnx`, `piper:model.onnx`) in `src/lib/animated-shorts/runner.ts` and `src/features/animated-shorts/animated-shorts-panel.tsx`.
  - Update `animated-shorts/src/engine/Captions.tsx` to load `"vietnamese"` Google Font subset for Montserrat.
  - Enhance `animated-shorts/src/engine/draw.ts` with Vietnamese historical hats (`nonla`, `mutuong`, `khanxep`) and props (`sword`, `torch`, `scroll`).
  - Create Episode 3 (`ep3` — **Trận Bạch Đằng năm 938: Cái Bẫy Thủy Triều Của Ngô Quyền**):
    - `animated-shorts/episodes/ep3/{story.md,shots.json,sound.json,upload.md}`
    - `animated-shorts/src/ep3/{cast.ts,sets.tsx,shots.tsx,Episode.tsx}`
    - Register `Short3` and `Shot3` in `animated-shorts/src/Root.tsx`.
  - Generate `ep3` voice, timing, and sound mix (`voice.wav`, `timing.json`, `bed.wav`, `mix.wav`).
  - Add/update unit tests, bump version, update changelog, and pass `npm run guard:version`.
- Out of scope:
  - Rendering the full final MP4 automatically inside the sandbox (user can preview stills & render MP4 directly from Animated Shorts Studio UI).

## 4. Acceptance Criteria

1. `ep3` appears in Animated Shorts Studio with 20 Vietnamese shots, complete story, upload packaging, sound config, generated `voice.wav`, `timing.json`, and `mix.wav`.
2. `runner.ts` routes `piper:*` voices to `scripts/voice-piper.mjs` and Kokoro voices to `scripts/voice.mjs`.
3. `AnimatedShortsPanel` offers Piper Vietnamese voices alongside Kokoro voices.
4. `Captions.tsx` loads Vietnamese font subset and `draw.ts` renders Vietnamese hats (`nonla`, `mutuong`, `khanxep`) and props (`sword`, `torch`, `scroll`).
5. `src/ep3/sets.tsx` and `src/ep3/shots.tsx` feature 5 distinct lighting moods, detailed 3D sets (limestone river estuary, war council hall with sand-table & tide board, dragon warships, agile Viet boats, animated-tide iron-tipped stake field, fire/smoke, victory stele), and 20 varied gliding camera shots.
6. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Add `animated-shorts/scripts/voice-piper.mjs`, update `runner.ts`, `animated-shorts-panel.tsx`, `Captions.tsx`, and `draw.ts`.
2. Write `episodes/ep3/{story.md,shots.json,sound.json,upload.md}`.
3. Build `src/ep3/{cast.ts,sets.tsx,shots.tsx,Episode.tsx}` and wire into `src/Root.tsx`.
4. Run `voice-piper.mjs` and `sound.mjs` for `ep3` to produce real `timing.json`, `voice.wav`, `bed.wav`, and `mix.wav`.
5. Update unit tests, bump version (`0.11.92` -> `0.11.93`), update changelog/board, and verify with Vitest + `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/runner.test.ts`: verify `resolveVoiceCommand` routes `piper:*` to `scripts/voice-piper.mjs` and Kokoro voices to `scripts/voice.mjs`, plus `resolveCompositionNames("ep3")`.
- `src/lib/animated-shorts/repository.test.ts`: verify episode discovery includes `ep3`.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: verify Piper voice options exist in panel.
- Smoke verification: run `node scripts/voice-piper.mjs ep3 duyoryx3175.onnx 1.15` and `node scripts/sound.mjs ep3`.

## 7. Risks & Rollback

- Risk: Remotion TypeScript check in `animated-shorts/` could fail if any 3D prop/type mismatches. Mitigation: run `npx tsc --noEmit` inside `animated-shorts/` to verify zero TS errors.
- Rollback: Remove `ep3` directories and revert `Root.tsx`, `Captions.tsx`, `draw.ts`, `runner.ts`, `animated-shorts-panel.tsx`.

## 8. Execution Notes

- Added Piper TTS Vietnamese script (`animated-shorts/scripts/voice-piper.mjs`) using `piper/.venv/bin/piper` and wired it into `runner.ts` + `AnimatedShortsPanel`.
- Upgraded `Captions.tsx` with `"vietnamese"` subset and `draw.ts` with Vietnamese hats (`nonla`, `mutuong`, `khanxep`) and props (`sword`, `torch`, `scroll`).
- Built `ep3` (Trận Bạch Đằng 938) with 20 Vietnamese shots, 5 lighting moods, and detailed 3D sets, and generated real `voice.wav`, `timing.json`, `bed.wav`, and `mix.wav`.

## 9. Test Evidence

- `node scripts/voice-piper.mjs ep3 duyoryx3175.onnx 1.15 && node scripts/sound.mjs ep3`: exited 0, generated 20 shots (82.7s, 4.75 words/s), `mix.wav` + `bed.wav`.
- `src/lib/animated-shorts/runner.test.ts`: passed (composition resolution for `ep3` + `resolveVoiceCommand` routing for `piper:*` and Kokoro).
- `src/lib/animated-shorts/repository.test.ts`: passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: passed.
- `npm run guard:version`: passed.
