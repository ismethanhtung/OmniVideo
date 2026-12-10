# [FAST-VIDEO-079] Add Safe Clean Delete for Animated Short Episodes (Media + Code + Root.tsx) and Style Skills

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

- Task ID: FAST-VIDEO-079
- Phase: FAST
- Target Phase: Animated Shorts Lifecycle Management
- Domain: Animated Shorts / Style Skills
- Task Type: Feature
- Priority: P1
- Size: S
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

The user wants to cleanly delete any Animated Short episode (removing all associated files: `episodes/<id>` including MP4s/stills/scripts, `public/<id>` including WAV voice/mix/art, `out/bundle_<id>` caches, `src/<id>` code, and its `Root.tsx` registration) AND delete any Style Skill (`.agents/skills/<styleId>`) from the UI without breaking any remaining episodes or skills.

## 3. Scope

- In scope:
  - Decouple `ep5` from `ep3` by adding self-contained `animated-shorts/src/ep5/cast.ts` so deleting `ep3` never breaks `ep5`.
  - Add `stripEpisodeFromRootTsx(rootSource, epId)` and `deleteAnimatedShortEpisode(epId, baseDir)` in `src/lib/animated-shorts/repository.ts` handling all episode artifacts safely (including `ep1`/`ep1long` shared-code edge case).
  - Add `DELETE /api/animated-shorts/episodes/[id]` in `src/app/api/animated-shorts/episodes/[id]/route.ts` (blocking if a job is currently running + enforcing `requireWriteAccess`).
  - Add `deleteAnimatedShortStyleSkill(styleId, baseDir)` in `src/lib/animated-shorts/style-skills.ts` and `DELETE /api/animated-shorts/styles/[styleId]` in `src/app/api/animated-shorts/styles/[styleId]/route.ts` (enforcing `requireWriteAccess` and strict `isValidStyleSkillId` validation).
  - Add Delete (`Trash2`) buttons with confirmation dialogs in `AnimatedShortsPanel` (episode header) and `StyleSkillsGallery` (skill cards).
  - Add thorough unit tests (temp-dir delete tests verifying clean removal + intact siblings + `Root.tsx` rewrite + invalid ID rejection), bump version (`0.11.97` -> `0.11.98`), update changelog/board, and pass `npm run guard:version`.
- Out of scope:
  - Soft-delete / recycle bin recovery.

## 4. Acceptance Criteria

1. `deleteAnimatedShortEpisode` removes `episodes/<id>`, `public/<id>`, `out/bundle_<id>`, `out/stills_seq_<id>`, `src/<id>` (respecting `ep1`/`ep1long` dependency), and strips the episode's import & `<Composition>` entries from `src/Root.tsx` without touching other episodes.
2. `ep5` is fully self-contained (`src/ep5/cast.ts`) with zero imports from `ep3`.
3. `deleteAnimatedShortStyleSkill` removes `.agents/skills/<styleId>` safely and rejects invalid/traversal IDs.
4. Both `DELETE` API routes enforce `requireWriteAccess`, reject invalid IDs (400) and missing targets (404), and episode DELETE rejects running jobs (409).
5. UI provides clear Delete buttons with confirmation for both Episodes and Style Skills, refreshing state cleanly after deletion.
6. Unit tests and `npm run guard:version` pass.

## 5. Technical Plan

1. Decouple `ep5` (`src/ep5/cast.ts` + update `src/ep5/shots.tsx`).
2. Implement `stripEpisodeFromRootTsx` + `deleteAnimatedShortEpisode` in `repository.ts` and `DELETE` handler in `src/app/api/animated-shorts/episodes/[id]/route.ts`.
3. Implement `deleteAnimatedShortStyleSkill` in `style-skills.ts` and `DELETE` handler in `src/app/api/animated-shorts/styles/[styleId]/route.ts`.
4. Add Delete controls with confirmation to `animated-shorts-panel.tsx` and `style-skills-gallery.tsx`.
5. Add unit tests (`repository.test.ts`, `style-skills.test.ts`, `animated-shorts-panel.test.ts`), bump version (`0.11.97` -> `0.11.98`), update changelog/board, and run Vitest + `npm run guard:version`.

## 6. Test Plan

- `src/lib/animated-shorts/repository.test.ts`:
  - `stripEpisodeFromRootTsx` removes only target episode's import + compositions while preserving all other episodes.
  - `deleteAnimatedShortEpisode` in an isolated temp workspace deletes `episodes/ep3`, `public/ep3`, `src/ep3`, `out/bundle_ep3`, updates `Root.tsx`, and leaves `ep2` untouched.
  - Handles `ep1` when `ep1long` still exists without breaking `ep1/Long.tsx`.
  - Rejects invalid IDs cleanly.
- `src/lib/animated-shorts/style-skills.test.ts`:
  - `deleteAnimatedShortStyleSkill` removes target skill in an isolated temp workspace and rejects traversal/invalid IDs.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`:
  - Verifies Delete episode & Delete skill controls are wired.

## 7. Risks & Rollback

- Risk: Deleting an episode is permanent and removes its `src/epN/` code. Mitigation: explicit confirmation dialog listing everything to be deleted, plus `requireWriteAccess` guard.
- Rollback: Revert modified files.

## 8. Execution Notes

- Decoupled `ep5` from `ep3` (`animated-shorts/src/ep5/cast.ts`).
- Implemented `stripEpisodeFromRootTsx` + `deleteAnimatedShortEpisode` + `DELETE /api/animated-shorts/episodes/[id]` (with running-job 409 guard & `requireWriteAccess`).
- Implemented `deleteAnimatedShortStyleSkill` + `DELETE /api/animated-shorts/styles/[styleId]` (with `requireWriteAccess`).
- Added confirmed Delete buttons for both Episodes (**Xóa tập**) and Style Skills (**Xóa Skill**) in UI.

## 9. Test Evidence

- `src/lib/animated-shorts/repository.test.ts`: 6 passed (including `stripEpisodeFromRootTsx` and full isolated delete verifying `episodes/`, `public/`, `src/`, `out/bundle_`, `Root.tsx` cleanup while leaving siblings untouched).
- `src/lib/animated-shorts/style-skills.test.ts`: 4 passed (including isolated skill deletion and path-traversal rejection).
- `src/lib/animated-shorts/runner.test.ts`: 4 passed.
- `src/features/animated-shorts/animated-shorts-panel.test.ts`: 1 passed.
- `npm run guard:version`: passed.
