# TASK-FAST-VIDEO-132 - Auteur v3.0 Episode `ep44`: Nỗi Đau Của “Những Mối Quan Hệ Không Có Lễ Tang” (Ambiguous Loss · Pauline Boss)

## Metadata
- **ID**: `FAST-VIDEO-132`
- **Status**: `Done`
- **Target Phase**: `Engine v3.0 Auteur Flagship Batch`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.0 episode `ep44` (*“Nỗi đau của ‘những mối quan hệ không có lễ tang’: Không cãi vã, không lời chia tay, chỉ là hai người từng biết mọi chuyện nhỏ nhất của nhau bỗng trở thành hai cái tên nằm im dưới đáy danh bạ.”* · `Ambiguous Loss · Pauline Boss`) featuring multi-waypoint continuous camera choreography, authentic pierced-window `<CommuterTrainCar3D>` passing in opposite directions at sunset transfer station, surreal underwater contact-book graveyard & sky-lantern pier over a mirror-water sea, locked `<CarriedProp>` grips, 0 hats, 3 living animated `<PsychologyConceptPlate>` motifs (`passing-twilight-trains`, `unburied-contact-ghost`, `paper-lantern-release`), `>= 600` lines per `setsAct1..4.tsx`, and verified preview sheets.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep44` passes (`>= 600L` & `>= 500` code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep44.mjs` passes and 24-scene preview sheets are visually inspected.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep44`
- `node animated-shorts/scripts/test-ep44.mjs`
- Remotion `Stills44` render + `build-preview-sheets.cjs ep44` + visual QA.

## Test Evidence
- `verify-auteur-standard.mjs ep44` & `test-ep44.mjs`: `ALL CHECKS PASSED` (`2,555 LOC` / `2,339` code lines across `setsAct1..4.tsx`, 13 multi-waypoint cameras, 13 `choreographPath` sequences, 15 locked `<CarriedProp>` props, 16 v3.0 `FACES`, `0` hats, `0` clipping).
- `Stills44` (`s01.png`..`s24.png`) + `preview_sheet_1.png` & `preview_sheet_2.png` rendered and visually verified at `1920×1080`.
