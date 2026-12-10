# TASK-FAST-VIDEO-128 - Engine v3.0 Upgrade: Multi-Waypoint Camera & Action Choreography, Physical Hand-Prop Locking (`CarriedProp`), 20+ Hyper-Expressive Faces, Surreal Psychological Mindscapes & Living Animated `<PsychologyConceptPlate>` Illustrations

## Metadata
- **ID**: `FAST-VIDEO-128`
- **Status**: `Done`
- **Target Phase**: `Engine v3.0 — Auteur Surreal Cinema & Physical Rigging`
- **Owner**: `AI Agent`
- **Created**: `2026-12-08`

## Goal
Upgrade the core 3D Stickman Cinema engine (`Stage.tsx`, `poseRig.ts`, `faceRig.ts`, `decor3d.tsx`, `fx2d.tsx`, synced byte-for-byte to `.agents/skills/video-style-3d-stickman-cinema/references/` + codified in `AGENTS.md` & `SKILL.md`) to satisfy all 7 directorial mandates from the user:
1. **Multi-Stage Continuous Camera & Character Choreography**: Support `cam.waypoints` spline trajectories in `Stage.tsx` and multi-beat `choreographPath()` in `poseRig.ts` (e.g. walking up steps from street level → entering through a doorway/train → turning → sitting down in one continuous tracking shot).
2. **100% Locked Hand-Carried Props (`upperBodyPose` + `CARRY_UPPER` + `<CarriedProp>`)**: Never allow a character to swing empty walking arms while a box, suitcase, watch, lantern, or bowl floats in front of them; lock `lElbow/lWrist/rElbow/rWrist` across all `u` and parent carried props directly to character locomotion + vertical stride bounce.
3. **Living Animated Figurative `<PsychologyConceptPlate>` Illustrations**: Replace abstract static circles/dots with rich, intuitive, continuously animated stickman & visual-metaphor storytelling scenes (`15` brand-new animated motifs for `ep41`..`ep45`, plus upgraded living motion).
4. **Zero Ugly Hats**: Ban `hat="cap"` / `hat="fedora"` in `ep41+` unless explicitly requested; differentiate characters via hair, glasses, scarves, head tones, props, and rich expressions.
5. **Surreal Psychological Mindscapes & Unbounded World Phenomena**: Add `AtmosphericParticles3D` (`fireflies`, `snow`, `autumn-leaves`, `embers`, `dust-motes`, `memory-petals`), `SurrealClockworkGears`, `SurrealFloatingFrames`, `SurrealMirrorWaterFloor`, `SuitcaseProp`, `CommuterTrainCar3D`, and `StreetNoodleCartProp`.
6. **20+ Hyper-Nuanced Facial Expressions & Brush-Pen Micro-Features**: Add `underEye`, `browAsym`, `mouthAsym`, `cornerTear`, `pupilTremble` and 20 new adult psychological presets (`cynicalArmor`, `bitterSmile`, `forcedFine`, `holdingBackTears`, `hollowExhausted`, `numbDisconnect`, `wistfulNostalgia`, `tenderVulnerability`, `quietRegret`, `guardedSideEye`, `softCatharsis`, `startledRecognition`, `lonelyAche`, `warmConfession`, `empatheticListen`, `defensiveSnap`, `silentSob`, `bitingLip`, `coldDismissive`, `sereneAcceptance`).

## Acceptance Criteria
1. All upgraded engine modules compile cleanly (`tsc --noEmit`) and match `.agents/skills/video-style-3d-stickman-cinema/references/` byte-for-byte.
2. `AGENTS.md` §6 and `SKILL.md` permanently enforce all Engine v3.0 rules.

## Test Plan
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`
- Byte-for-byte reference sync assertions across `Stage.tsx`, `poseRig.ts`, `faceRig.ts`, `decor3d.tsx`, `fx2d.tsx`.

## Test Evidence
- `animated-shorts/node_modules/.bin/tsc --noEmit -p animated-shorts/tsconfig.json`: `0` TypeScript errors across all episodes (`ep12`..`ep45`).
- Byte-for-byte sync verified between `animated-shorts/src/engine/` and `.agents/skills/video-style-3d-stickman-cinema/references/` for `Stage.tsx`, `poseRig.ts`, `faceRig.ts`, `decor3d.tsx`, and `fx2d.tsx`.
- Exercised across 120 rendered `1920×1080` shots in `ep41`..`ep45` (`56` `cam.waypoints` spline shots, `47` `choreographPath` multi-beat sequences, `53` locked `<CarriedProp>` instances, `15` living animated `<PsychologyConceptPlate>` motifs, `20` new v3.0 `FACES`, and `0` hats).
