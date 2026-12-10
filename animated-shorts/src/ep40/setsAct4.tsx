// EP40 Act IV — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Vui một mình mà không cô độc, ở giữa đám đông mà không đánh mất mình" (Donald Winnicott)
// Shots 19, 20, 21, 22, 23, 24 — Morning Sunbeam Dry-Branch Shadow & Serene Stride Amidst the City Crowd
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const morningBranchShadowRoomLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#332B24",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [-3.2, 5.2, 2.6], color: "#F8D292", intensity: 1.24, shadow: 12 },
  hemi: { sky: "#A69682", ground: "#3A2F26", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.38,
};

export const rushHourCrosswalkCalmLook: Look = {
  ...mutedOfficeLook,
  fog: "#323842",
  fogNear: 7.5,
  fogFar: 30,
  sun: { pos: [3.4, 5.8, 2.8], color: "#F2CFA0", intensity: 1.16, shadow: 15 },
  hemi: { sky: "#8D9BAE", ground: "#36383E", intensity: 0.64 },
  exposure: 0.97,
  bloom: 0.46,
  aperture: 0.40,
};

export const sidewalkTeaCartListeningLook: Look = {
  ...nostalgicDuskLook,
  fog: "#342E28",
  fogNear: 6.8,
  fogFar: 27,
  sun: { pos: [-3.0, 5.4, 2.8], color: "#F6CE8E", intensity: 1.20, shadow: 13 },
  hemi: { sky: "#9E907E", ground: "#3B3128", intensity: 0.65 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.42,
};

export const sunlitCourtyardBenchBookLook: Look = {
  ...melancholyAlleyLook,
  fog: "#352F29",
  fogNear: 7.5,
  fogFar: 30,
  sun: { pos: [3.2, 5.8, 2.6], color: "#F8D294", intensity: 1.22, shadow: 14 },
  hemi: { sky: "#A49682", ground: "#3D3329", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.36,
};

export const macroMorningBreezeSmileLook: Look = {
  ...nostalgicDuskLook,
  fog: "#36302A",
  fogNear: 5.5,
  fogFar: 24,
  sun: { pos: [-2.6, 4.8, 2.8], color: "#F8D69C", intensity: 1.22, shadow: 10 },
  hemi: { sky: "#AA9C88", ground: "#3C3228", intensity: 0.68 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.46,
};

export const morningBoulevardCraneFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#36322C",
  fogNear: 8.5,
  fogFar: 34,
  sun: { pos: [-4.0, 6.4, 3.2], color: "#FAE3A6", intensity: 1.26, shadow: 16 },
  hemi: { sky: "#AC9E8A", ground: "#3E352C", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.34,
};

const MorningDryBranchVase: React.FC<{ pos: V3; scale?: number }> = ({ pos, scale = 1 }) => (
  <group position={pos} scale={[scale, scale, scale]}>
    <Cyl r={0.078} r2={0.056} h={0.14} pos={[0, 0.07, 0]} color="#A89680" />
    <Cyl r={0.046} r2={0.076} h={0.10} pos={[0, 0.18, 0]} color="#9C8A74" />
    <Cyl r={0.052} r2={0.044} h={0.04} pos={[0, 0.24, 0]} color="#8E7C66" />
    <Cyl r={0.008} r2={0.005} h={0.44} pos={[-0.01, 0.42, 0]} rot={[0.06, 0, -0.16]} color="#5C422E" />
    <Cyl r={0.005} r2={0.003} h={0.22} pos={[-0.08, 0.54, 0.02]} rot={[0.14, 0.2, 0.52]} color="#6A4D36" />
    <Cyl r={0.007} r2={0.004} h={0.38} pos={[0.02, 0.39, 0.01]} rot={[-0.08, 0.3, 0.22]} color="#543B28" />
    <Cyl r={0.005} r2={0.003} h={0.19} pos={[0.09, 0.50, 0.03]} rot={[0.10, -0.2, -0.56]} color="#684B35" />
  </group>
);

/**
 * Shot 19 — Morning Sunbeam Window Casting Dry-Branch Shadow Across Warm Plaster Wall:
 * Resting wooden vinyl turntable console & rustic dry-branch vase by morning window,
 * golden diagonal window gobo + delicate twig shadow lines on wall, tidy bed & coat stand.
 */
export const SunlitWindowDryBranchShadowMorningSet: React.FC<{ time: number }> = ({ time }) => {
  const dustPulse = 0.22 + 0.06 * Math.sin(time * 2.0);
  return (
    <group>
      <Box size={[7.8, 0.24, 6.2]} pos={[0, -0.12, -0.2]} color="#66503E" />
      <Box size={[2.6, 0.016, 1.65]} pos={[-0.15, 0.008, -0.78]} color="#9C8A72" shadow={false} />
      <Box size={[7.8, 3.85, 0.22]} pos={[0, 1.92, -2.45]} color="#8E8070" />
      <Box size={[0.22, 3.85, 6.2]} pos={[-3.45, 1.92, -0.2]} color="#7D7062" />
      <Box size={[0.22, 3.85, 6.2]} pos={[3.45, 1.92, -0.2]} color="#786B5D" />
      <RoomTrim w={6.9} d={5.8} h={3.8} backZ={-2.45} leftX={-3.45} color="#523E30" />

      <DetailedCityWindow
        pos={[-1.48, 1.96, -2.31]}
        w={2.15}
        h={1.85}
        skyColor="#9AB8D6"
        curtainColor="#A89882"
        frameColor="#5E4838"
        isNight={false}
      />

      <group position={[0.68, 1.72, -2.30]}>
        <mesh position={[0, 0, 0]} rotation={[0, 0, -0.18]} layers={LAYER_FX}>
          <planeGeometry args={[1.38, 1.56]} />
          <meshBasicMaterial color="#FFE4AC" transparent opacity={dustPulse} />
        </mesh>
        <mesh position={[0.14, -0.22, 0.005]} rotation={[0, 0, -0.24]} layers={LAYER_FX}>
          <planeGeometry args={[0.025, 0.68]} />
          <meshBasicMaterial color="#4A3F35" transparent opacity={0.34} />
        </mesh>
        <mesh position={[0.26, -0.12, 0.006]} rotation={[0, 0, -0.68]} layers={LAYER_FX}>
          <planeGeometry args={[0.018, 0.36]} />
          <meshBasicMaterial color="#4A3F35" transparent opacity={0.30} />
        </mesh>
        <mesh position={[0.05, -0.14, 0.006]} rotation={[0, 0, 0.22]} layers={LAYER_FX}>
          <planeGeometry args={[0.018, 0.32]} />
          <meshBasicMaterial color="#4A3F35" transparent opacity={0.30} />
        </mesh>
      </group>

      <group position={[-0.86, 0, -1.56]}>
        <Box size={[1.28, 0.48, 0.44]} pos={[0, 0.50, 0]} color="#624734" />
        {[-0.54, 0.54].map((lx, i) =>
          [-0.17, 0.17].map((lz, j) => (
            <Cyl key={`mcon-leg-${i}-${j}`} r={0.024} h={0.26} pos={[lx, 0.13, lz]} color="#453123" />
          ))
        )}
        <Box size={[0.46, 0.08, 0.36]} pos={[-0.26, 0.78, 0]} color="#543B2A" />
        <Cyl r={0.14} h={0.012} pos={[-0.28, 0.83, 0]} color="#1C1D22" />
        <Box size={[0.48, 0.10, 0.38]} pos={[-0.26, 0.87, -0.02]} rot={[-0.45, 0, 0]} color="#C8D2DE" />
        <MorningDryBranchVase pos={[0.34, 0.74, 0.02]} scale={0.92} />
      </group>

      <LivedInBed pos={[2.08, 0, -0.92]} rotY={-Math.PI / 2} seed={4191} />
      <StuffedBookshelf pos={[-2.68, 0, -1.62]} rotY={0.38} w={1.08} h={2.02} />

      <group position={[1.18, 0, -1.85]}>
        <Cyl r={0.15} h={0.04} pos={[0, 0.02, 0]} color="#463426" />
        <Cyl r={0.02} h={1.72} pos={[0, 0.88, 0]} color="#5A4332" />
        <Box size={[0.28, 0.74, 0.14]} pos={[-0.08, 1.24, 0.04]} rot={[0, 0.15, 0.05]} color="#586A7C" />
      </group>

      <pointLight position={[-0.55, 2.45, -0.95]} color="#FCE0A2" intensity={2.15} distance={7.4} decay={2} />

      <group position={[2.28, 1.88, -2.32]}>
        <Box size={[0.64, 0.96, 0.05]} pos={[0, 0, 0]} color="#5A4332" />
        <mesh position={[0, 0, 0.032]} layers={LAYER_FX}>
          <planeGeometry args={[0.52, 0.84]} />
          <meshBasicMaterial color="#B8C8D6" transparent opacity={0.48} />
        </mesh>
      </group>

      <group position={[-2.14, 0, 1.56]}>
        <Box size={[0.62, 3.5, 0.22]} pos={[0, 1.75, 0]} color="#3A2D23" />
      </group>
      <group position={[2.18, 0, 1.62]}>
        <Box size={[0.56, 3.5, 0.22]} pos={[0, 1.75, 0]} color="#352920" />
      </group>
    </group>
  );
};

/**
 * Shot 20 — Morning Rush-Hour Downtown Crosswalk & Calm Self-Possessed Pause:
 * Zebra crosswalk stripes, traffic signal post, glass bus shelter, sunny UrbanApartmentFacade,
 * PainterlyTrees, and 6 brisk commuters streaming past along 28m lanes while hero stands serene.
 */
export const CrosswalkCalmPauseAmidRushingCrowdSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#6D849E" />
      </mesh>
      <mesh position={[0, 2.2, -18.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#DFCCA8" transparent opacity={0.38} />
      </mesh>

      <Box size={[18.0, 0.30, 3.8]} pos={[0, -0.07, -1.15]} color="#686662" />
      <Box size={[18.0, 0.18, 0.22]} pos={[0, -0.01, 0.68]} color="#7D7A74" />
      <Box size={[18.0, 0.30, 5.8]} pos={[0, -0.22, 3.55]} color="#3F434C" />
      {Array.from({ length: 7 }).map((_, zIdx) => (
        <Box
          key={`zebra-${zIdx}`}
          size={[1.65, 0.012, 0.38]}
          pos={[0.15, -0.064, 1.08 + zIdx * 0.62]}
          color="#C8C4BA"
          shadow={false}
        />
      ))}

      <group position={[1.18, 0.08, 0.45]}>
        <Cyl r={0.055} h={3.15} pos={[0, 1.57, 0]} color="#2F3540" />
        <Box size={[0.24, 0.56, 0.20]} pos={[-0.14, 2.48, 0]} color="#232830" />
        <mesh position={[-0.14, 2.60, 0.106]} layers={LAYER_FX}>
          <circleGeometry args={[0.065, 14]} />
          <meshBasicMaterial color="#E06A52" />
        </mesh>
        <mesh position={[-0.14, 2.36, 0.106]} layers={LAYER_FX}>
          <circleGeometry args={[0.065, 14]} />
          <meshBasicMaterial color="#34404A" />
        </mesh>
        <Box size={[0.12, 0.18, 0.08]} pos={[-0.06, 1.12, 0.05]} color="#5C6470" />
      </group>

      {[-2.4, -1.2, 2.3, 3.5].map((bx, bIdx) => (
        <Cyl key={`curb-bollard-${bIdx}`} r={0.065} h={0.68} pos={[bx, 0.42, 0.52]} color="#3B414C" />
      ))}

      <group position={[-3.35, 0.08, -1.78]}>
        <Box size={[2.55, 0.08, 1.12]} pos={[0, 2.38, 0]} color="#3A424E" />
        <Box size={[0.08, 2.36, 0.08]} pos={[-1.18, 1.18, -0.45]} color="#3A424E" />
        <Box size={[0.08, 2.36, 0.08]} pos={[1.18, 1.18, -0.45]} color="#3A424E" />
        <mesh position={[0, 1.24, -0.44]} layers={LAYER_FX}>
          <planeGeometry args={[2.24, 2.05]} />
          <meshBasicMaterial color="#9EB4C8" transparent opacity={0.22} />
        </mesh>
        <Box size={[1.65, 0.06, 0.36]} pos={[0, 0.46, -0.22]} color="#5C4838" />
      </group>

      <UrbanApartmentFacade pos={[-4.8, 3.8, -7.8]} width={9.6} height={7.6} seed={4201} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -7.8]} width={10.2} height={7.6} seed={4202} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-0.85, 0.08, -3.25]} seed={4203} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[3.95, 0.08, -2.95]} seed={4204} mood="sunny" scale={1.05} time={time} />
      <StreetLampProp pos={[-3.85, 0.08, 0.42]} rotY={1.57} height={4.4} lit={false} />
      <OverheadWires y={4.8} spanX={15.0} zPositions={[-2.6, -5.6]} sag={0.40} />

      <ProceduralNPC lane={[[-14.5, 0.08, -0.28], [14.5, 0.08, -0.28]]} speed={1.08} seed={4205} isBlank time={time} />
      <ProceduralNPC lane={[[-14.0, 0.08, -1.35], [14.0, 0.08, -1.35]]} speed={1.14} seed={4206} time={time} />
      <ProceduralNPC lane={[[14.5, 0.08, -0.52], [-14.5, 0.08, -0.52]]} speed={1.04} seed={4207} isBlank time={time} />
      <ProceduralNPC lane={[[14.2, 0.08, -1.72], [-14.2, 0.08, -1.72]]} speed={0.96} seed={4208} time={time} />
      <ProceduralNPC lane={[[-14.8, 0.08, -2.05], [14.8, 0.08, -2.05]]} speed={1.02} seed={4209} isBlank time={time} />
      <ProceduralNPC lane={[[14.6, 0.08, -0.10], [-14.6, 0.08, -0.10]]} speed={1.12} seed={4210} isBlank time={time} />

      <pointLight position={[1.2, 3.2, 0.6]} color="#FCE2AA" intensity={1.45} distance={8.0} decay={2} />

      <group position={[2.85, 0.08, -1.62]}>
        <Box size={[0.54, 1.06, 0.42]} pos={[0, 0.53, 0]} color="#4B6278" />
        <Box size={[0.58, 0.12, 0.48]} pos={[0, 1.10, 0]} color="#3A4E60" />
        <Box size={[0.36, 0.08, 0.04]} pos={[0, 0.86, 0.22]} color="#26323E" />
      </group>

      <mesh position={[-1.45, -0.062, 2.15]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <circleGeometry args={[0.34, 20]} />
        <meshBasicMaterial color="#30343C" />
      </mesh>

      <group position={[-2.25, 0, 1.85]}>
        <Cyl r={0.09} h={3.8} pos={[0, 1.9, 0]} color="#282E38" />
      </group>
      <group position={[2.38, 0, 1.88]}>
        <Box size={[0.34, 1.15, 0.34]} pos={[0, 0.58, 0]} color="#363C46" />
      </group>
    </group>
  );
};

