# TASK-FAST-UX-032 - Add 1-Click Destroy EC2 Button in Server Modal & Live Frame Progress Logs

## Metadata
- **ID**: `FAST-UX-032`
- **Status**: `Done`
- **Target Phase**: `Server Modal UX`
- **Owner**: `AI Agent`
- **Created**: `2026-12-09`

## Goal
1. Add a 1-click **Destroy EC2** button inside `ServerStatusModal` (`src/components/layout/topbar.tsx`) wired to `POST /api/audio/remote-vip-worker` (`aws ec2 terminate-instances --region <region> --instance-ids <instanceId>`) so the user can terminate any active EC2 Spot worker straight from the UI to stop AWS billing immediately.
2. Remove `--log=error` from Remotion MP4 render in `src/lib/animated-shorts/runner.ts` so live frame-by-frame progress streams into Studio logs.

## Test Plan & Evidence
- `npx vitest run src/components/layout/topbar.test.ts src/lib/animated-shorts/runner.test.ts`: `11/11` passed.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.157`).
