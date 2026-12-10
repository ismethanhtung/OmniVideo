# TASK-FAST-VIDEO-135 - Auteur v3.1 Episode `ep46` — Chiếc Nhẫn Tàng Hình Của Plato (The Ring of Gyges · Plato)

## Metadata
- **ID**: `FAST-VIDEO-135`
- **Status**: `Done`
- **Target Phase**: `Engine v3.1 Auteur High-Concept Batch (ep46..ep52)`
- **Owner**: `AI Agent (ep46)`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.1 episode `ep46` (*“Chiếc nhẫn tàng hình của Plato: Nếu ngày mai mọi camera tắt hết và không ai biết bạn là ai, bạn có chắc mình vẫn là người tốt?”* · `The Ring of Gyges · Plato`) featuring `<SurveillanceCameraProp>`, midnight city-wide blackout scenes, detached ink shadow choreography, 6–7 surreal Panopticon/inner-lantern mindscapes, 3 living animated `<PsychologyConceptPlate>` motifs (`gyges-invisible-ring`, `panopticon-dark-switch`, `inner-compass-lantern`), `>= 650` lines per `setsAct1..4.tsx`, zero hats, zero floating carried props, and zero furniture clipping.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep46` passes (`>= 600L` & `>= 500` substantive code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep46.mjs` passes all structural, timing, literary Vietnamese prose, and TypeScript checks.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep46`
- `node animated-shorts/scripts/test-ep46.mjs`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`

## Test Evidence
- `verify-auteur-standard.mjs ep46` & `test-ep46.mjs`: `ALL CHECKS PASSED` (`2,821 LOC` / `2,573` code lines across `setsAct1..4.tsx` [`793L, 674L, 672L, 682L`], `11` `cam.waypoints` spline shots, `7` `choreographPath` shots, `8` locked `<CarriedProp>` props, `19` v3.0 `FACES`, `0` hats, `0` furniture clipping, certified by `@verifier-a`).
- Registered `Short46`, `Short46Master15`, `Stills46` in `animated-shorts/src/Root.tsx` (`tsc --noEmit` `0` errors).
