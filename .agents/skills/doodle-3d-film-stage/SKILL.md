---
name: doodle-3d-film-stage
description: >-
  Use whenever building multi-angle 3D-in-2D SVG short films, open-world 3D city
  and classroom scenes, gimbal-lock-free 360x360 orbit + Mac pinch-zoom camera rigs,
  volumetric 3D doodle characters, depth-sorted 3D props (desks, chalkboards,
  pierced windows, skyscrapers, roads, animated cars, parks, trees & flowers),
  waypoint choreography, or interactive film timelines in OmniVideo. Pairs with
  doodle-character-rig for FK-locked limbs.
---

# OmniVideo 3D-in-2D Open-World Doodle Film Stage Skill

This skill governs how to direct, project, and animate **multi-angle 3D-in-2D open-world short films** using pure SVG + TypeScript 3D math without requiring heavy WebGL/Three.js bundles.

---

## 1. Core 3D-in-2D Projection Architecture (`src/lib/doodle/classroom3d.ts`)

1. **World Coordinate System (`Vec3`):**
   - `X`: West (`-42`) to East (`+42`). Classroom sits at `X: -5.2..+5.2`, courtyard garden at `X: -9.8..-5.2`, West Avenue at `X: -16.5..-10.5`, City Park at `X: 9.0..23.2`, surrounded by skyscrapers.
   - `Y`: Vertical height (`0` = ground/floor, `3.8` = classroom ceiling, up to `21` for skyscrapers, `< 0` = underground inspection).
   - `Z`: North (`-42`) to South (`+42`). Classroom chalkboard wall at `z = -4.8`, back wall at `z = +6.2`, South Boulevard at `Z: 10.5..16.5`, North Avenue at `Z: -17.5..-12.5`.
2. **Gimbal-Lock-Free 360°×360° Camera & Distance Zoom (`getCamBasis`, `solveCamera3D`):**
   - Both `orbitYawDeg` and `orbitPitchDeg` are **completely unclamped** so the user can rotate freely horizontally, vertically, straight overhead (`+90°`), underneath (`-90°`), and upside-down (`180°`).
   - Computes exact tangent camera `up = (-sinP * sinY, cosP, -sinP * cosY)` so `forward` and `up` remain strictly orthogonal everywhere on the sphere (zero gimbal lock).
   - `orbitZoom` (`0.14`–`3.5`) scales the orbital radius (`baseRadius / orbitZoom`), supporting macOS 2-finger trackpad pinch (`WheelEvent.ctrlKey` + Safari `gesturestart`/`gesturechange`) and HUD `+`/`-` buttons.
3. **Near-Plane Clipping & 3D Box Projection (`project3D`, `projectQuad`, `projectAxisBox`):**
   - Sutherland-Hodgman near-plane clipping (`camZ >= 0.25`) prevents large ground/road/wall quads from inverting or vanishing.
   - `projectAxisBox` renders 6-face 3D prisms (buildings, cars, park benches) with explicit outward-normal backface culling and Painter's Algorithm sorting.
4. **3D Plane Affine Mapping (`computePlaneAffineMatrix`):**
   - Projects 3 world corners `(topLeft, topRight, bottomLeft)` into an SVG `matrix(a, b, c, d, e, f)` so chalkboard text and graphs stay glued flat to the 3D surface.

---

## 2. True 3D Volumetric Characters (`src/components/doodle/character3d.tsx`)

- **Never use flat 2D billboard cutouts for 3D characters.**
- Every student and teacher is constructed in a true 3D local coordinate frame `(origin, fwd, right, up)` and decomposed into depth-sorted 3D sub-parts:
  - **3D Chair** (4 legs + seat quad + backrest quad).
  - **3D Multi-Segment Limbs** (`hip → knee → foot`, `shoulder → elbow → hand`) projected via `project3D`.
  - **3D Tapered Torso Prism** (6 backface-culled shaded faces; blazer tie overlay on teacher front face).
  - **3D Volumetric Head Sphere**: eyes, glasses, smile, ears, hair cap, ponytail, pigtails, curly puffs, and spiky tufts all live at real 3D coordinates around the head sphere with hemisphere normal culling (`dot(worldNormal, camDir) > threshold`). From top-down, the hair dome and shoulders naturally occlude the legs.

---

## 3. Open 3D World & Pierced Architecture (`src/lib/doodle/world3d.ts`, `ClassroomFilmStage.tsx`)

- **Real Pierced Window Wall**: The classroom's left wall (`x = -5.2`) is built from 5 solid wall panels framing 2 open 3D window apertures (no fake `clipPath` sky). Courtyard trees, flowers, avenues, vehicles, and skyscrapers are real 3D world objects visible from both inside and outside.
- **Living City World**: 12 skyscrapers with 3D window strips & rooftop antennas, 3 asphalt avenues with dashed centerlines, 6 animated 3D vehicles (`solveVehicleAtTime`), City Park with pond/benches/lamps, 15 swaying 3D trees, 10 flowers, and 4 drifting 3D clouds.
- **8 Camera Presets**: `auto`, `wide`, `teacher-ots`, `window-side`, `student-close`, `top-down`, `city-aerial`, `street-level`.
