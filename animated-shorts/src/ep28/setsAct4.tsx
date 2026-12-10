// EP28 Act IV Sets (Shots 19, 20, 21, 22, 23, 24) — Still Core, Grounded Climb & Quiet Fulfillment
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, museum-grade lighting & bokeh!
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";
import {
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroLanternPeaceLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3A3644",
  exposure: 0.96,
  focus: 1.48,
  aperture: 0.46,
  bloom: 0.54,
};

export const dawnNotebookDeskLook: Look = {
  ...melancholyAlleyLook,
  fog: "#9E8D7A",
  sun: { pos: [2.6, 4.4, 2.2], color: "#FFE0AA", intensity: 1.48, shadow: 12 },
  hemi: { sky: "#D8C2A6", ground: "#584D46", intensity: 0.78 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.34,
};

export const autumnRidgeClimbLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C6A884",
  fogNear: 8,
  fogFar: 34,
  exposure: 0.97,
  bloom: 0.52,
  aperture: 0.34,
};

export const hilltopCityRiverLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#242E44",
  fogNear: 8,
  fogFar: 34,
  exposure: 0.95,
  bloom: 0.58,
};

export const woodshopCraneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#5A5362",
  fogNear: 7,
  fogFar: 34,
  exposure: 0.96,
  bloom: 0.56,
};

export const studioWindowFinaleLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#192234",
  fogNear: 7,
  fogFar: 32,
  exposure: 0.95,
  bloom: 0.54,
};

/** Shot 19 — Intimate Macro Close-Up Framed by Soft Warm Dusk Bokeh & Timber Bookshelves */
export const MacroPeacefulBreathLanternSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[12, 0.12, 10]} pos={[0, -0.06, -2]} color="#2F2A28" />
    <Box size={[12, 6, 0.2]} pos={[0, 2.8, -5.2]} color="#343846" />
    <StuffedBookshelf pos={[-2.25, 0, -3.4]} w={1.55} h={2.35} />
    <PainterlyTree pos={[2.45, 0, -4.1]} seed={2819} mood="dusk" scale={1.15} time={time} />

    {/* Soft out-of-focus warm dusk bokeh lantern orbs behind hero (`LAYER_FX`) */}
    {[
      [-1.15, 1.75, -2.8, 0.16, "#F5C67A"],
      [-0.55, 1.98, -3.3, 0.22, "#FFD898"],
      [0.68, 1.82, -2.9, 0.18, "#F2B86C"],
      [1.25, 1.52, -2.6, 0.14, "#E6A868"],
      [0.18, 2.15, -3.5, 0.20, "#9BB4D8"],
    ].map(([bx, by, bz, br, col], i) => (
      <mesh
        key={i}
        position={[
          Number(bx) + Math.sin(time * 0.8 + i) * 0.03,
          Number(by) + Math.cos(time * 0.7 + i) * 0.02,
          Number(bz),
        ]}
        layers={LAYER_FX}
      >
        <circleGeometry args={[Number(br), 18]} />
        <meshBasicMaterial color={String(col)} transparent opacity={0.38} />
      </mesh>
    ))}
    {/* Gentle warm rim light from side (safe distance so face ink stays crisp!) */}
    <pointLight position={[1.35, 1.65, 0.85]} color="#FFD292" intensity={0.42} distance={3.5} />
  </group>
);

