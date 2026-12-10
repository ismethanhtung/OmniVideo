// EP37 Act III — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Table Clipping)
// Shots 13, 14, 15, 16, 17, 18: Separating Love from Projected Fear & Walking One's Own Honest Road
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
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
  UrbanApartmentFacade,
  WallACUnit,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const vintageCobblerShopLook: Look = {
  ...melancholyAlleyLook,
  fog: "#382E28",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [3.2, 4.8, 2.2], color: "#FFE0A6", intensity: 1.48, shadow: 12 },
  hemi: { sky: "#C2AA8E", ground: "#3D3129", intensity: 0.68 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.40,
};

export const lateNightOwnSketchbookLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#222B3E",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [-2.6, 4.4, 2.5], color: "#B4CAF0", intensity: 1.02, shadow: 11 },
  hemi: { sky: "#6278A4", ground: "#3C343A", intensity: 0.66 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.38,
};

export const duskPorchTeaBoundaryLook: Look = {
  ...nostalgicDuskLook,
  fog: "#443C48",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [-2.8, 4.6, -2.4], color: "#FFD298", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#B49CA8", ground: "#3E3842", intensity: 0.70 },
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.38,
};

export const morningConcourseQuietTrackLook: Look = {
  ...mutedOfficeLook,
  fog: "#6E7B8C",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [3.6, 5.8, -2.6], color: "#FFE4B2", intensity: 1.56, shadow: 15 },
  hemi: { sky: "#C8D4E2", ground: "#4D5562", intensity: 0.74 },
  exposure: 0.96,
  bloom: 0.46,
  aperture: 0.36,
};

export const sunlitWoodcraftStudioLook: Look = {
  ...melancholyAlleyLook,
  fog: "#4C4036",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [3.4, 5.2, -1.8], color: "#FFE3AC", intensity: 1.68, shadow: 13 },
  hemi: { sky: "#D4BE9E", ground: "#483B30", intensity: 0.72 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.38,
};

export const duskBalconyBlessingLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2E3548",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-3.2, 4.5, -3.5], color: "#FFCA8C", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#8E849C", ground: "#2E3444", intensity: 0.68 },
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.36,
};

const SimpleWoodenChair: React.FC<{
  pos: [number, number, number];
  rotY?: number;
  wood?: string;
}> = ({ pos, rotY = 0, wood = "#5E4634" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.44, 0.045, 0.44]} pos={[0, 0.45, 0]} color={wood} />
    <Box size={[0.046, 0.45, 0.046]} pos={[-0.18, 0.225, -0.18]} color="#463325" />
    <Box size={[0.046, 0.45, 0.046]} pos={[0.18, 0.225, -0.18]} color="#463325" />
    <Box size={[0.046, 0.45, 0.046]} pos={[-0.18, 0.225, 0.18]} color="#463325" />
    <Box size={[0.046, 0.45, 0.046]} pos={[0.18, 0.225, 0.18]} color="#463325" />
    <Box size={[0.044, 0.44, 0.044]} pos={[-0.18, 0.67, -0.19]} color="#463325" />
    <Box size={[0.044, 0.44, 0.044]} pos={[0.18, 0.67, -0.19]} color="#463325" />
    <Box size={[0.40, 0.15, 0.036]} pos={[0, 0.81, -0.19]} color={wood} />
  </group>
);

