# TASK-FAST-VIDEO-144 - Music Studio Page (Local + EC2), Live AWS EC2 Spot Price/Specs Fetcher, and Animated Shorts Topbar Batch Voice/Render + Search

## Metadata
- **ID**: `FAST-VIDEO-144`
- **Status**: `Done`
- **Target Phase**: `Music Studio & EC2 Workflow`
- **Owner**: `AI Agent`
- **Created**: `2026-12-09`

## Goal
1. Fetch live AWS EC2 Spot prices & hardware specs (vCPU, RAM, Arch, GPU) directly via AWS CLI (`GET /api/audio/remote-vip-worker?spotPrices=1`) and display a selectable table in the **Server** modal.
2. Create a dedicated **Music Studio** page (`musicStudio` nav section, `MusicStudioPanel`, `scripts/generate-music-track.py`, `/api/music-studio/tracks`) generating 12 curated copyright-free melancholic/cinematic tracks (single or batch pack) locally or offloaded to EC2 and saved cleanly into `public/musics/` (never merged into episode videos).
3. Upgrade **Animated Shorts Studio** topbar with 1-click **Tạo Voice (Chọn tập)** & **Render MP4 (Hàng đợi)** next to **Refresh**, plus an instant search input directly beneath `Episodes (N)`.

## Acceptance Criteria
1. `GET /api/audio/remote-vip-worker?spotPrices=1` parses AWS Spot price history + instance specs cleanly; `POST action="launch"` accepts `instanceType`.
2. `scripts/generate-music-track.py` generates valid stereo MP3 tracks using `numpy` + `scipy` + `ffmpeg` (verified by running a quick test track).
3. `musicStudio` section is registered in `types.ts`, `navigation.ts`, and `content-router.tsx` without breaking any existing navigation tests.
4. `AnimatedShortsPanel` exposes topbar batch Voice/Render buttons next to `Refresh` and an episode search box under `Episodes (N)`.
5. Unit tests pass + `npm run guard:version` passes.

## Test Plan
- `python3 -m py_compile scripts/generate-music-track.py`
- `npx vitest run src/lib/music-studio/presets.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts src/components/layout/topbar.test.ts src/components/layout/navigation.test.ts src/components/layout/content-router.test.ts`
- `npm run guard:version`

## Test Evidence
- `python3 -m py_compile scripts/generate-music-track.py`: `OK`.
- `npx vitest run` (7 test files): `35/35` tests passed.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.159`).
