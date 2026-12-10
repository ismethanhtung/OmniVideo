// EP32 Act III — Tactile Micro-Order Rituals & Morning Sunbeams (>= 600 Lines of Substantive 3D World-Building)
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
} from "../engine/ling/decor3d";

export const morningShuttersSunbeamLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#332E2B",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [2.6, 4.8, -2.4], color: "#F6D196", intensity: 1.32, shadow: 12 },
  hemi: { sky: "#9EB0C4", ground: "#3A3028", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.52,
  aperture: 0.38,
};

export const gatheringColdMugsDeskLook: Look = {
  ...nostalgicDuskLook,
  fog: "#322E2E",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [-2.4, 4.9, 2.2], color: "#F0CB92", intensity: 1.24, shadow: 12 },
  hemi: { sky: "#96A8BE", ground: "#382F29", intensity: 0.64 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.40,
};

export const warmWaterSinkCleanBowlsLook: Look = {
  ...mutedOfficeLook,
  fog: "#303438",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [2.2, 4.9, -1.8], color: "#F5D39C", intensity: 1.28, shadow: 11 },
  hemi: { sky: "#9CB2C6", ground: "#36312C", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.40,
};

export const fiftyCmClearedDeskBooksLook: Look = {
  ...melancholyAlleyLook,
  fog: "#342E2A",
  fogNear: 5.6,
  fogFar: 23,
  sun: { pos: [-2.2, 4.8, 2.4], color: "#F6D49C", intensity: 1.28, shadow: 11 },
  hemi: { sky: "#9EB0C2", ground: "#3A3028", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.42,
};

export const foldingCedarShelvesBreezeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#35302C",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [2.8, 5.0, 1.8], color: "#F6D6A0", intensity: 1.30, shadow: 12 },
  hemi: { sky: "#A2B4C6", ground: "#3C322A", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.38,
};

export const cleanMorningStreetLandingLook: Look = {
  ...melancholyAlleyLook,
  fog: "#3A3B3E",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [3.4, 5.6, 2.6], color: "#F6D69E", intensity: 1.32, shadow: 14 },
  hemi: { sky: "#A6B8CC", ground: "#3E3730", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

/**
 * Shot 13 — Pushing Open Heavy Wooden Window Shutters to Morning Air & Dust-Mote Sunbeams:
 * Two wooden louver shutter wings swing outward smoothly with u, revealing crisp morning sky,
 * PainterlyTree canopy outside, angled golden sunbeam ribbons & 16 drifting dust motes inside.
 */
export const PushingOpenHeavyWoodenShuttersMorningSunbeamSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const openProgress = Math.min(1, Math.max(0, (u - 0.12) / 0.62));
  const easedOpen = 1 - Math.pow(1 - openProgress, 3);
  const wingAngle = 0.16 + easedOpen * 1.12;
  const curtainSway = Math.sin(time * 1.65) * 0.05 * (0.3 + easedOpen * 0.7);

  return (
    <group>
      {/* Warm oak plank floor + walls + crown trim */}
      <Box size={[8.6, 0.16, 7.0]} pos={[0, -0.08, -1.1]} color="#524032" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`s13-plank-${idx}`}
          size={[0.02, 0.01, 6.6]}
          pos={[-3.6 + idx * 0.72, 0.004, -1.1]}
          color="#3C2E23"
          shadow={false}
        />
      ))}
      {/* Back wall split around real open window cutout at [0.15, 2.12, -3.15] (w=2.36, h=1.88) */}
      <Box size={[8.6, 1.18, 0.18]} pos={[0, 0.59, -3.15]} color="#5A534C" />
      <Box size={[8.6, 1.12, 0.18]} pos={[0, 3.62, -3.15]} color="#564F48" />
      <Box size={[3.27, 1.88, 0.18]} pos={[-2.66, 2.12, -3.15]} color="#58514A" />
      <Box size={[2.97, 1.88, 0.18]} pos={[2.82, 2.12, -3.15]} color="#58514A" />
      <Box size={[0.18, 4.15, 7.0]} pos={[-3.55, 2.04, -1.1]} color="#4E4741" />
      <Box size={[0.18, 4.15, 7.0]} pos={[3.55, 2.04, -1.1]} color="#4C453F" />
      <RoomTrim w={8.2} d={6.7} h={4.05} backZ={-3.15} leftX={-3.55} color="#3B2E24" />
      <WallACUnit pos={[-2.28, 3.28, -3.00]} />

      {/* Exterior Morning World Revealed Behind Open Shutters (Sky + Neighboring Roofs + Sunny Tree) */}
      <mesh position={[0.15, 2.25, -5.85]} layers={LAYER_FX}>
        <planeGeometry args={[8.4, 5.2]} />
        <meshBasicMaterial color="#9BB6CE" />
      </mesh>
      <mesh position={[0.15, 1.25, -5.80]} layers={LAYER_FX}>
        <planeGeometry args={[8.4, 2.4]} />
        <meshBasicMaterial color="#F2D8AC" transparent opacity={0.46} />
      </mesh>
      <UrbanApartmentFacade pos={[1.45, 1.85, -5.45]} width={7.6} height={5.6} floors={3} cols={4} isNight={false} seed={3251} />
      <PainterlyTree pos={[-0.75, -0.45, -4.35]} scale={1.06} seed={3252} mood="sunny" time={time} />

      {/* Window Frame, Deep Wooden Sill & Articulated Wooden Louver Shutters Swinging Outward! */}
      <group position={[0.15, 2.12, -3.10]}>
        <Box size={[2.52, 0.10, 0.22]} pos={[0, 0.96, 0.02]} color="#4B3A2D" />
        <Box size={[2.62, 0.10, 0.28]} pos={[0, -0.96, 0.06]} color="#5E4939" />
        <Box size={[0.10, 1.98, 0.22]} pos={[-1.21, 0, 0.02]} color="#4B3A2D" />
        <Box size={[0.10, 1.98, 0.22]} pos={[1.21, 0, 0.02]} color="#4B3A2D" />

        {/* Left shutter wing hinged at x = -1.16 swinging outward (-Z) */}
        <group position={[-1.16, 0, -0.06]} rotation={[0, wingAngle, 0]}>
          <Box size={[1.14, 1.82, 0.06]} pos={[0.57, 0, 0]} color="#564334" />
          {Array.from({ length: 10 }).map((_, lIdx) => (
            <Box
              key={`oshut-l-${lIdx}`}
              size={[0.98, 0.055, 0.04]}
              pos={[0.57, 0.70 - lIdx * 0.155, 0.02]}
              rot={[0.28, 0, 0]}
              color="#47372B"
            />
          ))}
        </group>

        {/* Right shutter wing hinged at x = +1.16 swinging outward (-Z) */}
        <group position={[1.16, 0, -0.06]} rotation={[0, -wingAngle, 0]}>
          <Box size={[1.14, 1.82, 0.06]} pos={[-0.57, 0, 0]} color="#564334" />
          {Array.from({ length: 10 }).map((_, lIdx) => (
            <Box
              key={`oshut-r-${lIdx}`}
              size={[0.98, 0.055, 0.04]}
              pos={[-0.57, 0.70 - lIdx * 0.155, 0.02]}
              rot={[0.28, 0, 0]}
              color="#47372B"
            />
          ))}
        </group>

        {/* Sheer linen side curtains catching the fresh morning breeze */}
        <Cyl r={0.02} h={3.1} pos={[0, 1.12, 0.18]} rot={[0, 0, Math.PI / 2]} color="#3A332D" />
        {([-1, 1] as const).map((side) => (
          <group key={`lcurt-${side}`} position={[side * 1.34, -0.18, 0.18]} rotation={[0, 0, curtainSway * side]}>
            <Box size={[0.32, 2.38, 0.08]} pos={[0, 0, 0]} color="#DED6C6" />
            <Box size={[0.18, 2.36, 0.10]} pos={[side * 0.12, 0, 0.02]} color="#CFC6B4" />
          </group>
        ))}
      </group>

      {/* VOLUMETRIC MORNING SUNBEAM RIBBONS & FLOATING FINE DUST MOTES (LAYER_FX) */}
      {[-0.45, 0.18, 0.72].map((bx, bIdx) => (
        <mesh
          key={`sunbeam-${bIdx}`}
          position={[bx - 0.18, 1.52, -1.65]}
          rotation={[0.48, -0.14, -0.22]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.62, 3.35]} />
          <meshBasicMaterial color="#FFE6B4" transparent opacity={(0.045 + easedOpen * 0.075) * (bIdx === 1 ? 1.2 : 0.85)} side={2} depthWrite={false} />
        </mesh>
      ))}
      {Array.from({ length: 16 }).map((_, mIdx) => {
        const mx = -0.85 + ((mIdx * 0.37) % 1.95);
        const my = 0.65 + ((mIdx * 0.29 + time * 0.08) % 2.05);
        const mz = -2.45 + (mIdx % 5) * 0.38;
        return (
          <mesh key={`mote-${mIdx}`} position={[mx, my, mz]} layers={LAYER_FX}>
            <circleGeometry args={[0.014 + (mIdx % 3) * 0.004, 8]} />
            <meshBasicMaterial color="#FFF1CC" transparent opacity={0.22 + easedOpen * 0.42} />
          </mesh>
        );
      })}
      <pointLight position={[0.15, 2.25, -2.25]} color="#FFE0A6" intensity={0.95 + easedOpen * 1.25} distance={6.8} decay={2} />

      {/* Surrounding Room Props: Bed on Left & Study Desk on Right Waiting to Be Tidied */}
      <group position={[-2.15, 0, -1.75]}>
        <Box size={[1.65, 0.34, 2.15]} pos={[0, 0.17, 0]} color="#5C4636" />
        <Box size={[1.56, 0.18, 2.02]} pos={[0, 0.42, 0]} color="#D6CEC0" />
        <Box size={[1.38, 0.18, 1.32]} pos={[0.08, 0.52, 0.18]} rot={[0, 0.08, 0]} color="#5B6E86" />
      </group>
      <group position={[2.02, 0, -1.95]}>
        <Box size={[1.46, 0.06, 0.78]} pos={[0, 0.74, 0]} color="#6A513E" />
        <Box size={[0.07, 0.74, 0.07]} pos={[-0.64, 0.37, -0.32]} color="#4D3A2B" />
        <Box size={[0.07, 0.74, 0.07]} pos={[0.64, 0.37, 0.32]} color="#4D3A2B" />
        <Cyl r={0.052} h={0.11} pos={[-0.32, 0.825, 0.16]} color="#DDD5C7" />
        <Cyl r={0.052} h={0.11} pos={[0.12, 0.825, 0.20]} color="#6D849A" />
      </group>

      {/* FOREGROUND DOORWAY FRAME ON OUTER LEFT (x = -2.14) */}
      <group position={[-2.14, 0, 1.58]}>
        <Box size={[1.15, 3.85, 0.18]} pos={[-0.50, 1.92, 0]} color="#2F2620" />
        <Box size={[0.10, 3.85, 0.22]} pos={[0.10, 1.92, 0]} color="#43352B" />
      </group>
    </group>
  );
};

