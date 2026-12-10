# TASK-FAST-UX-035

## Status
Done

## Goal
Fix all 3 Next.js App Router invalid route export errors (`render-video/route.ts`, `color-grade/route.ts`, `edit/route.ts`) and exclude `**/*.test.ts(x)` from `tsconfig.json` so `next build --no-lint` on EC2 (and Vercel/local) passes `npx next typegen && npx tsc --noEmit` with 0 errors.

## Acceptance Criteria & Test Plan
- `npx next typegen && npx tsc --noEmit` exits with code 0 (0 errors).
- `npx vitest run src/app/api/ai-image/render-video/route.test.ts src/app/api/video-processing/color-grade/route.test.ts src/app/api/video-processing/edit/route.test.ts` passes (18/18).
- `npm run guard:version` passes.
