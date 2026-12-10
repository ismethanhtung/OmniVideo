// EP35 Act III — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Hội chứng ‘kẻ mạo danh’ — Cuốn sổ nháp của bậc thầy, lời Cảm ơn bình thản & sự trung thực với chính mình"
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  mutedOfficeLook,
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
} from "../engine/ling/decor3d";

export const watchmakerMentorWorkshopLook: Look = {
  ...nostalgicDuskLook,
  fog: "#382E2A",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [2.4, 4.6, 2.8], color: "#F8CF92", intensity: 1.28, shadow: 12 },
  hemi: { sky: "#B89E88", ground: "#3A2D24", intensity: 0.68 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.38,
};

export const dawnSubwayHumanCrowdLook: Look = {
  ...mutedOfficeLook,
  fog: "#6E7988",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [3.4, 4.8, 2.6], color: "#F6D4A2", intensity: 1.32, shadow: 14 },
  hemi: { sky: "#A8B6C8", ground: "#464F5C", intensity: 0.72 },
  exposure: 0.95,
  bloom: 0.42,
  aperture: 0.36,
};

export const sunlitDraftingPinboardLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B296",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [-3.2, 5.6, 2.4], color: "#FFE0A8", intensity: 1.56, shadow: 13 },
  hemi: { sky: "#DFC8AC", ground: "#584C42", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.36,
};

export const postRainCourtyardThanksLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CEB99E",
  fogNear: 7.5,
  fogFar: 30,
  sun: { pos: [2.8, 6.2, -3.5], color: "#FFE2AD", intensity: 1.68, shadow: 15 },
  hemi: { sky: "#E4CEB2", ground: "#56606E", intensity: 0.80 },
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const bookshelfPlaqueBesideDraftsLook: Look = {
  ...nostalgicDuskLook,
  fog: "#4B3F38",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-2.6, 4.8, 2.8], color: "#FFE0A8", intensity: 1.38, shadow: 11 },
  hemi: { sky: "#C6B09A", ground: "#3F3229", intensity: 0.72 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.40,
};

export const morningBrassMirrorReleaseLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C9B498",
  fogNear: 6.8,
  fogFar: 26,
  sun: { pos: [-2.8, 5.4, 2.5], color: "#FFE3B0", intensity: 1.58, shadow: 12 },
  hemi: { sky: "#E2CCB0", ground: "#54463B", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.38,
};

/**
 * Shot 13 — Old Master Watchmaker & Woodworker Workshop (Seeing the Master's Dog-Eared Sketchbook):
 * v2.12 Anti-Clipping Certified: Low tea & drafting side-table at [0.0, 0, -1.04], width=0.84
 * (x spans [-0.42, +0.42]), depth=0.64. Hero stool at [-0.62, 0, -1.04] (hero at x=-0.60, 18cm outside!),
 * Mentor stool at [0.62, 0, -1.04] (mentor at x=+0.60, 18cm outside!). Back wall filled with ticking
 * brass pendulum clocks, hand-tool pegboard, watchmaker bench & warm amber workshop pendant.
 */