/**
 * Shot 14 — Gathering the 4 Cold Mugs from the Study Desk Toward the Kitchen:
 * Morning sunlight slants across the study desk; faint circular coffee rings mark where old mugs stood,
 * 4 ceramic mugs gathered neatly onto a small birch tray as hero carries/collects them toward the open kitchen doorway.
 */
export const GatheringFourColdMugsFromDeskToKitchenSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Sun-warmed bedroom & hallway floorboards */}
      <Box size={[8.8, 0.16, 7.2]} pos={[0, -0.08, -1.2]} color="#554233" />
      <Box size={[8.8, 4.15, 0.18]} pos={[0, 2.04, -3.45]} color="#5C554E" />
      <Box size={[0.18, 4.15, 7.2]} pos={[-3.62, 2.04, -1.2]} color="#524B44" />
      <RoomTrim w={8.4} d={6.9} h={4.05} backZ={-3.45} leftX={-3.62} color="#3D2F24" />

      {/* Open Sunlit Kitchen Corridor Doorway on Right-Back Inviting Movement */}
      <group position={[2.15, 0, -3.32]}>
        <Box size={[1.28, 2.68, 0.22]} pos={[0, 1.34, 0]} color="#6E665C" />
        <Box size={[1.08, 2.54, 0.16]} pos={[0, 1.27, -0.06]} color="#E6D2AE" emissive="#D8B074" emissiveIntensity={0.28} />
        <Box size={[0.09, 2.68, 0.24]} pos={[-0.60, 1.34, 0.02]} color="#4B3A2C" />
        <Box size={[0.09, 2.68, 0.24]} pos={[0.60, 1.34, 0.02]} color="#4B3A2C" />
      </group>

      {/* Study Desk on Left-Center Now Freed of Its 4 Scattered Mugs (deskZ=-1.78, d=0.68 -> maxZ=-1.44, clear of hero walk!) */}
      <group position={[-1.05, 0, -1.78]}>
        <Box size={[1.86, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#6D533F" />
        {[-0.84, 0.84].map((lx, lIdx) => (
          <group key={`s14-leg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.07, 0.74, 0.07]} pos={[0, 0.37, -0.28]} color="#4E3B2C" />
            <Box size={[0.07, 0.74, 0.07]} pos={[0, 0.37, 0.28]} color="#4E3B2C" />
          </group>
        ))}
        {/* Faint circular coffee stain rings left behind on wood (LAYER_FX) */}
        {[-0.42, 0.14, 0.44, 0.62].map((rx, rIdx) => (
          <mesh
            key={`cring-${rIdx}`}
            position={[rx, 0.774, 0.08 + (rIdx % 2) * 0.08]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <ringGeometry args={[0.044, 0.054, 18]} />
            <meshBasicMaterial color="#4A3424" transparent opacity={0.42} />
          </mesh>
        ))}
        {/* Laptop neatly closed & papers nudged into one stack on left */}
        <Box size={[0.44, 0.026, 0.28]} pos={[-0.48, 0.785, -0.08]} color="#343B46" />
        <Box size={[0.30, 0.10, 0.22]} pos={[-0.48, 0.82, 0.16]} color="#DCD4C4" />
        {/* Wooden tray at desk corner where the 4 mugs were just gathered */}
        <Box size={[0.42, 0.025, 0.26]} pos={[0.56, 0.782, 0.12]} color="#8C6D4E" />
        {[
          [-0.10, -0.06, "#DDD5C7"],
          [0.10, -0.06, "#6D849A"],
          [-0.10, 0.07, "#B66A56"],
          [0.10, 0.07, "#85947E"],
        ].map(([mx, mz, col], mIdx) => (
          <Cyl
            key={`tray-mug-${mIdx}`}
            r={0.048}
            r2={0.054}
            h={0.11}
            pos={[0.56 + (mx as number), 0.85, 0.12 + (mz as number)]}
            color={col as string}
          />
        ))}
      </group>

      {/* Sunlit window gobo patch on back wall + StuffedBookshelf */}
      <mesh position={[-0.65, 2.15, -3.33]} layers={LAYER_FX}>
        <planeGeometry args={[1.85, 1.42]} />
        <meshBasicMaterial color="#FFE3B0" transparent opacity={0.20} />
      </mesh>
      <StuffedBookshelf pos={[0.58, 0, -2.95]} w={1.16} h={2.04} />
      <pointLight position={[-1.45, 2.45, -0.65]} color="#FFE2AA" intensity={1.58} distance={6.4} decay={2} />

      {/* FOREGROUND BOKEH CHAIR & LAMP FRAME ON OUTER RIGHT (x = 2.10) */}
      <group position={[2.10, 0, 1.56]}>
        <Cyl r={0.018} h={1.65} pos={[0, 0.82, 0]} color="#38312B" />
        <Cyl r={0.22} r2={0.15} h={0.32} pos={[0, 1.68, 0]} color="#8C7456" />
      </group>
    </group>
  );
};

/**
 * Shot 15 — Washing & Stacking Warm Clean White Bowls on the Stainless Drying Rack:
 * Sunlit morning kitchen counter! Closed clean refrigerator, clear warm water stream from faucet,
 * gentle rising warm steam & soap foam in basin, and 7 gleaming clean white bowls & plates aligned upright.
 */
export const WashingAndStackingWarmWhiteBowlsSinkRackSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const waterShimmer = 0.62 + 0.14 * Math.sin(time * 9.5);

  return (
    <group>
      {/* Warm sunlit kitchen floor tiles + bright morning plaster walls */}
      <Box size={[8.2, 0.16, 6.8]} pos={[0, -0.08, -1.1]} color="#4E4036" />
      {Array.from({ length: 10 }).map((_, tx) => (
        <Box
          key={`s15-tile-${tx}`}
          size={[0.02, 0.01, 6.4]}
          pos={[-3.4 + tx * 0.76, 0.004, -1.1]}
          color="#3A2F27"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.15]} color="#645D54" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.45, 2.02, -1.1]} color="#5A534B" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.55, 2.02, -1.1]} color="#564F47" />
      <RoomTrim w={7.9} d={6.5} h={4.0} backZ={-3.15} leftX={-3.45} color="#3D3026" />

      {/* Open Morning Kitchen Casement Window Above Sink Overlooking Sunny Foliage */}
      <group position={[-0.45, 2.18, -3.02]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.76, 1.24]} />
          <meshBasicMaterial color="#A8C4D8" />
        </mesh>
        <mesh position={[0, -0.28, 0.004]} layers={LAYER_FX}>
          <planeGeometry args={[1.76, 0.68]} />
          <meshBasicMaterial color="#FCE4B6" transparent opacity={0.52} />
        </mesh>
        <Box size={[1.92, 0.08, 0.16]} pos={[0, 0.64, 0.04]} color="#564436" />
        <Box size={[1.98, 0.08, 0.22]} pos={[0, -0.64, 0.06]} color="#685242" />
        <Box size={[0.08, 1.34, 0.16]} pos={[-0.92, 0, 0.04]} color="#564436" />
        <Box size={[0.08, 1.34, 0.16]} pos={[0.92, 0, 0.04]} color="#564436" />
      </group>

      {/* Clean Tidied Kitchen Counter, Running Warm Faucet & Gleaming 2-Tier Dish Drying Rack */}
      <group position={[-0.35, 0, -2.52]}>
        <Box size={[4.45, 0.90, 0.74]} pos={[0, 0.45, 0]} color="#584638" />
        <Box size={[4.55, 0.06, 0.78]} pos={[0, 0.92, 0.02]} color="#C8C0B2" />
        {[-1.62, -0.81, 0.0, 0.81, 1.62].map((cx, cIdx) => (
          <group key={`s15-cab-${cIdx}`} position={[cx, 0.44, 0.38]}>
            <Box size={[0.76, 0.76, 0.03]} pos={[0, 0, 0]} color="#655040" />
            <Cyl r={0.016} h={0.12} pos={[0.26, 0.18, 0.025]} color="#A88E64" />
          </group>
        ))}

        {/* Sink Basin + Faucet + Running Warm Water Stream + Soft White Soap Suds + Steam Wisps */}
        <Box size={[1.14, 0.05, 0.54]} pos={[-0.12, 0.935, 0.02]} color="#88929E" />
        <Cyl r={0.018} h={0.34} pos={[-0.12, 1.12, -0.20]} color="#AEB8C4" />
        <Cyl r={0.016} h={0.18} pos={[-0.12, 1.26, -0.11]} rot={[1.15, 0, 0]} color="#AEB8C4" />
        <mesh position={[-0.12, 1.07, -0.02]} layers={LAYER_FX}>
          <planeGeometry args={[0.022, 0.24]} />
          <meshBasicMaterial color="#E6F4FF" transparent opacity={waterShimmer} />
        </mesh>
        {/* Soft soap foam clusters & gentle warm water steam puffs */}
        {[-0.28, -0.14, 0.02, 0.14].map((fx, fIdx) => (
          <mesh
            key={`foam-${fIdx}`}
            position={[fx, 0.97, 0.04 + (fIdx % 2) * 0.06]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.075 + (fIdx % 2) * 0.025, 14]} />
            <meshBasicMaterial color="#FAF8F2" transparent opacity={0.76} />
          </mesh>
        ))}
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.42 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`wsteam-${sIdx}`}
              position={[-0.12 + Math.sin(p * 4 + sIdx) * 0.05, 1.04 + p * 0.34, 0.02]}
              layers={LAYER_FX}
            >
              <circleGeometry args={[0.032 + p * 0.026, 12]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.26} />
            </mesh>
          );
        })}

        {/* 2-TIER STAINLESS DRYING RACK PACKED WITH NEATLY ALIGNED WARM-WHITE BOWLS, PLATES & 4 CLEAN MUGS */}
        <group position={[0.92, 0.96, -0.02]}>
          <Box size={[0.92, 0.03, 0.40]} pos={[0, 0.02, 0]} color="#7D8590" />
          <Box size={[0.90, 0.025, 0.36]} pos={[0, 0.28, 0]} color="#8C95A0" />
          {[-0.42, 0.42].map((rx, rIdx) => (
            <Cyl key={`drpost-${rIdx}`} r={0.014} h={0.34} pos={[rx, 0.17, -0.15]} color="#8C95A0" />
          ))}
          {/* 6 Gleaming white ceramic plates aligned parallel on upper tier */}
          {Array.from({ length: 6 }).map((_, pIdx) => (
            <Cyl
              key={`cplate-${pIdx}`}
              r={0.115}
              h={0.02}
              pos={[-0.30 + pIdx * 0.10, 0.39, 0]}
              rot={[0, 0, Math.PI / 2 - 0.10]}
              color="#F4EFE4"
            />
          ))}
          {/* Stack of 4 clean white rice bowls & the 4 washed ceramic mugs upside-down on lower tier! */}
          {[0, 1, 2, 3].map((bIdx) => (
            <Cyl key={`cbowl-${bIdx}`} r={0.095} h={0.045} pos={[0.26, 0.06 + bIdx * 0.038, 0.02]} color="#F6F2E8" />
          ))}
          {["#DDD5C7", "#6D849A", "#B66A56", "#85947E"].map((mCol, mIdx) => (
            <Cyl
              key={`cmug-${mIdx}`}
              r={0.048}
              h={0.105}
              pos={[-0.30 + mIdx * 0.13, 0.09, 0.06]}
              color={mCol}
            />
          ))}
        </group>

        {/* Clean wiped counter right end: spice jars aligned & kettle */}
        {[1.56, 1.72, 1.88].map((jx, jIdx) => (
          <Cyl key={`s15-jar-${jIdx}`} r={0.045} h={0.13} pos={[jx, 1.02, -0.14]} color={jIdx === 1 ? "#B86E52" : "#D4CAB8"} />
        ))}
      </group>

      {/* CLOSED Clean Refrigerator on Right (door shut, peaceful morning harmony!) */}
      <group position={[2.38, 0, -2.18]}>
        <Box size={[0.92, 1.98, 0.76]} pos={[0, 0.99, 0]} color="#949BA4" />
        <Box size={[0.93, 0.025, 0.77]} pos={[0, 1.26, 0]} color="#68707A" />
        <Cyl r={0.016} h={0.44} pos={[-0.36, 1.56, 0.40]} color="#68707A" />
        <Cyl r={0.016} h={0.50} pos={[-0.36, 0.86, 0.40]} color="#68707A" />
      </group>

      <pointLight position={[-0.45, 2.15, -1.95]} color="#FFE2AB" intensity={1.72} distance={6.2} decay={2} />

      {/* FOREGROUND KITCHEN DOORFRAME ON OUTER LEFT (x = -2.14) */}
      <group position={[-2.14, 0, 1.58]}>
        <Box size={[1.15, 3.85, 0.18]} pos={[-0.48, 1.92, 0]} color="#342A22" />
        <Box size={[0.10, 3.85, 0.22]} pos={[0.12, 1.92, 0]} color="#4A3B30" />
      </group>
    </group>
  );
};

/**
 * Shot 16 — Wiping a 50cm Wooden Desk Corner Clean & Aligning Three Books Upright:
 * Intimate medium-angle over the wooden study desk: warm polished 50cm sanctuary rectangle,
 * folded damp cloth, bundled cables, tidy pen cup, and 3 hardcover books aligned flush upright!
 */
export const WipingFiftyCmDeskCornerAligningThreeBooksSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const alignSlide = Math.min(1, Math.max(0, (u - 0.25) / 0.45));
  const book3Offset = (1 - alignSlide) * 0.09;

  return (
    <group>
      {/* Sunlit wooden bedroom floor + walls + baseboards */}
      <Box size={[8.4, 0.16, 6.8]} pos={[0, -0.08, -1.1]} color="#544132" />
      <Box size={[8.4, 4.15, 0.18]} pos={[0, 2.04, -3.28]} color="#5E564E" />
      <Box size={[0.18, 4.15, 6.8]} pos={[-3.48, 2.04, -1.1]} color="#544D46" />
      <RoomTrim w={8.0} d={6.5} h={4.05} backZ={-3.28} leftX={-3.48} color="#3D3025" />

      {/* Open Morning Window on Left Pouring Warm Golden Light onto the Desk Corner */}
      <group position={[-2.05, 2.16, -3.14]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.95, 1.72]} />
          <meshBasicMaterial color="#A6C2D8" />
        </mesh>
        <Box size={[2.12, 0.09, 0.16]} pos={[0, 0.88, 0.04]} color="#544234" />
        <Box size={[2.18, 0.09, 0.22]} pos={[0, -0.88, 0.06]} color="#685242" />
        <Box size={[0.09, 1.82, 0.16]} pos={[-1.01, 0, 0.04]} color="#544234" />
        <Box size={[0.09, 1.82, 0.16]} pos={[1.01, 0, 0.04]} color="#544234" />
      </group>
      <PainterlyTree pos={[-2.25, -0.35, -4.45]} scale={1.02} seed={3261} mood="sunny" time={time} />

      {/* STUDY DESK CENTERPIECE WITH GLEAMING 50cm CLEARED SANCTUARY & 3 ALIGNED BOOKS (deskZ=-1.06, d=0.68 -> minZ=-1.40) */}
      <group position={[0.18, 0, -1.06]}>
        <Box size={[2.04, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#705640" />
        <Box size={[0.50, 0.71, 0.62]} pos={[-0.74, 0.355, 0]} color="#5C4534" />
        {[0.16, 0.38, 0.60].map((dy, dIdx) => (
          <Box key={`s16-dr-${dIdx}`} size={[0.44, 0.18, 0.03]} pos={[-0.74, dy, 0.32]} color="#4E3A2B" />
        ))}
        <Box size={[0.07, 0.74, 0.07]} pos={[0.92, 0.37, -0.28]} color="#523D2E" />
        <Box size={[0.07, 0.74, 0.07]} pos={[0.92, 0.37, 0.28]} color="#523D2E" />

        {/* Subtle warm sunlight sheen rectangle across the freshly wiped 50cm wooden corner (LAYER_FX) */}
        <mesh position={[0.18, 0.773, 0.04]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.02, 0.56]} />
          <meshBasicMaterial color="#FFE8BE" transparent opacity={0.18} />
        </mesh>

        {/* THE THREE UPRIGHT ALIGNED HARDCOVER BOOKS + HEAVY WOODEN BOOKEND */}
        <group position={[0.48, 0.77, -0.14]}>
          <Box size={[0.055, 0.30, 0.22]} pos={[-0.08, 0.15, 0]} color="#4D6C88" />
          <Box size={[0.052, 0.28, 0.21]} pos={[-0.024, 0.14, 0]} color="#B66852" />
          <Box
            size={[0.050, 0.29, 0.215]}
            pos={[0.030 + book3Offset * 0.4, 0.145, book3Offset]}
            rot={[0, (1 - alignSlide) * 0.16, 0]}
            color="#68846C"
          />
          {/* L-shaped walnut bookend anchoring the 3 books */}
          <Box size={[0.022, 0.18, 0.18]} pos={[0.072 + book3Offset * 0.4, 0.09, 0]} color="#3F2F23" />
          <Box size={[0.08, 0.016, 0.18]} pos={[0.10 + book3Offset * 0.4, 0.008, 0]} color="#3F2F23" />
        </group>

        {/* Folded damp linen wiping cloth + tidy ceramic pen cup + neatly coiled charger cord */}
        <Box size={[0.20, 0.024, 0.16]} pos={[-0.24, 0.782, 0.14]} rot={[0, 0.08, 0]} color="#E6DFD2" />
        <Cyl r={0.044} h={0.12} pos={[0.76, 0.83, -0.14]} color="#7A8A98" />
        <Cyl r={0.007} h={0.17} pos={[0.75, 0.90, -0.14]} rot={[0, 0, 0.08]} color="#C8624E" />
        <Cyl r={0.007} h={0.16} pos={[0.77, 0.89, -0.13]} rot={[0, 0, -0.09]} color="#546E8A" />
        {/* Neatly coiled cable ring secured with tan strap */}
        <mesh position={[-0.64, 0.776, -0.14]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.06, 0.085, 20]} />
          <meshBasicMaterial color="#2C313A" />
        </mesh>

        {/* Warm brass desk lamp on right back corner */}
        <Cyl r={0.08} h={0.03} pos={[0.82, 0.785, 0.12]} color="#3D3630" />
        <Cyl r={0.014} h={0.38} pos={[0.80, 0.96, 0.10]} rot={[0, 0, 0.18]} color="#4E453D" />
        <Cyl r={0.11} r2={0.07} h={0.14} pos={[0.70, 1.12, 0.08]} rot={[0.16, 0, 0.40]} color="#C2965E" />
        <pointLight position={[0.42, 1.18, 0.24]} color="#FFE0A8" intensity={1.55} distance={5.2} decay={2} />
      </group>

      {/* Emptied Clean Wire Wastebasket Beside Desk + Tidied Bookshelf */}
      <Cyl r={0.16} r2={0.20} h={0.38} pos={[1.42, 0.19, -0.96]} color="#5B6270" />
      <StuffedBookshelf pos={[2.38, 0, -2.68]} rotY={-0.22} w={1.16} h={2.04} />

      {/* FOREGROUND BOKEH LINEN CURTAIN PLEAT ON OUTER LEFT (x = -2.08) */}
      <group position={[-2.08, 0, 1.56]}>
        <Box size={[0.28, 3.65, 0.14]} pos={[0, 1.82, 0]} color="#3B3530" />
        <Box size={[0.18, 3.65, 0.16]} pos={[0.16, 1.82, 0.03]} color="#4A423B" />
      </group>
    </group>
  );
};

/**
 * Shot 17 — Folding Clothes Neatly onto Cedar Shelves While Linen Curtains Sway:
 * Tall open cedar-wood wardrobe shelves receiving crisp folded stacks of sweaters & coats;
 * the iconic wooden chair beside it is now 100% CLEAR of clothes, bed behind neatly made!
 */
export const FoldingClothesOntoCedarShelvesSwayingLinenSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const linenBillow = Math.sin(time * 1.75) * 0.08;

  return (
    <group>
      {/* Sun-drenched oak floor + woven rug + warm morning walls */}
      <Box size={[8.6, 0.16, 7.0]} pos={[0, -0.08, -1.1]} color="#584535" />
      <Box size={[3.0, 0.02, 2.2]} pos={[0.25, 0.01, -1.05]} color="#6E6256" />
      <Box size={[8.6, 4.15, 0.18]} pos={[0, 2.04, -3.32]} color="#645C54" />
      <Box size={[0.18, 4.15, 7.0]} pos={[-3.52, 2.04, -1.1]} color="#5A524A" />
      <Box size={[0.18, 4.15, 7.0]} pos={[3.55, 2.04, -1.1]} color="#574F47" />
      <RoomTrim w={8.2} d={6.7} h={4.05} backZ={-3.32} leftX={-3.52} color="#403126" />

      {/* OPEN CEDAR SHELVING WARDROBE WITH NEATLY FOLDED STACKS OF CLOTHES */}
      <group position={[-0.68, 0, -2.35]}>
        <Box size={[1.48, 2.18, 0.54]} pos={[0, 1.09, 0]} color="#765A42" />
        <Box size={[1.36, 2.04, 0.48]} pos={[0, 1.09, 0.04]} color="#584230" />
        {[0.46, 0.96, 1.46].map((sy, sIdx) => (
          <Box key={`cedar-sh-${sIdx}`} size={[1.38, 0.04, 0.50]} pos={[0, sy, 0.03]} color="#85664C" />
        ))}
        {/* Folded clothing stacks arranged neatly by color on middle & upper shelves */}
        {[
          { x: -0.36, y: 1.02, cols: ["#4E6278", "#5A7088", "#6B829A"] },
          { x: 0.02, y: 1.02, cols: ["#8C6856", "#9E7864", "#B28B76"] },
          { x: 0.38, y: 1.02, cols: ["#6E7D6A", "#7E8E7A"] },
          { x: -0.34, y: 1.52, cols: ["#CFC6B6", "#DFD7C8", "#EAE3D6"] },
          { x: 0.06, y: 1.52, cols: ["#7E6C58", "#927E68"] },
        ].map((stk, kIdx) => (
          <group key={`fstack-${kIdx}`} position={[stk.x, stk.y, 0.08]}>
            {stk.cols.map((col, cIdx) => (
              <Box key={`fitem-${kIdx}-${cIdx}`} size={[0.30, 0.055, 0.36]} pos={[0, cIdx * 0.058, 0]} color={col} />
            ))}
          </group>
        ))}
        {/* Two woven linen storage baskets on bottom shelf */}
        <Box size={[0.52, 0.30, 0.40]} pos={[-0.32, 0.23, 0.06]} color="#B8A284" />
        <Box size={[0.52, 0.30, 0.40]} pos={[0.32, 0.23, 0.06]} color="#B09A7C" />
      </group>

      {/* THE WOODEN CHAIR ("CHAIRDROBE") NOW 100% CLEAR, CLEAN & BREATHING IN SUNLIGHT! */}
      <group position={[0.74, 0, -1.52]} rotation={[0, -0.36, 0]}>
        <Box size={[0.48, 0.05, 0.48]} pos={[0, 0.45, 0]} color="#6E523D" />
        {[
          [-0.20, -0.20],
          [0.20, -0.20],
          [-0.20, 0.20],
          [0.20, 0.20],
        ].map(([cx, cz], idx) => (
          <Box key={`ccleg-${idx}`} size={[0.05, 0.45, 0.05]} pos={[cx, 0.225, cz]} color="#563F2E" />
        ))}
        <Box size={[0.46, 0.50, 0.05]} pos={[0, 0.72, -0.21]} color="#6E523D" />
      </group>

      {/* Neatly Made Bed in Left Background (Smoothed slate duvet & two even white pillows) */}
      <group position={[-2.35, 0, -1.65]}>
        <Box size={[1.55, 0.36, 2.15]} pos={[0, 0.18, 0]} color="#5E4838" />
        <Box size={[1.48, 0.20, 2.04]} pos={[0, 0.45, 0]} color="#5B708A" />
        <Box size={[1.50, 0.21, 0.56]} pos={[0, 0.46, 0.72]} color="#C29B72" />
        <Box size={[0.58, 0.14, 0.38]} pos={[-0.34, 0.60, -0.76]} color="#F0EAE0" />
        <Box size={[0.58, 0.14, 0.38]} pos={[0.34, 0.60, -0.76]} color="#F0EAE0" />
      </group>

      {/* Open Breezy Morning Window on Right with Billowing Cream Linen Curtains */}
      <group position={[2.02, 2.16, -3.16]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.92, 1.76]} />
          <meshBasicMaterial color="#A8C4DA" />
        </mesh>
        <Box size={[2.08, 0.09, 0.16]} pos={[0, 0.90, 0.04]} color="#564436" />
        <Box size={[2.14, 0.09, 0.22]} pos={[0, -0.90, 0.06]} color="#6A5442" />
        <Cyl r={0.02} h={2.65} pos={[0, 1.06, 0.16]} rot={[0, 0, Math.PI / 2]} color="#3D352E" />
        {([-1, 1] as const).map((side) => (
          <group key={`bcurt-${side}`} position={[side * 1.05, -0.14, 0.18]} rotation={[0.06, 0, linenBillow + side * 0.04]}>
            <Box size={[0.34, 2.32, 0.09]} pos={[0, 0, 0.04]} color="#EAE2D2" />
            <Box size={[0.20, 2.30, 0.10]} pos={[side * 0.12, 0, 0.06]} color="#DCD3C0" />
          </group>
        ))}
      </group>
      <PainterlyTree pos={[2.35, -0.35, -4.45]} scale={1.04} seed={3271} mood="sunny" time={time} />
      <pointLight position={[1.65, 2.25, -1.85]} color="#FFE4B2" intensity={1.72} distance={6.6} decay={2} />

      {/* FOREGROUND DOORFRAME EDGE ON OUTER RIGHT (x = 2.14) */}
      <group position={[2.14, 0, 1.56]}>
        <Box size={[1.12, 3.85, 0.18]} pos={[0.48, 1.92, 0]} color="#332820" />
        <Box size={[0.10, 3.85, 0.22]} pos={[-0.10, 1.92, 0]} color="#48392E" />
      </group>
    </group>
  );
};

/**
 * Shot 18 — Placing Tied Trash Bags & Flattened Boxes Outside on the Clean Morning Street Landing:
 * Crisp sunny neighborhood apartment landing & curb: wooden recycling station, 2 neatly tied trash bags,
 * twine-bundled flattened kraft parcel cardboard, daytime apartment facades, sunny trees & morning pedestrians.
 */
export const PlacingTrashBagsOutsideCleanMorningLandingSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Clean morning sidewalk slabs + asphalt neighborhood lane + raised apartment stoop (z=-3.10..-1.60 so sidewalk walk is clear!) */}
      <Box size={[28.0, 0.24, 11.0]} pos={[0, -0.22, -1.6]} color="#3A3F48" />
      <Box size={[28.0, 0.14, 5.2]} pos={[0, -0.07, -1.05]} color="#68645E" />
      <Box size={[4.2, 0.16, 1.50]} pos={[-1.65, 0.08, -2.35]} color="#7A7268" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`s18-slab-${idx}`}
          size={[0.024, 0.01, 5.0]}
          pos={[-7.8 + idx * 1.2, 0.004, -1.05]}
          color="#524E48"
          shadow={false}
        />
      ))}

      {/* Apartment Ground-Floor Stoop Wall, Mailboxes & Wrought-Iron Railing on Left */}
      <group position={[-1.65, 0.16, -2.95]}>
        <Box size={[4.2, 3.8, 0.28]} pos={[0, 1.9, 0]} color="#B6A68E" />
        <Box size={[1.28, 2.48, 0.12]} pos={[-0.65, 1.24, 0.14]} color="#523E30" />
        <Cyl r={0.03} h={0.10} pos={[-0.18, 1.14, 0.22]} rot={[Math.PI / 2, 0, 0]} color="#B89E6C" />
        {/* Brass 4-unit apartment mailbox bank (pure geometric slots, zero text!) */}
        <Box size={[0.56, 0.44, 0.12]} pos={[0.72, 1.48, 0.16]} color="#6E7680" />
        {[-0.14, 0.14].map((mx, mIdx) => (
          <Box key={`mslot-${mIdx}`} size={[0.20, 0.03, 0.02]} pos={[0.72 + mx, 1.56, 0.23]} color="#343A42" shadow={false} />
        ))}
        {/* Iron stoop handrail */}
        <Cyl r={0.022} h={0.92} pos={[1.95, 0.46, 1.55]} color="#2D323A" />
        <Box size={[0.05, 0.04, 1.58]} pos={[1.95, 0.92, 0.78]} color="#2D323A" />
      </group>

      {/* Clean Slatted Wooden Curbside Recycling Enclosure + Neatly Tied Trash Bags & Flattened Parcels! */}
      <group position={[1.28, 0, -1.62]}>
        <Box size={[1.46, 0.96, 0.06]} pos={[0, 0.48, -0.38]} color="#6E5640" />
        <Box size={[0.06, 0.96, 0.76]} pos={[-0.72, 0.48, 0]} color="#6E5640" />
        <Box size={[0.06, 0.96, 0.76]} pos={[0.72, 0.48, 0]} color="#6E5640" />
        {/* Clean lidded wheeled bins inside enclosure */}
        <Box size={[0.56, 0.82, 0.56]} pos={[-0.34, 0.41, -0.02]} color="#4B6658" />
        <Box size={[0.60, 0.06, 0.60]} pos={[-0.34, 0.84, -0.02]} color="#3D5448" />
        <Box size={[0.56, 0.82, 0.56]} pos={[0.34, 0.41, -0.02]} color="#4E6278" />
        <Box size={[0.60, 0.06, 0.60]} pos={[0.34, 0.84, -0.02]} color="#3F5062" />

        {/* Two Neatly Tied Trash Bags & Twine-Bundled Flattened Kraft Cardboard Boxes Just Placed Down */}
        <group position={[-0.98, 0, 0.22]}>
          <Cyl r={0.20} r2={0.16} h={0.42} pos={[0, 0.21, 0]} color="#383E48" />
          <Cyl r={0.05} r2={0.09} h={0.10} pos={[0, 0.44, 0]} color="#383E48" />
          <Cyl r={0.17} r2={0.14} h={0.36} pos={[0.34, 0.18, 0.08]} color="#434A56" />
          {/* Flattened cardboard stack tied cleanly with hemp twine */}
          <Box size={[0.48, 0.11, 0.36]} pos={[-0.46, 0.055, 0.10]} rot={[0, 0.12, 0]} color="#A88862" />
          <Box size={[0.49, 0.12, 0.02]} pos={[-0.46, 0.055, 0.10]} rot={[0, 0.12, 0]} color="#D6C6A8" shadow={false} />
        </group>
      </group>

      {/* Sunlit Morning Neighborhood Facades, Painterly Sunny Trees, Unlit Lamp & Morning Walkers */}
      <UrbanApartmentFacade pos={[4.4, 3.8, -5.75]} width={9.6} height={7.6} floors={3} cols={4} isNight={false} seed={3281} />
      <PainterlyTree pos={[-4.45, 0, -3.55]} scale={1.08} seed={3282} mood="sunny" time={time} />
      <PainterlyTree pos={[2.85, 0, -3.65]} scale={1.04} seed={3283} mood="sunny" time={time} />
      <StreetLampProp pos={[3.65, 0, -2.05]} height={4.3} lit={false} />
      <OverheadWires spanX={16.0} y={4.55} zPositions={[-3.3, -4.9]} sag={0.32} />

      {/* 3 Lively Morning Neighborhood Walkers (28m lane span!) */}
      <ProceduralNPC lane={[[-14.0, 0, -2.45], [14.0, 0, -2.45]]} speed={0.86} time={time} seed={3285} isBlank={false} />
      <ProceduralNPC lane={[[14.0, 0, -2.85], [-14.0, 0, -2.85]]} speed={0.78} time={time + 6.5} seed={3286} isBlank={false} />
      <ProceduralNPC lane={[[-14.0, 0, -0.25], [14.0, 0, -0.25]]} speed={0.92} time={time + 11.2} seed={3287} isBlank={false} />

      {/* FOREGROUND BOKEH IRON GATE POST ON OUTER LEFT (x = -2.12) */}
      <group position={[-2.12, 0, 1.66]}>
        <Box size={[0.18, 1.18, 0.18]} pos={[0, 0.59, 0]} color="#2E3238" />
        <Box size={[0.24, 0.08, 0.24]} pos={[0, 1.20, 0]} color="#3C4148" />
      </group>
    </group>
  );
};
