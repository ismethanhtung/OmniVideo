# TASK-FAST-VIDEO-145 - Fix Music Studio Route Slug, Lazy-Load All Heavy Panels for 3-5x Faster Dev/Nav, and Query ALL AWS Spot Instances + GPU/VRAM + Live Quotas

## Metadata
- **ID**: `FAST-VIDEO-145`
- **Status**: `Done`
- **Target Phase**: `Performance & AWS Spot Catalog`
- **Owner**: `AI Agent`
- **Created**: `2026-12-09`

## Goal
1. Fix `musicStudio` route resolution in `src/components/layout/navigation.ts` (`SECTION_SLUG_BY_ID` + `LEGACY_SECTION_BY_CAMEL`) so clicking **Music Studio** opens `/music-studio` instead of falling back to `workspace`.
2. Switch heavy panels in `src/components/layout/content-router.tsx` to `next/dynamic` lazy imports so `npm run dev` and page navigation stop bundling all 26 panels (~40,000 lines of TSX) upfront.
3. Expand `GET /api/audio/remote-vip-worker?spotPrices=1` to fetch ALL Spot instance types in `ap-east-1`, full GPU + VRAM GiB specs, and live AWS Service Quotas (`Standard Spot` + `G/VT Spot`) with filter tabs (`Chạy được ngay` / `Có GPU` / `Tất cả`) and search in `ServerStatusModal`.

## Test Plan & Evidence
- `npx vitest run src/components/layout/navigation.test.ts src/components/layout/content-router.test.ts src/components/layout/topbar.test.ts src/lib/music-studio/presets.test.ts`: `18/18` passed.
- `npm run guard:version`: `[version-guard] OK` (`v0.11.160`).
