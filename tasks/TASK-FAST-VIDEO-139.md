# TASK-FAST-VIDEO-139 - Auteur v3.1 Episode `ep50` — Quyền Lực Chỉ Tháo Chiếc Khóa Cuối Cùng (Power Amplification Theory · Caro & Keltner)

## Metadata
- **ID**: `FAST-VIDEO-139`
- **Status**: `Done`
- **Target Phase**: `Engine v3.1 Auteur High-Concept Batch (ep46..ep52)`
- **Owner**: `AI Agent (ep50)`
- **Created**: `2026-12-08`

## Goal
Build 24-scene Auteur v3.1 episode `ep50` (*“Tại sao quyền lực không làm tha hóa con người — nó chỉ tháo chiếc khóa cuối cùng để lộ ra con người thật vốn đã ở sẵn bên trong?”* · `Power Amplification Theory · Robert Caro & Dacher Keltner`) featuring `<GlassElevatorCar3D>`, sub-basement archive corridor vs 60th-floor penthouse boardroom & rainy gatehouse test, 6–7 surreal padlock-cage & optical-lens mindscapes, 3 living animated `<PsychologyConceptPlate>` motifs (`glass-elevator-unmasking`, `magnifying-crown-core`, `unguarded-steward-key`), `>= 650` lines per `setsAct1..4.tsx`, zero hats, zero floating carried props, and zero furniture clipping.

## Acceptance Criteria
1. `verify-auteur-standard.mjs ep50` passes (`>= 600L` & `>= 500` substantive code lines per `setsAct1..4.tsx`), `0` hats, `0` floating carried props, `0` furniture clipping, `0` cross-episode imports.
2. `test-ep50.mjs` passes all structural, timing, literary Vietnamese prose, and TypeScript checks.

## Test Plan
- `node animated-shorts/scripts/verify-auteur-standard.mjs ep50`
- `node animated-shorts/scripts/test-ep50.mjs`
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`

## Test Evidence
- `verify-auteur-standard.mjs ep50` & `test-ep50.mjs`: `ALL CHECKS PASSED` (`2,710 LOC` / `2,476` code lines across `setsAct1..4.tsx` [`699L, 682L, 666L, 663L`], `10` `cam.waypoints` spline shots, `7` `choreographPath` shots, `10` locked `<CarriedProp>` props, `18` v3.0 `FACES`, `0` hats, `0` furniture clipping, certified by `@verifier-b`).
- Registered `Short50`, `Short50Master15`, `Stills50` in `animated-shorts/src/Root.tsx` (`tsc --noEmit` `0` errors).
