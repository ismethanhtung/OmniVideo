# P1-AUDIO-204 — Turbo voice fidelity
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added
- [x] Docs updated
- [x] Changelog updated
- [x] Ready for review
- [x] Done

Phase / Target Phase P1 · Domain Audio · Owner Codex · Type Feature · Priority High · Status Done

## Context & scope
[Lab](../docs/vieneu-lab.md) should use Turbo only. Preserve saved profiles and resource limits.
## Acceptance criteria
Turbo-only enrollment and synthesis via SDK reference encoder. Audition raw vs optionally cleaned source through separate profiles.
## Technical Plan
Trace the SDK, replace custom preprocessing, remove Nano runtime controls, verify playback bytes.
## Test Plan
Reject Nano requests, test source encoding, run supervised Turbo integration and version guard.
## Observability
Synthesis metrics and explicit missing denoiser error.
## Risks & rollback
Old profiles keep their embeddings. Re-enroll to use new preprocessing.
## Deliverables / Changelog
Worker, API, UI, docs and tests.

## Evidence
API rejects Nano, UI only lists Turbo, old profiles preserved. Updated lab panel, route and tests, navigation, model setup, worker, smoke and worker tests, docs, package and changelog.
Two live smoke passes from SDK sample MP3, raw and denoised. Saved/read/48 kHz A/B/concurrency/cancel/delete verified. Enrollment 2.04 s and 3.84 s respectively. Peak rendering RSS 1103 and 1160 MiB. Targeted tests, typecheck and version guard passed. User MP3 and perceptual match not verified.
