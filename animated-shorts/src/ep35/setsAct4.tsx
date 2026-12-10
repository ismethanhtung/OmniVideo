// EP35 Act IV — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Hội chứng ‘kẻ mạo danh’ — Đứng vững bằng đôi bàn tay người thợ thật & Bước ra nắng sớm"
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const macroMorningWindowReliefLook: Look = {
  ...melancholyAlleyLook,
  fog: "#D8C2A4",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-2.4, 4.2, 2.6], color: "#FFE5B4", intensity: 1.54, shadow: 10 },
  hemi: { sky: "#EAD4B8", ground: "#5C4D40", intensity: 0.80 },
  exposure: 0.98,
  bloom: 0.52,
  aperture: 0.44,
};

export const warmMentoringWorkshopTableLook: Look = {
  ...nostalgicDuskLook,
  fog: "#54473E",
  fogNear: 6.2,
  fogFar: 24,
  sun: { pos: [-2.6, 5.2, 2.8], color: "#FFE2AD", intensity: 1.44, shadow: 12 },
  hemi: { sky: "#D4BEAA", ground: "#46382E", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.38,
};

export const sunlitAuditoriumPodiumLook: Look = {
  ...melancholyAlleyLook,
  fog: "#BDA68C",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [2.8, 5.8, 2.4], color: "#FFE3AE", intensity: 1.62, shadow: 14 },
  hemi: { sky: "#E0C9AE", ground: "#524338", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.40,
};

export const goldenRiversidePromenadeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#DFBA8E",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [-2.5, 6.4, -14.0], color: "#FFD99E", intensity: 1.88, shadow: 16 },
  hemi: { sky: "#E6CAA8", ground: "#545E70", intensity: 0.82 },
  exposure: 0.99,
  bloom: 0.54,
  aperture: 0.36,
};

export const hillsideGoldenCityOverlookLook: Look = {
  ...melancholyAlleyLook,
  fog: "#DCAFA0",
  fogNear: 8.0,
  fogFar: 34,
  sun: { pos: [3.6, 6.2, -16.0], color: "#FFD699", intensity: 1.92, shadow: 16 },
  hemi: { sky: "#E8C8AA", ground: "#525868", intensity: 0.82 },
  exposure: 0.99,
  bloom: 0.54,
  aperture: 0.36,
};

export const morningAtelierBoulevardCraneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#D8C3A6",
  fogNear: 8.5,
  fogFar: 36,
  sun: { pos: [3.2, 7.4, -12.0], color: "#FFE4B2", intensity: 1.94, shadow: 18 },
  hemi: { sky: "#EAD4B8", ground: "#5A6272", intensity: 0.84 },
  exposure: 1.00,
  bloom: 0.54,
  aperture: 0.34,
};

/**
 * Shot 19 — Intimate 85mm Macro Close-Up Beside Sunlit Morning Casement Window:
 * Warm timber window alcove, gently swaying linen curtain pleats, bright morning sky (args={[68, 24]})
 * & soft PainterlyTree canopy outside, golden dust bokeh motes floating in air (LAYER_FX).
 * Hero stands freely at [-0.10, 0, -0.44] with zero furniture obstruction.
 */