/** Shot 20 — Spacious Dawn Study Desk With Golden Sunbeam, Leather Notebook & Brass Compass */
export const NotebookCrossOutChecklistDeskSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[8.2, 0.12, 6.4]} pos={[0, -0.06, -1.2]} color="#5A4535" />
    <Box size={[8.2, 4.3, 0.16]} pos={[0, 2.1, -3.0]} color="#7D7266" />
    <Box size={[0.16, 4.3, 6.4]} pos={[-3.4, 2.1, -1.2]} color="#6E6358" />
    <RoomTrim w={8.0} d={6.2} h={4.2} backZ={-3.0} leftX={-3.4} color="#4F3C2E" />

    {/* Bright dawn window with gently swaying curtain + diagonal golden sunbeam on LAYER_FX */}
    <DetailedCityWindow
      pos={[1.05, 2.18, -2.82]}
      w={2.35}
      h={1.95}
      isNight={false}
      skyColor="#D9BA94"
      curtainColor="#B8AD9C"
    />
    <mesh position={[0.35, 1.55, -1.55]} rotation={[0, 0, 0.48]} layers={LAYER_FX}>
      <planeGeometry args={[1.45, 3.4]} />
      <meshBasicMaterial color="#FFE2AC" transparent opacity={0.16 + Math.sin(time * 1.2) * 0.02} />
    </mesh>

    <StuffedBookshelf pos={[-3.05, 0, -1.45]} rotY={Math.PI / 2} w={1.45} h={2.15} />

    {/* Clean spacious walnut desk (compact d=0.68 at z=-1.12 -> minZ=-1.46; hero at z=-1.62 = 16cm clear!) + 4-legged chair */}
    <group position={[-0.35, 0, -1.12]}>
      <Box size={[1.75, 0.07, 0.68]} pos={[0, 0.74, 0]} color="#6C523E" />
      <Box size={[0.08, 0.72, 0.62]} pos={[-0.78, 0.36, 0]} color="#4F3B2C" />
      <Box size={[0.08, 0.72, 0.62]} pos={[0.78, 0.36, 0]} color="#4F3B2C" />
      <Box size={[0.48, 0.06, 0.44]} pos={[0, 0.44, -0.52]} color="#564131" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.19, 0.21, -0.69]} color="#3F2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[0.19, 0.21, -0.69]} color="#3F2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[-0.19, 0.21, -0.35]} color="#3F2F23" />
      <Box size={[0.05, 0.42, 0.05]} pos={[0.19, 0.21, -0.35]} color="#3F2F23" />
      {/* Single leather-bound notebook, fountain pen, brass compass & steaming morning mug */}
      <Box size={[0.38, 0.04, 0.26]} pos={[0.04, 0.79, 0.04]} rot={[0, 0.08, 0]} color="#EAE1CE" />
      <Cyl r={0.012} h={0.22} pos={[0.28, 0.79, 0.06]} rot={[Math.PI / 2, 0, 0.35]} color="#2B303A" />
      <Cyl r={0.065} h={0.028} pos={[-0.34, 0.79, 0.08]} color="#B89458" />
      <DrinkMugProp pos={[0.52, 0.78, -0.10]} seed={20} steam time={time} />
    </group>
  </group>
);

/** Shot 21 — Painterly Golden-Autumn Hillside Trail With Layered Trees, Stone Milepost & Drifting Leaves */
export const AutumnRidgePathSteadyClimbSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Gentle grassy hillside + stone-edged footpath */}
    <Box size={[28, 0.22, 18]} pos={[0, -0.11, -4]} color="#5C5344" />
    <Box size={[28, 0.08, 2.2]} pos={[0, 0.02, -0.85]} color="#8C8070" />
    {/* Distant layered misty valley ridges */}
    <Box size={[24, 2.4, 3.2]} pos={[-2, 0.85, -13.5]} rot={[0, 0.08, 0.04]} color="#6E6D78" />
    <Box size={[22, 3.1, 3.4]} pos={[4, 1.15, -16.2]} rot={[0, -0.1, -0.03]} color="#5D6070" />

    {/* Low dry-stone garden wall & weathered stone milepost */}
    {Array.from({ length: 12 }).map((_, i) => (
      <Box
        key={i}
        size={[0.85, 0.42 + (i % 2) * 0.08, 0.34]}
        pos={[-5.2 + i * 0.95, 0.21, -2.25]}
        color={i % 2 === 0 ? "#6E675F" : "#7D756B"}
      />
    ))}
    <Box size={[0.24, 0.78, 0.20]} pos={[2.35, 0.39, -1.95]} rot={[0, -0.18, 0.03]} color="#9C9182" />

    {/* 4 Rich Layered Watercolor Autumn Trees */}
    <PainterlyTree pos={[-3.85, 0, -3.45]} seed={2821} mood="autumn" scale={1.22} time={time} />
    <PainterlyTree pos={[-0.65, 0, -4.25]} seed={2822} mood="autumn" scale={1.32} time={time} />
    <PainterlyTree pos={[2.75, 0, -3.65]} seed={2823} mood="autumn" scale={1.18} time={time} />
    <PainterlyTree pos={[5.45, 0, -4.85]} seed={2824} mood="dusk" scale={1.12} time={time} />

    {/* Drifting golden autumn leaves across the frame (`LAYER_FX`) */}
    {Array.from({ length: 14 }).map((_, i) => {
      const lx = ((i * 1.7 - time * 0.65) % 12 + 12) % 12 - 6;
      const ly = 2.8 - ((time * 0.45 + i * 0.23) % 2.4);
      return (
        <mesh
          key={i}
          position={[lx, ly, -0.4 - (i % 3) * 0.9]}
          rotation={[0, 0, time * 1.5 + i]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[0.09, 0.05]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#DF9E52" : "#C86B46"} />
        </mesh>
      );
    })}
  </group>
);

