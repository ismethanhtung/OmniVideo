# TASK-FAST-VIDEO-133 - Auteur v3.0 Episode `ep45`: Tại Sao Ta Dễ Mở Lòng Với Một Người Lạ Trên Chuyến Xe Đêm? (The Stranger-on-a-Train Phenomenon · Zick Rubin)

## Metadata
- **ID**: `FAST-VIDEO-133`
- **Status**: `Done`
- **Target Phase**: `Engine v3.0 Auteur Flagship Batch`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.0 episode `ep45` (*“Tại sao ta thường dễ mở lòng kể hết nỗi đau sâu kín nhất cho một người lạ chỉ gặp một lần trên chuyến xe đêm, hơn là người quen biết mình suốt mười năm?”* · `The Stranger-on-a-Train Phenomenon · Zick Rubin`) featuring multi-waypoint continuous camera choreography (stepping onto the night train / ducking under the rain-soaked midnight noodle stall tarpaulin `<StreetNoodleCartProp>` and sitting down), pierced-window `<CommuterTrainCar3D>` gliding over a surreal starlit sea, giant porcelain masks hung on coat hooks, locked `<CarriedProp>` grips, 0 hats, 3 living animated `<PsychologyConceptPlate>` motifs (`web-of-familiar-masks`, `parallel-night-train-seats`, `steaming-noodle-confession`), `>= 600` lines per `setsAct1..4.tsx`, and verified preview sheets.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep45` passes (`>= 600L` & `>= 500` code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep45.mjs` passes and 24-scene preview sheets are visually inspected.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep45`
- `node animated-shorts/scripts/test-ep45.mjs`
- Remotion `Stills45` render + `build-preview-sheets.cjs ep45` + visual QA.

## Test Evidence
- `verify-auteur-standard.mjs ep45` & `test-ep45.mjs`: `ALL CHECKS PASSED` (`2,665 LOC` / `2,449` code lines across `setsAct1..4.tsx`, 10 multi-waypoint cameras, 9 `choreographPath` sequences, 9 locked `<CarriedProp>` props, `0` hats, `0` clipping).
- `Stills45` (`s01.png`..`s24.png`) + `preview_sheet_1.png` & `preview_sheet_2.png` rendered and visually verified at `1920×1080`.
