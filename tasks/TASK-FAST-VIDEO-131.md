# TASK-FAST-VIDEO-131 - Auteur v3.0 Episode `ep43`: Đi Cùng Nhau Qua Giông Bão, Lạc Nhau Ngày Bình Yên (Shared-Adversity Bonding vs. Peacetime Intimacy)

## Metadata
- **ID**: `FAST-VIDEO-131`
- **Status**: `Done`
- **Target Phase**: `Engine v3.0 Auteur Flagship Batch`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.0 episode `ep43` (*“Tại sao có những người từng đi cùng nhau qua những ngày giông bão khổ sở nhất, nhưng lại lạc mất nhau ngay khi cuộc sống vừa bắt đầu đủ đầy yên ấm?”* · `Shared-Adversity Bonding vs. Peacetime Intimacy`) featuring multi-waypoint continuous camera choreography, locked `<CarriedProp>` grips, 0 hats, real spoked `<VintageBicycleProp>` in the dusty luxury basement storage vs stormy rooftop rental room, surreal indoor rainstorm turning into a vast echoey marble desert, 3 living animated `<PsychologyConceptPlate>` motifs (`storm-shelter-bond`, `peacetime-drift-corridor`, `relearning-gentle-fire`), `>= 600` lines per `setsAct1..4.tsx`, and verified preview sheets.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep43` passes (`>= 600L` & `>= 500` code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep43.mjs` passes and 24-scene preview sheets are visually inspected.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep43`
- `node animated-shorts/scripts/test-ep43.mjs`
- Remotion `Stills43` render + `build-preview-sheets.cjs ep43` + visual QA.

## Test Evidence
- `verify-auteur-standard.mjs ep43` & `test-ep43.mjs`: `ALL CHECKS PASSED` (`2,695 LOC` / `2,462` code lines across `setsAct1..4.tsx`, 11 multi-waypoint cameras, 12 `choreographPath` sequences, 12 locked `<CarriedProp>` props, `0` hats, `0` clipping).
- `Stills43` (`s01.png`..`s24.png`) + `preview_sheet_1.png` & `preview_sheet_2.png` rendered and visually verified at `1920×1080`.