/** Shot 22 — Quiet Hilltop Cedar Bench Overlooking the Distant City Turned Into a Gentle River of Lights */
export const HilltopCedarBenchCityRiverLightsSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Hilltop grassy plateau + timber safety rail */}
    <Box size={[18, 0.45, 8.5]} pos={[0, -0.22, -0.5]} color="#353D3B" />
    <Box size={[14, 0.07, 0.08]} pos={[0, 0.78, -3.25]} color="#4E3D30" />
    {[-5.4, -2.7, 0, 2.7, 5.4].map((px, i) => (
      <Box key={i} size={[0.10, 0.82, 0.10]} pos={[px, 0.41, -3.25]} color="#4E3D30" />
    ))}

    {/* Weathered cedar bench with backrest at -Z so hero sits cleanly in front of backrest! */}
    <ParkBenchProp pos={[-0.85, 0, -1.25]} rotY={0.35} seed={22} />
    <StreetLampProp pos={[1.95, 0, -1.65]} height={3.35} lit />
    <PainterlyTree pos={[-2.95, 0, -2.35]} seed={2825} mood="night" scale={1.2} time={time} />

    {/* Far Valley Horizon Beyond Railing: Twinkling city skyline & serene curved river of golden lights! */}
    {Array.from({ length: 14 }).map((_, i) => (
      <Box
        key={`tw-${i}`}
        size={[0.85 + (i % 3) * 0.32, 1.6 + (i % 4) * 0.75, 0.85]}
        pos={[-7.5 + i * 1.25, 0.45, -13.5 - (i % 2) * 1.5]}
        color="#232E44"
      />
    ))}
    {/* Flowing S-curve of 32 soft glowing city-river lights clearly visible across the valley horizon */}
    {Array.from({ length: 32 }).map((_, i) => {
      const u = ((i / 32 + time * 0.025) % 1);
      const rx = -7.2 + u * 15.0;
      const ry = 0.28 + Math.sin(u * Math.PI * 2) * 0.35 + (i % 2) * 0.12;
      const rz = -9.2 - Math.cos(u * Math.PI * 1.5) * 2.2;
      return (
        <mesh key={`lt-${i}`} position={[rx, ry, rz]} layers={LAYER_FX}>
          <circleGeometry args={[0.11 + (i % 3) * 0.04, 12]} />
          <meshBasicMaterial
            color={i % 4 === 0 ? "#E4785E" : "#F6CC82"}
            transparent
            opacity={0.72}
          />
        </mesh>
      );
    })}
  </group>
);

