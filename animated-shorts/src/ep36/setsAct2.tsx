// EP36 Act II — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Sự kiệt sức của việc ‘tự giám sát bản thân’" (The Midnight Film-Editing Room & Spotlight Illusion)
// Shots 07, 08, 10, 11 (Shot 09 = motif="replay-projector", Shot 12 = motif="kind-witness")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";
import {
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const midnightEditingRoomLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#221C1A",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [1.8, 4.4, 2.2], color: "#F2C07E", intensity: 1.06, shadow: 12 },
  hemi: { sky: "#7C6A5E", ground: "#241D1B", intensity: 0.54 },
  exposure: 0.93,
  bloom: 0.52,
  aperture: 0.42,
};

export const emptyAuditoriumSpotlightLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1D1922",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-1.4, 5.2, 1.8], color: "#F6D49C", intensity: 1.18, shadow: 14 },
  hemi: { sky: "#625C74", ground: "#211B22", intensity: 0.50 },
  exposure: 0.92,
  bloom: 0.54,
  aperture: 0.38,
};

export const childhoodEmeraldDeskLook: Look = {
  ...nostalgicDuskLook,
  fog: "#24242C",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-2.0, 4.4, 2.4], color: "#DFBA86", intensity: 1.04, shadow: 12 },
  hemi: { sky: "#6E768A", ground: "#282320", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.40,
};

export const rainyDuskBusShelterLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1E2634",
  fogNear: 6.6,
  fogFar: 27,
  sun: { pos: [2.8, 5.2, 2.6], color: "#B8CCE4", intensity: 0.94, shadow: 14 },
  hemi: { sky: "#60738E", ground: "#222730", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.54,
  aperture: 0.38,
};

/**
 * Shot 07 — Midnight Analog Film-Editing Room (Magnifying 3 Awkward Seconds on Endless Loop):
 * Editing workbench at deskX = 0.14, deskZ = -0.84, width = 1.52, depth = 0.66 => backEdge = -1.17.
 * Hero seated cleanly behind at [0.14, 0.10, -1.27], chair at [0.14, 0, -1.29], open 4-leg legroom.
 */
