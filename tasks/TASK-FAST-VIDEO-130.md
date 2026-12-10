# TASK-FAST-VIDEO-130 - Auteur v3.0 Episode `ep42`: Sự Tàn Nhẫn Êm Ái Của Những Cuộc “Rời Đi Trong Tâm Tưởng” (Quiet Quitting in Relationships & Emotional Detachment)

## Metadata
- **ID**: `FAST-VIDEO-130`
- **Status**: `Done`
- **Target Phase**: `Engine v3.0 Auteur Flagship Batch`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.0 episode `ep42` (*“Sự tàn nhẫn êm ái của những cuộc ‘rời đi trong tâm tưởng’: Khi hai người vẫn ngồi ăn chung một mâm cơm, ngủ chung một mái nhà, nhưng một người đã thu dọn hành lý trong lòng từ rất lâu rồi.”* · `Quiet Quitting in Relationships & Emotional Detachment`) featuring multi-waypoint continuous camera choreography, locked `<CarriedProp>` luggage/tray/mug grips, 0 hats, surreal diverging shadow-selves walking away with suitcases behind a calm dinner table, submerged glass-wall bedrooms, drifting glacier dining tables, 3 living animated `<PsychologyConceptPlate>` motifs (`diverging-dinner-shadows`, `invisible-glass-wall`, `packed-inner-suitcase`), `>= 600` lines per `setsAct1..4.tsx`, and verified preview sheets.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep42` passes (`>= 600L` & `>= 500` code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep42.mjs` passes and 24-scene preview sheets are visually inspected.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep42`
- `node animated-shorts/scripts/test-ep42.mjs`
- Remotion `Stills42` render + `build-preview-sheets.cjs ep42` + visual QA.

## Test Evidence
- `verify-auteur-standard.mjs ep42` & `test-ep42.mjs`: `ALL CHECKS PASSED` (`2,741 LOC` / `2,535` code lines across `setsAct1..4.tsx`, 11 multi-waypoint cameras, 6 `choreographPath` shots, 6 locked `<CarriedProp>` props, 17 v3.0 `FACES`, `0` hats, `0` clipping).
- `Stills42` (`s01.png`..`s24.png`) + `preview_sheet_1.png` & `preview_sheet_2.png` rendered and visually verified at `1920×1080`.