/**
 * Shot 21 — Sunlit Sidewalk Wooden Tea & Coffee Cart Under Plane Trees:
 * Artisan wooden push-cart with iron spoked wheels, canvas parasol roof, steaming brass kettle,
 * porcelain mugs, brick cafe facade behind, background passersby, warm genuine morning conversation.
 */
export const SidewalkTeaCartGenuineListeningSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.5, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#768CA4" />
      </mesh>
      <mesh position={[0, 2.2, -17.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.0]} />
        <meshBasicMaterial color="#E6D2AE" transparent opacity={0.38} />
      </mesh>

      <Box size={[16.5, 0.28, 7.6]} pos={[0, -0.14, -0.4]} color="#6E665C" />
      {Array.from({ length: 13 }).map((_, sIdx) => (
        <Box
          key={`sw-seam-${sIdx}`}
          size={[0.025, 0.01, 7.2]}
          pos={[-5.4 + sIdx * 0.90, 0.005, -0.4]}
          color="#544E46"
          shadow={false}
        />
      ))}

      <group position={[-1.48, 0, -1.62]} rotation={[0, 0.22, 0]}>
        <Box size={[1.38, 0.72, 0.64]} pos={[0, 0.62, 0]} color="#6B4E38" />
        <Box size={[1.48, 0.055, 0.72]} pos={[0, 1.00, 0]} color="#7D5C43" />
        <Cyl r={0.28} h={0.05} pos={[-0.38, 0.28, 0.34]} rot={[Math.PI / 2, 0, 0]} color="#352B24" />
        <Cyl r={0.28} h={0.05} pos={[-0.38, 0.28, -0.34]} rot={[Math.PI / 2, 0, 0]} color="#352B24" />
        <Cyl r={0.04} h={0.32} pos={[0.52, 0.16, 0.24]} color="#352B24" />
        <Cyl r={0.04} h={0.32} pos={[0.52, 0.16, -0.24]} color="#352B24" />
        <Cyl r={0.022} h={0.62} pos={[0.78, 0.92, 0]} rot={[Math.PI / 2, 0, 0]} color="#4A382B" />

        {[-0.62, 0.62].map((px, i) =>
          [-0.28, 0.28].map((pz, j) => (
            <Cyl key={`cart-pole-${i}-${j}`} r={0.018} h={1.18} pos={[px, 1.58, pz]} color="#483628" />
          ))
        )}
        <Box size={[1.64, 0.12, 0.92]} pos={[0, 2.20, 0]} color="#C8B696" />
        <Box size={[1.68, 0.10, 0.04]} pos={[0, 2.12, 0.46]} color="#6E826E" />

        <Cyl r={0.11} r2={0.09} h={0.26} pos={[-0.28, 1.15, -0.06]} color="#B8965E" />
        <Cyl r={0.04} h={0.06} pos={[-0.28, 1.30, -0.06]} color="#8C6E3E" />
        <DrinkMugProp pos={[0.14, 1.03, 0.10]} seed={4211} steam time={time} />
        <DrinkMugProp pos={[0.36, 1.03, 0.04]} seed={4212} steam time={time} />
        {[-0.05, 0.10, 0.25].map((jx, jIdx) => (
          <Cyl key={`tea-tin-${jIdx}`} r={0.05} h={0.14} pos={[jx, 1.10, -0.18]} color={jIdx === 1 ? "#5C7868" : "#A86852"} />
        ))}
      </group>

      <group position={[-0.12, 0, -0.92]}>
        <Cyl r={0.24} h={0.04} pos={[0, 0.92, 0]} color="#684E38" />
        <Cyl r={0.035} h={0.90} pos={[0, 0.45, 0]} color="#353B44" />
        <Cyl r={0.18} h={0.03} pos={[0, 0.015, 0]} color="#2D323A" />
        <DrinkMugProp pos={[-0.08, 0.94, 0.04]} seed={4213} steam time={time} />
        <DrinkMugProp pos={[0.10, 0.94, -0.04]} seed={4214} steam time={time} />
      </group>

      <UrbanApartmentFacade pos={[2.4, 3.8, -5.8]} width={10.8} height={7.6} seed={4215} isNight={false} floors={3} cols={4} />
      <PainterlyTree pos={[-3.4, 0, -2.85]} seed={4216} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[3.2, 0, -2.65]} seed={4217} mood="sunny" scale={1.10} time={time} />
      <StreetLampProp pos={[3.8, 0, -1.25]} rotY={-1.57} height={4.2} lit={false} />

      <ProceduralNPC lane={[[-14.0, 0, -3.15], [14.0, 0, -3.15]]} speed={0.72} seed={4218} time={time} />
      <ProceduralNPC lane={[[14.0, 0, -3.55], [-14.0, 0, -3.55]]} speed={0.68} seed={4219} isBlank time={time} />

      <pointLight position={[-0.6, 2.8, -0.6]} color="#FCE2A6" intensity={1.65} distance={7.5} decay={2} />

      <group position={[-2.62, 0, -1.35]} rotation={[0, 0.35, 0]}>
        <Box size={[0.52, 0.86, 0.05]} pos={[0, 0.46, 0.12]} rot={[-0.18, 0, 0]} color="#4A382A" />
        <Box size={[0.52, 0.86, 0.05]} pos={[0, 0.46, -0.12]} rot={[0.18, 0, 0]} color="#4A382A" />
        <mesh position={[0, 0.50, 0.15]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.42, 0.64]} />
          <meshBasicMaterial color="#2D343A" />
        </mesh>
        {[-0.14, 0.02, 0.18].map((my, mIdx) => (
          <mesh key={`menu-band-${mIdx}`} position={[0, 0.50 + my, 0.156 + my * 0.03]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.28, 0.045]} />
            <meshBasicMaterial color={mIdx === 0 ? "#E2BA78" : "#C8C2B4"} />
          </mesh>
        ))}
      </group>

      <group position={[-3.4, 0, -2.85]}>
        <Box size={[1.18, 0.08, 0.10]} pos={[0, 0.04, 0.54]} color="#5C544A" />
        <Box size={[1.18, 0.08, 0.10]} pos={[0, 0.04, -0.54]} color="#5C544A" />
        <Box size={[0.10, 0.08, 1.18]} pos={[-0.54, 0.04, 0]} color="#5C544A" />
        <Box size={[0.10, 0.08, 1.18]} pos={[0.54, 0.04, 0]} color="#5C544A" />
      </group>

      <group position={[2.22, 0, 1.65]}>
        <Cyl r={0.11} h={3.4} pos={[0, 1.7, 0]} color="#352B22" />
      </group>
      <group position={[-2.28, 0, 1.62]}>
        <Cyl r={0.09} h={0.96} pos={[0, 0.48, 0]} color="#343A44" />
      </group>
    </group>
  );
};