export const MidnightFilmEditingRoomLoopSet: React.FC<{ time: number }> = ({ time }) => {
  const reelSpin = time * 1.85;
  const lightboxFlicker = 0.86 + 0.08 * Math.sin(time * 8.2);

  return (
    <group>
      {/* Dark timber editing studio floor + plaster walls + acoustic wall slats + trim */}
      <Box size={[9.6, 0.16, 7.6]} pos={[0, -0.08, -1.1]} color="#2C231F" />
      {Array.from({ length: 11 }).map((_, fIdx) => (
        <Box
          key={`eplank-${fIdx}`}
          size={[0.02, 0.008, 7.2]}
          pos={[-4.0 + fIdx * 0.8, 0.004, -1.1]}
          color="#1E1815"
          shadow={false}
        />
      ))}
      <Box size={[9.6, 4.3, 0.20]} pos={[0, 2.10, -3.75]} color="#3A312D" />
      <Box size={[0.20, 4.3, 7.6]} pos={[-4.35, 2.10, -1.1]} color="#332B27" />
      <Box size={[0.20, 4.3, 7.6]} pos={[4.35, 2.10, -1.1]} color="#312926" />
      <RoomTrim w={9.0} d={7.2} h={4.2} backZ={-3.75} leftX={-4.35} color="#211A17" />

      {/* Industrial Steel Rack on Back-Right Packed with Round 35mm Tin Film Canisters */}
      <group position={[2.42, 0, -3.08]} rotation={[0, -0.16, 0]}>
        {[-0.78, 0.78].map((px, pIdx) => (
          <React.Fragment key={`spost-${pIdx}`}>
            <Box size={[0.05, 2.48, 0.05]} pos={[px, 1.24, -0.22]} color="#4A5058" />
            <Box size={[0.05, 2.48, 0.05]} pos={[px, 1.24, 0.22]} color="#4A5058" />
          </React.Fragment>
        ))}
        {[0.32, 0.92, 1.52, 2.12].map((sy, sIdx) => (
          <group key={`fshelf-${sIdx}`} position={[0, sy, 0]}>
            <Box size={[1.64, 0.04, 0.50]} pos={[0, 0, 0]} color="#565D66" />
            {[-0.52, -0.16, 0.22, 0.54].map((cx, cIdx) => (
              <group key={`can-${sIdx}-${cIdx}`} position={[cx, 0.03, 0]}>
                <Cyl r={0.14} h={0.035} pos={[0, 0.018, 0]} color="#8A929C" />
                <Cyl r={0.14} h={0.035} pos={[0, 0.056, 0]} color="#78808A" />
                {(sIdx + cIdx) % 2 === 0 ? (
                  <Cyl r={0.138} h={0.035} pos={[0.01, 0.094, 0.01]} color="#949CA6" />
                ) : null}
              </group>
            ))}
          </group>
        ))}
      </group>

      {/* Glowing Rear Mini-Projection Screen on Back-Left Wall Showing Frozen Replay Frame */}
      <group position={[-1.95, 2.15, -3.60]}>
        <Box size={[1.96, 1.28, 0.08]} pos={[0, 0, 0]} color="#231E1C" />
        <mesh position={[0, 0, 0.046]} layers={LAYER_FX}>
          <planeGeometry args={[1.76, 1.08]} />
          <meshBasicMaterial color="#E6C38E" transparent opacity={0.44 * lightboxFlicker} />
        </mesh>
        {/* Abstract film-frame sprocket border & frozen teacup silhouette inside projection */}
        <mesh position={[0.12, -0.18, 0.050]} layers={LAYER_FX}>
          <planeGeometry args={[0.36, 0.28]} />
          <meshBasicMaterial color="#3A2D26" transparent opacity={0.55} />
        </mesh>
        <Box size={[2.08, 0.07, 0.12]} pos={[0, 0.68, 0.02]} color="#4A3E38" />
        <Box size={[2.08, 0.07, 0.12]} pos={[0, -0.68, 0.02]} color="#4A3E38" />
      </group>

      {/* Overhead Wooden Pin-Rail Suspending 10 Long Hanging Strips of 35mm Celluloid Film */}
      <group position={[0.05, 2.96, -2.05]}>
        <Box size={[4.2, 0.07, 0.08]} pos={[0, 0, 0]} color="#5A4536" />
        <Cyl r={0.014} h={1.15} pos={[-1.85, 0.58, 0]} color="#3B322D" />
        <Cyl r={0.014} h={1.15} pos={[1.85, 0.58, 0]} color="#3B322D" />
        {Array.from({ length: 10 }).map((_, stIdx) => {
          const sx = -1.72 + stIdx * 0.38;
          const sh = 1.05 + (stIdx % 3) * 0.24;
          const sway = Math.sin(time * 1.4 + stIdx * 0.9) * 0.035;
          return (
            <group key={`strip-${stIdx}`} position={[sx, -0.04, 0]} rotation={[0, 0, sway]}>
              <Box size={[0.03, 0.06, 0.04]} pos={[0, 0, 0]} color="#A89068" />
              <mesh position={[0, -sh / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.075, sh]} />
                <meshBasicMaterial color="#7C5638" transparent opacity={0.62} side={2} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* HERO'S ANALOG FILM-EDITING WORKBENCH (deskX = 0.14, deskZ = -0.84, w = 1.52, d = 0.66 => backEdge = -1.17) */}
      <group position={[0.14, 0, -0.84]}>
        <Box size={[1.52, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#5E4635" />
        {/* Open 4-leg under-desk legroom */}
        {[
          [-0.68, -0.26],
          [0.68, -0.26],
          [-0.68, 0.26],
          [0.68, 0.26],
        ].map(([lx, lz], lIdx) => (
          <Box key={`ewleg-${lIdx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#423024" />
        ))}

        {/* Hero's editing stool/chair at local z = -0.45 => world z = -1.29 (hero at -1.27, 10cm behind -1.17!) */}
        <group position={[0, 0, -0.45]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#4B382B" />
          <Box size={[0.44, 0.42, 0.045]} pos={[0, 0.69, -0.20]} color="#4B382B" />
          {[
            [-0.18, -0.18],
            [0.18, -0.18],
            [-0.18, 0.18],
            [0.18, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`ecleg-${cIdx}`} size={[0.048, 0.45, 0.048]} pos={[cx, 0.225, cz]} color="#36281E" />
          ))}
        </group>

        {/* Central Glowing Amber Film-Inspection Lightbox + Magnifying Loupe + Brass Splicer */}
        <Box size={[0.52, 0.045, 0.34]} pos={[0, 0.785, 0.04]} color="#2A2420" />
        <mesh position={[0, 0.812, 0.04]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.44, 0.26]} />
          <meshBasicMaterial color="#FFE0A6" transparent opacity={0.88 * lightboxFlicker} />
        </mesh>
        {/* Film strip stretched across lightbox */}
        <mesh position={[0, 0.816, 0.04]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.08, 0.065]} />
          <meshBasicMaterial color="#5A3A24" transparent opacity={0.78} />
        </mesh>
        <Cyl r={0.042} h={0.065} pos={[0.14, 0.84, 0.12]} color="#333840" />

        {/* Left & Right Upright Hand-Cranked 35mm Spinning Film Reels */}
        {([-0.54, 0.54] as const).map((rx, rIdx) => (
          <group key={`reel-${rIdx}`} position={[rx, 0.77, 0.04]}>
            <Box size={[0.10, 0.26, 0.10]} pos={[0, 0.13, -0.04]} color="#4A5058" />
            <group position={[0, 0.25, 0.02]} rotation={[0, 0, reelSpin * (rIdx === 0 ? 1 : -1)]}>
              <Cyl r={0.18} h={0.024} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#8C949E" />
              <Cyl r={0.09} h={0.03} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#3B2A20" />
              <Box size={[0.34, 0.022, 0.03]} pos={[0, 0, 0]} color="#5E6670" />
              <Box size={[0.022, 0.34, 0.03]} pos={[0, 0, 0]} color="#5E6670" />
            </group>
          </group>
        ))}

        {/* Articulated clamp lamp over editing desk */}
        <Cyl r={0.015} h={0.46} pos={[-0.64, 0.98, -0.18]} rot={[0, 0, -0.24]} color="#383430" />
        <Cyl r={0.12} r2={0.16} h={0.14} pos={[-0.48, 1.22, -0.10]} rot={[0.2, 0, -0.46]} color="#A88452" />
        <pointLight position={[0.0, 1.18, 0.12]} color="#FFD292" intensity={1.68 * lightboxFlicker} distance={5.4} decay={2} />
      </group>

      {/* Overflowing Trim-Bin Basket of Discarded Film Strips Beside Workbench */}
      <Cyl r={0.19} r2={0.15} h={0.44} pos={[-0.86, 0.22, -0.68]} color="#4A423C" />
      <mesh position={[-0.84, 0.48, -0.66]} rotation={[0.2, 0.3, 0.5]} layers={LAYER_FX}>
        <planeGeometry args={[0.08, 0.38]} />
        <meshBasicMaterial color="#7C5638" transparent opacity={0.68} side={2} />
      </mesh>

      {/* FOREGROUND PARALLAX BOKEH: Left hanging celluloid ribbon & stacked film tins */}
      <group position={[-1.96, 0, 1.72]}>
        <Cyl r={0.22} h={0.06} pos={[0, 0.82, 0]} color="#23272E" />
        <Cyl r={0.22} h={0.06} pos={[0.02, 0.89, 0.01]} color="#2B3038" />
        <mesh position={[0.18, 2.05, -0.08]} rotation={[0, 0.2, 0.06]} layers={LAYER_FX}>
          <planeGeometry args={[0.11, 2.2]} />
          <meshBasicMaterial color="#4E3524" transparent opacity={0.52} side={2} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Shot 08 — Empty Auditorium & Single Harsh Stage Spotlight (Spotlight Effect & Self-Judge):
 * Left-back timber stage platform (y = 0.32) where the hero stands under a glaring Fresnel beam,
 * facing 3 tiered rows of empty velvet seats — where ONLY ONE seat holds an identical stern Judge double!
 */
export const EmptyAuditoriumSingleSelfJudgeSpotlightSet: React.FC<{ time: number }> = ({ time }) => {
  const spotShimmer = 0.88 + 0.06 * Math.sin(time * 4.2);
  const judgePose = addTalkGesture(POSES.sitBench, time * 0.7, 0.22);

  return (
    <group>
      {/* Auditorium dark plum-slate floor + back proscenium wall + overhead lighting catwalk */}
      <Box size={[12.4, 0.18, 9.2]} pos={[0, -0.09, -1.3]} color="#211B22" />
      <Box size={[12.4, 5.2, 0.24]} pos={[0, 2.50, -4.65]} color="#28212A" />
      <Box size={[0.24, 5.2, 9.2]} pos={[-5.15, 2.50, -1.3]} color="#241D26" />

      {/* Overhead Steel Lighting Truss Rig & Single Glaring Fresnel Stage Spotlight */}
      <Box size={[9.6, 0.12, 0.12]} pos={[-0.4, 4.18, -1.45]} color="#353A44" />
      <Box size={[9.6, 0.12, 0.12]} pos={[-0.4, 3.92, -1.45]} color="#353A44" />
      {Array.from({ length: 10 }).map((_, tIdx) => (
        <Box
          key={`truss-${tIdx}`}
          size={[0.04, 0.28, 0.04]}
          pos={[-4.5 + tIdx * 0.92, 4.05, -1.45]}
          rot={[0, 0, (tIdx % 2 === 0 ? 1 : -1) * 0.45]}
          color="#454C58"
        />
      ))}
      {/* Active Fresnel spotlight aimed straight down onto stage hero at [-1.12, 0.32, -1.42] */}
      <group position={[-1.12, 3.78, -1.42]}>
        <Cyl r={0.14} h={0.28} pos={[0, 0, 0]} color="#22262E" />
        <mesh position={[0, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.12, 18]} />
          <meshBasicMaterial color="#FFF0C8" />
        </mesh>
      </group>
      {/* Unlit neighboring stage cans */}
      {[-2.45, 0.25, 1.55].map((lx, lIdx) => (
        <Cyl key={`deadcan-${lIdx}`} r={0.12} h={0.26} pos={[lx, 3.78, -1.42]} rot={[0.22, 0, 0]} color="#252A32" />
      ))}

      {/* Volumetric Spotlight Cone & Bright Pool on Stage Boards */}
      <mesh position={[-1.12, 2.02, -1.42]} layers={LAYER_FX}>
        <coneGeometry args={[1.18, 3.45, 22, 1, true]} />
        <meshBasicMaterial color="#FFE4AC" transparent opacity={0.085 * spotShimmer} side={2} depthWrite={false} />
      </mesh>
      <mesh position={[-1.12, 0.332, -1.42]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.15, 0.88, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.92, 24]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.26 * spotShimmer} />
      </mesh>

      {/* LEFT-BACK WOODEN THEATER STAGE PLATFORM (top strictly at y = 0.32!) */}
      <group position={[-1.48, 0, -1.62]}>
        <Box size={[3.35, 0.32, 2.45]} pos={[0, 0.16, 0]} color="#4B382C" />
        <Box size={[3.40, 0.04, 0.08]} pos={[0, 0.31, 1.22]} color="#684F3E" />
        {/* Stage plank lines & front wedge monitor speaker */}
        {[-0.8, -0.3, 0.2, 0.7].map((pz, pIdx) => (
          <Box key={`stplank-${pIdx}`} size={[3.25, 0.006, 0.018]} pos={[0, 0.324, pz]} color="#35261D" shadow={false} />
        ))}
        <Box size={[0.44, 0.20, 0.28]} pos={[0.68, 0.40, 0.92]} rot={[-0.35, -0.3, 0]} color="#22252C" />
        {/* Crimson stage backdrop drapes behind platform */}
        {Array.from({ length: 8 }).map((_, cIdx) => (
          <Box
            key={`scurt-${cIdx}`}
            size={[0.38, 3.85, 0.16]}
            pos={[-1.35 + cIdx * 0.39, 2.24, -1.16 + (cIdx % 2) * 0.04]}
            color={cIdx % 2 === 0 ? "#58242A" : "#461C21"}
          />
        ))}
        {/* Short 2-step wooden stage stairs on front-right */}
        <Box size={[0.64, 0.16, 0.32]} pos={[1.82, 0.08, 0.78]} color="#423126" />
      </group>

      {/* RIGHT-SIDE RAKED AUDITORIUM ROWS (14 Empty Flipped-Up Seats + 1 Occupied Seat with Inner Judge!) */}
      <group position={[1.38, 0, -0.86]} rotation={[0, -0.58, 0]}>
        {/* Raked risers: row 0 at y = 0.0, row 1 at y = 0.16, row 2 at y = 0.32 */}
        <Box size={[3.95, 0.16, 1.05]} pos={[0, 0.08, 0.0]} color="#2A2028" />
        <Box size={[3.95, 0.32, 1.15]} pos={[0, 0.16, 1.05]} color="#30242D" />

        {[
          { z: -0.95, ry: 0.0, judgeCol: -1 },
          { z: 0.02, ry: 0.16, judgeCol: 2 },
          { z: 1.02, ry: 0.32, judgeCol: -1 },
        ].map((row, rIdx) => (
          <group key={`aud-row-${rIdx}`} position={[0, row.ry, row.z]}>
            {Array.from({ length: 5 }).map((_, cIdx) => {
              const sx = -1.52 + cIdx * 0.76;
              const isJudge = cIdx === row.judgeCol;
              return (
                <group key={`aseat-${rIdx}-${cIdx}`} position={[sx, 0, 0]}>
                  <Box size={[0.06, 0.50, 0.44]} pos={[-0.32, 0.25, 0]} color="#201E26" />
                  <Box size={[0.06, 0.50, 0.44]} pos={[0.32, 0.25, 0]} color="#201E26" />
                  <Box size={[0.60, 0.64, 0.10]} pos={[0, 0.60, -0.19]} rot={[-0.10, 0, 0]} color="#542830" />
                  {isJudge ? (
                    <Box size={[0.58, 0.08, 0.44]} pos={[0, 0.42, 0.03]} color="#68323C" />
                  ) : (
                    <Box size={[0.58, 0.40, 0.08]} pos={[0, 0.50, -0.09]} rot={[0.18, 0, 0]} color="#482229" />
                  )}
                </group>
              );
            })}
          </group>
        ))}

        {/* THE INNER JUDGE: Exact same head tone as hero, wearing glasses, stern annoyed expression & red clipboard! */}
        <OrganicStickman3D
          pos={[0.0, 0.26, 0.06]}
          rotY={Math.PI}
          headColor="#EAE0CC"
          face={FACES.annoyed}
          pose={judgePose}
          hasGlasses
          time={time}
          blinkSeed={3688}
        />
        <Box size={[0.20, 0.014, 0.26]} pos={[0.0, 0.84, -0.22]} rot={[-0.36, 0, 0]} color="#8E3D36" />
        <Box size={[0.16, 0.008, 0.21]} pos={[0.0, 0.85, -0.22]} rot={[-0.36, 0, 0]} color="#ECE4D4" />
      </group>

      {/* Harsh stage key light + subtle cool rim on lone auditorium judge */}
      <pointLight position={[-1.12, 2.85, -1.12]} color="#FFE0A6" intensity={1.88 * spotShimmer} distance={6.4} decay={2} />
      <pointLight position={[1.15, 1.95, -0.55]} color="#9CB4D8" intensity={0.85} distance={5.4} decay={2} />
    </group>
  );
};

/**
 * Shot 10 — Childhood Apartment Study Desk Under Emerald Banker's Lamp (Origin of Self-Grading):
 * Study desk at deskX = 0.18, deskZ = -0.88, width = 1.36, depth = 0.66 => backEdge = -1.21.
 * Hero seated cleanly behind at [0.18, 0.10, -1.31], chair at [0.18, 0, -1.33], open 4-leg legroom.
 */
export const ChildhoodStudyDeskEmeraldLampRedPenSet: React.FC<{ time: number }> = ({ time }) => {
  const pendulumAngle = Math.sin(time * 2.4) * 0.18;

  return (
    <group>
      {/* Quiet evening residential sky + old collective apartment block outside iron-grilled window */}
      <mesh position={[0, 4.1, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#192132" />
      </mesh>
      <UrbanApartmentFacade pos={[0.5, 3.8, -8.9]} width={10.2} height={7.6} seed={3610} isNight floors={4} cols={5} />

      {/* Vintage warm parquet floor + cream-ochre aged plaster walls + wood wainscoting */}
      <Box size={[8.8, 0.16, 7.2]} pos={[0, -0.08, -1.1]} color="#423328" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`cparquet-${idx}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.6 + idx * 0.72, 0.004, -1.1]}
          color="#2F231B"
          shadow={false}
        />
      ))}
      <Box size={[2.95, 4.2, 0.18]} pos={[-2.78, 2.05, -3.45]} color="#534B44" />
      <Box size={[2.75, 4.2, 0.18]} pos={[2.88, 2.05, -3.45]} color="#534B44" />
      <Box size={[3.10, 1.08, 0.18]} pos={[0.10, 0.54, -3.45]} color="#4A423C" />
      <Box size={[3.10, 0.92, 0.18]} pos={[0.10, 3.72, -3.45]} color="#4A423C" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.95, 2.05, -1.1]} color="#4B433D" />
      <Box size={[0.18, 4.2, 7.2]} pos={[4.05, 2.05, -1.1]} color="#48403A" />
      <RoomTrim w={8.0} d={6.8} h={4.1} backZ={-3.45} leftX={-3.95} color="#342820" />

      {/* Iron-Grilled Childhood Bedroom Window (Song Sắt Cửa Sổ) Behind Desk */}
      <group position={[0.10, 2.18, -3.34]}>
        <Box size={[2.86, 0.10, 0.20]} pos={[0, 1.08, 0]} color="#4E3D30" />
        <Box size={[2.96, 0.10, 0.26]} pos={[0, -1.08, 0.04]} color="#5C4838" />
        <Box size={[0.10, 2.24, 0.20]} pos={[-1.38, 0, 0]} color="#4E3D30" />
        <Box size={[0.10, 2.24, 0.20]} pos={[1.38, 0, 0]} color="#4E3D30" />
        {/* Vertical & horizontal iron security bars */}
        {[-1.02, -0.68, -0.34, 0.0, 0.34, 0.68, 1.02].map((bx, bIdx) => (
          <Cyl key={`ibar-${bIdx}`} r={0.014} h={2.08} pos={[bx, 0, 0.02]} color="#2A2F38" />
        ))}
        <Cyl r={0.014} h={2.68} pos={[0, 0.36, 0.02]} rot={[0, 0, Math.PI / 2]} color="#2A2F38" />
        <Cyl r={0.014} h={2.68} pos={[0, -0.36, 0.02]} rot={[0, 0, Math.PI / 2]} color="#2A2F38" />
      </group>

      {/* Vintage Wooden Pendulum Clock & Framed Merit Plaques (Abstract Seals, ZERO Text!) */}
      <group position={[-2.42, 2.48, -3.32]}>
        <Box size={[0.44, 0.72, 0.14]} pos={[0, 0, 0]} color="#4A3528" />
        <mesh position={[0, 0.14, 0.075]} layers={LAYER_FX}>
          <circleGeometry args={[0.14, 20]} />
          <meshBasicMaterial color="#DFD6C4" />
        </mesh>
        <group position={[0, -0.04, 0.075]} rotation={[0, 0, pendulumAngle]}>
          <Box size={[0.016, 0.22, 0.01]} pos={[0, -0.11, 0]} color="#A88E58" shadow={false} />
          <mesh position={[0, -0.22, 0.004]} layers={LAYER_FX}>
            <circleGeometry args={[0.042, 14]} />
            <meshBasicMaterial color="#C8A866" />
          </mesh>
        </group>
      </group>
      {/* Framed childhood merit certificates on right wall */}
      {[
        [2.45, 2.42],
        [3.02, 2.32],
        [2.72, 1.88],
      ].map(([fx, fy], fIdx) => (
        <group key={`cert-${fIdx}`} position={[fx, fy, -3.34]}>
          <Box size={[0.44, 0.34, 0.04]} pos={[0, 0, 0]} color="#5A4232" />
          <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
            <planeGeometry args={[0.36, 0.26]} />
            <meshBasicMaterial color="#EAE1CE" />
          </mesh>
          <mesh position={[0.11, -0.07, 0.028]} layers={LAYER_FX}>
            <circleGeometry args={[0.032, 12]} />
            <meshBasicMaterial color="#B84B40" />
          </mesh>
        </group>
      ))}

      <StuffedBookshelf pos={[2.86, 0, -2.78]} rotY={-0.18} w={1.16} h={1.86} />

      {/* HERO'S CHILDHOOD WALNUT STUDY DESK (deskX = 0.18, deskZ = -0.88, w = 1.36, d = 0.66 => backEdge = -1.21) */}
      <group position={[0.18, 0, -0.88]}>
        <Box size={[1.36, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#664B38" />
        {/* Open 4-leg under-desk legroom */}
        {[
          [-0.60, -0.26],
          [0.60, -0.26],
          [-0.60, 0.26],
          [0.60, 0.26],
        ].map(([lx, lz], lIdx) => (
          <Box key={`cdleg-${lIdx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#4A3628" />
        ))}

        {/* Hero's wooden study chair at local z = -0.45 => world z = -1.33 (hero at -1.31, 10cm behind -1.21!) */}
        <group position={[0, 0, -0.45]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#543D2D" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.70, -0.20]} color="#543D2D" />
          {[
            [-0.18, -0.18],
            [0.18, -0.18],
            [-0.18, 0.18],
            [0.18, 0.18],
          ].map(([cx, cz], cIdx) => (
            <Box key={`ccleg-${cIdx}`} size={[0.048, 0.45, 0.048]} pos={[cx, 0.225, cz]} color="#3E2C20" />
          ))}
        </group>

        {/* Open exam workbook sheets with red correction circles, stack of textbooks, ruler & pencil jar */}
        <Box size={[0.44, 0.024, 0.30]} pos={[0.0, 0.78, 0.05]} rot={[0, 0.04, 0]} color="#EFE8DA" />
        <mesh position={[0.08, 0.795, 0.04]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.036, 14]} />
          <meshBasicMaterial color="#C24C40" transparent opacity={0.82} />
        </mesh>
        <Box size={[0.24, 0.05, 0.30]} pos={[-0.44, 0.79, -0.06]} rot={[0, -0.10, 0]} color="#4E6E8A" />
        <Box size={[0.23, 0.045, 0.29]} pos={[-0.43, 0.84, -0.05]} rot={[0, 0.08, 0]} color="#8C584A" />
        <Box size={[0.26, 0.008, 0.04]} pos={[0.28, 0.774, 0.14]} rot={[0, -0.32, 0]} color="#C8A866" />
        <Cyl r={0.046} h={0.12} pos={[0.42, 0.83, -0.08]} color="#6B7C74" />
        <Cyl r={0.009} h={0.18} pos={[0.41, 0.90, -0.08]} rot={[0.1, 0, 0.16]} color="#C44E42" />
        <Cyl r={0.009} h={0.17} pos={[0.44, 0.89, -0.07]} rot={[-0.1, 0, -0.14]} color="#D6A856" />

        {/* Classic Emerald-Green Glass Banker's Desk Lamp */}
        <Box size={[0.16, 0.03, 0.12]} pos={[-0.46, 0.78, 0.14]} color="#9E8254" />
        <Cyl r={0.014} h={0.34} pos={[-0.46, 0.96, 0.14]} color="#9E8254" />
        <Box size={[0.26, 0.10, 0.15]} pos={[-0.40, 1.14, 0.14]} rot={[0, 0.24, -0.18]} color="#3E745B" />
        <pointLight position={[-0.18, 1.08, 0.16]} color="#FFD89E" intensity={1.64} distance={5.2} decay={2} />
      </group>

      {/* Canvas school satchel leaning beside desk leg */}
      <Box size={[0.16, 0.36, 0.32]} pos={[0.98, 0.18, -0.82]} rot={[0, 0.18, 0.14]} color="#546256" />

      {/* FOREGROUND PARALLAX BOKEH: Left tall bookcase frame */}
      <group position={[-1.98, 0, 1.68]}>
        <Box size={[0.38, 3.6, 0.44]} pos={[0, 1.8, 0]} color="#261D17" />
      </group>
    </group>
  );
};

/**
 * Shot 11 — Rainy Dusk City Bus Shelter (Everyone Carrying Their Own Tiredness, Zero Time to Judge You):
 * Sidewalk curb at y = 0.12, wet asphalt road at y = 0.0, UrbanApartmentFacade at y = 3.8,
 * 5 ProceduralNPC commuters absorbed in their own evening worries + passing bus taillight streaks.
 */
export const RainyDuskBusStopObliviousCommutersSet: React.FC<{ time: number }> = ({ time }) => {
  const busStreakX = -9.5 + ((time * 4.2) % 19.0);
  const puddlePulse = 0.18 + 0.05 * Math.sin(time * 2.8);

  return (
    <group>
      {/* Rainy dusk sky backdrop + wet urban apartment blocks at y = 3.8 + painterly trees + overhead wires */}
      <mesh position={[0, 4.4, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#1A2334" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.6, 3.8, -6.2]} width={9.2} height={7.6} seed={3611} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[4.8, 3.8, -6.4]} width={9.6} height={7.6} seed={3612} isNight floors={4} cols={5} />
      <PainterlyTree pos={[-5.2, 0.12, -3.4]} seed={3613} mood="rainy" scale={1.06} time={time} />
      <PainterlyTree pos={[5.4, 0.12, -3.6]} seed={3614} mood="rainy" scale={1.12} time={time} />
      <OverheadWires y={4.75} spanX={13.5} zPositions={[-3.2, -5.0, -6.8]} sag={0.34} />
      <StreetLampProp pos={[-3.65, 0.12, -1.15]} rotY={0.35} height={4.3} lit />

      {/* Wet Asphalt Street (y = 0) + Raised Concrete Sidewalk Platform (top y = 0.12) + Curb Blocks */}
      <Box size={[18.0, 0.18, 4.6]} pos={[0, -0.09, 1.45]} color="#202630" />
      <Box size={[18.0, 0.24, 6.2]} pos={[0, 0.0, -3.2]} color="#363D48" />
      {Array.from({ length: 16 }).map((_, cIdx) => (
        <Box
          key={`curb-${cIdx}`}
          size={[0.92, 0.14, 0.18]}
          pos={[-7.2 + cIdx * 0.98, 0.06, -0.14]}
          color={cIdx % 2 === 0 ? "#4D5562" : "#424956"}
        />
      ))}

      {/* Passing Evening Bus Amber/Red Taillight Streaks & Rainwater Puddle Shimmers (ZERO ellipseGeometry!) */}
      <mesh position={[busStreakX, 0.62, 1.65]} layers={LAYER_FX}>
        <planeGeometry args={[2.8, 0.09]} />
        <meshBasicMaterial color="#E8644C" transparent opacity={0.44} />
      </mesh>
      <mesh position={[busStreakX - 0.6, 0.44, 1.72]} layers={LAYER_FX}>
        <planeGeometry args={[2.2, 0.07]} />
        <meshBasicMaterial color="#F2B86E" transparent opacity={0.36} />
      </mesh>
      <mesh position={[-1.4, 0.126, -0.58]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.68, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.62, 22]} />
        <meshBasicMaterial color="#9EB8DC" transparent opacity={puddlePulse} />
      </mesh>
      <mesh position={[1.8, 0.008, 0.72]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.8, 0.62, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.78, 22]} />
        <meshBasicMaterial color="#E6B272" transparent opacity={puddlePulse * 0.85} />
      </mesh>

      {/* Steel-and-Glass Bus Shelter on Left-Center of Sidewalk (y = 0.12) */}
      <group position={[1.15, 0.12, -1.52]}>
        {/* 4 steel shelter posts + cantilevered smoked roof canopy */}
        {[-1.55, 1.55].map((px, pIdx) => (
          <Cyl key={`bpost-${pIdx}`} r={0.048} h={2.48} pos={[px, 1.24, -0.34]} color="#2C333E" />
        ))}
        <Box size={[3.45, 0.08, 1.38]} pos={[0, 2.50, 0.06]} rot={[0.06, 0, 0]} color="#363E4B" />
        {/* Tempered back glass panels & illuminated abstract route map lightbox (ZERO text!) */}
        <mesh position={[-0.48, 1.28, -0.34]} layers={LAYER_FX}>
          <planeGeometry args={[1.95, 2.02]} />
          <meshBasicMaterial color="#6D88AA" transparent opacity={0.16} />
        </mesh>
        <Box size={[0.92, 1.36, 0.12]} pos={[1.02, 1.32, -0.30]} color="#2A313C" />
        <mesh position={[1.02, 1.32, -0.234]} layers={LAYER_FX}>
          <planeGeometry args={[0.78, 1.20]} />
          <meshBasicMaterial color="#DFD6C4" transparent opacity={0.82} />
        </mesh>
        {/* Colored geometric transit route lines & station dots inside map box */}
        <Box size={[0.52, 0.025, 0.01]} pos={[1.00, 1.48, -0.228]} rot={[0, 0, 0.24]} color="#4C789E" shadow={false} />
        <Box size={[0.48, 0.025, 0.01]} pos={[1.04, 1.22, -0.228]} rot={[0, 0, -0.18]} color="#B85A4A" shadow={false} />
        {/* Shelter bench (seat top at local y = 0.45 => world y = 0.57) */}
        <Box size={[1.88, 0.06, 0.42]} pos={[-0.48, 0.44, -0.10]} color="#5C483A" />
        <Box size={[0.08, 0.44, 0.36]} pos={[-1.24, 0.22, -0.10]} color="#2B313C" />
        <Box size={[0.08, 0.44, 0.36]} pos={[0.28, 0.22, -0.10]} color="#2B313C" />
        {/* Metal waste bin & bus-stop pole emblem (round disc, ZERO text!) */}
        <Cyl r={0.16} h={0.54} pos={[1.88, 0.27, -0.16]} color="#46505E" />
        <Cyl r={0.032} h={2.58} pos={[-1.92, 1.29, 0.22]} color="#353D4A" />
        <Cyl r={0.22} h={0.05} pos={[-1.92, 2.42, 0.22]} rot={[Math.PI / 2, 0, 0]} color="#4B6E8C" />
      </group>

      {/* 5 Oblivious Commuters Absorbed in Their Own Evening Fatigue (seated on bench & walking 28m lanes!) */}
      <ProceduralNPC pos={[0.28, 0.22, -1.56]} rotY={0.08} seed={3661} mode="sit" time={time} />
      <ProceduralNPC pos={[1.02, 0.22, -1.56]} rotY={-0.12} seed={3662} mode="sit" isBlank time={time} />
      <ProceduralNPC pos={[2.35, 0.12, -1.18]} rotY={-0.34} seed={3663} mode="stand" isBlank time={time} />
      <ProceduralNPC
        lane={[
          [-14.0, 0.12, -2.25],
          [14.0, 0.12, -2.25],
        ]}
        speed={0.86}
        seed={3664}
        isBlank
        time={time}
      />
      <ProceduralNPC
        lane={[
          [14.0, 0.12, -2.75],
          [-14.0, 0.12, -2.75],
        ]}
        speed={0.78}
        seed={3665}
        isBlank
        time={time}
      />

      <pointLight position={[1.45, 2.28, -1.25]} color="#FFE2B0" intensity={1.56} distance={6.2} decay={2} />
    </group>
  );
};
