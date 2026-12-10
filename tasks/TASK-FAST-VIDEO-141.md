# TASK-FAST-VIDEO-141 - Auteur v3.1 Episode `ep52` — Thiên Kiến “Chiếc Máy Bay Trở Về” (Survivorship Bias · Abraham Wald)

## Metadata
- **ID**: `FAST-VIDEO-141`
- **Status**: `Done`
- **Target Phase**: `Engine v3.1 Auteur High-Concept Batch (ep46..ep52)`
- **Owner**: `AI Agent (ep52)`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.1 episode `ep52` (*“Thiên kiến ‘Chiếc máy bay trở về’: Tại sao nghe theo lời khuyên thành công của những người giàu nhất đôi khi lại là con đường nhanh nhất dẫn bạn tới thất bại?”* · `Survivorship Bias · Abraham Wald`) featuring `<VintageBomberModel3D>` (`showRedHits` & `brokenWing`), 1943 mechanical drafting hangar, translucent smoked-glass auditorium stage above a dark graveyard of unreturned planes/carts, 6–7 surreal sunken-wreck & probability mindscapes, 3 living animated `<PsychologyConceptPlate>` motifs (`wald-red-bullet-plane`, `glass-floor-graveyard`, `map-of-silent-wrecks`), `>= 650` lines per `setsAct1..4.tsx`, zero hats, zero floating carried props, and zero furniture clipping.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep52` passes (`>= 600L` & `>= 500` substantive code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep52.mjs` passes all structural, timing, literary Vietnamese prose, and TypeScript checks.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep52`
- `node animated-shorts/scripts/test-ep52.mjs`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`

## Test Evidence
- `verify-auteur-standard.mjs ep52` & `test-ep52.mjs`: `ALL CHECKS PASSED` (`3,231 LOC` / `2,994` code lines across `setsAct1..4.tsx` [`930L, 784L, 787L, 730L`], `11` `cam.waypoints` spline shots, `8` `choreographPath` shots, `8` locked `<CarriedProp>` props, `18` v3.0 `FACES`, `0` hats, `0` furniture clipping, certified by `@verifier-b`).
- Registered `Short52`, `Short52Master15`, `Stills52` in `animated-shorts/src/Root.tsx` (`tsc --noEmit` `0` errors).