/**
 * Shot 22 — Sunlit Brick Courtyard Bench & Open Book Amid Morning Passersby:
 * Geometric courtyard flagstones, warm sunbeams under PainterlyTrees, brick arcade colonnade,
 * ParkBenchProp at [-0.24, 0, -0.92] where hero reads peacefully while city life flows behind.
 */
export const SunlitCourtyardBenchBookAmidPassersbySet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#748CA6" />
      </mesh>
      <mesh position={[0, 2.2, -18.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#EAD6B2" transparent opacity={0.40} />
      </mesh>

      <Box size={[17.5, 0.28, 9.2]} pos={[0, -0.14, -0.4]} color="#766C60" />
      {[-4.5, -2.7, -0.9, 0.9, 2.7, 4.5].map((px, pIdx) => (
        <Box
          key={`court-band-${pIdx}`}
          size={[0.12, 0.012, 8.8]}
          pos={[px, 0.005, -0.4]}
          color="#5E564C"
          shadow={false}
        />
      ))}

      <ParkBenchProp pos={[-0.24, 0, -0.92]} rotY={0.14} seed={4221} />
      <DrinkMugProp pos={[0.38, 0.50, -0.86]} seed={4222} steam time={time} />

      <group position={[2.18, 0, -1.35]}>
        <Box size={[0.56, 0.16, 0.56]} pos={[0, 0.08, 0]} color="#5C564E" />
        <Cyl r={0.14} r2={0.11} h={0.86} pos={[0, 0.58, 0]} color="#48505A" />
        <Cyl r={0.22} r2={0.15} h={0.12} pos={[0, 1.04, 0]} color="#545C68" />
      </group>

      <group position={[0, 0, -5.25]}>
        <Box size={[14.8, 0.34, 0.72]} pos={[0, 3.42, 0]} color="#6C5848" />
        {[-5.4, -2.7, 0.0, 2.7, 5.4].map((cx, cIdx) => (
          <group key={`arcade-col-${cIdx}`} position={[cx, 0, 0]}>
            <Box size={[0.54, 3.28, 0.54]} pos={[0, 1.64, 0]} color="#7A6352" />
            <Box size={[0.66, 0.22, 0.66]} pos={[0, 0.11, 0]} color="#5E4C3E" />
          </group>
        ))}
      </group>

      <UrbanApartmentFacade pos={[0, 3.8, -8.8]} width={12.4} height={7.6} seed={4223} isNight={false} floors={4} cols={5} />
      <PainterlyTree pos={[-3.25, 0, -2.15]} seed={4224} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[2.95, 0, -2.45]} seed={4225} mood="sunny" scale={1.14} time={time} />
      <PainterlyTree pos={[-0.65, 0, -4.15]} seed={4226} mood="autumn" scale={1.08} time={time} />

      {[-0.85, 0.55, 1.65].map((dx, dIdx) => (
        <mesh
          key={`sun-patch-${dIdx}`}
          position={[dx, 0.012, -0.35 + dIdx * 0.35]}
          rotation={[-Math.PI / 2, 0, dIdx * 0.5]}
          scale={[1.45, 0.76, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.58, 20]} />
          <meshBasicMaterial color="#FCE4AA" transparent opacity={0.18} />
        </mesh>
      ))}

      <ProceduralNPC lane={[[-14.5, 0, -2.65], [14.5, 0, -2.65]]} speed={0.74} seed={4227} time={time} />
      <ProceduralNPC lane={[[14.5, 0, -3.25], [-14.5, 0, -3.25]]} speed={0.68} seed={4228} isBlank time={time} />
      <ProceduralNPC lane={[[-14.2, 0, -3.85], [14.2, 0, -3.85]]} speed={0.78} seed={4229} time={time} />
      <ProceduralNPC lane={[[14.0, 0, -2.15], [-14.0, 0, -2.15]]} speed={0.66} seed={4230} time={time} />

      <pointLight position={[0.8, 3.0, -0.4]} color="#FCE2A4" intensity={1.55} distance={8.0} decay={2} />

      <group position={[-2.42, 0, -1.42]} rotation={[0, 0.28, 0]}>
        <Cyl r={0.05} h={1.18} pos={[0, 0.59, 0]} color="#4E3B2C" />
        <Box size={[0.54, 0.62, 0.36]} pos={[0, 1.44, 0]} color="#6A4F3A" />
        <Box size={[0.64, 0.08, 0.44]} pos={[0, 1.78, 0]} rot={[0, 0, 0.06]} color="#543E2E" />
        {[-0.14, -0.04, 0.06, 0.16].map((bx, bIdx) => (
          <Box
            key={`lib-bk-${bIdx}`}
            size={[0.07, 0.26, 0.22]}
            pos={[bx, 1.34, 0.04]}
            color={bIdx % 2 === 0 ? "#B86A52" : "#587892"}
          />
        ))}
      </group>

      <StreetLampProp pos={[-3.65, 0, -1.85]} rotY={0.4} height={4.2} lit={false} />
    </group>
  );
};

