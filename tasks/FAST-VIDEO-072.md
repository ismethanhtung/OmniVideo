# FAST-VIDEO-072 - Animated Shorts Studio (Stills Review + Run Pipeline) & Refine Active Local Ports

- **Task ID:** FAST-VIDEO-072
- **Status:** Done
- **Owner:** AI Agent
- **Target Phase:** Studio Integration

## Scope
1. Integrate `animated-shorts` studio workflow into OmniVideo (`/animated-shorts`) with consistent OmniVideo design tokens (`border-main`, `bg-main`, `bg-secondary`, `text-main`, `text-muted`, `bg-accent`).
2. Add **Stills Review & Run Pipeline** directly in OmniVideo:
   - Preview rendered shot stills (`episodes/<id>/stills/sN.png`) per shot before full MP4 render.
   - Run `voice.mjs` (Kokoro TTS), `sound.mjs` (music + SFX), `remotion still` (single or all shots), and `remotion render` (MP4) directly from OmniVideo UI with live job status/logs.
3. Refine Topbar **Active Local Ports** modal (`src/lib/system/ports.ts` + `topbar.tsx`) so `Dev ports (3000-9999)` strictly filters ports in `3000..9999` and clearly labels IDE/System ephemeral ports (>10000).

## Acceptance Criteria
- [ ] `Dev ports (3000-9999)` filter excludes ephemeral IDE/macOS ports (>10000) such as Antigravity/Zed/rapportd.
- [ ] `/animated-shorts` renders a Stills Review grid per shot and allows re-rendering individual or all stills before rendering MP4.
- [ ] `/api/animated-shorts/episodes/[id]/run` executes `voice`, `sound`, `stills`, and `render` jobs asynchronously with status/log polling.
- [ ] Unit tests pass for `ports.ts`, `repository.ts`, `runner.ts`, and `animated-shorts-panel.tsx`.
- [ ] `package.json` + `package-lock.json` version bumped, `changelog/changelog.md` updated, and `npm run guard:version` passes.

## Test Plan
- `npx vitest run src/lib/system/ports.test.ts src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts`
- `npm run guard:version`
