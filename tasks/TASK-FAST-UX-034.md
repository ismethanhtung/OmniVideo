# TASK-FAST-UX-034

## Status
Done

## Goal
1. Fix EC2 Spot launch scripts (`omnivideo-shorts-cpu-spot.sh`, `omnivideo-shorts-gpu-spot.sh`) permanently against Next.js 15 Turbopack `next/font/google` Linux build failures, auto-detect `arm64`/`x86_64` AMI, retry build up to 3x, and auto-terminate orphan EC2 instances on setup failure.
2. Always list live OmniVideo EC2 instances directly from AWS CLI (`GET /api/audio/remote-vip-worker?listEc2=1`) inside `ServerStatusModal` with 1-click **Destroy EC2** and **Dùng IP này** buttons even when the worker HTTP port `:8787` is unreachable.

## Acceptance Criteria & Test Plan
- `GET /api/audio/remote-vip-worker?listEc2=1` queries AWS CLI for all `pending|running|stopping|stopped` OmniVideo EC2 instances.
- `ServerStatusModal` displays live AWS EC2 instances with 1-click **Destroy EC2** even if `:8787` times out or launch failed midway.
- `bash -n omnivideo-shorts-cpu-spot.sh && bash -n omnivideo-shorts-gpu-spot.sh` passes.
- `npx vitest run src/components/layout/topbar.test.ts` and `npm run guard:version` pass.