/**
 * Shot 23 — Macro Morning Breeze Portrait Backdrop:
 * Soft golden bokeh dapple discs (LAYER_FX), warm brick garden pier & wrought-iron fence,
 * sunlit PainterlyTrees swaying gently behind hero's serene close-up smile.
 */
export const MacroWarmSereneSmileMorningBreezeSet: React.FC<{ time: number }> = ({ time }) => {
  const bokehDrift = Math.sin(time * 1.4) * 0.05;
  return (
    <group>
      <mesh position={[0, 6.8, -16.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7C92AA" />
      </mesh>
      <mesh position={[0, 2.0, -15.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.0]} />
        <meshBasicMaterial color="#EEDAB4" transparent opacity={0.44} />
      </mesh>

      <Box size={[12.0, 0.26, 6.8]} pos={[0, -0.13, -0.8]} color="#6E665C" />

      <group position={[0, 0, -2.35]}>
        <Box size={[9.6, 0.56, 0.32]} pos={[0, 0.28, 0]} color="#6C5A4C" />
        <Box size={[0.52, 1.48, 0.48]} pos={[-2.15, 0.74, 0]} color="#786352" />
        <Box size={[0.52, 1.48, 0.48]} pos={[2.15, 0.74, 0]} color="#786352" />
        <Box size={[3.8, 0.045, 0.06]} pos={[0, 1.24, 0]} color="#2F3540" />
        {Array.from({ length: 15 }).map((_, fIdx) => (
          <Cyl key={`macro-bar-${fIdx}`} r={0.013} h={0.68} pos={[-1.68 + fIdx * 0.24, 0.90, 0]} color="#2F3540" />
        ))}
      </group>

      <PainterlyTree pos={[-1.95, 0, -3.45]} seed={4231} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[1.85, 0, -3.25]} seed={4232} mood="sunny" scale={1.14} time={time} />
      <UrbanApartmentFacade pos={[0.4, 3.8, -9.6]} width={11.2} height={7.6} seed={4233} isNight={false} floors={4} cols={5} />

      {[
        { x: -1.15, y: 1.72, z: -2.6, r: 0.14 },
        { x: -0.68, y: 1.98, z: -2.9, r: 0.19 },
        { x: 0.74, y: 1.84, z: -2.7, r: 0.16 },
        { x: 1.18, y: 1.56, z: -2.5, r: 0.12 },
        { x: 0.32, y: 2.12, z: -3.1, r: 0.21 },
      ].map((b, bIdx) => (
        <mesh key={`bokeh-${bIdx}`} position={[b.x + bokehDrift, b.y, b.z]} layers={LAYER_FX}>
          <circleGeometry args={[b.r, 18]} />
          <meshBasicMaterial color="#FFF0C4" transparent opacity={0.26} />
        </mesh>
      ))}

      <pointLight position={[-0.85, 2.25, 0.65]} color="#FCE4AA" intensity={1.45} distance={6.0} decay={2} />
    </group>
  );
};

/**
 * Shot 24 — Grand Auteur Crane Pull-Back Finale Over Sunlit Morning Tree-Lined Boulevard:
 * Wide stone promenade, corner bakery awning & bicycle stand, 2 sunny UrbanApartmentFacades,
 * 5 layered PainterlyTrees, OverheadWires, boulevard streetlamps, and 6 natural pedestrians
 * flowing harmoniously while hero walks in serene self-possession.
 */
export const CranePullbackMorningBoulevardSereneStrideFinaleSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.2, -20.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7892AE" />
      </mesh>
      <mesh position={[0, 2.4, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.8]} />
        <meshBasicMaterial color="#F2DFB8" transparent opacity={0.44} />
      </mesh>

      <Box size={[22.0, 0.30, 5.4]} pos={[0, -0.15, -0.8]} color="#766E62" />
      <Box size={[22.0, 0.20, 0.24]} pos={[0, -0.06, 1.85]} color="#888074" />
      <Box size={[22.0, 0.30, 5.8]} pos={[0, -0.24, 4.75]} color="#454952" />
      {[-7.2, -3.6, 0.0, 3.6, 7.2].map((dx, dIdx) => (
        <Box key={`blvd-dash-${dIdx}`} size={[1.45, 0.012, 0.14]} pos={[dx, -0.084, 4.45]} color="#D2CBBF" shadow={false} />
      ))}

      <UrbanApartmentFacade pos={[-5.4, 3.8, -6.2]} width={10.4} height={7.6} seed={4241} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -6.2]} width={10.8} height={7.6} seed={4242} isNight={false} floors={4} cols={5} />

      <group position={[-4.25, 0, -3.15]}>
        <Box size={[3.2, 0.08, 1.25]} pos={[0, 2.65, 0]} rot={[0.24, 0, 0]} color="#B87A56" />
        <ParkBenchProp pos={[0.25, 0, 0.15]} rotY={0.04} seed={4243} />
      </group>

      <PainterlyTree pos={[-6.2, 0, -2.45]} seed={4244} mood="sunny" scale={1.20} time={time} />
      <PainterlyTree pos={[-2.35, 0, -2.55]} seed={4245} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[2.25, 0, -2.55]} seed={4246} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[6.15, 0, -2.45]} seed={4247} mood="autumn" scale={1.15} time={time} />
      <PainterlyTree pos={[0.15, 0, -4.65]} seed={4248} mood="sunny" scale={1.24} time={time} />

      <StreetLampProp pos={[-3.85, 0, 1.55]} rotY={-1.57} height={4.4} lit={false} />
      <StreetLampProp pos={[3.85, 0, 1.55]} rotY={-1.57} height={4.4} lit={false} />
      <OverheadWires y={5.0} spanX={18.0} zPositions={[-2.4, -5.2]} sag={0.42} />

      <ProceduralNPC lane={[[-15.5, 0, -1.65], [15.5, 0, -1.65]]} speed={0.78} seed={4251} time={time} />
      <ProceduralNPC lane={[[15.5, 0, -2.05], [-15.5, 0, -2.05]]} speed={0.74} seed={4252} time={time} />
      <ProceduralNPC lane={[[-15.0, 0, -0.45], [15.0, 0, -0.45]]} speed={0.82} seed={4253} isBlank time={time} />
      <ProceduralNPC lane={[[15.2, 0, -2.95], [-15.2, 0, -2.95]]} speed={0.70} seed={4254} time={time} />
      <ProceduralNPC lane={[[-14.8, 0, -3.25], [14.8, 0, -3.25]]} speed={0.76} seed={4255} isBlank time={time} />
      <ProceduralNPC lane={[[14.6, 0, 0.65], [-14.6, 0, 0.65]]} speed={0.80} seed={4256} time={time} />

      <pointLight position={[0, 3.8, 0.8]} color="#FCE4AA" intensity={1.65} distance={10.0} decay={2} />

      <group position={[3.65, 0, -2.95]} rotation={[0, -0.22, 0]}>
        <Cyl r={0.28} h={0.04} pos={[-0.42, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2F343E" />
        <Cyl r={0.28} h={0.04} pos={[0.42, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2F343E" />
        <Cyl r={0.02} h={0.54} pos={[-0.10, 0.44, 0]} rot={[0, 0, -0.76]} color="#5C748A" />
        <Cyl r={0.02} h={0.52} pos={[0.18, 0.44, 0]} rot={[0, 0, 0.62]} color="#5C748A" />
        <Box size={[0.22, 0.18, 0.20]} pos={[0.46, 0.64, 0]} color="#7A5E46" />
      </group>

      {Array.from({ length: 6 }).map((_, cIdx) => (
        <Box
          key={`fin-xwalk-${cIdx}`}
          size={[1.42, 0.012, 0.34]}
          pos={[-0.15, -0.084, 2.25 + cIdx * 0.56]}
          color="#D6CFC2"
          shadow={false}
        />
      ))}

      {[-5.2, -1.8, 1.8, 5.2].map((bx, bIdx) => (
        <Cyl key={`fin-bollard-${bIdx}`} r={0.065} h={0.68} pos={[bx, 0.34, 1.65]} color="#3A404A" />
      ))}
    </group>
  );
};
