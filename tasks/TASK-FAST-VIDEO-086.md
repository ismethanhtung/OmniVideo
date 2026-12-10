# TASK-FAST-VIDEO-086: Build Data-Driven `ReachMoraStory` Renderer and Add Original Built-In `marshmallow` Example as `ep9`

## Metadata
- **Task ID**: `FAST-VIDEO-086`
- **Status**: `Done`
- **Owner**: AI Agent
- **Target Version**: `0.11.105`

## Goal
Import the exact original built-in example (`examples/marshmallow` — *The Marshmallow Test and Your Money*, 31 shots) from `public/skills/skill-rick-clips/2D-Animation/reachmora-2d-longform.zip` as **`ep9`** in Animated Shorts Studio, powered by a reusable data-driven `ReachMoraStory.tsx` renderer that plays any ReachMora `story.json` natively in Remotion (0% WebGL).

## Acceptance Criteria
1. **`animated-shorts/src/engine/ReachMoraStory.tsx`**: Data-driven renderer supporting all 12 shot kinds used by `marshmallow/story.json` (`wide`, `closeup`, `icon`, `title`, `skyline`, `crowd`, `chart` bar & line, `table` newspaper/cash/phone, `walk`, `counter`, `list`, `versus`, plus `stamp`, `labels`, `lower_third`, `tag`, `bubble`, `polaroid`).
2. **Episode `ep9` (`animated-shorts/episodes/ep9/` + `animated-shorts/src/ep9/Episode.tsx`)**: Exact original `marshmallow` script & `story.json` (31 shots, 16:9 `1280×720`, registered as `Short9`/`Shot9`/`Stills9` in `Root.tsx`), ready for 1-click Voice → Music → Stills → Render MP4 in Animated Shorts Studio.
3. **Verification**: Vitest suite passes and `npm run guard:version` passes at `0.11.105`.

## Test Plan
- `npx vitest run src/lib/animated-shorts/style-skills.test.ts src/lib/animated-shorts/repository.test.ts src/lib/animated-shorts/runner.test.ts src/features/animated-shorts/animated-shorts-panel.test.ts`
- `npm run guard:version`
