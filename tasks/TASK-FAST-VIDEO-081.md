# [FAST-VIDEO-081] Upgrade Chibi Doodle Engine & ep6 to VIP Pro Detail (10/10 Craft) and Package as `video-style-chibi-doodle` Skill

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

- Task ID: FAST-VIDEO-081
- Phase: FAST
- Target Phase: Animated Shorts — VIP Pro Skill Production
- Domain: Animated Shorts / 2D Procedural Animation / Agent Skills
- Task Type: Major Quality Upgrade & Skill Packaging
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

The user reviewed the v1 `ep6` Chibi Doodle cover (~6/10) and asked to elevate it to true 9.5–10/10 craftsmanship matching the reference video (`public/video/33497943985-1-192.mp4`), with:
- Authentic hand-drawn brush/ink line boil (`feTurbulence` + `feDisplacementMap`),
- Snappy `spring()` squash-and-stretch motion, blinking, and expressive arm poses,
- Rich frame-by-frame environmental micro-details (mugs, plants, sticky notes, desk lamps, nightstands, slippers, books, blanket folds, curved callout arrows, lab scientists, brain cortex folds, organ peeking at the clock tower),
- Character accessories (`glasses`, `sleepcap`, `beret`, `sweat` drops),
- Packaged as a permanent reusable Agent Skill `.agents/skills/video-style-chibi-doodle/` visible in the **Kho** tab.

## 3. Scope

- In scope:
  - Upgrade `animated-shorts/src/engine/ChibiDoodle.tsx` to VIP Pro quality:
    - SVG hand-drawn brush filter (`HandDrawnFilter`) with stepped line boil.
    - Spring-animated `ComicTag` with curved hand-drawn pointer arrows, `DigitalClockBadge`, `ComicFrame` / `SplitComicFrame`.
    - Upgraded `RoomBg` (books, slippers, wall moldings, warm floor light spill, potted succulent, framed art, door handle & hinges).
    - Upgraded `ChibiGirl` (natural blinking, breathing squash-and-stretch, `glasses`, `hat` (`sleepcap` / `beret`), `armPose` (`down` / `think` / `wave` / `cheer`), animated `sweat` drop, detailed Switch & pillow props, blanket wrap option).
    - Upgraded `BlobClockMan` (spring bounce, expressive brows, animated sweat/sparkles, working belly clock).
    - Upgraded `OrganCharacter` (kicking legs, wristwatch, sparkles, mini speech bubble).
  - Upgrade all 12 shots of `animated-shorts/src/ep6/shots.tsx` to dense, meticulous visual storytelling matching every beat of the reference's first 60s.
  - Package `.agents/skills/video-style-chibi-doodle/{SKILL.md,style.json,preview.jpg}` with the complete VIP Pro craft bible and mandatory frame-detail checklist.
  - Update unit tests (`style-skills.test.ts`), bump version (`0.11.99` -> `0.11.100`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Re-recording audio (existing `ep6` Piper voice & mix remain valid; user can switch to ZeroTTS `2.zip` anytime).

## 4. Acceptance Criteria

1. `ChibiDoodle.tsx` includes hand-drawn SVG brush filter, spring motion, blinking, character accessories (`glasses`, `hat`, `armPose`, `sweat`), and detailed props/backgrounds.
2. All 12 shots of `ep6` feature rich micro-details (desk mug/lamp/plant/sticky notes, nightstand + water glass + dropped Switch, lab scientist flashback, brain cortex folds + peeking organ at clock tower, curved callout arrows).
3. `.agents/skills/video-style-chibi-doodle/` is packaged with `SKILL.md`, `style.json`, and `preview.jpg`, and automatically discovered by `listAnimatedShortStyleSkills()`.
4. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Upgrade `animated-shorts/src/engine/ChibiDoodle.tsx` with VIP Pro hand-drawn filter, spring animations, accessories, and rich room/prop details.
2. Upgrade `animated-shorts/src/ep6/shots.tsx` across all 12 scenes with full micro-details and comedic timing.
3. Package `.agents/skills/video-style-chibi-doodle/{SKILL.md,style.json,preview.jpg}`.
4. Update `src/lib/animated-shorts/style-skills.test.ts`, bump version (`0.11.99` -> `0.11.100`), update changelog/board, and run Vitest + `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/style-skills.test.ts`: verify `video-style-chibi-doodle` is discovered alongside `video-style-hybrid-25d` and `video-style-3d-toon`, with `sampleEpisodeId === "ep6"` and valid preview image.
- Run full Animated Shorts test suite and `npm run guard:version`.

## 7. Risks & Rollback

- Risk: SVG `feTurbulence` filter on large DOM trees can slightly increase CPU time if overused; keeping it lightweight (`numOctaves=1`, `scale=2.2`) on the SVG artwork layer keeps M1 Air renders super fast & cool.
- Rollback: Revert `ChibiDoodle.tsx`, `ep6/shots.tsx`, and remove `.agents/skills/video-style-chibi-doodle/`.

## 8. Execution Notes

- Upgraded `ChibiDoodle.tsx` with `HandDrawnDefs` SVG ink-brush line boil, `spring()` motion, natural blinking, talking squash-and-stretch, accessories (`glasses`, `sleepcap`, `beret`, `armPose`, `sweat`, `blanket`), curved callout arrows, and rich room/furniture details.
- Upgraded all 12 shots of `ep6` with full micro-details (steaming mug, cactus, lamp, sticky note, slippers, books, water glass, dropped Switch, lab scientists, brain cortex folds, swinging pendulum, peeking organ).
- Packaged `.agents/skills/video-style-chibi-doodle/{SKILL.md,style.json,preview.jpg}` with the complete VIP Pro craft standard and mandatory frame detail checklist.

## 9. Test Evidence

- `src/lib/animated-shorts/style-skills.test.ts`: 4 passed (discovers `video-style-chibi-doodle` with `sampleEpisodeId: "ep6"`, valid preview, and `HandDrawnDefs` documentation).
- `src/lib/animated-shorts/repository.test.ts`: 6 passed.
- `src/lib/animated-shorts/runner.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed.
- `npm run guard:version`: passed.
