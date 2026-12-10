---
name: video-style-reachmora-2d
description: Create 16:9 Long-Form Faceless YouTube Explainer & Storytelling Videos in the signature ReachMora Ink-on-Paper 2D style (100% Pure-2D Code, 0% WebGL) with uniform #18161B cel-shaded puppets, moody night lamp pools, sliding desk documents, red marker rings, slamming rubber stamps with camera shake, chalkboard charts, animated counters, dotted travel maps, split-screens, and Polaroid freeze endings. Built from skill-rick-clips (ReachMora 2D + Cartoon Short Kit MotionKit).
---

# Video Style: ReachMora 2D Ink-on-Paper (Faceless Long-Form Explainer)

Derived from `public/skills/skill-rick-clips` (`reachmora-2d-longform` + `cartoon-short-kit/engine/motion.js`) and ported natively to OmniVideo's Pure-2D Remotion engine (0% WebGL — blazing fast & ice-cold on MacBook Air M1 8GB).

## 1. Style Bible
- **Linework**: Uniform near-black ink outline (`#18161B`, 6px at 1080p) on characters, props, and frames.
- **Shading**: Flat cel-shaded fills with 1 hard crescent shadow.
- **Lighting**: Moody navy night (`#18214a` multiply) with punched warm amber radial lamp pools (`RMNightLighting`), OR soft cream-paper day (`#FAF4E6`).
- **Motion (`MotionKit.ts`)**: `M.smooth` continuous camera push-in (never static), `M.pop` (`0 → 1.15 → 1`) for hand-lettered labels, `M.back` overshoot for lower-thirds & pose changes, `impactShake` 7-frame decaying camera shake on rubber stamp slams, and `idleLife` + `blinkAt` on every character.

## 2. Canonical Reusable Components (`animated-shorts/src/engine/ReachMora2D.tsx`)
Import directly — never re-code from scratch:
- `ReachMoraPuppet`: round-head cel-shaded puppet (`suit`/`hoodie`/`sweater`/`dress`/`tshirt`, `fedora`/`cap`, `glasses`, `moustache`, `beard`, 10 emotions, 10 poses, auto lip-sync `talk`).
- `PopLabel`, `RubberStamp`, `LocationTag`, `LowerThird`, `RedMarkerRing`, `ChapterCard`, `PolaroidFreeze`, `RMNightLighting`, `RMCamera`, `RMSubtitle`.

## 3. Reference Episode
See `animated-shorts/src/ep8/shots.tsx` and `animated-shorts/src/ep8/Episode.tsx` (12-shot 16:9 showcase *Người Đàn Ông Bán Tháp Eiffel — 2 Lần!*).
