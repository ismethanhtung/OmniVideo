# [FAST-AUDIO-092] Add Voice Benchmark Sandbox (Kokoro TTS vs Piper TTS vs ZeroTTS Clone) to Feature Sandbox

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

- Task ID: FAST-AUDIO-092
- Phase: FAST
- Target Phase: Audio Benchmarking / Animated Shorts Voice Optimization
- Domain: Audio / Feature Sandbox
- Task Type: Feature
- Priority: P1
- Size: S
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

Running the `voice` job in Animated Shorts (`animated-shorts/scripts/voice.mjs`) took 165.5s for ~12-20 lines because `voice.mjs` runs `kokoro-js` once per word for DTW alignment in addition to full-line synthesis.
The user wants to benchmark and compare 3 TTS engines side-by-side inside Feature Sandbox using the same Animated Shorts script (EP2 shots 3-14):
1. Kokoro TTS (`kokoro-js` from `animated-shorts`, without per-word DTW overhead).
2. Piper TTS (existing local Piper models in OmniVideo).
3. ZeroTTS Voice Cloning using voice clone `2 (ZIP)` (`/Users/thanhtung/Downloads/tung/OmniVideo/public/clone /2.zip`).

## 3. Scope

- In scope:
  - Add `animated-shorts/scripts/kokoro-benchmark.mjs` to synthesize multi-line text directly with `kokoro-js` (no per-word DTW) and return WAV base64 + timing breakdown (`modelLoadMs`, `synthesisMs`, `generationDurationMs`, `durationMs`).
  - Add `src/lib/multilingual-audio/kokoro-tts.ts` service wrapper with validation, error handling (`KokoroTtsError`), and unit tests (`kokoro-tts.test.ts`).
  - Add `src/app/api/audio/kokoro-tts/route.ts` API endpoint with demo rate limit guard (`kokoro-tts` feature).
  - Add `src/features/audio/voice-benchmark-sandbox.tsx` side-by-side 3-engine benchmark UI (Kokoro TTS, Piper TTS, ZeroTTS Clone defaulting to `2 (ZIP)`), pre-filled with the EP2 shots 3-14 text, sequential/parallel/single-engine run controls, live timers, audio players, download buttons, and comparison metrics table.
  - Mount `VoiceBenchmarkSandbox` at the top of `src/features/audio/piper-tts-sandbox-panel.tsx` (Feature Sandbox).
  - Add unit tests for `kokoro-tts.ts`, `/api/audio/kokoro-tts`, and `voice-benchmark-sandbox.tsx`.
  - Bump patch version, update `changelog/changelog.md`, and pass `npm run guard:version`.
- Out of scope:
  - Changing the production `animated-shorts/scripts/voice.mjs` DTW pipeline yet (this task provides the benchmark sandbox first so the user can listen and decide).
  - Downloading new Piper English models.

## 4. Acceptance Criteria

1. Feature Sandbox displays the "Voice Benchmark Lab (Kokoro vs Piper vs ZeroTTS)" section at the top with the 12-line EP2 script pre-filled.
2. Users can run Kokoro TTS, Piper TTS, and ZeroTTS Voice Clone individually or all 3 sequentially/in parallel on the same input text.
3. ZeroTTS selector automatically discovers local custom voices and defaults to `2 (ZIP)` (`public/clone /2.zip`) when available.
4. `POST /api/audio/kokoro-tts` validates input, synthesizes audio via `kokoro-js` without per-word DTW, and returns WAV base64 + timing metrics (`modelLoadMs`, `synthesisMs`, `generationDurationMs`, `durationMs`).
5. Each engine card displays generation wall time, audio duration, realtime speed ratio, inline audio playback, and WAV download.
6. Unit tests cover happy paths and failure cases (empty text, invalid speed/voice, missing runtime/process error) and pass via `npm test`.
7. `npm run guard:version` passes.

## 5. Technical Plan

