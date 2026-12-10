# [FAST-VIDEO-082] Rebuild Pixel-Faithful Chibi Girl & Add Reusable Asset Reference Library to `video-style-chibi-doodle` Skill + Kho UI

## 0. Progress Stamp

- [x] DoR checklist completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added/updated (if code changed)
- [x] Version guard passed (if runtime changed)
- [x] Docs updated (if impacted)
- [x] Changelog updated
- [x] Ready for review
- [x] Done

## 1. Metadata

- Task ID: FAST-VIDEO-082
- Phase: FAST
- Target Phase: Animated Shorts — Reusable Skill Asset Library
- Domain: Animated Shorts / Style Skills / 2D Character Art
- Task Type: Art Quality Overhaul & Skill Asset System
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

The user reviewed the Chibi Girl character against the close-up reference (`media_1796026728009_064146c7.png`) and gave direct, clear feedback: the character art quality was not yet close enough to the original, and they want each Video Style Skill to ship with a reusable library of pre-built, high-craft reference assets (starting with the perfected Chibi Girl) so future episodes stay 100% consistent and don't have to re-code characters/props from scratch, AND want those reference assets displayed visually inside the **Kho** tab.

## 3. Scope

- In scope:
  - Completely rebuild `ChibiGirl` in `animated-shorts/src/engine/ChibiDoodle.tsx` to pixel-faithfully match the close-up reference anatomy:
    - Warm dark-brown outlines (`#45240b`), chestnut A-line bell-shaped fluffy hair (`#6a4019`) with scalloped bottom curls, 2-leaf top cowlick, and 2 curved amber highlight pills (`#9c6428`).
    - Plump mochi-cheek face shape (narrower temples, wide rounded cheeks, soft wide chin).
    - Huge oval-round eyes tucked directly under soft scalloped bangs with small vertical oval dark-brown pupils and soft pink oval cheek blushes (`#f9b4be`).
    - Petite chibi torso (~0.55x head width), cobalt blue ribbed double-V-neck sweater (`#2b7cd3`), slim hanging arms with cute rounded white mitten hands, and mustard pleated skirt (`#f4b856`).
  - Add `.agents/skills/video-style-chibi-doodle/assets/chibi-girl-sheet.svg` (standalone visual character sheet showing 4 expressions/accessories of the perfected Chibi Girl) and register `assets` in `style.json` + `SKILL.md`.
  - Extend `src/lib/animated-shorts/style-skills.ts` and add `GET /api/animated-shorts/styles/[styleId]/assets/[assetFile]` to serve skill reference asset previews safely.
  - Display the **Tài nguyên mẫu trong Skill (Assets)** visual showcase strip inside `src/features/animated-shorts/style-skills-gallery.tsx` so the user can visually inspect the reusable character/prop library right inside **Kho**.
  - Update unit tests (`style-skills.test.ts`), bump version (`0.11.100` -> `0.11.101`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Re-recording audio or changing `ep6` script.

## 4. Acceptance Criteria

1. Rebuilt `ChibiGirl` faithfully matches the reference's A-line fluffy bell hair, 2-leaf cowlick, amber highlight pills, plump mochi face, huge eyes under scalloped bangs, warm `#45240b` ink, and petite ribbed V-neck chibi proportions.
2. `.agents/skills/video-style-chibi-doodle/assets/chibi-girl-sheet.svg` exists and is listed in `style.json` and `SKILL.md`.
3. `GET /api/animated-shorts/styles/[styleId]/assets/[assetFile]` serves SVG/PNG/JPG skill assets safely and rejects traversal/invalid filenames.
4. `StyleSkillsGallery` renders the visual **Tài nguyên mẫu trong Skill** strip inside the **Kho** tab.
5. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Rebuild `ChibiGirl` in `animated-shorts/src/engine/ChibiDoodle.tsx` with exact reference geometry, proportions, and `#45240b` warm-brown palette.
2. Create `.agents/skills/video-style-chibi-doodle/assets/chibi-girl-sheet.svg` and update `style.json` + `SKILL.md`.
3. Extend `src/lib/animated-shorts/style-skills.ts` (`assets` array + `resolveStyleSkillAssetPath`) and add `/api/animated-shorts/styles/[styleId]/assets/[assetFile]/route.ts`.
4. Render the visual reference assets strip in `src/features/animated-shorts/style-skills-gallery.tsx`.
5. Update unit tests (`style-skills.test.ts`), bump version (`0.11.100` -> `0.11.101`), update changelog/board, and run Vitest + `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/style-skills.test.ts`: verify `video-style-chibi-doodle` exposes `assets` (`chibi-girl-sheet.svg`), `resolveStyleSkillAssetPath` resolves valid SVG asset and rejects traversal.
- Run full Animated Shorts test suite and `npm run guard:version`.

## 7. Risks & Rollback

- Risk: Standalone SVG character sheet must match the exact same geometry as `ChibiGirl` in `ChibiDoodle.tsx`. Mitigation: author both from the exact same verified coordinate paths.
- Rollback: Revert `ChibiDoodle.tsx`, `style-skills.ts`, `style-skills-gallery.tsx`, and remove `assets/`.

## 8. Execution Notes

- Rebuilt `ChibiGirl` in `animated-shorts/src/engine/ChibiDoodle.tsx` from close-up reference anatomy (A-line bell hair, 2-leaf cowlick, amber highlight pills, plump mochi cheeks, warm `#45240b` outlines, huge eyes tucked under curved bangs, petite ribbed double-V-neck sweater).
- Created `.agents/skills/video-style-chibi-doodle/assets/chibi-girl-sheet.svg` and wired Skill Reference Asset discovery, API serving (`/api/animated-shorts/styles/[styleId]/assets/[assetFile]`), and visual preview strip in `StyleSkillsGallery`.

## 9. Test Evidence

- `src/lib/animated-shorts/style-skills.test.ts`: 4 passed (including `assets` discovery for `chibi-girl-sheet.svg`, SVG content-type check, and traversal rejection).
- `src/lib/animated-shorts/repository.test.ts`: 6 passed.
- `src/lib/animated-shorts/runner.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed.
- `npm run guard:version`: passed.
