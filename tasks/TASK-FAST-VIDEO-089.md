# TASK-FAST-VIDEO-089: Fix ep11 Anti-Aliasing & Z-Fighting Artifacts + Create Permanent `video-style-3d-stickman-cinema` Skill

## Metadata
- **Task ID**: `FAST-VIDEO-089`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Phase**: `Phase 2 / Animated Shorts & Agent Skills`
- **Target Version**: `0.11.121`

## Progress Stamp
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Visual verification & tests completed
- [x] Changelog updated
- [x] Ready for review
- [x] Done

## Goal
1. Eliminate the two visual artifacts spotted in `ep11`:
   - Jagged dotted edge-pass aliasing on thin wall Polaroids → render wall Polaroids as crisp `planeGeometry` decals on `LAYER_FX`.
   - White/black Z-fighting flicker on Subway sliding doors & red accent stripe → enforce ≥0.04m Z-clearance between sliding door leaves, wall panels, windows, and accent stripes.
2. Create a comprehensive, self-contained, battle-tested Skill `.agents/skills/video-style-3d-stickman-cinema/` (with `SKILL.md` + packaged reference code in `references/`) so any future AI session can reliably recreate and scale this exact 3D Stickman Cinema style without losing any institutional knowledge.

## Scope
- `animated-shorts/src/ep11/sets.tsx` (artifact fixes)
- `.agents/skills/video-style-3d-stickman-cinema/SKILL.md`
- `.agents/skills/video-style-3d-stickman-cinema/references/LingStickman3D.tsx`
- `.agents/skills/video-style-3d-stickman-cinema/references/sets-template.tsx`
- `.agents/skills/video-style-3d-stickman-cinema/references/Episode-template.tsx`
- Re-render `Stills11` + `episode_11_demo.mp4` to visually confirm 0 artifacts.

## Acceptance Criteria
1. Re-rendered `ep11` stills show razor-clean Polaroid frames (no jagged dots) and zero Z-fighting on subway doors.
2. `.agents/skills/video-style-3d-stickman-cinema/SKILL.md` and `references/` are complete, accurate, and self-contained.
3. `npm run guard:version` passes at `0.11.121`.
