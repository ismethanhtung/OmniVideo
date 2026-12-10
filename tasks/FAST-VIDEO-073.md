# FAST-VIDEO-073 - Speed Up Stills Render, Persist Pipeline Timing Metrics, and Add Stop Job Control

- **Task ID:** FAST-VIDEO-073
- **Status:** Done
- **Owner:** AI Agent
- **Target Phase:** Studio Integration

## Scope
1. Speed up `stills` rendering in `src/lib/animated-shorts/runner.ts` by invoking the local `node_modules/.bin/remotion` binary directly (removing `npx` overhead) and rendering stills in parallel batches (concurrency 4).
2. Track live `elapsedMs` and `progress` (`done`/`total`) during jobs, and persist per-action duration metrics (`voice`, `sound`, `stills`, `render`) to `episodes/<id>/metrics.json`, surfaced in `/animated-shorts`.
3. Add `stopAnimatedShortJob` + `DELETE /api/animated-shorts/episodes/[id]/run` and a **Stop Job** button in `AnimatedShortsPanel` so any running job (`voice`, `sound`, `stills`, `render`) can be cancelled safely.

## Acceptance Criteria
- [ ] Stills render runs in parallel batches using local `.bin/remotion` binary.
- [ ] Each episode exposes persisted last-run timing metrics (`metrics.json`) and live elapsed timer on UI.
- [ ] Running jobs can be stopped via `DELETE /api/animated-shorts/episodes/[id]/run` and UI `Stop Job` button.
- [ ] Unit tests pass and `npm run guard:version` passes.

## Test Plan
- `npx vitest run src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts`
- `npm run guard:version`