/** Shot 23 — Sweeping Crane-Up From Warm Woodshop Veranda Evening Tea Above Alley Rooftops */
export const CraneUpWoodshopAlleyLanternSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[28, 0.14, 26]} pos={[0, -0.07, -6]} color="#343844" />
    <UrbanApartmentFacade pos={[-5.4, 3.9, -9.8]} width={10.5} height={8.0} seed={2826} isNight floors={4} cols={4} />
    <UrbanApartmentFacade pos={[5.4, 4.1, -10.4]} width={10.5} height={8.4} seed={2827} isNight floors={4} cols={4} />
    <OverheadWires y={4.8} spanX={15} zPositions={[-3.2, -6.5, -9.2]} sag={0.44} />
    <PainterlyTree pos={[3.85, 0, -5.65]} seed={2828} mood="night" scale={1.18} time={time} />

    {/* Warm Wooden Corner Workshop Veranda where hero enjoys evening tea */}
    <group position={[-0.55, 0, -2.35]}>
      <Box size={[3.5, 0.22, 2.4]} pos={[0, 0.11, 0]} color="#5C4534" />
      <Box size={[0.14, 2.75, 0.14]} pos={[-1.58, 1.48, 1.05]} color="#463326" />
      <Box size={[0.14, 2.75, 0.14]} pos={[1.58, 1.48, 1.05]} color="#463326" />
      <Box size={[3.85, 0.20, 2.75]} pos={[0, 2.82, 0.05]} rot={[0.10, 0, 0]} color="#352D29" />
      <Box size={[3.5, 2.65, 0.14]} pos={[0, 1.52, -1.12]} color="#4B392B" />
      {/* Warm glowing workshop window behind veranda */}
      <mesh position={[0.35, 1.62, -1.03]} layers={LAYER_FX}>
        <planeGeometry args={[1.45, 1.15]} />
        <meshBasicMaterial color="#F3BF72" transparent opacity={0.82} />
      </mesh>
      {/* Offset open-leg wooden tea table + steaming ceramic teapot + carved wooden boat */}
      <Box size={[0.76, 0.06, 0.48]} pos={[0.54, 0.59, 0.25]} color="#6C513D" />
      <Box size={[0.05, 0.35, 0.42]} pos={[0.20, 0.39, 0.25]} color="#553F2F" />
      <Box size={[0.05, 0.35, 0.42]} pos={[0.88, 0.39, 0.25]} color="#553F2F" />
      <DrinkMugProp pos={[0.36, 0.63, 0.25]} seed={23} steam time={time} />
      <Box size={[0.26, 0.08, 0.10]} pos={[0.68, 0.66, 0.26]} rot={[0, -0.25, 0]} color="#D6AC78" />
      {/* Open 4-legged stool for hero (deck top = 0.22 -> seat top = 0.66 -> hero pos[1]=0.32, zero shin clipping!) */}
      <Box size={[0.48, 0.05, 0.42]} pos={[-0.35, 0.65, 0.25]} color="#553F2F" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.54, 0.42, 0.08]} color="#423124" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.16, 0.42, 0.08]} color="#423124" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.54, 0.42, 0.42]} color="#423124" />
      <Box size={[0.05, 0.41, 0.05]} pos={[-0.16, 0.42, 0.42]} color="#423124" />
      {/* Hanging amber lantern */}
      <Cyl r={0.16} h={0.32} pos={[1.18, 2.28, 0.85]} color="#F5C476" />
      <pointLight position={[0.65, 2.05, 0.65]} color="#F6C67A" intensity={0.88} distance={5.8} />
    </group>
  </group>
);