export const WatchmakerMentorOldWorkshopTeaSet: React.FC<{ time: number }> = ({ time }) => {
  const pendA = Math.sin(time * 2.4) * 0.22;
  const pendB = Math.sin(time * 2.9 + 1.1) * 0.18;

  return (
    <group>
      <Box size={[8.6, 0.16, 7.0]} pos={[0, -0.08, -1.1]} color="#47362A" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`wplank-${idx}`}
          size={[0.02, 0.01, 6.7]}
          pos={[-3.75 + idx * 0.75, 0.004, -1.1]}
          color="#33251C"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.1, 0.18]} pos={[0, 2.02, -3.35]} color="#5E5248" />
      <Box size={[0.18, 4.1, 7.0]} pos={[-3.55, 2.02, -1.1]} color="#53473E" />
      <Box size={[0.18, 4.1, 7.0]} pos={[3.55, 2.02, -1.1]} color="#50443B" />
      <RoomTrim w={8.2} d={6.7} h={4.0} backZ={-3.35} leftX={-3.55} color="#36281F" />

      {/* Back Watchmaker Bench & Pegboard of Hand Tools, Calipers & Brass Gear Wheels */}
      <group position={[-0.85, 0, -2.82]}>
        <Box size={[2.35, 0.06, 0.62]} pos={[0, 0.88, 0]} color="#644B38" />
        <Box size={[2.24, 0.82, 0.54]} pos={[0, 0.44, -0.02]} color="#4C382A" />
        {[-0.74, 0, 0.74].map((dx, dIdx) => (
          <Box key={`wbdraw-${dIdx}`} size={[0.64, 0.22, 0.03]} pos={[dx, 0.64, 0.26]} color="#5A4332" />
        ))}

        {/* Tool Pegboard on Wall above Watchmaker Bench */}
        <Box size={[2.15, 0.96, 0.04]} pos={[0, 1.66, -0.46]} color="#4A392C" />
        {[-0.78, -0.52, -0.26, 0.0, 0.26, 0.52, 0.78].map((tx, tIdx) => (
          <group key={`tool-${tIdx}`} position={[tx, 1.68, -0.42]}>
            <Cyl r={0.012} h={0.28 + (tIdx % 3) * 0.06} pos={[0, 0, 0]} color={tIdx % 2 === 0 ? "#8B939E" : "#B4945C"} />
            <Cyl r={0.022} h={0.09} pos={[0, 0.16, 0]} color="#5E382C" />
          </group>
        ))}

        {/* Brass Gear Rings & Magnifying Stand on Back Workbench */}
        <Cyl r={0.14} h={0.02} pos={[-0.64, 0.92, 0.06]} color="#B6945A" />
        <Cyl r={0.10} h={0.02} pos={[-0.36, 0.92, 0.12]} color="#9E7E4A" />
        <Cyl r={0.016} h={0.34} pos={[0.56, 1.06, 0.04]} color="#353A42" />
        <Cyl r={0.09} h={0.025} pos={[0.48, 1.22, 0.10]} rot={[0.35, 0, 0]} color="#8AA4BC" />
      </group>

      {/* Collection of 3 Antique Ticking Pendulum Clocks on Back-Right Wall */}
      {[
        { x: 1.25, y: 2.28, sw: pendA, h: 0.92 },
        { x: 2.02, y: 2.42, sw: pendB, h: 0.78 },
        { x: 2.68, y: 2.18, sw: -pendA * 0.85, h: 0.86 },
      ].map((ck, cIdx) => (
        <group key={`pclock-${cIdx}`} position={[ck.x, ck.y, -3.20]}>
          <Box size={[0.46, ck.h, 0.14]} pos={[0, 0, 0]} color="#4B3628" />
          <mesh position={[0, ck.h * 0.22, 0.076]} layers={LAYER_FX}>
            <circleGeometry args={[0.15, 20]} />
            <meshBasicMaterial color="#E6DEC8" />
          </mesh>
          <Box size={[0.014, 0.10, 0.01]} pos={[0.02, ck.h * 0.24, 0.082]} rot={[0, 0, -0.6]} color="#24201C" shadow={false} />
          <group position={[0, ck.h * 0.02, 0.075]} rotation={[0, 0, ck.sw]}>
            <Cyl r={0.006} h={0.30} pos={[0, -0.15, 0]} color="#B8965A" />
            <mesh position={[0, -0.30, 0.004]} layers={LAYER_FX}>
              <circleGeometry args={[0.048, 16]} />
              <meshBasicMaterial color="#D6B26E" />
            </mesh>
          </group>
        </group>
      ))}

      <StuffedBookshelf pos={[-2.75, 0, -2.55]} rotY={0.26} w={1.12} h={2.05} />

      {/* CENTER TEA & SKETCHBOOK SIDE-TABLE: [0, 0, -1.04], width=0.84 (x in [-0.42, +0.42]), depth=0.64 */}
      <group position={[0, 0, -1.04]}>
        <Box size={[0.84, 0.055, 0.64]} pos={[0, 0.72, 0]} color="#6A4F3B" />
        {[
          [-0.36, -0.26],
          [0.36, -0.26],
          [-0.36, 0.26],
          [0.36, 0.26],
        ].map(([lx, lz], idx) => (
          <Box key={`ttleg-${idx}`} size={[0.055, 0.72, 0.055]} pos={[lx, 0.36, lz]} color="#4B3728" />
        ))}

        {/* Left & Right Wooden Workshop Stools at x = -0.62 and x = +0.62 (no high backrest to block profiles!) */}
        {[-0.62, 0.62].map((sx, sIdx) => (
          <group key={`stool-${sIdx}`} position={[sx, 0, 0]}>
            <Cyl r={0.20} h={0.05} pos={[0, 0.45, 0]} color="#5C4433" />
            {[
              [-0.12, -0.12],
              [0.12, -0.12],
              [-0.12, 0.12],
              [0.12, 0.12],
            ].map(([lx, lz], lIdx) => (
              <Cyl key={`sleg-${sIdx}-${lIdx}`} r={0.022} h={0.45} pos={[lx, 0.225, lz]} color="#433124" />
            ))}
          </group>
        ))}

        {/* Master's Open Dog-Eared Sketchbook full of red-ink revisions + Teapot + 2 Steaming Tea Mugs */}
        <group position={[0.02, 0.755, 0.02]} rotation={[0, 0.08, 0]}>
          <Box size={[0.42, 0.024, 0.28]} pos={[0, 0, 0]} color="#E6DCC6" />
          <Box size={[0.012, 0.028, 0.28]} pos={[0, 0.002, 0]} color="#6E523E" />
          {[-0.12, -0.08, 0.08, 0.13].map((lx, lIdx) => (
            <Box
              key={`rev-${lIdx}`}
              size={[0.12, 0.005, 0.014]}
              pos={[lx, 0.015, (lIdx - 1.5) * 0.04]}
              color={lIdx % 2 === 0 ? "#9C4A3E" : "#564D44"}
              shadow={false}
            />
          ))}
        </group>
        <Cyl r={0.075} r2={0.06} h={0.12} pos={[0.0, 0.81, -0.19]} color="#7D5846" />
        <DrinkMugProp pos={[-0.28, 0.75, 0.14]} seed={3513} steam time={time} />
        <DrinkMugProp pos={[0.28, 0.75, -0.12]} seed={3533} steam time={time} />

        {/* Low Enamel Workshop Pendant Lamp casting warm intimate pool between mentor & hero */}
        <Cyl r={0.012} h={1.26} pos={[0, 2.38, 0]} color="#2B2520" />
        <Cyl r={0.25} r2={0.08} h={0.16} pos={[0, 1.72, 0]} color="#B88E56" />
        <mesh position={[0, 1.63, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.20, 18]} />
          <meshBasicMaterial color="#FFE3AE" />
        </mesh>
        <pointLight position={[0, 1.52, 0.16]} color="#FFD496" intensity={1.68} distance={5.4} decay={2} />
      </group>

      {/* Foreground Blurred Clock-Case Silhouette on Right Edge */}
      <group position={[1.98, 0, 1.62]} rotation={[0, -0.35, 0]}>
        <Box size={[0.56, 2.15, 0.36]} pos={[0, 1.07, 0]} color="#251C16" />
      </group>
    </group>
  );
};