1. Create `animated-shorts/scripts/kokoro-benchmark.mjs` for standalone `kokoro-js` synthesis returning JSON WAV + timing breakdown.
2. Implement `src/lib/multilingual-audio/kokoro-tts.ts` + `src/app/api/audio/kokoro-tts/route.ts` and register `"kokoro-tts"` in `DemoFeature`.
3. Build `src/features/audio/voice-benchmark-sandbox.tsx` and mount it at the top of `src/features/audio/piper-tts-sandbox-panel.tsx`.
4. Add unit tests (`kokoro-tts.test.ts`, `route.test.ts`, `voice-benchmark-sandbox.test.ts`) and run `npm test`, typecheck, and live smoke test of `kokoro-benchmark.mjs`.
5. Bump version in `package.json` & `package-lock.json`, update `changelog/changelog.md`, update `tasks/board.md`, and run `npm run guard:version`.

## 6. Test Plan

- Unit tests (`src/lib/multilingual-audio/kokoro-tts.test.ts`):
  - Rejects empty text with `KOKORO_TTS_EMPTY_TEXT` (400).
  - Sanitizes voice and clamps speed.
  - Parses successful runner output and maps runtime/timeout/missing-dependency errors cleanly.
- API contract tests (`src/app/api/audio/kokoro-tts/route.test.ts`):
  - Returns 200 `{ ok: true, data }` on valid request.
  - Returns 400 on `KokoroTtsError` validation error.
- UI/helper tests (`src/features/audio/voice-benchmark-sandbox.test.ts`):
  - Verifies default EP2 shots 3-14 preset text, voice 2 (`2.zip`) auto-selection helper, and RTF/speed formatting helpers.
- Smoke verification:
  - Run `kokoro-benchmark.mjs` with sample lines to verify real WAV generation and timing.
  - Run `npm test` and `npm run guard:version`.

## 7. Risks & Rollback

- Risk: `animated-shorts/node_modules/kokoro-js` may not be installed in some environments. Mitigation: clear `KOKORO_TTS_RUNTIME_MISSING` error message with install hint.
- Risk: Local Piper models in `piper/` are Vietnamese-trained, so English pronunciation will reflect the installed model. Mitigation: model selector shows exact local model name so user can test any model they drop into `piper/`.
- Rollback: Revert added files and the mount line in `piper-tts-sandbox-panel.tsx`.

## 8. Execution Notes

- Identified root cause of Animated Shorts 165.5s voice generation: `animated-shorts/scripts/voice.mjs` runs `kokoro-js` once per word (~200+ inferences) for DTW word alignment.
- Added standalone `kokoro-benchmark.mjs` (line-by-line synthesis without per-word DTW), `src/lib/multilingual-audio/kokoro-tts.ts`, `POST /api/audio/kokoro-tts`, and `VoiceBenchmarkSandbox` mounted at the top of Feature Sandbox.
- ZeroTTS automatically picks `2 (ZIP)` (`public/clone /2.zip`) by default and defaults `normalizeVi` to `false` for English scripts.

## 9. Test Evidence

- `src/lib/multilingual-audio/kokoro-tts.test.ts`: 5 passed (voice sanitization, speed/gap clamping, empty text 400, missing runtime 500, success payload, malformed stdout error mapping).
- `src/app/api/audio/kokoro-tts/route.test.ts`: 2 passed (200 success, 400 validation error).
- `src/features/audio/voice-benchmark-sandbox.test.ts`: 5 passed (12-line EP2 shots 3–14 preset, `2 (ZIP)` default auto-selection, fallback order, Piper `lengthScale` & RTF calculations, Feature Sandbox mount check).
- `src/features/audio/piper-tts-sandbox-panel.test.ts`: 8 passed.
- `npm run guard:version`: passed.
- Residual risk: Local Piper models in `piper/` are Vietnamese-trained, so English output will sound Vietnamese-accented unless an English Piper `.onnx` model is added to `piper/`.
