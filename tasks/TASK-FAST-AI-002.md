# [FAST-AI-002] Add Meta AI / Muse Official API Sandbox (Chat, Image, Video) to Feature Sandbox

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

- Task ID: FAST-AI-002
- Phase: FAST
- Target Phase: AI Provider Sandbox / Media Generation
- Domain: AI Providers / Feature Sandbox
- Task Type: Feature
- Priority: P1
- Size: S
- Owner: AI Agent
- Reviewer: Owner
- Status: Done

## 2. Context

The user wants to test Meta AI / Muse (`meta.ai` — Muse Spark, Muse Image, Muse Video) inside OmniVideo's Feature Sandbox across 3 capabilities: Chat/Q&A, Image Generation, and Video Generation, with the goal of evaluating it as an AI Provider in OmniVideo.
To stay compliant with access controls and official API boundaries, the sandbox connects exclusively via the official Meta Model API (`https://api.meta.ai/v1`) or any user-configured OpenAI-compatible gateway using a Bearer API key (no cookie scraping or unofficial auth bypass).

## 3. Scope

- In scope:
  - Add `src/lib/ai-providers/meta-muse.ts` implementing official Meta Model API calls: `models`, `chat` (`/chat/completions` & `/responses` with optional multimodal image URL), `image` (`/images/generations` or async `/jobs`), `video` (async `/jobs` or `/videos/generations`), and `poll` (`GET /jobs/{id}`).
  - Add `POST /api/ai-providers/meta-muse` (`src/app/api/ai-providers/meta-muse/route.ts`) with demo rate limit guard (`meta-muse` feature).
  - Add `src/features/audio/meta-muse-sandbox-helpers.ts` and `src/features/audio/meta-muse-sandbox.tsx` with Connection Bar (Base URL, API Key, Load Models) and 3 tabs (Chat, Image, Video + async Job Polling + Raw JSON inspector).
  - Mount `MetaMuseSandbox` in `src/features/audio/piper-tts-sandbox-panel.tsx`.
  - Add unit tests (`meta-muse.test.ts`, `route.test.ts`, `meta-muse-sandbox.test.ts`).
  - Bump version, update `changelog/changelog.md`, and pass `npm run guard:version`.
- Out of scope:
  - Unofficial session/cookie scraping of consumer `meta.ai` web sessions.
  - Persisting Meta Model API keys to MongoDB (keys are runtime-only or read from `META_MODEL_API_KEY` env var).

## 4. Acceptance Criteria

1. Feature Sandbox displays the "Meta AI / Muse API Lab (Chat · Image · Video)" section.
2. Users can configure Base URL (default `https://api.meta.ai/v1`), Bearer API key (or rely on server `META_MODEL_API_KEY`), and load available models via `GET /models`.
3. Users can test Chat (supporting both `/chat/completions` and `/responses`, plus optional multimodal image URL), Image generation, and Video generation with async job polling and raw JSON inspection.
4. Invalid Base URLs (non-http/https) and missing API keys return clear 400 validation errors (`META_MUSE_INVALID_BASE_URL`, `META_MUSE_API_KEY_REQUIRED`).
5. Unit tests cover happy paths and failure cases and pass via `npm test`.
6. `npm run guard:version` passes.

## 5. Technical Plan

1. Register `"meta-muse"` in `DemoFeature` (`src/lib/access-control/access-control.ts`).
2. Implement `src/lib/ai-providers/meta-muse.ts` and `src/app/api/ai-providers/meta-muse/route.ts`.
3. Implement client-safe helpers `src/features/audio/meta-muse-sandbox-helpers.ts` and UI `src/features/audio/meta-muse-sandbox.tsx`, then mount in `piper-tts-sandbox-panel.tsx`.
4. Add unit tests and verify with Vitest.
5. Bump patch version (`0.11.91` -> `0.11.92`), update `changelog/changelog.md`, `tasks/board.md`, and run `npm run guard:version`.

## 6. Test Plan

- `src/lib/ai-providers/meta-muse.test.ts`:
  - Base URL validation (https allowed, localhost allowed, javascript:/ftp: rejected).
  - Missing API key rejected with 400.
  - Chat Completions & Responses API text extraction.
  - Media URL & async jobId extraction from nested JSON payloads.
  - Upstream HTTP 401/403/429 error mapping.
- `src/app/api/ai-providers/meta-muse/route.test.ts`:
  - Dispatches `models` and `chat` actions cleanly.
  - Rejects unknown `action` with 400.
- `src/features/audio/meta-muse-sandbox.test.ts`:
  - Default models/presets helpers, client-safe boundary check (no server-only imports in `.tsx`), and Feature Sandbox mount check.

## 7. Risks & Rollback

- Risk: Consumer `meta.ai` accounts without Meta Model API developer keys cannot authenticate directly against `https://api.meta.ai/v1`. Mitigation: UI supports custom Base URL so users can also point to any OpenAI-compatible gateway/router they have a key for.
- Rollback: Remove added files and revert mount in `piper-tts-sandbox-panel.tsx`.

## 8. Execution Notes

- Implemented official Meta Model API / OpenAI-compatible client (`src/lib/ai-providers/meta-muse.ts`) and API route (`src/app/api/ai-providers/meta-muse/route.ts`).
- Built client-safe `MetaMuseSandbox` UI (`src/features/audio/meta-muse-sandbox.tsx`) with Connection Bar + 3 tabs (Chat/Vision, Image, Video + Job Polling + Raw JSON) and mounted it in Feature Sandbox.

## 9. Test Evidence

- `src/lib/ai-providers/meta-muse.test.ts`: 6 passed (Base URL validation, API key requirement, Chat Completions & Responses text extraction, image/video/jobId extraction, 401 auth error mapping, async video `/jobs` submission).
- `src/app/api/ai-providers/meta-muse/route.test.ts`: 3 passed (`models`, `chat`, invalid action 400).
- `src/features/audio/meta-muse-sandbox.test.ts`: 3 passed (model suggestion merging, JSON formatter, Feature Sandbox mount & client-boundary check).
- `src/features/audio/piper-tts-sandbox-panel.test.ts`: 8 passed.
- `npm run guard:version`: passed.