export const VintageCobblerShoeFittingShopSet: React.FC<{ time: number }> = ({ time }) => {
  const dustSway = Math.sin(time * 1.2) * 0.03;

  return (
    <group>
      <mesh position={[2.8, 7.2, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C8B494" />
      </mesh>
      <PainterlyTree pos={[2.95, 0, -5.25]} seed={3713} mood="sunny" scale={0.98} time={time} />

      <Box size={[8.8, 0.16, 7.4]} pos={[0, -0.08, -1.1]} color="#4E3B2D" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`cfloor-${idx}`}
          size={[0.02, 0.008, 7.0]}
          pos={[-3.8 + idx * 0.76, 0.004, -1.1]}
          color="#3A2B20"
          shadow={false}
        />
      ))}
      <Box size={[5.8, 4.1, 0.18]} pos={[-1.45, 2.02, -3.45]} color="#5E5348" />
      <Box size={[0.18, 4.1, 7.4]} pos={[-4.15, 2.02, -1.1]} color="#53493F" />
      <RoomTrim w={5.6} d={7.0} h={4.0} backZ={-3.45} leftX={-4.15} color="#3B2C21" />

      <group position={[2.35, 0, -3.38]}>
        <Box size={[2.15, 0.86, 0.18]} pos={[0, 0.43, 0]} color="#4A382A" />
        <Box size={[2.15, 0.56, 0.18]} pos={[0, 3.78, 0]} color="#4A382A" />
        <Box size={[0.14, 2.72, 0.16]} pos={[-1.02, 2.18, 0]} color="#3F2E22" />
        <Box size={[0.14, 2.72, 0.16]} pos={[1.02, 2.18, 0]} color="#3F2E22" />
        <Box size={[0.08, 2.68, 0.10]} pos={[0, 2.18, 0]} color="#4A382A" />
        <Box size={[2.02, 0.06, 0.10]} pos={[0, 2.18, 0]} color="#4A382A" />
        <mesh position={[0, 2.18, 0.02]} layers={LAYER_FX}>
          <planeGeometry args={[1.94, 2.56]} />
          <meshBasicMaterial color="#FFE6B4" transparent opacity={0.22} />
        </mesh>
      </group>

      <group position={[-2.55, 0, -2.92]}>
        <Box size={[2.25, 2.35, 0.42]} pos={[0, 1.18, 0]} color="#533D2D" />
        {[0.48, 0.98, 1.48, 1.98].map((sy, sIdx) => (
          <group key={`last-row-${sIdx}`}>
            <Box size={[2.15, 0.045, 0.38]} pos={[0, sy, 0.02]} color="#684E3B" />
            {[-0.78, -0.38, 0.02, 0.42, 0.78].map((lx, lIdx) => (
              <group key={`last-${sIdx}-${lIdx}`} position={[lx, sy + 0.03, 0.06]} rotation={[0, 0.14, 0]}>
                <Box size={[0.11, 0.09, 0.24]} pos={[0, 0.045, 0]} color={lIdx % 2 === 0 ? "#8E6E4E" : "#6B4E38"} />
                <Cyl r={0.035} h={0.09} pos={[0, 0.11, -0.05]} color="#9C7B58" />
              </group>
            ))}
          </group>
        ))}
      </group>

      <group position={[-0.25, 0, -2.72]}>
        <Box size={[1.76, 0.86, 0.62]} pos={[0, 0.43, 0]} color="#5A4332" />
        <Box size={[1.84, 0.055, 0.68]} pos={[0, 0.88, 0.02]} color="#725641" />
        <Cyl r={0.09} h={0.48} pos={[-0.56, 1.00, -0.06]} rot={[0, 0.2, Math.PI / 2]} color="#8C5A3C" />
        <Cyl r={0.075} h={0.44} pos={[-0.52, 1.12, -0.02]} rot={[0, -0.1, Math.PI / 2]} color="#6E4630" />
        <Cyl r={0.045} h={0.18} pos={[0.24, 0.99, 0.04]} color="#5C4432" />
        <Box size={[0.14, 0.07, 0.07]} pos={[0.24, 1.08, 0.04]} color="#7D624B" />
        <Cyl r={0.016} h={0.46} pos={[0.66, 1.12, -0.12]} color="#3A332D" />
        <Cyl r={0.13} r2={0.17} h={0.14} pos={[0.56, 1.36, -0.04]} color="#B88E58" />
        <pointLight position={[0.48, 1.25, 0.18]} color="#FFD696" intensity={1.38} distance={4.8} decay={2} />
      </group>

      <Box size={[1.85, 0.016, 1.15]} pos={[-0.18, 0.01, -0.68]} color="#6B5B4E" shadow={false} />

      <group position={[-0.25, 0, -0.94]}>
        <Box size={[1.26, 0.08, 0.44]} pos={[0, 0.42, 0]} color="#6E4E3D" />
        <Box size={[1.30, 0.05, 0.46]} pos={[0, 0.36, 0]} color="#533C2D" />
        {[-0.54, 0.54].map((lx, lIdx) => (
          <group key={`fbench-leg-${lIdx}`}>
            <Box size={[0.06, 0.36, 0.06]} pos={[lx, 0.18, -0.17]} color="#422F22" />
            <Box size={[0.06, 0.36, 0.06]} pos={[lx, 0.18, 0.17]} color="#422F22" />
          </group>
        ))}
      </group>

      <group position={[-0.98, 0, -0.48]} rotation={[0, 0.28, 0]}>
        <Box size={[0.36, 0.14, 0.24]} pos={[0, 0.07, 0]} color="#2E323A" />
        <Box size={[0.37, 0.03, 0.25]} pos={[-0.16, 0.15, 0.18]} rot={[0.18, 0.35, 0]} color="#383D46" />
        <Box size={[0.11, 0.08, 0.24]} pos={[-0.06, 0.16, 0]} color="#1D2026" />
        <Box size={[0.11, 0.08, 0.24]} pos={[0.07, 0.16, 0]} color="#1D2026" />
      </group>

      <group position={[0.34, 0, -0.46]} rotation={[0, -0.22, 0]}>
        <Box size={[0.32, 0.03, 0.42]} pos={[0, 0.015, 0]} rot={[0.16, 0, 0]} color="#5C4636" />
        <Box size={[0.12, 0.08, 0.26]} pos={[-0.08, 0.06, 0.02]} color="#9E7E58" />
        <Box size={[0.12, 0.08, 0.26]} pos={[0.08, 0.06, 0.02]} color="#9E7E58" />
      </group>

      <mesh position={[1.15, 1.65 + dustSway, -1.45]} rotation={[0.12, -0.24, -0.48]} layers={LAYER_FX}>
        <planeGeometry args={[2.8, 0.76]} />
        <meshBasicMaterial color="#FFE4AD" transparent opacity={0.07} />
      </mesh>

      <group position={[-1.98, 0, 1.56]}>
        <Box size={[0.58, 2.35, 0.34]} pos={[0, 1.18, 0]} color="#2E2219" />
      </group>
    </group>
  );
};