export const MacroWindowSunbeamWaterySmileCloseUpSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainBreath = Math.sin(time * 1.25) * 0.022;
  const bokehDrift = Math.sin(time * 1.1) * 0.035;

  return (
    <group>
      <mesh position={[-2.5, 2.8, -12.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D6E4F0" />
      </mesh>

      <PainterlyTree pos={[-2.45, -0.4, -3.65]} seed={3519} mood="sunny" scale={1.05} time={time} />

      <Box size={[5.4, 0.16, 4.8]} pos={[0, -0.08, -0.8]} color="#5E4736" />
      <Box size={[5.4, 3.8, 0.18]} pos={[0, 1.85, -1.95]} color="#8C7E70" />
      <Box size={[0.18, 3.8, 4.8]} pos={[-1.65, 1.85, -0.8]} color="#7A6D60" />
      <RoomTrim w={5.0} d={4.5} h={3.7} backZ={-1.95} leftX={-1.65} color="#463427" />

      {/* Warm Timber Window Frame on Left Wall Pouring Golden Morning Light Across Hero's Cheek */}
      <group position={[-1.52, 1.56, -0.62]} rotation={[0, Math.PI / 2, 0]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.42, 1.68]} />
          <meshBasicMaterial color="#CFE0EE" />
        </mesh>
        <Box size={[1.56, 0.09, 0.14]} pos={[0, 0.86, 0.03]} color="#684F3C" />
        <Box size={[1.64, 0.09, 0.22]} pos={[0, -0.86, 0.07]} color="#684F3C" />
        <Box size={[0.09, 1.78, 0.14]} pos={[-0.74, 0, 0.03]} color="#684F3C" />
        <Box size={[0.09, 1.78, 0.14]} pos={[0.74, 0, 0.03]} color="#684F3C" />
        <Box size={[0.05, 1.68, 0.08]} pos={[0, 0, 0.03]} color="#684F3C" />
        <Box size={[1.42, 0.05, 0.08]} pos={[0, 0.08, 0.03]} color="#684F3C" />

        {/* Gently swaying linen curtain pleats */}
        <group position={[0.84, -0.06, 0.12]} rotation={[0, 0, curtainBreath]}>
          {[0, 1, 2].map((pIdx) => (
            <Box
              key={`mcurt-${pIdx}`}
              size={[0.12, 2.05, 0.08]}
              pos={[(pIdx - 1) * 0.10, 0, (pIdx % 2) * 0.03]}
              color={pIdx % 2 === 0 ? "#DFD4C0" : "#CFC2AC"}
            />
          ))}
        </group>
      </group>

      {/* Framed Small Botanical Sketch & Shelves in Soft Blurred Background */}
      <group position={[0.68, 1.58, -1.82]}>
        <Box size={[0.56, 0.68, 0.04]} pos={[0, 0, 0]} color="#533E2E" />
        <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
          <planeGeometry args={[0.46, 0.58]} />
          <meshBasicMaterial color="#EDE5D4" />
        </mesh>
        <mesh position={[0, -0.04, 0.028]} layers={LAYER_FX}>
          <circleGeometry args={[0.12, 16]} />
          <meshBasicMaterial color="#7C907A" />
        </mesh>
      </group>

      {/* Floating Sunlit Dust Bokeh Particles (LAYER_FX) */}
      {[
        [-0.58, 1.44, -0.22, 0.024],
        [-0.36, 1.18, -0.10, 0.018],
        [0.26, 1.52, -0.34, 0.022],
        [0.42, 1.08, -0.18, 0.016],
        [-0.22, 1.66, -0.52, 0.028],
      ].map(([bx, by, bz, br], idx) => (
        <mesh
          key={`bokeh-${idx}`}
          position={[bx, by + bokehDrift * (idx % 2 === 0 ? 1 : -1), bz]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[br, 14]} />
          <meshBasicMaterial color="#FFF4CE" transparent opacity={0.44} />
        </mesh>
      ))}

      <pointLight position={[-0.96, 1.82, 0.28]} color="#FFE3AE" intensity={1.48} distance={4.4} decay={2} />
    </group>
  );
};

/**
 * Shot 20 — Warm Oak Workshop Table Mentoring a Younger Colleague With Honest Vulnerability:
 * v2.12 Anti-Clipping Certified: Oak workshop table at [0, 0, -1.04], width=1.52, depth=0.66
 * (back edge = -1.37, open 4 corner legs). Left chair at [-0.38, 0, -1.50] (hero at z=-1.48, 11cm clear!),
 * Right chair at [0.40, 0, -1.50] (junior at z=-1.48, 11cm clear!). Open sketchbooks, balsa wood model,
 * steaming mugs, sunlit studio window & bookshelves behind.
 */
export const WarmWorkshopTableMentoringJuniorSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[8.8, 0.16, 7.2]} pos={[0, -0.08, -1.1]} color="#5C4534" />
    {Array.from({ length: 11 }).map((_, idx) => (
      <Box
        key={`mtplank-${idx}`}
        size={[0.02, 0.01, 6.8]}
        pos={[-3.75 + idx * 0.75, 0.004, -1.1]}
        color="#443225"
        shadow={false}
      />
    ))}
    <Box size={[8.8, 4.2, 0.18]} pos={[0, 2.06, -3.45]} color="#827568" />
    <Box size={[0.18, 4.2, 7.2]} pos={[-3.65, 2.06, -1.1]} color="#75685C" />
    <Box size={[0.18, 4.2, 7.2]} pos={[3.65, 2.06, -1.1]} color="#706458" />
    <RoomTrim w={8.4} d={6.8} h={4.1} backZ={-3.45} leftX={-3.65} color="#473528" />

    <DetailedCityWindow
      pos={[-1.85, 2.20, -3.26]}
      w={2.25}
      h={2.02}
      isNight={false}
      skyColor="#9BBAD6"
      curtainColor="#C4B49A"
      frameColor="#E4DDD0"
    />
    <WallPosterCluster pos={[0.68, 2.28, -3.32]} />
    <StuffedBookshelf pos={[2.38, 0, -2.92]} rotY={-0.16} w={1.22} h={2.12} />

    <mesh position={[0, 0.006, -1.12]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[2.55, 1.75]} />
      <meshBasicMaterial color="#6D584A" transparent opacity={0.68} />
    </mesh>

    {/* MENTORING TABLE: center=[0, 0, -1.04], width=1.52, depth=0.66 -> back edge = -1.37 */}
    <group position={[0, 0, -1.04]}>
      <Box size={[1.52, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6E533F" />
      {[
        [-0.68, -0.27],
        [0.68, -0.27],
        [-0.68, 0.27],
        [0.68, 0.27],
      ].map(([lx, lz], idx) => (
        <Box key={`mtleg-${idx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#4E3A2B" />
      ))}

      {/* Two Wooden Chairs at local z = -0.46 (world z = -1.50; characters at z = -1.48, 11cm clear!) */}
      {[-0.38, 0.40].map((cx, cIdx) => (
        <group key={`mchair-${cIdx}`} position={[cx, 0, -0.46]} rotation={[0, cIdx === 0 ? 0.14 : -0.14, 0]}>
          <Box size={[0.45, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#594232" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, -0.18]} color="#433124" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, -0.18]} color="#433124" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, 0.18]} color="#433124" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, 0.18]} color="#433124" />
          <Box size={[0.43, 0.38, 0.045]} pos={[0, 0.67, -0.20]} color="#594232" />
        </group>
      ))}

      {/* Tabletop items: Two open notebooks, small low balsa craft model, pencil cup & 2 steaming mugs */}
      <Box size={[0.32, 0.02, 0.22]} pos={[-0.36, 0.778, -0.04]} rot={[0, 0.12, 0]} color="#F2EAD9" />
      <Box size={[0.30, 0.02, 0.21]} pos={[0.38, 0.778, -0.04]} rot={[0, -0.14, 0]} color="#EFE7D6" />
      <group position={[0.02, 0.77, 0.12]} rotation={[0, 0.25, 0]}>
        <Box size={[0.24, 0.014, 0.18]} pos={[0, 0.007, 0]} color="#C8B290" />
        <Box size={[0.15, 0.09, 0.12]} pos={[0, 0.058, 0]} color="#DFCAA8" />
        <Box size={[0.11, 0.05, 0.13]} pos={[-0.03, 0.11, 0]} rot={[0, 0, 0.52]} color="#B88E62" />
        <Box size={[0.11, 0.05, 0.13]} pos={[0.03, 0.11, 0]} rot={[0, 0, -0.52]} color="#B88E62" />
      </group>
      <Cyl r={0.044} h={0.11} pos={[-0.62, 0.82, 0.12]} color="#5C748C" />
      <DrinkMugProp pos={[-0.14, 0.77, -0.14]} seed={3520} steam time={time} />
      <DrinkMugProp pos={[0.60, 0.77, 0.10]} seed={3540} steam time={time} />

      {/* Warm Brass Dome Pendant Over Shared Workshop Table */}
      <Cyl r={0.012} h={1.22} pos={[0, 2.42, 0]} color="#352D26" />
      <Cyl r={0.26} r2={0.09} h={0.17} pos={[0, 1.78, 0]} color="#C29A5C" />
      <mesh position={[0, 1.69, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[0.21, 18]} />
        <meshBasicMaterial color="#FFE5B2" />
      </mesh>
      <pointLight position={[0, 1.56, 0.20]} color="#FFD89C" intensity={1.65} distance={5.6} decay={2} />
    </group>

    {/* Foreground Blurred Oak Shelf Post on Left */}
    <group position={[-2.02, 0, 1.62]}>
      <Box size={[0.38, 3.6, 0.38]} pos={[0, 1.8, 0]} color="#2E2219" />
    </group>
  </group>
);

/**
 * Shot 21 — Stepping Calmly Onto a Sun-Flooded Timber Lecture Auditorium Stage:
 * Raised oak stage platform (height = 0.18) with two side steps, angled wooden speaker lectern off to right,
 * soaring vertical oak acoustic wall slats & sunlit clerestory windows behind, and 4 seated listeners
 * placed low in the left/right sunken pit so center hero remains 100% clear.
 */
export const SunlitAuditoriumTimberStageAuthenticStepSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Sunken auditorium carpet floor + Raised Oak Stage Platform (top y = 0.18) */}
    <Box size={[12.4, 0.24, 8.6]} pos={[0, -0.58, -0.4]} color="#3B312C" />
    <Box size={[7.6, 0.64, 3.1]} pos={[0, -0.14, -1.35]} color="#684E3A" />
    <Box size={[7.68, 0.04, 3.16]} pos={[0, 0.17, -1.35]} color="#7A5C45" />

    {/* Side Wooden Steps on Left Leading Up Onto Stage */}
    <Box size={[0.92, 0.22, 0.56]} pos={[-3.45, -0.35, -0.75]} color="#5B4331" />
    <Box size={[0.92, 0.42, 0.56]} pos={[-3.15, -0.25, -0.95]} color="#644A37" />

    {/* Architectural Back Wall with Vertical Oak Acoustic Ribs & High Sunlit Clerestory Windows */}
    <Box size={[12.4, 5.0, 0.22]} pos={[0, 2.02, -2.95]} color="#534234" />
    {Array.from({ length: 21 }).map((_, rIdx) => (
      <Box
        key={`arib-${rIdx}`}
        size={[0.07, 3.35, 0.12]}
        pos={[-4.5 + rIdx * 0.45, 1.48, -2.80]}
        color={rIdx % 2 === 0 ? "#785B43" : "#6B503B"}
      />
    ))}

    {[-2.4, 0, 2.4].map((wx, wIdx) => (
      <group key={`clerestory-${wIdx}`} position={[wx, 3.68, -2.82]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.95, 0.82]} />
          <meshBasicMaterial color="#FFF0C8" />
        </mesh>
        <Box size={[2.08, 0.08, 0.14]} pos={[0, 0.44, 0.03]} color="#4A382A" />
        <Box size={[2.08, 0.08, 0.14]} pos={[0, -0.44, 0.03]} color="#4A382A" />
        <Box size={[0.07, 0.84, 0.10]} pos={[-0.65, 0, 0.03]} color="#4A382A" />
        <Box size={[0.07, 0.84, 0.10]} pos={[0.65, 0, 0.03]} color="#4A382A" />
      </group>
    ))}

    {/* Diagonal Golden Clerestory Sunbeams Washing Warmly Across the Stage */}
    {[-1.4, 0.6].map((bx, bIdx) => (
      <mesh key={`sbeam-${bIdx}`} position={[bx, 2.05, -1.35]} rotation={[0.24, 0, -0.34]} layers={LAYER_FX}>
        <planeGeometry args={[1.45, 3.85]} />
        <meshBasicMaterial color="#FFF1C6" transparent opacity={0.13} depthWrite={false} />
      </mesh>
    ))}

    {/* Sleek Oak Lectern & Gooseneck Mic on Stage Right (x = 0.88, clear of hero stopping at x = 0.08!) */}
    <group position={[0.88, 0.18, -0.96]} rotation={[0, -0.28, 0]}>
      <Box size={[0.52, 0.05, 0.42]} pos={[0, 0.025, 0]} color="#4D392A" />
      <Box size={[0.34, 1.02, 0.24]} pos={[0, 0.53, 0]} color="#624936" />
      <Box size={[0.58, 0.04, 0.44]} pos={[0, 1.05, 0.03]} rot={[0.28, 0, 0]} color="#745741" />
      <Box size={[0.26, 0.015, 0.19]} pos={[0, 1.08, 0.04]} rot={[0.28, 0, 0]} color="#F2EAD9" />
      <Cyl r={0.008} h={0.26} pos={[0.14, 1.18, -0.04]} rot={[0.35, 0, 0]} color="#2B3038" />
      <Cyl r={0.036} h={0.11} pos={[-0.18, 1.09, -0.06]} color="#CFE2F2" />
    </group>

    {/* Low Sunken Pit Audience Seats & 4 Attentive Listeners Framing Left & Right Margins */}
    {[-1.95, -1.25, 1.25, 1.95].map((ax, aIdx) => (
      <group key={`pit-seat-${aIdx}`}>
        <Box size={[0.54, 0.48, 0.08]} pos={[ax, -0.18, 0.92]} color="#4A2E2E" />
        <ProceduralNPC
          pos={[ax, -0.44, 0.78]}
          rotY={ax < 0 ? 2.78 : -2.78}
          seed={3521 + aIdx}
          mode="sit"
          isBlank={aIdx % 2 === 1}
          time={time}
        />
      </group>
    ))}

    <pointLight position={[0.25, 2.95, -0.35]} color="#FFE2AA" intensity={1.78} distance={7.2} decay={2} />
  </group>
);

/**
 * Shot 22 — Golden Afternoon Tree-Lined Riverside Promenade:
 * Stone-paved riverside walk, classical carved stone balustrade overlooking shimmering golden river water,
 * distant multi-arch stone bridge & skyline, 3 PainterlyTrees in dusk gold, unlit streetlamp, park bench,
 * and 4 citizens strolling along a 28m riverside lane.
 */
export const GoldenRiversidePromenadePainterlyTreesWalkSet: React.FC<{ time: number }> = ({ time }) => {
  const glint = 0.26 + 0.07 * Math.sin(time * 2.3);

  return (
    <group>
      <mesh position={[0, 4.6, -19.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#E6C39A" />
      </mesh>
      <mesh position={[-2.2, 5.2, -18.2]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 28]} />
        <meshBasicMaterial color="#FFF4CE" transparent opacity={0.78} />
      </mesh>

      {/* Wide Golden Shimmering River Surface & Sun-Glint Ripples (LAYER_FX) */}
      <mesh position={[0, -0.52, -7.8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[32, 11.5]} />
        <meshBasicMaterial color="#6A8298" />
      </mesh>
      {[-1.8, -0.9, 0.2, 1.3, 2.4].map((rx, rIdx) => (
        <mesh
          key={`ripple-${rIdx}`}
          position={[rx + Math.sin(time * 1.4 + rIdx) * 0.18, -0.50, -4.4 - rIdx * 0.85]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.35, 0.09]} />
          <meshBasicMaterial color="#FFE5AD" transparent opacity={glint} />
        </mesh>
      ))}

      {/* Distant Multi-Arch Stone River Bridge, Moored Wooden Skiff & Opposite Bank Apartments */}
      <UrbanApartmentFacade pos={[4.8, 3.8, -14.2]} width={9.6} height={7.6} seed={3522} isNight={false} floors={3} cols={4} />
      <group position={[-2.4, -0.45, -12.6]}>
        <Box size={[11.2, 0.42, 0.85]} pos={[0, 1.45, 0]} color="#7D7268" />
        {[-3.6, -1.2, 1.2, 3.6].map((px, pIdx) => (
          <Box key={`bpier-${pIdx}`} size={[0.68, 1.55, 0.92]} pos={[px, 0.65, 0]} color="#6B6158" />
        ))}
      </group>
      <group position={[-1.45, -0.46, -4.15]} rotation={[0, 0.24, Math.sin(time * 1.4) * 0.03]}>
        <Box size={[1.46, 0.18, 0.52]} pos={[0, 0.09, 0]} color="#5E4432" />
        <Box size={[0.38, 0.05, 0.48]} pos={[-0.22, 0.18, 0]} color="#745640" />
        <Box size={[0.38, 0.05, 0.48]} pos={[0.26, 0.18, 0]} color="#745640" />
        <Cyl r={0.016} h={1.08} pos={[0.04, 0.22, 0.18]} rot={[0.18, 0.1, Math.PI / 2 - 0.12]} color="#8C6D50" />
      </group>

      {/* Promenade Stone Flagstones & Carved Stone Riverside Balustrade */}
      <Box size={[16.5, 0.28, 5.2]} pos={[0, -0.14, -0.4]} color="#7C746A" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`rflag-${idx}`}
          size={[0.025, 0.01, 4.9]}
          pos={[-6.5 + idx * 1.0, 0.004, -0.4]}
          color="#5F5850"
          shadow={false}
        />
      ))}

      <Box size={[16.5, 0.16, 0.28]} pos={[0, 0.08, -2.55]} color="#8C8276" />
      <Box size={[16.5, 0.11, 0.32]} pos={[0, 0.92, -2.55]} color="#968C80" />
      {Array.from({ length: 25 }).map((_, bIdx) => (
        <Cyl
          key={`rbal-${bIdx}`}
          r={0.048}
          r2={0.036}
          h={0.72}
          pos={[-6.0 + bIdx * 0.5, 0.52, -2.55]}
          color="#8A8074"
        />
      ))}

      {/* Painterly Dusk Trees, Park Bench, Daytime Streetlamp & Strolling Background Citizens */}
      <PainterlyTree pos={[-3.85, 0, -2.05]} seed={3522} mood="dusk" scale={1.14} time={time} />
      <PainterlyTree pos={[0.95, 0, -2.18]} seed={3542} mood="dusk" scale={1.08} time={time} />
      <PainterlyTree pos={[4.35, 0, -2.02]} seed={3562} mood="dusk" scale={1.16} time={time} />
      <ParkBenchProp pos={[2.55, 0, -1.78]} rotY={-0.12} seed={3522} />
      <StreetLampProp pos={[-2.15, 0, -1.95]} rotY={0.25} height={4.3} lit={false} />

      <ProceduralNPC lane={[[-14.0, 0, -1.92], [14.0, 0, -1.92]]} speed={0.72} seed={3572} time={time} />
      <ProceduralNPC lane={[[14.0, 0, -2.18], [-14.0, 0, -2.18]]} speed={0.66} seed={3582} isBlank time={time} />
      <ProceduralNPC lane={[[-14.0, 0, -1.68], [14.0, 0, -1.68]]} speed={0.78} seed={3592} time={time} />
      <ProceduralNPC pos={[2.35, 0.10, -1.74]} rotY={0.08} seed={3512} mode="sit" time={time} />
    </group>
  );
};

/**
 * Shot 23 — Hillside Stone Staircase Cresting Above a Golden Late-Afternoon Valley City:
 * Weathered stone trail steps rising onto a grassy ridge overlook with timber post-and-rail fence,
 * autumn PainterlyTree, warm glowing trail StreetLampProp, distant UrbanApartmentFacade at y=3.8
 * and multi-layered sunset roofs & winding road below — earned step by muddy step.
 */
export const HillsideStoneStepsOverlookingGoldenCitySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <mesh position={[0, 4.8, -19.5]} layers={LAYER_FX}>
      <planeGeometry args={[68, 24]} />
      <meshBasicMaterial color="#E6B98E" />
    </mesh>
    <mesh position={[2.6, 4.9, -18.6]} layers={LAYER_FX}>
      <circleGeometry args={[1.35, 28]} />
      <meshBasicMaterial color="#FFF2C6" transparent opacity={0.82} />
    </mesh>

    {/* Distant Horizon Apartments (strictly y = 3.8!) & Layered Valley Rooftops */}
    <UrbanApartmentFacade pos={[-4.6, 3.8, -14.8]} width={9.2} height={7.6} seed={3523} isNight={false} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[4.9, 3.8, -15.4]} width={9.4} height={7.6} seed={3543} isNight={false} floors={3} cols={4} />

    {[
      { x: -2.2, y: -1.15, z: -7.6, w: 1.5, h: 1.4, c: "#6E625C" },
      { x: -0.4, y: -1.35, z: -8.4, w: 1.8, h: 1.6, c: "#5F5858" },
      { x: 1.5, y: -1.20, z: -7.9, w: 1.4, h: 1.5, c: "#75675E" },
      { x: 3.1, y: -1.40, z: -8.8, w: 1.7, h: 1.5, c: "#665D5A" },
    ].map((rf, idx) => (
      <group key={`vroof-${idx}`} position={[rf.x, rf.y, rf.z]}>
        <Box size={[rf.w, rf.h, 1.3]} pos={[0, 0, 0]} color={rf.c} />
        <Box size={[rf.w + 0.14, 0.18, 1.42]} pos={[0, rf.h / 2 + 0.08, 0]} color="#8C5B4B" />
      </group>
    ))}

    {/* Ridge Grassy Earth Terrace, Weathered Stone Trail Steps on Left & Timber Overlook Rail */}
    <Box size={[13.6, 0.42, 5.2]} pos={[0, -0.21, -0.3]} color="#685E4E" />
    <Box size={[8.6, 0.08, 3.4]} pos={[0.2, 0.01, -0.45]} color="#7D7466" />
    {[-2.85, -2.35, -1.85].map((sx, sIdx) => (
      <Box
        key={`hstep-${sIdx}`}
        size={[0.62, 0.16, 1.65]}
        pos={[sx, -0.26 + sIdx * 0.12, -0.65]}
        color="#746B5F"
      />
    ))}

    {/* Rustic Timber Post-and-Rail Overlook Fence at z = -1.68 */}
    {[-3.2, -1.6, 0, 1.6, 3.2].map((px, pIdx) => (
      <Box key={`fpost-${pIdx}`} size={[0.11, 0.94, 0.11]} pos={[px, 0.47, -1.68]} color="#533E2E" />
    ))}
    <Box size={[6.6, 0.07, 0.06]} pos={[0, 0.84, -1.68]} color="#644B38" />
    <Box size={[6.6, 0.07, 0.06]} pos={[0, 0.50, -1.68]} color="#644B38" />

    {/* Autumn PainterlyTree, Warm Lit Trail Lamp, Wooden Trail Marker & Boulders */}
    <PainterlyTree pos={[-3.35, 0, -1.45]} seed={3523} mood="autumn" scale={1.16} time={time} />
    <PainterlyTree pos={[3.85, -0.15, -2.15]} seed={3553} mood="dusk" scale={1.08} time={time} />
    <StreetLampProp pos={[2.25, 0, -1.42]} rotY={-0.65} height={4.2} lit />

    <group position={[1.38, 0, -1.32]} rotation={[0, -0.24, 0]}>
      <Box size={[0.12, 1.18, 0.12]} pos={[0, 0.59, 0]} color="#4E3A2B" />
      <Box size={[0.48, 0.14, 0.04]} pos={[0.16, 0.98, 0.05]} color="#7D6249" />
    </group>
    <mesh position={[-1.55, 0.14, 0.42]}>
      <dodecahedronGeometry args={[0.22, 0]} />
      <meshStandardMaterial color="#5E5850" roughness={0.95} />
    </mesh>
  </group>
);

/**
 * Shot 24 — Grand Auteur Crane Pull-Back Finale From Open Sunlit Craft Atelier Onto Morning Boulevard:
 * Double timber doors of the ground-floor craft atelier swung wide open to golden morning sun,
 * warm interior worktable glowing inside, UrbanApartmentFacade flanking at y=3.8, OverheadWires,
 * 4 sunny PainterlyTrees, daytime StreetLampProps, ParkBenchProp, flower/book cart, and 5 citizens
 * walking along 30m sunlit boulevard sidewalks as camera cranes high into open morning air.
 */
export const CranePullbackSunlitAtelierBoulevardFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <mesh position={[0, 5.2, -19.0]} layers={LAYER_FX}>
      <planeGeometry args={[68, 24]} />
      <meshBasicMaterial color="#D6E4F2" />
    </mesh>

    <UrbanApartmentFacade pos={[-5.1, 3.8, -6.2]} width={8.6} height={7.6} seed={3524} isNight={false} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[5.2, 3.8, -6.4]} width={8.8} height={7.6} seed={3544} isNight={false} floors={3} cols={4} />
    <OverheadWires y={4.8} spanX={16.0} zPositions={[-2.9, -5.3]} sag={0.40} />

    {/* Wide Boulevard Asphalt Roadway, Stone Curb, Crosswalk Bars & Broad Flagstone Sidewalk */}
    <Box size={[22.0, 0.24, 6.2]} pos={[0, -0.22, 2.4]} color="#4D525C" />
    {[-1.6, -0.8, 0, 0.8, 1.6].map((cx, cIdx) => (
      <Box key={`xwalk-${cIdx}`} size={[0.42, 0.015, 2.2]} pos={[cx, -0.095, 1.55]} color="#D6CFC2" shadow={false} />
    ))}
    <Box size={[22.0, 0.24, 5.6]} pos={[0, -0.12, -2.5]} color="#8A8175" />
    {Array.from({ length: 17 }).map((_, idx) => (
      <Box
        key={`bseam-${idx}`}
        size={[0.025, 0.01, 5.2]}
        pos={[-8.0 + idx * 1.0, 0.004, -2.5]}
        color="#6D655B"
        shadow={false}
      />
    ))}

    {/* Center Ground-Floor Craft Atelier Facade With Both Timber Doors Swung Wide Open! */}
    <group position={[-0.35, 0, -2.45]}>
      <Box size={[3.6, 3.85, 1.65]} pos={[0, 1.92, -0.85]} color="#B8A387" />
      <Box size={[3.76, 0.22, 0.44]} pos={[0, 3.22, 0.08]} color="#5C4635" />
      {/* Warm Glowing Atelier Interior visible through open doorway */}
      <Box size={[1.56, 2.55, 0.12]} pos={[0, 1.28, -0.02]} color="#4A382A" />
      <mesh position={[0, 1.28, 0.05]} layers={LAYER_FX}>
        <planeGeometry args={[1.38, 2.38]} />
        <meshBasicMaterial color="#FFE2AA" transparent opacity={0.62} />
      </mesh>
      {/* Left & Right Open Timber Atelier Doors */}
      <Box size={[0.68, 2.38, 0.06]} pos={[-0.92, 1.20, 0.26]} rot={[0, -1.05, 0]} color="#584231" />
      <Box size={[0.68, 2.38, 0.06]} pos={[0.92, 1.20, 0.26]} rot={[0, 1.05, 0]} color="#584231" />
      {/* Large Atelier Display Window on Right with Craft Ceramics */}
      <group position={[1.18, 1.48, 0.02]}>
        <Box size={[0.92, 1.32, 0.08]} pos={[0, 0, 0]} color="#4E3B2C" />
        <mesh position={[0, 0, 0.045]} layers={LAYER_FX}>
          <planeGeometry args={[0.78, 1.18]} />
          <meshBasicMaterial color="#DFCAA4" transparent opacity={0.68} />
        </mesh>
      </group>
    </group>

    {/* 4 Sunny PainterlyTrees, Streetlamps, Park Bench & Wooden Morning Book/Sketch Stand */}
    <PainterlyTree pos={[-4.25, 0, -1.15]} seed={3524} mood="sunny" scale={1.18} time={time} />
    <PainterlyTree pos={[-1.95, 0, -1.45]} seed={3534} mood="sunny" scale={1.04} time={time} />
    <PainterlyTree pos={[2.35, 0, -1.25]} seed={3554} mood="sunny" scale={1.12} time={time} />
    <PainterlyTree pos={[5.15, 0, -1.35]} seed={3574} mood="sunny" scale={1.20} time={time} />

    <StreetLampProp pos={[-3.05, 0, -0.55]} rotY={0.18} height={4.4} lit={false} />
    <StreetLampProp pos={[3.45, 0, -0.55]} rotY={-0.18} height={4.4} lit={false} />
    <ParkBenchProp pos={[1.85, 0, -1.65]} rotY={-0.08} seed={3524} />

    {/* Sidewalk Wooden Easel Display & Morning Coffee/Pastry Cart Outside Open Atelier */}
    <group position={[-1.42, 0, -1.48]} rotation={[0, 0.32, 0]}>
      <Box size={[0.05, 1.12, 0.05]} pos={[-0.18, 0.54, 0]} rot={[-0.16, 0, 0]} color="#5C4432" />
      <Box size={[0.05, 1.12, 0.05]} pos={[0.18, 0.54, 0]} rot={[-0.16, 0, 0]} color="#5C4432" />
      <Box size={[0.46, 0.56, 0.04]} pos={[0, 0.72, 0.05]} rot={[-0.16, 0, 0]} color="#EFE7D6" />
    </group>

    <group position={[3.15, 0, -1.68]} rotation={[0, -0.26, 0]}>
      <Box size={[1.12, 0.74, 0.58]} pos={[0, 0.52, 0]} color="#6B513D" />
      <Box size={[1.22, 0.05, 0.66]} pos={[0, 0.91, 0]} color="#DFD5C4" />
      {[-0.46, 0.46].map((wx, wIdx) => (
        <Cyl key={`kwheel-${wIdx}`} r={0.22} h={0.04} pos={[wx, 0.22, 0.31]} rot={[Math.PI / 2, 0, 0]} color="#352B23" />
      ))}
      {[
        [-0.52, -0.26],
        [0.52, -0.26],
        [-0.52, 0.26],
        [0.52, 0.26],
      ].map(([px, pz], pIdx) => (
        <Cyl key={`kpole-${pIdx}`} r={0.016} h={0.86} pos={[px, 1.34, pz]} color="#8C7352" />
      ))}
      <Box size={[1.28, 0.12, 0.74]} pos={[0, 1.80, 0]} color="#B67A5A" />
      {[-0.32, 0.0, 0.32].map((jx, jIdx) => (
        <Cyl key={`kjar-${jIdx}`} r={0.06} h={0.16} pos={[jx, 1.01, -0.04]} color={jIdx === 1 ? "#8AA496" : "#D6C4A6"} />
      ))}
    </group>

    {/* Foreground Left Stone Bollard Posts Framing the Sunlit Boulevard */}
    {[-2.4, -1.2].map((bx, bIdx) => (
      <group key={`bollard-${bIdx}`} position={[bx, 0, 0.85]}>
        <Cyl r={0.075} r2={0.065} h={0.62} pos={[0, 0.31, 0]} color="#5C564E" />
        <mesh position={[0, 0.63, 0]}>
          <sphereGeometry args={[0.068, 10, 8]} />
          <meshStandardMaterial color="#686158" roughness={0.94} />
        </mesh>
      </group>
    ))}

    {/* 5 Citizens Walking Peacefully Along 30m Sunlit Boulevard Lanes */}
    <ProceduralNPC lane={[[-15.0, 0, -1.95], [15.0, 0, -1.95]]} speed={0.76} seed={3584} time={time} />
    <ProceduralNPC lane={[[15.0, 0, -2.35], [-15.0, 0, -2.35]]} speed={0.70} seed={3594} isBlank time={time} />
    <ProceduralNPC lane={[[-15.0, 0, -0.92], [15.0, 0, -0.92]]} speed={0.80} seed={3504} time={time} />
    <ProceduralNPC lane={[[15.0, 0, -3.15], [-15.0, 0, -3.15]]} speed={0.68} seed={3514} time={time} />
    <ProceduralNPC pos={[1.72, 0.10, -1.62]} rotY={0.12} seed={3564} mode="sit" time={time} />

    <pointLight position={[-0.35, 2.35, -1.65]} color="#FFE2AA" intensity={1.55} distance={6.5} decay={2} />
  </group>
);
