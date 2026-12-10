# TASK-FAST-UX-033 - 1-Click Create EC2 Spot Button with Live Launch Logs & Auto-Fill Worker URL in Server Modal

## Metadata
- **ID**: `FAST-UX-033`
- **Status**: `Done`
- **Target Phase**: `Server Modal UX`
- **Owner**: `AI Agent`
- **Created**: `2026-12-09`

## Goal
Add a 1-click **Tạo EC2** button (supporting `c8g.2xlarge` CPU Spot or `g4dn.xlarge` GPU Spot) inside `ServerStatusModal` (`src/components/layout/topbar.tsx`) wired to `POST/GET /api/audio/remote-vip-worker` that runs the launch script in background, streams live setup logs in the modal, and auto-fills `Remote worker URL` upon completion.

## Test Plan & Evidence
- `npx vitest run src/components/layout/topbar.test.ts`: `3/3` passed.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.158`).
