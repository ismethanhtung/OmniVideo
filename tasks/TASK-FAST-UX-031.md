# TASK-FAST-UX-031 - Add Copyable `bash omnivideo-shorts-gpu-spot.sh` Launch Command Strip in Server Modal

## Metadata
- **ID**: `FAST-UX-031`
- **Status**: `Done`
- **Target Phase**: `Server Modal UX`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Display the 1-command EC2 GPU Spot launch snippet (`bash omnivideo-shorts-gpu-spot.sh`) with a 1-click Copy button inside `ServerStatusModal` (`src/components/layout/topbar.tsx`) so the user can copy it directly anytime.

## Test Plan & Evidence
- `npx vitest run src/components/layout/topbar.test.ts`: `3/3` passed.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.153`).
