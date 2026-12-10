# TASK-FAST-VIDEO-129 - Auteur v3.0 Episode `ep41`: Nghịch Lý Của “Chiếc Vỏ Gai” (Defensive Cynicism & Vulnerability Armor)

## Metadata
- **ID**: `FAST-VIDEO-129`
- **Status**: `Done`
- **Target Phase**: `Engine v3.0 Auteur Flagship Batch`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.0 episode `ep41` (*“Nghịch lý của ‘chiếc vỏ gai’: Tại sao người ăn nói sắc lạnh, tỏ ra bất cần nhất thường lại là người mềm lòng và sợ bị bỏ rơi nhất khi tắt đèn ở một mình?”* · `Defensive Cynicism & Vulnerability Armor`) featuring multi-waypoint continuous camera choreography, locked `<CarriedProp>` hand grips, 0 hats, 6+ surreal psychological mindscapes (thorny clockwork armor sanctuary, mirror-water abyss, floating memory frames, kintsugi heart), 20+ nuanced micro-expressions, 3 living animated `<PsychologyConceptPlate>` motifs (`hedgehog-armor-heart`, `preemptive-rejection-shield`, `midnight-unarmoring`), `>= 600` lines per `setsAct1..4.tsx`, and verified `1920×1080` preview sheets (`preview_sheet_1.png`, `preview_sheet_2.png`).

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep41` passes (`>= 600L` & `>= 500` code lines in each `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep41.mjs` passes and all 24 preview frames (`preview_sheet_1.png`, `preview_sheet_2.png`) are visually inspected.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep41`
- `node animated-shorts/scripts/test-ep41.mjs`
- Remotion `Stills41` render + `build-preview-sheets.cjs ep41` + visual QA.

## Test Evidence
- `verify-auteur-standard.mjs ep41` & `test-ep41.mjs`: `ALL CHECKS PASSED` (`2,692 LOC` / `2,396` code lines across `setsAct1..4.tsx`, 11 multi-waypoint cameras, 7 `choreographPath` shots, 11 locked `<CarriedProp>` props, 20/20 v3.0 `FACES`, `0` hats, `0` clipping).
- `Stills41` (`s01.png`..`s24.png`) + `preview_sheet_1.png` & `preview_sheet_2.png` rendered and visually verified at `1920×1080`.
