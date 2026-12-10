# TASK-FAST-VIDEO-143 - EC2 ARM64 CPU Spot (`c8g.2xlarge`) Worker & Continuous Multi-Episode Batch Render Queue

## Metadata
- **ID**: `FAST-VIDEO-143`
- **Status**: `Done`
- **Target Phase**: `Remote Batch Render Pipeline`
- **Owner**: `AI Agent`
- **Created**: `2026-12-09`

## Goal
1. Provide `omnivideo-shorts-cpu-spot.sh` launching an immediately available AWS EC2 ARM64 Spot instance (`c8g.2xlarge`, 8 vCPU / 16 GiB RAM, `ap-east-1` Hong Kong, zero GPU quota wait, zero Worker token required) configured with ZeroTTS CPU + Remotion Chromium `--gl=swangle --concurrency=4 --crf=21 --x264-preset=veryfast`.
2. Build a zero-idle continuous FIFO Batch Render Queue (`src/lib/animated-shorts/queue.ts` + `src/app/api/animated-shorts/queue/route.ts`) that processes N queued episodes sequentially, auto-downloads each completed episode (`voice.wav` + `timing.json` + `.mp4`) back to local Mac immediately upon completion, and advances straight to the next episode without wasting EC2 idle time.
3. Add a compact Batch Render Queue control bar in `AnimatedShortsPanel` (quick multi-episode selector, start/remove/stop queue, live per-item status) and surface `bash omnivideo-shorts-cpu-spot.sh` in the Server modal for 1-click copy.

## Acceptance Criteria
1. `bash -n omnivideo-shorts-cpu-spot.sh` passes (`0` errors) and defaults to `c8g.2xlarge` in `ap-east-1`.
2. Queue manager processes episodes sequentially, continues to next episode if one fails, supports item removal and full cancellation, and triggers `startAnimatedShortJob` with `remoteEndpoint` when configured.
3. Unit tests (`queue.test.ts`, `topbar.test.ts`, `animated-shorts-panel.test.ts`) pass and `npm run guard:version` passes.

## Test Plan
- `bash -n omnivideo-shorts-cpu-spot.sh`
- `npx vitest run src/lib/animated-shorts/queue.test.ts src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts src/components/layout/topbar.test.ts`
- `npm run guard:version`

## Test Evidence
- `bash -n omnivideo-shorts-cpu-spot.sh`: `OK` (`0` syntax errors).
- `npx vitest run src/lib/animated-shorts/queue.test.ts src/lib/animated-shorts/runner.test.ts src/lib/animated-shorts/repository.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts src/components/layout/topbar.test.ts`: `27/27` tests passed (`5/5` files).
- `npm run guard:version`: `[version-guard] OK` (`v0.11.154`).
