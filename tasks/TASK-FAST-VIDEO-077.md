# [FAST-VIDEO-077] Package Video Production Styles as Reusable Agent Skills + Visual Style Skills Gallery in Animated Shorts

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

- Task ID: FAST-VIDEO-077
- Phase: FAST
- Target Phase: Animated Shorts Style System / Reusable Skills
- Domain: Animated Shorts / Agent Skills
- Task Type: Feature
- Priority: P1
- Size: M
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

OmniVideo Animated Shorts now supports multiple distinct visual production styles (3D Toon World via Three.js and Hybrid 2.5D Illustrated via pure-2D Ken Burns + atmospheric overlays).
The user wants each video style packaged as a reusable **Agent Skill** (so they can invoke any style consistently from anywhere) AND visually displayed in the OmniVideo UI with clear style metadata, sample preview images, and quick-copy trigger prompts.

## 3. Scope

- In scope:
  - Create auto-discovered workspace skills under `.agents/skills/`:
    - `.agents/skills/video-style-hybrid-25d/{SKILL.md,style.json,preview.jpg}`
    - `.agents/skills/video-style-3d-toon/{SKILL.md,style.json,preview.png}`
  - Add dynamic skill discovery repository `src/lib/animated-shorts/style-skills.ts` scanning `.agents/skills/video-style-*/`.
  - Add API routes:
    - `GET /api/animated-shorts/styles` (`src/app/api/animated-shorts/styles/route.ts`)
    - `GET /api/animated-shorts/styles/[styleId]/preview` (`src/app/api/animated-shorts/styles/[styleId]/preview/route.ts`)
  - Add visual **Kho Phong Cách (Skills)** tab & gallery inside `src/features/animated-shorts/animated-shorts-panel.tsx` displaying preview artwork, engine/thermal badges, sample episode jump button, 1-click Copy Skill Prompt, and `SKILL.md` preview.
  - Add unit tests (`src/lib/animated-shorts/style-skills.test.ts`, update `animated-shorts-panel.test.ts`), bump version (`0.11.95` -> `0.11.96`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Creating an interactive WYSIWYG skill editor in the UI.

## 4. Acceptance Criteria

1. `.agents/skills/video-style-hybrid-25d/SKILL.md` and `.agents/skills/video-style-3d-toon/SKILL.md` follow Antigravity skill frontmatter (`name`, `description`) and contain complete step-by-step production playbooks.
2. `listAnimatedShortStyleSkills()` dynamically discovers all `video-style-*` skills with metadata (`style.json`), preview image availability, and `SKILL.md` content.
3. `GET /api/animated-shorts/styles` and `GET /api/animated-shorts/styles/[styleId]/preview` serve skill metadata and preview images safely (rejecting path traversal / invalid IDs).
4. Animated Shorts Studio displays the **Kho Phong Cách (Skills)** tab with visual preview images, engine/speed/thermal badges, 1-click Copy Prompt, sample episode link, and `SKILL.md` viewer.
5. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Create `.agents/skills/video-style-hybrid-25d/` and `.agents/skills/video-style-3d-toon/` with `SKILL.md`, `style.json`, and preview thumbnails.
2. Implement `src/lib/animated-shorts/style-skills.ts` and API routes (`/api/animated-shorts/styles` and `/api/animated-shorts/styles/[styleId]/preview`).
3. Add **Kho Phong Cách (Skills)** tab & visual gallery to `src/features/animated-shorts/animated-shorts-panel.tsx`.
4. Add unit tests (`style-skills.test.ts`, update `animated-shorts-panel.test.ts`) and run Vitest.
5. Bump version (`0.11.95` -> `0.11.96`), update `changelog/changelog.md`, `tasks/board.md`, and run `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/style-skills.test.ts`:
  - Discovers both `video-style-hybrid-25d` and `video-style-3d-toon` from `.agents/skills/`.
  - Resolves valid preview image paths and rejects invalid/traversal `styleId`.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`:
  - Verifies Skills Gallery tab, `/api/animated-shorts/styles` fetch, and Copy Prompt controls.
- Run `npm run guard:version`.

## 7. Risks & Rollback

- Risk: `video-style-3d-toon` preview thumbnail depends on an existing still (`ep2` or `ep1` still). Mitigation: copy an existing real rendered still (`animated-shorts/episodes/ep2/stills/s01.png` or `ep1/stills/s01.png`) directly into `.agents/skills/video-style-3d-toon/preview.png` so it's self-contained.
- Rollback: Remove `.agents/skills/video-style-*`, `style-skills.ts`, API routes, and UI tab.

## 8. Execution Notes

- Created `.agents/skills/video-style-hybrid-25d/` and `.agents/skills/video-style-3d-toon/` with `SKILL.md`, `style.json`, and 9:16 `preview.jpg`.
- Built dynamic discovery (`src/lib/animated-shorts/style-skills.ts`), API endpoints (`/api/animated-shorts/styles` & `/api/animated-shorts/styles/[styleId]/preview`), and visual `StyleSkillsGallery` tab in `AnimatedShortsPanel`.

## 9. Test Evidence

- `src/lib/animated-shorts/style-skills.test.ts`: 3 passed (ID validation/traversal guard, discovery of both skills, preview path resolution).
- `src/lib/animated-shorts/repository.test.ts`: 4 passed.
- `src/lib/animated-shorts/runner.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed.
- `npm run guard:version`: passed.