export const LateNightStudyOwnSketchbookDeskSet: React.FC<{ time: number }> = ({ time }) => {
  const pageLift = Math.sin(time * 1.9) * 0.025;

  return (
    <group>
      <Box size={[8.6, 0.16, 7.2]} pos={[0, -0.08, -1.1]} color="#43362C" />
      {Array.from({ length: 11 }).map((_, px) => (
        <Box
          key={`splank-${px}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.6 + px * 0.72, 0.004, -1.1]}
          color="#31261E"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.1, 0.18]} pos={[0, 2.02, -3.55]} color="#4B4B54" />
      <Box size={[0.18, 4.1, 7.2]} pos={[-3.85, 2.02, -1.1]} color="#42424B" />
      <Box size={[0.18, 4.1, 7.2]} pos={[3.85, 2.02, -1.1]} color="#3F3F48" />
      <RoomTrim w={8.2} d={6.8} h={4.0} backZ={-3.55} leftX={-3.85} color="#34281F" />

      <DetailedCityWindow
        pos={[-0.25, 2.22, -3.38]}
        w={2.45}
        h={1.95}
        isNight
        skyColor="#263858"
        curtainColor="#586378"
      />
      <WallACUnit pos={[2.35, 3.28, -3.38]} />
      <LivedInBed pos={[-2.28, 0, -2.25]} rotY={0.04} seed={3714} />
      <WardrobeCabinet pos={[2.55, 0, -2.58]} rotY={-0.16} seed={3724} />

      <group position={[0.16, 0, -0.98]}>
        <Box size={[1.42, 0.05, 0.66]} pos={[0, 0.74, 0]} color="#6C523E" />
        {[
          [-0.64, -0.27],
          [0.64, -0.27],
          [-0.64, 0.27],
          [0.64, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`sdesk-leg-${idx}`} size={[0.055, 0.74, 0.055]} pos={[lx, 0.37, lz]} color="#4B3829" />
        ))}

        <group position={[-0.46, 0.765, 0.04]} rotation={[0, 0.14, 0]}>
          {[0, 1, 2, 3].map((bIdx) => (
            <Box
              key={`manual-${bIdx}`}
              size={[0.26, 0.048, 0.34]}
              pos={[0, bIdx * 0.05 + 0.024, 0]}
              color={bIdx % 2 === 0 ? "#4D5E72" : "#6A5E52"}
            />
          ))}
          <Box size={[0.27, 0.21, 0.02]} pos={[0, 0.105, 0]} color="#B89E78" />
        </group>

        <group position={[0.06, 0.77, -0.02]} rotation={[0, -0.05, 0]}>
          <Box size={[0.42, 0.018, 0.29]} pos={[0, 0.009, 0]} color="#EFE8D8" />
          <Box
            size={[0.19, 0.006, 0.27]}
            pos={[-0.10, 0.022, 0]}
            rot={[0, 0, pageLift]}
            color="#FAF5EA"
            shadow={false}
          />
          <Box size={[0.19, 0.006, 0.27]} pos={[0.10, 0.021, 0]} color="#F6EFE2" shadow={false} />
          <Cyl r={0.007} h={0.18} pos={[0.24, 0.015, 0.06]} rot={[Math.PI / 2, 0, 0.32]} color="#B86B4C" />
        </group>

        <Cyl r={0.044} h={0.11} pos={[0.46, 0.82, -0.14]} color="#5C748C" />
        <Cyl r={0.007} h={0.17} pos={[0.45, 0.88, -0.14]} rot={[0.1, 0, 0.18]} color="#D49B54" />
        <Cyl r={0.007} h={0.16} pos={[0.48, 0.87, -0.13]} rot={[-0.1, 0, -0.15]} color="#6E8C68" />
        <DrinkMugProp pos={[0.44, 0.765, 0.14]} seed={3714} steam time={time} />

        <Cyl r={0.08} h={0.025} pos={[0.56, 0.778, -0.14]} color="#42382E" />
        <Cyl r={0.014} h={0.42} pos={[0.54, 0.98, -0.12]} rot={[0.14, 0, 0.18]} color="#42382E" />
        <Cyl r={0.12} r2={0.15} h={0.14} pos={[0.44, 1.16, -0.08]} rot={[0.18, 0, 0.36]} color="#B88E58" />
        <pointLight position={[0.32, 1.24, 0.36]} color="#FFD698" intensity={1.24} distance={4.8} decay={2} />
      </group>

      <SimpleWoodenChair pos={[0.16, 0, -1.44]} rotY={0.08} />

      <group position={[1.92, 0, 1.58]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#2A211A" />
        <Cyl r={0.022} h={1.76} pos={[0, 0.88, 0]} color="#382C22" />
        <Box size={[0.32, 0.56, 0.16]} pos={[-0.08, 1.32, 0]} color="#2D3542" />
      </group>
    </group>
  );
};

export const DuskPorchTeaCalmBoundarySet: React.FC<{ time: number }> = ({ time }) => {
  const lanternSway = Math.sin(time * 1.4) * 0.035;

  return (
    <group>
      <mesh position={[0, 7.6, -16.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#5E5668" />
      </mesh>
      <mesh position={[0, 2.8, -15.4]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.8]} />
        <meshBasicMaterial color="#DDA87C" transparent opacity={0.38} />
      </mesh>

      <Box size={[15.0, 0.16, 10.0]} pos={[0, -0.08, -3.2]} color="#4A4E46" />
      <UrbanApartmentFacade pos={[0.6, 3.8, -9.2]} width={11.2} height={7.6} seed={3715} floors={3} cols={4} />
      <OverheadWires spanX={11.5} y={4.65} zPositions={[-3.8, -6.5]} sag={0.32} />
      <PainterlyTree pos={[-2.75, 0, -4.35]} seed={3715} mood="dusk" scale={1.04} time={time} />
      <PainterlyTree pos={[3.15, 0, -5.15]} seed={3725} mood="autumn" scale={0.94} time={time} />

      <Box size={[5.8, 0.14, 3.2]} pos={[0, 0.06, -1.15]} color="#5E4634" />
      {Array.from({ length: 8 }).map((_, px) => (
        <Box
          key={`vplank-${px}`}
          size={[0.02, 0.008, 3.1]}
          pos={[-2.45 + px * 0.7, 0.132, -1.15]}
          color="#463325"
          shadow={false}
        />
      ))}
      <Box size={[1.45, 0.08, 0.42]} pos={[0, 0.04, 0.62]} color="#7A7268" />

      {[-2.55, 2.55].map((px, pIdx) => (
        <Box key={`vpost-${pIdx}`} size={[0.16, 3.15, 0.16]} pos={[px, 1.64, -2.55]} color="#4A3628" />
      ))}
      <Box size={[6.2, 0.16, 3.45]} pos={[0, 3.22, -1.20]} color="#423023" />

      <group position={[-1.95, 0.12, -2.52]}>
        <Box size={[1.25, 2.15, 0.08]} pos={[0, 1.08, 0]} color="#6E5742" />
        {Array.from({ length: 6 }).map((_, lIdx) => (
          <Box
            key={`lat-${lIdx}`}
            size={[1.15, 0.03, 0.09]}
            pos={[0, 0.35 + lIdx * 0.28, 0]}
            color="#54402F"
          />
        ))}
      </group>

      <group position={[0, 0.12, -1.04]}>
        <Box size={[0.76, 0.05, 0.64]} pos={[0, 0.72, 0]} color="#6E523D" />
        {[
          [-0.32, -0.26],
          [0.32, -0.26],
          [-0.32, 0.26],
          [0.32, 0.26],
        ].map(([lx, lz], idx) => (
          <Box key={`pt-leg-${idx}`} size={[0.052, 0.72, 0.052]} pos={[lx, 0.36, lz]} color="#4E392A" />
        ))}
        <Cyl r={0.095} h={0.12} pos={[0, 0.80, -0.04]} color="#8E5B48" />
        <DrinkMugProp pos={[-0.22, 0.745, 0.06]} seed={3715} steam time={time} />
        <DrinkMugProp pos={[0.22, 0.745, 0.06]} seed={3716} steam time={time} />
      </group>

      <SimpleWoodenChair pos={[-0.58, 0.12, -1.10]} rotY={0.84} />
      <SimpleWoodenChair pos={[0.58, 0.12, -1.10]} rotY={-0.82} />

      <group position={[0.12, 3.14, -1.04]} rotation={[0, 0, lanternSway]}>
        <Cyl r={0.012} h={0.62} pos={[0, -0.31, 0]} color="#2E2722" />
        <Cyl r={0.16} r2={0.19} h={0.24} pos={[0, -0.72, 0]} color="#DFB478" />
        <pointLight position={[0, -0.78, 0.12]} color="#FFD494" intensity={1.72} distance={5.8} decay={2} />
      </group>

      <Box size={[0.13, 0.05, 0.26]} pos={[-0.95, 0.025, 0.58]} rot={[0, 0.22, 0]} color="#7D624C" />
      <Box size={[0.13, 0.05, 0.26]} pos={[-0.76, 0.025, 0.62]} rot={[0, -0.14, 0]} color="#7D624C" />
    </group>
  );
};

export const MorningCommuterConcourseQuietTrackSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.8, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#AEBFD2" />
      </mesh>
      <mesh position={[2.8, 3.4, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.2]} />
        <meshBasicMaterial color="#F2DCAC" transparent opacity={0.42} />
      </mesh>

      <Box size={[16.0, 0.24, 5.2]} pos={[0, -0.12, -2.55]} color="#454C58" />
      <Box size={[10.5, 0.26, 4.4]} pos={[2.25, -0.11, -0.45]} color="#68523F" />
      {Array.from({ length: 12 }).map((_, px) => (
        <Box
          key={`tplank-${px}`}
          size={[0.02, 0.008, 4.2]}
          pos={[-2.2 + px * 0.8, 0.024, -0.45]}
          color="#4E3C2D"
          shadow={false}
        />
      ))}
      <Box size={[5.5, 0.26, 4.4]} pos={[-5.25, -0.11, -0.45]} color="#4E5562" />

      <group position={[0, 0, -1.78]}>
        {[-3.6, -1.2, 1.2, 3.6].map((px, pIdx) => (
          <Box key={`gpost-${pIdx}`} size={[0.10, 2.55, 0.10]} pos={[px, 1.28, 0]} color="#39414E" />
        ))}
        <Box size={[9.2, 0.08, 0.12]} pos={[0, 2.56, 0]} color="#39414E" />
        <mesh position={[0, 1.32, 0]} layers={LAYER_FX}>
          <planeGeometry args={[8.8, 2.35]} />
          <meshBasicMaterial color="#B8CCE0" transparent opacity={0.18} />
        </mesh>
      </group>

      <Box size={[15.5, 0.16, 5.8]} pos={[0, 3.88, -1.25]} color="#38404D" />
      {[-4.2, -1.4, 1.4, 4.2].map((bx, bIdx) => (
        <Box key={`truss-${bIdx}`} size={[0.16, 0.22, 5.6]} pos={[bx, 3.70, -1.25]} color="#485262" />
      ))}

      <ProceduralNPC
        lane={[
          [-14.0, 0, -2.35],
          [14.0, 0, -2.35],
        ]}
        speed={0.86}
        time={time}
        seed={3761}
        isBlank
      />
      <ProceduralNPC
        lane={[
          [-14.0, 0, -2.78],
          [14.0, 0, -2.78],
        ]}
        speed={0.78}
        time={time + 3.2}
        seed={3762}
        isBlank
      />
      <ProceduralNPC
        lane={[
          [-14.0, 0, -3.18],
          [14.0, 0, -3.18],
        ]}
        speed={0.92}
        time={time + 6.8}
        seed={3763}
        isBlank
      />

      <ParkBenchProp pos={[2.35, 0.02, -1.22]} rotY={-0.18} seed={3716} />
      <PainterlyTree pos={[4.25, 0, -4.85]} seed={3716} mood="sunny" scale={1.08} time={time} />
      <PainterlyTree pos={[1.45, 0, -5.65]} seed={3726} mood="sunny" scale={0.95} time={time} />
      <pointLight position={[2.15, 2.95, -0.45]} color="#FFE2AA" intensity={1.55} distance={6.8} decay={2} />
    </group>
  );
};

export const SunlitIndependentWoodcraftStudioSet: React.FC<{ time: number }> = ({ time }) => {
  const lampGlow = 0.88 + 0.08 * Math.sin(time * 2.5);

  return (
    <group>
      <mesh position={[2.6, 7.2, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D6C29C" />
      </mesh>
      <PainterlyTree pos={[2.65, 0, -4.95]} seed={3717} mood="sunny" scale={1.04} time={time} />

      <Box size={[8.8, 0.16, 7.4]} pos={[0, -0.08, -1.1]} color="#524032" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`wplank-${idx}`}
          size={[0.02, 0.008, 7.0]}
          pos={[-3.8 + idx * 0.76, 0.004, -1.1]}
          color="#3D2E23"
          shadow={false}
        />
      ))}
      <Box size={[5.6, 4.2, 0.18]} pos={[-1.45, 2.05, -3.45]} color="#685A4E" />
      <Box size={[1.35, 4.2, 0.18]} pos={[3.35, 2.05, -3.45]} color="#685A4E" />
      <Box size={[1.45, 1.05, 0.18]} pos={[2.0, 3.62, -3.45]} color="#685A4E" />
      <Box size={[1.45, 0.92, 0.18]} pos={[2.0, 0.46, -3.45]} color="#685A4E" />
      <Box size={[0.18, 4.2, 7.4]} pos={[-4.05, 2.05, -1.1]} color="#5C4F44" />
      <RoomTrim w={5.4} d={7.0} h={4.1} backZ={-3.45} leftX={-4.05} color="#3E2F23" />

      <group position={[2.0, 2.02, -3.36]}>
        <Box size={[1.46, 0.10, 0.18]} pos={[0, 1.12, 0]} color="#4A3729" />
        <Box size={[1.46, 0.10, 0.22]} pos={[0, -1.12, 0.02]} color="#5C4534" />
        <group position={[-0.70, 0, 0.05]} rotation={[0, 1.92, 0]}>
          <Box size={[0.68, 2.16, 0.05]} pos={[0.34, 0, 0]} color="#56402F" />
        </group>
        <group position={[0.70, 0, 0.05]} rotation={[0, -1.85, 0]}>
          <Box size={[0.68, 2.16, 0.05]} pos={[-0.34, 0, 0]} color="#56402F" />
        </group>
      </group>

      <group position={[-1.55, 2.15, -3.32]}>
        <Box size={[2.15, 1.32, 0.04]} pos={[0, 0, 0]} color="#7D634A" />
        {[-0.76, -0.44, -0.12, 0.20, 0.52, 0.80].map((tx, tIdx) => (
          <group key={`tool-${tIdx}`} position={[tx, 0.12, 0.035]}>
            <Cyl r={0.018} h={0.16} pos={[0, 0.14, 0]} color="#4A3628" />
            <Box size={[0.045, 0.22, 0.015]} pos={[0, -0.05, 0]} color="#8C949E" />
          </group>
        ))}
        <Box size={[0.52, 0.05, 0.02]} pos={[-0.45, -0.36, 0.035]} color="#B89868" />
        <Box size={[0.05, 0.36, 0.02]} pos={[-0.45, -0.20, 0.035]} color="#B89868" />
      </group>

      <group position={[-2.95, 0, -2.75]}>
        <Box size={[1.48, 2.08, 0.44]} pos={[0, 1.04, 0]} color="#56402F" />
        {[0.52, 1.04, 1.56].map((sy, sIdx) => (
          <group key={`wshelf-${sIdx}`}>
            <Box size={[1.40, 0.045, 0.40]} pos={[0, sy, 0.02]} color="#6B513D" />
            <Cyl r={0.10} h={0.22} pos={[-0.38, sy + 0.13, 0.04]} color="#C8B494" />
            <Box size={[0.24, 0.24, 0.22]} pos={[0.26, sy + 0.14, 0.04]} color="#8E6E4E" />
          </group>
        ))}
      </group>

      <group position={[-0.68, 0, -1.18]}>
        <Box size={[1.18, 0.06, 0.62]} pos={[0, 0.78, 0]} color="#755842" />
        {[
          [-0.52, -0.25],
          [0.52, -0.25],
          [-0.52, 0.25],
          [0.52, 0.25],
        ].map(([lx, lz], idx) => (
          <Box key={`wbleg-${idx}`} size={[0.065, 0.78, 0.065]} pos={[lx, 0.39, lz]} color="#523D2D" />
        ))}
        <Box size={[1.04, 0.04, 0.38]} pos={[0, 0.22, 0]} color="#634A37" />

        <group position={[0.34, 0.81, 0.02]}>
          <Box size={[0.24, 0.32, 0.24]} pos={[0, 0.16, 0]} color="#6E503A" />
          <mesh position={[0, 0.16, 0]} layers={LAYER_FX}>
            <boxGeometry args={[0.19, 0.26, 0.19]} />
            <meshBasicMaterial color="#FFE3AA" transparent opacity={0.85 * lampGlow} />
          </mesh>
        </group>

        <Box size={[0.22, 0.07, 0.08]} pos={[-0.24, 0.845, 0.08]} rot={[0, 0.26, 0]} color="#5C4432" />
        <Cyl r={0.012} h={0.22} pos={[-0.08, 0.82, 0.18]} rot={[Math.PI / 2, 0, 0.42]} color="#9E7E58" />
      </group>

      {[-0.95, -0.55, -0.18, 0.15].map((sx, sIdx) => (
        <Box
          key={`shaving-${sIdx}`}
          size={[0.07, 0.015, 0.04]}
          pos={[sx, 0.01, -0.68 + (sIdx % 2) * 0.16]}
          rot={[0, sIdx * 0.5, 0]}
          color="#D8BE96"
          shadow={false}
        />
      ))}

      <pointLight position={[0.45, 1.95, -1.25]} color="#FFE0A4" intensity={1.72} distance={6.0} decay={2} />

      <group position={[-1.98, 0, 1.56]}>
        <Box size={[0.14, 2.45, 0.38]} pos={[0, 1.22, 0]} color="#2F231A" />
        <Box size={[0.52, 0.05, 0.34]} pos={[0.22, 0.92, 0]} color="#3D2E22" />
      </group>
    </group>
  );
};

export const DuskBalconyBlessingYoungTravelerSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -16.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#35405C" />
      </mesh>
      <mesh position={[0, 2.4, -15.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.5]} />
        <meshBasicMaterial color="#D69E72" transparent opacity={0.36} />
      </mesh>

      <Box size={[18.0, 0.22, 11.0]} pos={[0, -1.76, -5.2]} color="#2C323E" />
      <mesh position={[0.4, -1.64, -3.55]} rotation={[-Math.PI / 2, 0, 0.06]} layers={LAYER_FX}>
        <planeGeometry args={[15.5, 1.55]} />
        <meshBasicMaterial color="#4D525E" />
      </mesh>

      <UrbanApartmentFacade pos={[0.35, 3.8, -9.8]} width={12.0} height={7.6} seed={3718} isNight floors={4} cols={4} />
      <OverheadWires spanX={12.0} y={4.8} zPositions={[-4.2, -7.2]} sag={0.36} />
      <StreetLampProp pos={[1.95, -1.65, -3.95]} rotY={-0.35} height={4.2} lit />
      <PainterlyTree pos={[-2.65, -1.65, -4.55]} seed={3718} mood="dusk" scale={1.06} time={time} />
      <PainterlyTree pos={[3.85, -1.65, -5.25]} seed={3728} mood="night" scale={0.96} time={time} />

      <ProceduralNPC
        lane={[
          [-13.0, -1.65, -3.45],
          [13.0, -1.65, -3.45],
        ]}
        speed={0.66}
        time={time + 10.5}
        seed={3788}
        isBlank={false}
      />

      <Box size={[6.6, 0.24, 2.8]} pos={[-0.45, -0.12, -0.15]} color="#464B56" />
      <Box size={[6.6, 1.55, 0.24]} pos={[-0.45, -0.96, -1.42]} color="#383D48" />
      {Array.from({ length: 9 }).map((_, tx) => (
        <Box
          key={`btile-${tx}`}
          size={[0.02, 0.008, 2.6]}
          pos={[-3.2 + tx * 0.7, 0.005, -0.15]}
          color="#333842"
          shadow={false}
        />
      ))}

      <group position={[-0.45, 0, -1.16]}>
        <Box size={[6.4, 0.055, 0.07]} pos={[0, 0.96, 0]} color="#262B34" />
        <Box size={[6.4, 0.035, 0.045]} pos={[0, 0.14, 0]} color="#262B34" />
        {Array.from({ length: 17 }).map((_, bIdx) => (
          <Cyl key={`bbar-${bIdx}`} r={0.016} h={0.82} pos={[-2.88 + bIdx * 0.36, 0.55, 0]} color="#2B313C" />
        ))}
      </group>

      <group position={[-1.38, 0, -0.78]}>
        <Cyl r={0.18} h={0.04} pos={[0, 0.52, 0]} color="#68503D" />
        {[-0.11, 0.11].map((lx, lIdx) => (
          <React.Fragment key={`stool-leg-${lIdx}`}>
            <Cyl r={0.018} h={0.52} pos={[lx, 0.26, -0.09]} color="#4B3829" />
            <Cyl r={0.018} h={0.52} pos={[lx, 0.26, 0.09]} color="#4B3829" />
          </React.Fragment>
        ))}
        <DrinkMugProp pos={[0.02, 0.54, 0.02]} seed={3718} steam time={time} />
      </group>

      <group position={[-2.65, 0, -0.35]}>
        <Box size={[0.18, 3.4, 2.2]} pos={[0, 1.7, 0]} color="#564F4A" />
        <Box size={[0.08, 2.25, 1.15]} pos={[0.12, 1.15, 0.15]} color="#4A392C" />
        <mesh position={[0.17, 1.35, 0.15]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.92, 1.45]} />
          <meshBasicMaterial color="#FFE0A6" transparent opacity={0.46} />
        </mesh>
      </group>

      <pointLight position={[-1.45, 1.85, 0.25]} color="#FFD292" intensity={1.42} distance={5.4} decay={2} />
    </group>
  );
};
