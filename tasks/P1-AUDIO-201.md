# P1-AUDIO-201 — VieNeu Voice Lab
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added
- [x] Docs updated
- [x] Changelog updated
- [x] Ready for review
- [x] Done

Phase / Target Phase P1 · Domain Audio · Type Feature · Owner Codex · Status Done · Priority High

## Context & scope
Mac M1 Air, local speech generation. Add isolated lab, leave ZeroTTS and episode defaults intact. See [summary](../docs/SYSTEM-SUMMARY.md).
## Acceptance Criteria
MP3/WAV reference reuse, Nano/Turbo controls, playback and WAV export, RTF/RSS, ZeroTTS comparison. One bounded cancellable job, private files, no automatic background workload.
## Technical Plan
1. Verify SDK in private environment.
2. Guard local API and worker.
3. Wire navigation, lab, metrics and export.
## Test Plan
Validate inputs, access, overload and timeout, worker mapping and short synthesis if dependencies available. Run targeted Vitest, typecheck and version guard.
## Observability
Elapsed seconds, RTF, memory and safe errors.
## Risks & Rollback
Heat and memory during inference. Stop worker and disable lab route.
## Deliverables / Changelog Note
Local guarded VieNeu lab and operating notes.
## Execution Notes / Test Evidence
Template missing, using governance task standard.

### Verification evidence · 2026-12-16
- Added scripts/vieneu-lab.py, vieneu-models.py, vieneu-requirements.txt, test_vieneu.py, vieneu-smoke.mjs, src/app/api/audio/vieneu/{route,route.test}.ts, src/features/audio/vieneu-voice-lab-panel.tsx and docs/vieneu-lab.md.
- Updated layout navigation.ts, navigation.test.ts, types.ts, content-router.tsx, package.json, package-lock.json, board and [changelog 0.11.170](../changelog/changelog.md).
- Vitest 37/37 across route, navigation, content-router and ZeroTTS panel. Python tests 3/3 including simulated heat, RAM and timeout. TypeScript noEmit, targeted ESLint and npm run guard:version passed.
- Local HTTP page 200. scripts/vieneu-smoke.mjs passed twice on localhost. MP3 enrollment, saved voice, RIFF 48 kHz, contention, cancellation, removal, missing ID verified. Second run 2.56 s new / 1.04 s saved for 1.89 s audio.
- M1 8 GiB standalone, same short text using bundled 1.zip preview as WAV for Nano and MP3 for Turbo, ZeroTTS using 1.zip. Nano 16 steps 5.14 s / 577 MiB, Turbo 4.11 s / 1329 MiB, ZeroTTS 6.42 s / 955 MiB. Cached Nano 8 steps 2.05 s for 7 s output. Turbo initially failed with tokenizers 1.0.0, verified success with 0.22.2.
- Remaining risks include polling gaps, heat during sustained load, and quality with a different recording. No stress test, subjective listening test or browser interaction test. Automated integration ran via HTTP.
