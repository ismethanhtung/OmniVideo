# TASK-FAST-VIDEO-142 - 1-Command EC2 GPU Spot (`g4dn.xlarge`, `$0.095/hr` HK) Remote Voice & Render Worker for Animated Shorts Studio

## Metadata
- **ID**: `FAST-VIDEO-142`
- **Status**: `Done`
- **Target Phase**: `Remote GPU Render Infrastructure`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
1. Provide a 1-command AWS EC2 Spot GPU provisioner (`omnivideo-shorts-gpu-spot.sh`) launching `g4dn.xlarge` (NVIDIA T4 16GB GPU, `$0.095/hr` in `ap-east-1` Hong Kong) with pre-installed NVIDIA drivers/CUDA, ZeroTTS (`onnxruntime-gpu`), Remotion Chromium EGL (`--gl=egl`, `--concurrency=4`), and **no Worker token required** (IP-locked Security Group).
2. Add episode sync endpoint (`POST/GET /api/animated-shorts/episodes/[id]/sync`) so local Mac automatically pushes latest episode source/script/voice to EC2 and pulls finished `voice.wav`, `timing.json`, `stills/*`, and `out/*.mp4` back automatically.
3. Wire `AnimatedShortsPanel` ("1. Tạo Voice", "Render Stills", "Render Video MP4 ngay") to use the **Server** modal's `Remote worker URL` seamlessly without requiring a Worker token, and surface live Animated Shorts jobs & processes (`remotion`/`zerotts`/`chrome`) + `Kill active` inside the **Server** modal.

## Acceptance Criteria
1. `omnivideo-shorts-gpu-spot.sh` passes `bash -n`, defaults to `g4dn.xlarge` in `ap-east-1` with zero required token.
2. `runner.ts` supports `OMNIVIDEO_REMOTION_GL` / `OMNIVIDEO_REMOTION_CONCURRENCY` / `remoteEndpoint` sync-run-poll-download + `listActiveAnimatedShortJobs()` / `stopAllAnimatedShortJobs()`.
3. `GET/DELETE /api/audio/video-vip-voice-render` surfaces & kills active Animated Shorts jobs/processes for the Server modal.
4. `AnimatedShortsPanel` reads `Remote worker URL` from the Server modal (`localStorage`) with a 1-click EC2 GPU vs Local Mac toggle and passes `remoteEndpoint` on Voice/Stills/Render clicks.
5. Unit tests pass (`runner.test.ts`, `animated-shorts-panel.test.ts`, `topbar.test.ts`) + `npm run guard:version` passes.

## Test Plan
- `bash -n omnivideo-shorts-gpu-spot.sh`
- `npx vitest run src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts src/components/layout/topbar.test.ts`
- `npm run guard:version`

## Test Evidence
- `bash -n omnivideo-shorts-gpu-spot.sh`: `OK` (`0` syntax errors).
- `npx vitest run src/lib/animated-shorts/runner.test.ts src/lib/animated-shorts/repository.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts src/components/layout/topbar.test.ts`: `24/24` tests passed (`4/4` files).
- `npm run guard:version`: `[version-guard] OK` (`v0.11.152`).
