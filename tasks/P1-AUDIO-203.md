# P1-AUDIO-203 — ZeroTTS M1
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added
- [x] Docs updated
- [x] Changelog updated
- [x] Ready for review
- [x] Done

Phase / Target Phase P1 · Domain Audio · Type Performance · Owner Codex · Status Done · Priority High
## Context & scope
Review ZeroTTS CPU, preserve voice settings and episode isolation per [summary](../docs/SYSTEM-SUMMARY.md).
## Acceptance Criteria
Check official measurements, bound CPU waste, verify same 1.zip output and local startup.
## Technical Plan
Inspect, measure, optimize and compare.
## Test Plan
Run short controlled comparison, regression and version checks.
## Observability
Wall time, CPU time and audio equality.
## Risks & rollback
Machine load varies. Revert runner tuning.
## Deliverables / Changelog Note
Runner and tests.
## Execution Notes / Test Evidence

- Files src/lib/multilingual-audio/zerotts{.ts,-runner.py,-runner.test.ts,-queue.test.ts}, package.json, package-lock.json, board, [docs](../docs/zerotts-m1.md), [changelog 0.11.172](../changelog/changelog.md).
- Vitest 30/30 across zerotts.test, zerotts-runner.test, zerotts-queue.test, zerotts-voices.test, zerotts-voice-lab-panel.test. Includes live daemon start/speech/shutdown, error cleanup, queue, thread settings. No listener left on 50123. tsc --noEmit and npm run guard:version pass.
- Two short clips had matching first 12 SHA256 digits before/after, CPU time down ~70–72%. See docs. No direct temperature, perceptual similarity or long episode test. Queue per Node module only.