/** Shot 24 — Pure-Visual Closing Shot: One Steady Warm Studio Window Amidst Vast Dark Restless Facade */
export const LoneWarmStudioWindowStarryFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Deep midnight sky stars on LAYER_FX above apartment roofline */}
    {Array.from({ length: 18 }).map((_, i) => (
      <mesh
        key={i}
        position={[-6.5 + i * 0.76, 5.15 + ((i * 7) % 5) * 0.28, -6.2]}
        layers={LAYER_FX}
      >
        <circleGeometry args={[0.028 + (i % 2) * 0.014, 8]} />
        <meshBasicMaterial color="#EFECE2" transparent opacity={0.55 + Math.sin(time * 1.8 + i) * 0.2} />
      </mesh>
    ))}

    {/* Massive dark apartment elevation wall with unlit/flickering cold blue windows around ONE warm recessed studio! */}
    <Box size={[14, 2.1, 0.35]} pos={[0, 0.85, -3.5]} color="#1D2432" />
    <Box size={[14, 2.2, 0.35]} pos={[0, 4.35, -3.5]} color="#1D2432" />
    <Box size={[5.4, 1.5, 0.35]} pos={[-4.3, 2.60, -3.5]} color="#1D2432" />
    <Box size={[5.4, 1.5, 0.35]} pos={[4.3, 2.60, -3.5]} color="#1D2432" />
    {/* Roof cornice */}
    <Box size={[14.4, 0.22, 0.55]} pos={[0, 5.45, -3.42]} color="#151B26" />

    {/* Surrounding dark / cold-cobalt neighbor windows */}
    {[-4.6, -2.7, 2.7, 4.6].map((wx, cIdx) =>
      [0.95, 4.15].map((wy, rIdx) => {
        const coldFlicker = (cIdx + rIdx) % 2 === 0;
        return (
          <group key={`${cIdx}-${rIdx}`} position={[wx, wy, -3.31]}>
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[1.18, 0.96]} />
              <meshBasicMaterial
                color={coldFlicker ? "#3B5274" : "#121722"}
                transparent
                opacity={coldFlicker ? 0.52 + Math.sin(time * 5 + cIdx) * 0.08 : 0.95}
              />
            </mesh>
            <Box size={[1.28, 0.08, 0.14]} pos={[0, -0.50, 0.04]} color="#2A3242" />
          </group>
        );
      }),
    )}

    {/* THE ONE STEADY WARM AMBER RECESSED STUDIO WINDOW AT CENTER (y floor = 1.88) */}
    <group position={[0, 1.88, -3.5]}>
      <Box size={[3.15, 0.10, 1.65]} pos={[0, -0.04, -0.65]} color="#5C4636" />
      <Box size={[3.15, 1.55, 0.12]} pos={[0, 0.76, -1.42]} color="#7D624C" />
      <Box size={[0.12, 1.55, 1.65]} pos={[-1.55, 0.76, -0.65]} color="#68503D" />
      <Box size={[0.12, 1.55, 1.65]} pos={[1.55, 0.76, -0.65]} color="#68503D" />
      <Box size={[3.15, 0.10, 1.65]} pos={[0, 1.52, -0.65]} color="#4E3B2D" />
      {/* Window sill & delicate iron balcony rail */}
      <Box size={[3.35, 0.10, 0.28]} pos={[0, -0.02, 0.12]} color="#8C7B6B" />
      <Box size={[3.20, 0.04, 0.04]} pos={[0, 0.34, 0.18]} color="#242830" />

      {/* Warm interior bookshelf, wooden workbench & offset pendant bulb (safe distance so hero's face never blooms white!) */}
      <Box size={[0.75, 1.25, 0.28]} pos={[-1.08, 0.62, -1.18]} color="#4F3B2C" />
      <Box size={[0.98, 0.62, 0.46]} pos={[0.68, 0.31, -0.82]} color="#6A503C" />
      <DrinkMugProp pos={[0.52, 0.63, -0.76]} seed={24} steam time={time} />
      <mesh position={[0.78, 1.34, -0.78]} layers={LAYER_FX}>
        <circleGeometry args={[0.10, 14]} />
        <meshBasicMaterial color="#FFE09E" />
      </mesh>
      <pointLight position={[0.78, 1.18, -0.45]} color="#F6C67A" intensity={0.48} distance={3.6} />

      {/* Hero standing peacefully inside his warm studio with crisp black brush facial features */}
      <OrganicStickman3D
        pos={[-0.28, 0.02, -0.58]}
        rotY={0.18}
        scale={0.86}
        face={{ ...FACES.warmSmile, shine: 0.6 }}
        pose={POSES.idle}
        time={time}
        headColor="#F4EFE6"
        blinkSeed={240}
      />
    </group>

    <OverheadWires y={1.35} spanX={13} zPositions={[-1.8, -2.6]} sag={0.32} />
  </group>
);