/**
 * Shot 14 — Early-Dawn Metro Platform (Recognizing Everyone Is Quietly Improvising Adulthood):
 * Ceramic tiled station columns, overhead geometric line strip (zero text), golden sunrise pouring
 * down the entry stairwell on far right, steel waiting benches, and 6 everyday commuters
 * (2 seated tiredly, 1 standing with briefcase, 3 walking along 28m off-screen-wrapping lanes).
 */
export const SubwayPlatformTiredProfessionalsDawnSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[15.4, 0.28, 7.6]} pos={[0, -0.14, -1.2]} color="#545B66" />
    {Array.from({ length: 13 }).map((_, idx) => (
      <Box
        key={`mtile-${idx}`}
        size={[0.025, 0.01, 7.2]}
        pos={[-6.0 + idx * 1.0, 0.004, -1.2]}
        color="#3F454F"
        shadow={false}
      />
    ))}
    <Box size={[15.2, 0.018, 0.22]} pos={[0, 0.01, -3.55]} color="#B69B5B" shadow={false} />

    {/* Back Tiled Concourse Wall + Coffered Station Ceiling + Overhead Geometric Route Line */}
    <Box size={[15.4, 4.3, 0.22]} pos={[0, 2.08, -4.45]} color="#7D858F" />
    {Array.from({ length: 8 }).map((_, rIdx) => (
      <Box
        key={`wband-${rIdx}`}
        size={[15.0, 0.02, 0.03]}
        pos={[0, 0.45 + rIdx * 0.46, -4.32]}
        color="#666E78"
        shadow={false}
      />
    ))}
    <Box size={[15.4, 0.22, 7.6]} pos={[0, 4.02, -1.2]} color="#484F5A" />

    {/* Geometric Metro Line Map Strip on Back Wall (pure colored line & station dots, zero text!) */}
    <group position={[-0.65, 2.72, -4.30]}>
      <Box size={[4.2, 0.44, 0.04]} pos={[0, 0, 0]} color="#DCE0E6" />
      <mesh position={[0, 0, 0.025]} layers={LAYER_FX}>
        <planeGeometry args={[3.6, 0.05]} />
        <meshBasicMaterial color="#4E7398" />
      </mesh>
      {[-1.5, -0.75, 0, 0.75, 1.5].map((sx, sIdx) => (
        <mesh key={`stop-${sIdx}`} position={[sx, 0, 0.028]} layers={LAYER_FX}>
          <circleGeometry args={[0.055, 14]} />
          <meshBasicMaterial color={sIdx === 2 ? "#C87A4B" : "#ECEFF4"} />
        </mesh>
      ))}
    </group>

    {/* Tiled Structural Columns (kept wide at x = -2.45 and x = 2.15 so hero at x = -0.46 is 100% clear) */}
    {[-2.45, 2.15].map((cx, cIdx) => (
      <group key={`mcol-${cIdx}`} position={[cx, 0, -1.65]}>
        <Box size={[0.58, 3.98, 0.58]} pos={[0, 1.99, 0]} color="#747D88" />
        <Box size={[0.62, 0.96, 0.62]} pos={[0, 0.48, 0]} color="#4E5866" />
      </group>
    ))}

    {/* Sunlit Dawn Staircase Opening on Right Pouring Golden Morning Beams onto Platform */}
    <group position={[3.65, 0, -2.55]}>
      {Array.from({ length: 8 }).map((_, stIdx) => (
        <Box
          key={`mstair-${stIdx}`}
          size={[1.65, 0.20, 0.36]}
          pos={[stIdx * 0.22, stIdx * 0.20 + 0.10, 0]}
          color="#6A707A"
        />
      ))}
      <Cyl r={0.024} h={2.25} pos={[0.75, 1.35, 0.82]} rot={[0, 0, -0.72]} color="#8C94A0" />
      <mesh position={[-0.35, 1.95, 0.15]} rotation={[0, 0, 0.58]} layers={LAYER_FX}>
        <planeGeometry args={[1.45, 3.6]} />
        <meshBasicMaterial color="#FFE2AA" transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>

    {/* Steel Perforated Platform Bench in Mid-Background + 2 Tired Seated Professionals */}
    <group position={[0.98, 0, -1.78]}>
      <Box size={[1.68, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#525C6A" />
      <Box size={[1.68, 0.38, 0.05]} pos={[0, 0.68, -0.21]} color="#4A5360" />
      <Box size={[0.08, 0.45, 0.40]} pos={[-0.68, 0.225, 0]} color="#343B45" />
      <Box size={[0.08, 0.45, 0.40]} pos={[0.68, 0.225, 0]} color="#343B45" />
    </group>

    <ProceduralNPC pos={[0.62, 0.10, -1.74]} rotY={0.12} seed={3514} mode="sit" time={time} />
    <ProceduralNPC pos={[1.32, 0.10, -1.74]} rotY={-0.16} seed={3524} mode="sit" isBlank time={time} />
    <ProceduralNPC pos={[2.58, 0, -2.05]} rotY={-0.48} seed={3534} mode="stand" time={time} />

    {/* 3 Continuous 28m Lane Commuters Walking Calmly Through Background */}
    <ProceduralNPC lane={[[-14.0, 0, -2.55], [14.0, 0, -2.55]]} speed={0.76} seed={3544} time={time} />
    <ProceduralNPC lane={[[14.0, 0, -3.05], [-14.0, 0, -3.05]]} speed={0.68} seed={3554} isBlank time={time} />
    <ProceduralNPC lane={[[-14.0, 0, -3.35], [14.0, 0, -3.35]]} speed={0.72} seed={3564} isBlank time={time} />

    <pointLight position={[2.85, 2.95, -1.25]} color="#FFDA9E" intensity={1.75} distance={7.5} decay={2} />
    <pointLight position={[-1.45, 3.15, -0.85]} color="#DCE6F5" intensity={1.05} distance={6.5} decay={2} />
  </group>
);

/**
 * Shot 15 — Sunlit Morning Drafting Studio (Pinning Honest Rough Sketches Onto the Cork Wall):
 * Wide open morning window pouring golden sunbeams across oak planks, architect flat-file drawer cabinet,
 * canvas bin of rolled blueprints, large timber cork pinboard covered in honest study sketches.
 */
export const DraftingStudioPinningRoughSketchesSunlightSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[8.6, 0.16, 7.0]} pos={[0, -0.08, -1.1]} color="#68503D" />
    {Array.from({ length: 11 }).map((_, idx) => (
      <Box
        key={`dplank-${idx}`}
        size={[0.02, 0.01, 6.7]}
        pos={[-3.75 + idx * 0.75, 0.004, -1.1]}
        color="#4E3B2C"
        shadow={false}
      />
    ))}
    <Box size={[8.6, 4.2, 0.18]} pos={[0, 2.06, -3.25]} color="#8C7E70" />
    <Box size={[0.18, 4.2, 7.0]} pos={[-3.55, 2.06, -1.1]} color="#7D7063" />
    <Box size={[0.18, 4.2, 7.0]} pos={[3.55, 2.06, -1.1]} color="#786B5F" />
    <RoomTrim w={8.2} d={6.7} h={4.1} backZ={-3.25} leftX={-3.55} color="#4A382B" />

    {/* Sun-Flooded Daytime Studio Window on Left-Back Wall + Slanting Golden Sunbeam */}
    <DetailedCityWindow
      pos={[-1.78, 2.18, -3.08]}
      w={2.25}
      h={2.05}
      isNight={false}
      skyColor="#8FB0CE"
      curtainColor="#B8A994"
      frameColor="#DED6C8"
    />
    <mesh position={[-0.75, 1.65, -1.65]} rotation={[0.18, 0.22, -0.46]} layers={LAYER_FX}>
      <planeGeometry args={[1.65, 3.45]} />
      <meshBasicMaterial color="#FFF0C4" transparent opacity={0.14} depthWrite={false} />
    </mesh>

    {/* Large Timber-Framed Cork Pinboard on Right-Center Wall Packed with Study Sketches */}
    <group position={[0.72, 1.82, -3.10]}>
      <Box size={[2.08, 1.38, 0.06]} pos={[0, 0, 0]} color="#5A4332" />
      <mesh position={[0, 0, 0.034]} layers={LAYER_FX}>
        <planeGeometry args={[1.94, 1.24]} />
        <meshBasicMaterial color="#B68F64" />
      </mesh>
      {[
        { x: -0.66, y: 0.30, w: 0.36, h: 0.44, r: 0.05, c: "#F4EDE0" },
        { x: -0.22, y: 0.28, w: 0.40, h: 0.34, r: -0.06, c: "#ECE2CE" },
        { x: 0.24, y: 0.32, w: 0.34, h: 0.42, r: 0.04, c: "#F6F0E4" },
        { x: 0.66, y: 0.24, w: 0.36, h: 0.38, r: -0.05, c: "#E8DEC8" },
        { x: -0.58, y: -0.24, w: 0.42, h: 0.34, r: -0.04, c: "#EFE7D6" },
        { x: -0.08, y: -0.22, w: 0.38, h: 0.40, r: 0.07, c: "#F7F1E5" },
        { x: 0.38, y: -0.26, w: 0.34, h: 0.36, r: -0.03, c: "#EAE0CC" },
      ].map((sk, idx) => (
        <group key={`sketch-${idx}`} position={[sk.x, sk.y, 0.038 + idx * 0.001]} rotation={[0, 0, sk.r]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[sk.w, sk.h]} />
            <meshBasicMaterial color={sk.c} />
          </mesh>
          <mesh position={[0, sk.h * 0.40, 0.002]} layers={LAYER_FX}>
            <circleGeometry args={[0.018, 10]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#B85244" : "#4E7292"} />
          </mesh>
          <mesh position={[0, -0.02, 0.002]} layers={LAYER_FX}>
            <planeGeometry args={[sk.w * 0.65, sk.h * 0.42]} />
            <meshBasicMaterial color="#6A625A" transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
    </group>

    {/* 5-Drawer Architectural Flat-File Blueprint Chest & Rolled Drawing Bin on Left */}
    <group position={[-2.18, 0, -2.35]} rotation={[0, 0.18, 0]}>
      <Box size={[1.28, 0.96, 0.78]} pos={[0, 0.48, 0]} color="#5C4635" />
      {[0.18, 0.36, 0.54, 0.72, 0.88].map((dy, dIdx) => (
        <group key={`flat-${dIdx}`} position={[0, dy, 0.40]}>
          <Box size={[1.18, 0.14, 0.025]} pos={[0, 0, 0]} color="#6B523E" />
          <Box size={[0.14, 0.03, 0.02]} pos={[-0.32, 0, 0.02]} color="#B6965E" />
          <Box size={[0.14, 0.03, 0.02]} pos={[0.32, 0, 0.02]} color="#B6965E" />
        </group>
      ))}
      <DrinkMugProp pos={[0.38, 0.96, 0.12]} seed={3515} steam time={time} />
    </group>

    {/* Cylindrical Canvas Bin Holding Rolled Blueprints on Right */}
    <group position={[2.22, 0, -2.28]}>
      <Cyl r={0.22} r2={0.19} h={0.56} pos={[0, 0.28, 0]} color="#8C8272" />
      {[
        [-0.06, 0.10, -0.08],
        [0.07, -0.08, 0.12],
        [0.02, 0.04, 0.05],
        [-0.08, -0.06, 0.10],
      ].map(([rx, rz, tilt], rIdx) => (
        <Cyl key={`roll-${rIdx}`} r={0.036} h={0.86} pos={[rx, 0.52, rz]} rot={[tilt, 0, -tilt]} color="#EFE7D6" />
      ))}
    </group>

    <StuffedBookshelf pos={[2.75, 0, -1.45]} rotY={-Math.PI / 2 + 0.15} w={1.14} h={2.06} />
    <pointLight position={[-0.85, 2.65, -1.25]} color="#FFE3AE" intensity={1.55} distance={6.5} decay={2} />
  </group>
);

/**
 * Shot 16 — Post-Rain Sunlit Brick Courtyard Steps (Saying a Calm "Thank You" Instead of Deflecting Praise):
 * Damp brick courtyard after rain, 2 PainterlyTrees in golden sunlight, UrbanApartmentFacade at y=3.8,
 * OverheadWires, parked vintage bicycle by wrought-iron fence, drying puddle shimmer, 3 background walkers,
 * and wide stone entrance steps where hero & colleague share coffee cleanly in warm daylight.
 */
export const RainClearedCourtyardStepsTwoColleaguesCoffeeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <mesh position={[0, 4.4, -18.0]} layers={LAYER_FX}>
      <planeGeometry args={[68, 24]} />
      <meshBasicMaterial color="#B8CBE0" />
    </mesh>

    <UrbanApartmentFacade pos={[-3.6, 3.8, -8.8]} width={9.2} height={7.6} seed={3516} isNight={false} floors={3} cols={4} />
    <UrbanApartmentFacade pos={[4.8, 3.8, -9.2]} width={9.0} height={7.6} seed={3536} isNight={false} floors={3} cols={4} />
    <OverheadWires y={4.7} spanX={14.0} zPositions={[-3.8, -6.5]} sag={0.38} />

    {/* Damp Sun-Warmed Courtyard Stone & Brick Pavement + Wide Low Stone Terrace Step */}
    <Box size={[15.6, 0.24, 9.6]} pos={[0, -0.12, -2.4]} color="#6E6A64" />
    <Box size={[4.8, 0.14, 1.95]} pos={[0.15, 0.07, -1.12]} color="#8C8378" />
    <Box size={[5.1, 0.08, 0.32]} pos={[0.15, 0.04, -0.05]} color="#7D756B" />

    {/* Cultural Studio Brick Entry Pillows & Glass Transom Behind Terrace Step */}
    <group position={[0.15, 0.14, -2.18]}>
      <Box size={[4.6, 3.45, 0.28]} pos={[0, 1.72, 0]} color="#8A5A4C" />
      <Box size={[1.85, 2.55, 0.12]} pos={[0, 1.28, 0.12]} color="#3F4B58" />
      <mesh position={[0, 1.28, 0.19]} layers={LAYER_FX}>
        <planeGeometry args={[1.64, 2.34]} />
        <meshBasicMaterial color="#D8C29C" transparent opacity={0.48} />
      </mesh>
      <Box size={[2.25, 0.14, 0.42]} pos={[0, 2.64, 0.18]} color="#6E655C" />
    </group>

    {/* Painterly Watercolor Trees + Unlit Daytime Streetlamp + Park Bench + Parked Bicycle */}
    <PainterlyTree pos={[-3.45, 0, -2.75]} seed={3516} mood="sunny" scale={1.12} time={time} />
    <PainterlyTree pos={[3.75, 0, -3.15]} seed={3526} mood="sunny" scale={1.06} time={time} />
    <StreetLampProp pos={[-2.65, 0, -1.45]} rotY={0.35} height={4.3} lit={false} />
    <ParkBenchProp pos={[3.05, 0, -1.85]} rotY={-0.42} seed={3516} />

    {/* Simple Vintage Bicycle leaning near left wrought-iron post */}
    <group position={[-2.05, 0, -1.72]} rotation={[0, 0.36, 0.08]}>
      <Cyl r={0.28} h={0.03} pos={[-0.38, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2F353E" />
      <Cyl r={0.28} h={0.03} pos={[0.38, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2F353E" />
      <Cyl r={0.016} h={0.78} pos={[0, 0.46, 0]} rot={[0, 0, Math.PI / 2 - 0.18]} color="#526B7A" />
      <Cyl r={0.016} h={0.48} pos={[-0.26, 0.52, 0]} rot={[0, 0, -0.25]} color="#526B7A" />
      <Cyl r={0.016} h={0.54} pos={[0.28, 0.56, 0]} rot={[0, 0, 0.22]} color="#526B7A" />
      <Box size={[0.18, 0.04, 0.10]} pos={[-0.28, 0.76, 0]} color="#4B3628" />
    </group>

    {/* Drying Post-Rain Sunlit Sky Puddle on Forecourt Stones */}
    <mesh position={[-0.95, 0.008, 0.48]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.32, 0.58, 1]} layers={LAYER_FX}>
      <circleGeometry args={[0.58, 22]} />
      <meshBasicMaterial color="#B8D0E8" transparent opacity={0.32} />
    </mesh>

    {/* 3 Background Pedestrians Strolling Along 28m Courtyard Sidewalk Lane */}
    <ProceduralNPC lane={[[-14.0, 0, -4.6], [14.0, 0, -4.6]]} speed={0.74} seed={3576} time={time} />
    <ProceduralNPC lane={[[14.0, 0, -5.2], [-14.0, 0, -5.2]]} speed={0.68} seed={3586} isBlank time={time} />
    <ProceduralNPC lane={[[-14.0, 0, -5.8], [14.0, 0, -5.8]]} speed={0.78} seed={3596} time={time} />
  </group>
);

/**
 * Shot 17 — Placing the Award Plaque Gently Beside Frayed Year-One Notebooks on the Home Credenza:
 * Warm afternoon window gobo across plaster wall, oak credenza holding 5 worn clothbound notebooks
 * with ribbon markers right next to the brass-and-walnut award plaque (no pedestal, no hiding),
 * StuffedBookshelf on left, foreground out-of-focus brass floor-lamp shade on right.
 */
export const QuietBookshelfPlacingPlaqueBesideOldNotebooksSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[7.8, 0.16, 6.6]} pos={[0, -0.08, -1.1]} color="#4E3B2E" />
    {Array.from({ length: 10 }).map((_, idx) => (
      <Box
        key={`cplank-${idx}`}
        size={[0.02, 0.01, 6.3]}
        pos={[-3.35 + idx * 0.74, 0.004, -1.1]}
        color="#392A20"
        shadow={false}
      />
    ))}
    <Box size={[7.8, 4.1, 0.18]} pos={[0, 2.02, -3.05]} color="#7D7165" />
    <Box size={[0.18, 4.1, 6.6]} pos={[-3.25, 2.02, -1.1]} color="#6E6358" />
    <Box size={[0.18, 4.1, 6.6]} pos={[3.35, 2.02, -1.1]} color="#6A5F54" />
    <RoomTrim w={7.4} d={6.3} h={4.0} backZ={-3.05} leftX={-3.25} color="#3B2C22" />

    {/* Diagonal Warm Window Light Gobo Slicing Plaster Back Wall */}
    <mesh position={[0.45, 2.18, -2.93]} rotation={[0, 0, -0.18]} layers={LAYER_FX}>
      <planeGeometry args={[1.95, 1.38]} />
      <meshBasicMaterial color="#FFE5B2" transparent opacity={0.22} />
    </mesh>

    <StuffedBookshelf pos={[-1.98, 0, -2.56]} rotY={0.14} w={1.22} h={2.12} />

    {/* Warm Oak Credenza Sideboard at [0.32, 0, -2.22] (front face = -1.96; hero stands clear at z = -1.12!) */}
    <group position={[0.32, 0, -2.22]}>
      <Box size={[2.18, 0.78, 0.48]} pos={[0, 0.46, 0]} color="#5E4635" />
      <Box size={[2.24, 0.05, 0.52]} pos={[0, 0.87, 0]} color="#6E533F" />
      {[-0.96, 0.96].map((lx, lIdx) => (
        <React.Fragment key={`cleg-${lIdx}`}>
          <Cyl r={0.028} h={0.14} pos={[lx, 0.07, -0.18]} color="#423125" />
          <Cyl r={0.028} h={0.14} pos={[lx, 0.07, 0.18]} color="#423125" />
        </React.Fragment>
      ))}
      {[-0.68, 0, 0.68].map((dx, dIdx) => (
        <group key={`cdoor-${dIdx}`} position={[dx, 0.46, 0.25]}>
          <Box size={[0.66, 0.66, 0.025]} pos={[0, 0, 0]} color="#694F3C" />
          <Cyl r={0.015} h={0.10} pos={[0.24, 0.04, 0.02]} color="#B89860" />
        </group>
      ))}

      {/* Stack of 5 Frayed Clothbound Year-One Notebooks with Ribbon Bookmarks */}
      <group position={[-0.36, 0.90, 0.02]}>
        {[0, 1, 2, 3, 4].map((nIdx) => (
          <Box
            key={`nb-${nIdx}`}
            size={[0.28, 0.038, 0.21]}
            pos={[((nIdx % 2) - 0.5) * 0.018, nIdx * 0.04 + 0.02, 0]}
            rot={[0, ((nIdx % 3) - 1) * 0.07, 0]}
            color={nIdx % 2 === 0 ? "#4E6378" : "#7C584A"}
          />
        ))}
        <Box size={[0.018, 0.12, 0.006]} pos={[0.10, 0.10, 0.11]} rot={[0.2, 0, 0.12]} color="#A84C42" shadow={false} />
      </group>

      {/* The Walnut & Brass Award Plaque Resting Quietly Right Beside the Old Notebooks */}
      <group position={[0.14, 0.90, -0.02]} rotation={[-0.24, -0.16, 0]}>
        <Box size={[0.30, 0.24, 0.028]} pos={[0, 0.12, 0]} color="#4A3223" />
        <Box size={[0.23, 0.17, 0.01]} pos={[0, 0.12, 0.018]} color="#D2AE6C" />
      </group>

      {/* Ceramic Fountain-Pen Tray & Steaming Tea Mug */}
      <Box size={[0.22, 0.02, 0.09]} pos={[0.56, 0.905, 0.08]} rot={[0, -0.12, 0]} color="#CFC6B6" />
      <Cyl r={0.007} h={0.15} pos={[0.56, 0.92, 0.08]} rot={[0, -0.12, Math.PI / 2]} color="#2B303A" />
      <DrinkMugProp pos={[0.82, 0.895, 0.04]} seed={3517} steam time={time} />
    </group>

    {/* Framed Minimalist Landscape Above Credenza */}
    <group position={[0.32, 2.24, -2.92]}>
      <Box size={[1.18, 0.78, 0.04]} pos={[0, 0, 0]} color="#4D3A2B" />
      <mesh position={[0, 0, 0.025]} layers={LAYER_FX}>
        <planeGeometry args={[1.04, 0.64]} />
        <meshBasicMaterial color="#DED5C3" />
      </mesh>
      <mesh position={[0, -0.10, 0.028]} layers={LAYER_FX}>
        <planeGeometry args={[1.04, 0.26]} />
        <meshBasicMaterial color="#7C8E84" />
      </mesh>
    </group>

    <pointLight position={[-0.65, 2.45, -0.95]} color="#FFE0AA" intensity={1.52} distance={6.0} decay={2} />

    {/* Foreground Out-of-Focus Brass Floor Lamp on Right */}
    <group position={[1.88, 0, 1.58]}>
      <Cyl r={0.022} h={1.65} pos={[0, 0.82, 0]} color="#7D6642" />
      <Cyl r={0.22} r2={0.30} h={0.28} pos={[0, 1.66, 0]} color="#C8B696" />
    </group>
  </group>
);

/**
 * Shot 18 — Morning Callback to Shot 01's Brass-Framed Mirror (Daylight, Open Window, Unbuttoned Ease):
 * The same brass-trimmed mirror corner transformed by golden morning air: tall window wide open on left
 * revealing bright sky (args={[68, 24]}), artificial vanity bulbs turned OFF, formal blazer & tie hung
 * peacefully on wooden stand, dust motes glowing in natural sunbeams while hero stands calmly before mirror.
 */
export const MorningBrassMirrorUnbuttoningCollarCalmSet: React.FC<{ time: number }> = ({ time }) => {
  const moteFloat = Math.sin(time * 1.4) * 0.04;

  return (
    <group>
      <mesh position={[-4.5, 3.4, -14.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C8DAEC" />
      </mesh>

      <Box size={[8.4, 0.16, 7.0]} pos={[0, -0.08, -1.0]} color="#664E3C" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`mplank-${idx}`}
          size={[0.02, 0.01, 6.7]}
          pos={[-3.75 + idx * 0.75, 0.004, -1.0]}
          color="#4D3A2C"
          shadow={false}
        />
      ))}
      <Box size={[8.4, 4.2, 0.18]} pos={[0, 2.06, -3.15]} color="#84786B" />
      <Box size={[0.18, 4.2, 7.0]} pos={[3.55, 2.06, -1.0]} color="#776B5F" />
      <RoomTrim w={8.0} d={6.7} h={4.1} backZ={-3.15} color="#4B392C" />

      {/* Sunlit Open Casement Window on Left Pouring Natural Morning Beams Across the Mirror */}
      <DetailedCityWindow
        pos={[-2.15, 2.16, -2.96]}
        w={2.05}
        h={2.02}
        isNight={false}
        skyColor="#9BBCD8"
        curtainColor="#C8BA9E"
        frameColor="#E6DFD2"
      />
      <mesh position={[-0.78, 1.72, -1.55]} rotation={[0.14, 0.24, -0.52]} layers={LAYER_FX}>
        <planeGeometry args={[1.55, 3.35]} />
        <meshBasicMaterial color="#FFF2C8" transparent opacity={0.15} depthWrite={false} />
      </mesh>
      {[
        [-0.95, 1.65, -1.35],
        [-0.45, 1.42, -1.18],
        [-0.12, 1.84, -1.48],
        [0.24, 1.52, -1.25],
      ].map(([mx, my, mz], mIdx) => (
        <mesh key={`mote-${mIdx}`} position={[mx, my + moteFloat * (mIdx % 2 === 0 ? 1 : -1), mz]} layers={LAYER_FX}>
          <circleGeometry args={[0.018, 10]} />
          <meshBasicMaterial color="#FFF7DC" transparent opacity={0.58} />
        </mesh>
      ))}

      {/* The Brass-Framed Dressing Mirror Console in Daylight (Vanity Bulbs OFF, Bright Morning Reflection!) */}
      <group position={[0.42, 0, -2.42]} rotation={[0, -0.16, 0]}>
        <Box size={[1.96, 0.06, 0.50]} pos={[0, 0.80, 0]} color="#684F3C" />
        {[
          [-0.88, -0.19],
          [0.88, -0.19],
          [-0.88, 0.19],
          [0.88, 0.19],
        ].map(([lx, lz], idx) => (
          <Box key={`dmleg-${idx}`} size={[0.06, 0.80, 0.06]} pos={[lx, 0.40, lz]} color="#4D3A2B" />
        ))}
        <group position={[0, 1.68, -0.14]}>
          <Box size={[1.48, 1.62, 0.07]} pos={[0, 0, 0]} color="#BE9A5E" />
          <mesh position={[0, 0, 0.042]} layers={LAYER_FX}>
            <planeGeometry args={[1.28, 1.42]} />
            <meshBasicMaterial color="#9EB6CE" />
          </mesh>
          <mesh position={[-0.22, 0.06, 0.046]} rotation={[0, 0, -0.24]} layers={LAYER_FX}>
            <planeGeometry args={[0.28, 1.26]} />
            <meshBasicMaterial color="#EEF5FC" transparent opacity={0.34} />
          </mesh>
          {[-0.56, -0.28, 0, 0.28, 0.56].map((bx, bIdx) => (
            <mesh key={`off-bulb-${bIdx}`} position={[bx, 0.75, 0.055]} layers={LAYER_FX}>
              <sphereGeometry args={[0.036, 10, 8]} />
              <meshBasicMaterial color="#D8D2C6" transparent opacity={0.65} />
            </mesh>
          ))}
        </group>
        <DrinkMugProp pos={[-0.58, 0.83, 0.08]} seed={3518} steam time={time} />
      </group>

      {/* Wooden Valet Stand on Right Holding the Formal Blazer & Loosened Tie Neatly */}
      <group position={[2.12, 0, -1.78]} rotation={[0, -0.36, 0]}>
        <Cyl r={0.20} h={0.04} pos={[0, 0.02, 0]} color="#4B382A" />
        <Cyl r={0.024} h={1.48} pos={[0, 0.76, 0]} color="#5C4534" />
        <Box size={[0.46, 0.06, 0.06]} pos={[0, 1.46, 0]} color="#6E533E" />
        <Box size={[0.48, 0.76, 0.20]} pos={[0, 1.08, 0.02]} color="#35404F" />
        <Box size={[0.06, 0.54, 0.02]} pos={[0.14, 1.14, 0.14]} rot={[0, 0, 0.08]} color="#8E4C42" />
      </group>

      {/* Slatted Bench tucked neatly to far left */}
      <group position={[-1.92, 0, -1.75]} rotation={[0, 0.24, 0]}>
        <Box size={[1.18, 0.05, 0.40]} pos={[0, 0.45, 0]} color="#6B513D" />
        <Box size={[0.06, 0.45, 0.36]} pos={[-0.48, 0.225, 0]} color="#473528" />
        <Box size={[0.06, 0.45, 0.36]} pos={[0.48, 0.225, 0]} color="#473528" />
      </group>

      <pointLight position={[-1.15, 2.55, -1.15]} color="#FFE4B2" intensity={1.55} distance={6.4} decay={2} />
    </group>
  );
};
