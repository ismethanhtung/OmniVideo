// EP31 Act III — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Bước ra khỏi vùng an toàn âm ỉ — Tháo dây neo và mua tấm vé khởi hành (Shots 13–18)"
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const midnightStudyLampMapUnfoldedLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#252E42",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-2.2, 4.4, 2.8], color: "#F4C98C", intensity: 1.16, shadow: 11 },
  hemi: { sky: "#6E82A8", ground: "#312924", intensity: 0.62 },
  exposure: 0.96,
  bloom: 0.50,
  aperture: 0.40,
};

export const cobblerBenchWalkingBootsLook: Look = {
  ...nostalgicDuskLook,
  fog: "#38302B",
  fogNear: 5.6,
  fogFar: 22,
  sun: { pos: [2.4, 4.6, 2.2], color: "#F5CA8E", intensity: 1.28, shadow: 12 },
  hemi: { sky: "#9C8B7A", ground: "#332922", intensity: 0.64 },
  exposure: 0.96,
  bloom: 0.48,
  aperture: 0.40,
};

export const rainWashedAwningSteppingOutLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#243248",
  fogNear: 6.4,
  fogFar: 28,
  sun: { pos: [2.6, 5.2, -6.4], color: "#F4C68A", intensity: 1.32, shadow: 14 },
  hemi: { sky: "#6880A6", ground: "#252D3C", intensity: 0.66 },
  exposure: 0.96,
  bloom: 0.56,
  aperture: 0.38,
};

export const warmMusicBookshopDoorwayLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3A333C",
  fogNear: 6.0,
  fogFar: 26,
  sun: { pos: [-2.4, 4.8, 3.2], color: "#F6CA8E", intensity: 1.34, shadow: 13 },
  hemi: { sky: "#9C8D96", ground: "#342B26", intensity: 0.66 },
  exposure: 0.97,
  bloom: 0.54,
  aperture: 0.38,
};

export const dawnHarborPierUntyingSkiffLook: Look = {
  ...melancholyAlleyLook,
  fog: "#5A5260",
  fogNear: 7.0,
  fogFar: 32,
  sun: { pos: [4.2, 4.8, -14.0], color: "#FFD094", intensity: 1.58, shadow: 15 },
  hemi: { sky: "#C4A89E", ground: "#364458", intensity: 0.72 },
  exposure: 0.98,
  bloom: 0.54,
  aperture: 0.36,
};

export const bustlingStationConcourseTicketLook: Look = {
  ...mutedOfficeLook,
  fog: "#5C6472",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [-3.6, 6.4, 2.8], color: "#FFE0AA", intensity: 1.48, shadow: 15 },
  hemi: { sky: "#B8C0CC", ground: "#464C56", intensity: 0.72 },
  exposure: 0.97,
  bloom: 0.46,
  aperture: 0.38,
};

export const MidnightStudyLampOpeningOldDrawerSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.8, 0.16, 7.2]} pos={[0, -0.08, -1.2]} color="#4B3A2D" />
      {Array.from({ length: 11 }).map((_, fx) => (
        <Box
          key={`splank-${fx}`}
          size={[0.02, 0.01, 6.8]}
          pos={[-3.8 + fx * 0.76, 0.004, -1.2]}
          color="#37291F"
          shadow={false}
        />
      ))}
      <Box size={[8.8, 4.2, 0.18]} pos={[0, 2.05, -3.55]} color="#4B5262" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.85, 2.05, -1.2]} color="#434A58" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.85, 2.05, -1.2]} color="#404754" />
      <RoomTrim w={7.8} d={6.8} h={4.1} backZ={-3.55} leftX={-3.85} color="#392B21" />

      <DetailedCityWindow
        pos={[1.65, 2.22, -3.38]}
        w={2.35}
        h={1.92}
        isNight
        skyColor="#2A3E62"
        curtainColor="#525E74"
        sunMoonX={0.78}
        sunMoonY={0.60}
      />
      <WallPosterCluster pos={[-0.45, 2.28, -3.42]} />
      <LivedInBed pos={[-2.38, 0, -2.05]} rotY={Math.PI / 2} seed={3141} />
      <WardrobeCabinet pos={[2.88, 0, -2.42]} rotY={-0.38} seed={3142} />

      <group position={[0.15, 0, -0.68]}>
        <Box size={[1.96, 0.06, 0.68]} pos={[0, 0.75, 0]} color="#624835" />
        <Box size={[0.52, 0.72, 0.62]} pos={[-0.68, 0.36, 0]} color="#513B2B" />
        <Box size={[0.52, 0.72, 0.62]} pos={[0.68, 0.36, 0]} color="#513B2B" />

        <group position={[0, 0.63, 0.32]}>
          <Box size={[0.72, 0.11, 0.44]} pos={[0, 0, 0]} color="#6C503B" />
          <Box size={[0.64, 0.02, 0.38]} pos={[0, -0.03, 0]} color="#3A2D24" />
          <Cyl r={0.018} h={0.06} pos={[0, 0.01, 0.24]} rot={[Math.PI / 2, 0, 0]} color="#B89B62" />
        </group>

        <group position={[-0.06, 0.785, 0.04]} rotation={[0, 0.06, 0]}>
          <Box size={[0.84, 0.014, 0.46]} pos={[0, 0.008, 0]} color="#E6D8B8" />
          <Box size={[0.012, 0.018, 0.44]} pos={[-0.22, 0.012, 0]} color="#C8B692" shadow={false} />
          <Box size={[0.012, 0.018, 0.44]} pos={[0.22, 0.012, 0]} color="#C8B692" shadow={false} />
          <Box size={[0.52, 0.018, 0.014]} pos={[0.02, 0.014, -0.05]} rot={[0, 0.34, 0]} color="#B85A48" shadow={false} />
          <Box size={[0.40, 0.018, 0.014]} pos={[-0.12, 0.014, 0.08]} rot={[0, -0.28, 0]} color="#4E7494" shadow={false} />
          <Cyl r={0.055} h={0.026} pos={[0.30, 0.024, 0.13]} color="#B8985A" />
          <mesh position={[0.30, 0.039, 0.13]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.042, 14]} />
            <meshBasicMaterial color="#F4EFE2" />
          </mesh>
        </group>

        <Box size={[0.28, 0.018, 0.19]} pos={[-0.68, 0.79, 0.12]} rot={[0, -0.22, 0]} color="#DEC898" />
        <Box size={[0.16, 0.022, 0.22]} pos={[-0.66, 0.79, -0.12]} rot={[0, 0.14, 0]} color="#2E4264" />
        <Cyl r={0.009} h={0.20} pos={[0.44, 0.79, 0.14]} rot={[0, 0.42, Math.PI / 2]} color="#2B2420" />
        <DrinkMugProp pos={[0.64, 0.78, 0.14]} seed={3144} steam time={time} />

        <group position={[0.72, 0.78, -0.18]}>
          <Cyl r={0.11} h={0.04} pos={[0, 0.02, 0]} color="#A88B58" />
          <Cyl r={0.016} h={0.42} pos={[0.04, 0.22, -0.04]} rot={[0.12, 0, -0.18]} color="#3A342E" />
          <Cyl r={0.14} h={0.16} pos={[-0.08, 0.44, 0.04]} rot={[0.24, 0, 0.36]} color="#C2965C" />
          <pointLight position={[-0.22, 0.56, 0.22]} color="#FFD696" intensity={1.62} distance={5.2} decay={2} />
        </group>

        <group position={[0, 0, -0.50]}>
          <Box size={[0.48, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#4E392A" />
          <Box size={[0.46, 0.48, 0.05]} pos={[0, 0.71, -0.21]} color="#4E392A" />
          {[-0.19, 0.19].map((lx, lIdx) => (
            <group key={`mchair-${lIdx}`}>
              <Box size={[0.05, 0.45, 0.05]} pos={[lx, 0.225, -0.19]} color="#3B2B1F" />
              <Box size={[0.05, 0.45, 0.05]} pos={[lx, 0.225, 0.19]} color="#3B2B1F" />
            </group>
          ))}
        </group>
      </group>

      <group position={[2.04, 0, 1.74]}>
        <Box size={[0.54, 2.25, 0.38]} pos={[0, 1.12, 0]} color="#2E231B" />
      </group>
    </group>
  );
};

export const CobblerBenchLacingWalkingBootsSet: React.FC<{ time: number }> = ({ time }) => {
  const shadeSway = Math.sin(time * 0.9) * 0.018;

  return (
    <group>
      <Box size={[7.8, 0.16, 6.8]} pos={[0, -0.08, -1.0]} color="#47372B" />
      {Array.from({ length: 10 }).map((_, fx) => (
        <Box
          key={`wplank-${fx}`}
          size={[0.024, 0.01, 6.4]}
          pos={[-3.3 + fx * 0.74, 0.004, -1.0]}
          color="#33261D"
          shadow={false}
        />
      ))}
      <Box size={[7.8, 4.1, 0.18]} pos={[0, 2.02, -3.25]} color="#5A5046" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.35, 2.02, -1.0]} color="#4F463D" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.45, 2.02, -1.0]} color="#4B423A" />
      <RoomTrim w={6.8} d={6.4} h={4.0} backZ={-3.25} leftX={-3.35} color="#382A20" />

      <group position={[-0.95, 0, -2.55]}>
        <Box size={[2.55, 0.08, 0.76]} pos={[0, 0.86, 0]} color="#684E3A" />
        {[-1.12, 1.12].map((lx, lIdx) => (
          <group key={`wbleg-${lIdx}`}>
            <Box size={[0.09, 0.84, 0.09]} pos={[lx, 0.42, -0.28]} color="#4D392A" />
            <Box size={[0.09, 0.84, 0.09]} pos={[lx, 0.42, 0.28]} color="#4D392A" />
          </group>
        ))}
        <Box size={[2.28, 0.04, 0.56]} pos={[0, 0.24, 0]} color="#564030" />

        <group position={[-0.68, 0.90, 0.06]}>
          <Box size={[0.24, 0.06, 0.18]} pos={[0, 0.03, 0]} color="#2F343D" />
          <Cyl r={0.032} h={0.28} pos={[0, 0.18, 0]} color="#383E48" />
          <Box size={[0.28, 0.09, 0.11]} pos={[0.04, 0.34, 0]} rot={[0, 0.22, -0.08]} color="#454C58" />
        </group>

        <Cyl r={0.08} h={0.38} pos={[0.12, 1.09, -0.14]} rot={[0, 0, Math.PI / 2]} color="#7D5238" />
        <Cyl r={0.07} h={0.34} pos={[0.18, 1.22, -0.16]} rot={[0, 0.12, Math.PI / 2]} color="#623F2B" />
        <Cyl r={0.065} h={0.05} pos={[0.68, 0.93, 0.10]} color="#B89B5E" />
        <Box size={[0.18, 0.06, 0.09]} pos={[0.92, 0.93, 0.08]} rot={[0, -0.24, 0]} color="#543D2C" />
        <Cyl r={0.018} h={0.26} pos={[-0.22, 0.92, 0.18]} rot={[0, 0.35, Math.PI / 2]} color="#8C6A46" />
        <Cyl r={0.048} h={0.12} pos={[-0.12, 0.94, 0.22]} rot={[Math.PI / 2, 0, 0.35]} color="#4B382A" />

        <Box size={[2.35, 0.88, 0.04]} pos={[0, 1.68, -0.52]} color="#4A382A" />
        {Array.from({ length: 7 }).map((_, tIdx) => (
          <Box
            key={`hang-tool-${tIdx}`}
            size={[0.04, 0.28 + (tIdx % 3) * 0.06, 0.03]}
            pos={[-0.96 + tIdx * 0.32, 1.68, -0.48]}
            color={tIdx % 2 === 0 ? "#7E8692" : "#8E6E4A"}
          />
        ))}
      </group>

      <group position={[2.08, 0, -2.35]}>
        <Box size={[1.28, 2.75, 0.14]} pos={[0, 1.38, -0.78]} color="#46362A" />
        <group position={[-0.56, 0, -0.74]} rotation={[0, 0.48, 0]}>
          <Box size={[1.12, 2.62, 0.07]} pos={[0.56, 1.31, 0]} color="#5A4534" />
          <Cyl r={0.028} h={0.09} pos={[0.96, 1.12, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#B89B62" />
        </group>
        <mesh position={[0.24, 1.35, -0.84]} layers={LAYER_FX}>
          <planeGeometry args={[0.68, 2.55]} />
          <meshBasicMaterial color="#FFE4AC" transparent opacity={0.44} />
        </mesh>

        <group position={[-0.48, 0, -0.18]} rotation={[0, -0.28, 0]}>
          <Box size={[0.42, 0.56, 0.28]} pos={[0, 0.28, 0]} color="#5C6B54" />
          <Box size={[0.44, 0.16, 0.30]} pos={[0, 0.52, 0]} color="#4D5B46" />
          <Cyl r={0.075} h={0.42} pos={[0, 0.64, -0.02]} rot={[0, 0, Math.PI / 2]} color="#C8B288" />
          <Box size={[0.05, 0.34, 0.03]} pos={[-0.11, 0.38, 0.16]} color="#6E4E38" />
          <Box size={[0.05, 0.34, 0.03]} pos={[0.11, 0.38, 0.16]} color="#6E4E38" />
        </group>
      </group>

      <group position={[0.22, 0, -0.68]}>
        <Box size={[1.42, 0.02, 0.96]} pos={[0, 0.01, 0.18]} color="#8C7B62" />
        <Box size={[0.54, 0.06, 0.44]} pos={[0, 0.45, 0]} color="#5E4634" />
        {[
          [-0.21, -0.16],
          [0.21, -0.16],
          [-0.21, 0.16],
          [0.21, 0.16],
        ].map(([lx, lz], idx) => (
          <Box key={`sleg-${idx}`} size={[0.055, 0.45, 0.055]} pos={[lx, 0.225, lz]} color="#4A3628" />
        ))}

        {[0.28, 0.48].map((bx, bIdx) => (
          <group key={`boot-${bIdx}`} position={[bx, 0.02, 0.48]} rotation={[0, bIdx === 0 ? 0.12 : -0.08, 0]}>
            <Box size={[0.15, 0.04, 0.34]} pos={[0, 0.02, 0]} color="#2F2620" />
            <Box size={[0.14, 0.11, 0.31]} pos={[0, 0.09, -0.01]} color="#7D4E34" />
            <Box size={[0.13, 0.14, 0.14]} pos={[0, 0.18, -0.08]} color="#6E442D" />
            <Box size={[0.08, 0.02, 0.12]} pos={[0, 0.15, 0.04]} color="#C8B48E" />
          </group>
        ))}

        <group position={[-0.92, 0.02, 0.12]}>
          <Box size={[0.13, 0.07, 0.29]} pos={[-0.09, 0.035, 0]} color="#52565E" />
          <Box size={[0.13, 0.07, 0.29]} pos={[0.09, 0.035, 0]} color="#52565E" />
        </group>
      </group>

      <group position={[0.05, 3.82, -0.82]} rotation={[0, 0, shadeSway]}>
        <Cyl r={0.012} h={1.06} pos={[0, -0.53, 0]} color="#2A2420" />
        <Cyl r={0.24} h={0.15} pos={[0, -1.08, 0]} color="#4B6254" />
        <mesh position={[0, -1.16, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.19, 16]} />
          <meshBasicMaterial color="#FFE3AB" />
        </mesh>
        <pointLight position={[0, -1.28, 0.16]} color="#FFD696" intensity={1.58} distance={5.8} decay={2} />
      </group>

      <group position={[-1.98, 0, 1.72]}>
        <Box size={[0.42, 2.65, 0.42]} pos={[0, 1.32, 0]} color="#2B211A" />
      </group>
    </group>
  );
};

export const RainWashedAwningSteppingOutCornerSet: React.FC<{ time: number }> = ({ time }) => {
  const dropFall = 2.38 - ((time * 1.15) % 2.25);

  return (
    <group>
      <Box size={[16.5, 0.22, 10.2]} pos={[0, -0.11, -1.4]} color="#222936" />
      <Box size={[5.8, 0.16, 7.6]} pos={[-3.4, 0.08, -1.5]} color="#3E4450" />
      <Box size={[0.20, 0.18, 7.6]} pos={[-0.55, 0.09, -1.5]} color="#58606E" />

      <mesh position={[1.45, 0.008, -0.95]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.65, 1.12, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.38, 28]} />
        <meshBasicMaterial color="#6D8AB2" transparent opacity={0.32} />
      </mesh>
      <mesh position={[1.65, 0.010, -1.15]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.25, 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.82, 22]} />
        <meshBasicMaterial color="#F2C88E" transparent opacity={0.26} />
      </mesh>

      <mesh position={[1.5, 4.2, -13.5]} layers={LAYER_FX}>
        <planeGeometry args={[28, 12]} />
        <meshBasicMaterial color="#3B4F72" />
      </mesh>
      <mesh position={[2.2, 1.65, -13.2]} layers={LAYER_FX}>
        <planeGeometry args={[20, 3.8]} />
        <meshBasicMaterial color="#F0BE86" transparent opacity={0.46} />
      </mesh>

      <UrbanApartmentFacade pos={[2.8, 3.8, -7.85]} width={8.6} floors={3} isNight={false} seed={3151} />
      <PainterlyTree pos={[5.2, 0, -5.25]} scale={1.08} seed={3152} mood="rainy" time={time} />
      <PainterlyTree pos={[-0.35, 0, -6.45]} scale={0.96} seed={3153} mood="dusk" time={time} />
      <OverheadWires spanX={13.5} y={4.65} zPositions={[-3.2, -5.8]} sag={0.34} />
      <StreetLampProp pos={[3.15, 0, -2.65]} rotY={Math.PI} height={4.3} lit />

      <group position={[-2.65, 0.16, -1.55]}>
        <Box size={[3.65, 3.95, 4.85]} pos={[-0.45, 1.98, 0]} color="#4D4640" />
        <mesh position={[1.39, 1.55, 0.25]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.15, 1.58]} />
          <meshBasicMaterial color="#FFE09E" transparent opacity={0.78} />
        </mesh>
        <Box size={[0.12, 1.72, 2.28]} pos={[1.36, 1.55, 0.25]} color="#3F3228" />

        <group position={[1.95, 2.56, 0.15]} rotation={[0, 0, -0.22]}>
          <Box size={[1.48, 0.06, 3.85]} pos={[0, 0, 0]} color="#6E4A3A" />
          {Array.from({ length: 10 }).map((_, rIdx) => (
            <Box
              key={`rib-${rIdx}`}
              size={[1.46, 0.03, 0.14]}
              pos={[0, 0.04, -1.68 + rIdx * 0.37]}
              color={rIdx % 2 === 0 ? "#7D5542" : "#5E4032"}
            />
          ))}
        </group>
        <Cyl r={0.018} h={1.25} pos={[1.88, 2.15, -1.55]} rot={[0, 0, 0.58]} color="#2F3540" />
        <Cyl r={0.018} h={1.25} pos={[1.88, 2.15, 1.85]} rot={[0, 0, 0.58]} color="#2F3540" />

        <mesh position={[2.62, dropFall, 0.42]} layers={LAYER_FX}>
          <circleGeometry args={[0.018, 8]} />
          <meshBasicMaterial color="#DCEBFA" transparent opacity={0.82} />
        </mesh>

        <group position={[1.18, 0, 1.32]}>
          <Cyl r={0.036} h={0.86} pos={[0, 0.43, 0]} rot={[0.08, 0, 0.16]} color="#38485C" />
          <Cyl r={0.012} h={0.18} pos={[0.08, 0.88, 0.03]} rot={[0.08, 0, 0.16]} color="#5C4432" />
        </group>
      </group>

      <pointLight position={[-0.65, 2.35, -1.15]} color="#FFD492" intensity={1.52} distance={6.2} decay={2} />

      <group position={[2.12, 0, 1.78]}>
        <Cyl r={0.09} h={0.92} pos={[0, 0.46, 0]} color="#232934" />
        <mesh position={[-0.24, 0.38, -0.12]} rotation={[0, 0.35, 0]} layers={LAYER_FX}>
          <ringGeometry args={[0.28, 0.33, 20]} />
          <meshBasicMaterial color="#1F2530" side={2} />
        </mesh>
      </group>
    </group>
  );
};

export const WarmMusicBookshopPushingDoorOpenSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const doorAngle = -0.12 - Math.min(1, Math.max(0, (u - 0.25) / 0.55)) * 0.82;

  return (
    <group>
      <Box size={[13.5, 0.20, 8.6]} pos={[0, -0.10, -1.2]} color="#3A3634" />
      {Array.from({ length: 12 }).map((_, cx) => (
        <Box
          key={`cobble-${cx}`}
          size={[0.03, 0.012, 3.8]}
          pos={[-4.95 + cx * 0.9, 0.005, 0.55]}
          color="#2C2826"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -2.15]}>
        <Box size={[8.6, 4.35, 2.4]} pos={[0, 2.18, -1.18]} color="#6E473B" />
        <Box size={[8.8, 0.28, 0.42]} pos={[0, 3.38, 0.14]} color="#433226" />
        <Box size={[2.95, 0.95, 0.22]} pos={[-2.55, 0.48, 0.04]} color="#3E2E23" />
        <Box size={[2.95, 0.95, 0.22]} pos={[2.55, 0.48, 0.04]} color="#3E2E23" />

        {[-2.45, 2.45].map((wx, wIdx) => (
          <group key={`shop-bay-${wIdx}`} position={[wx, 1.98, 0.08]}>
            <Box size={[2.48, 2.05, 0.16]} pos={[0, 0, 0]} color="#4B372A" />
            <mesh position={[0, 0, 0.09]} layers={LAYER_FX}>
              <planeGeometry args={[2.24, 1.82]} />
              <meshBasicMaterial color="#FFE2A4" transparent opacity={0.82} />
            </mesh>
            <Box size={[0.05, 1.84, 0.18]} pos={[-0.74, 0, 0.02]} color="#4B372A" />
            <Box size={[0.05, 1.84, 0.18]} pos={[0.74, 0, 0.02]} color="#4B372A" />

            {wIdx === 0 ? (
              <group position={[0, -0.08, -0.22]}>
                {[-0.62, 0.0, 0.62].map((gx, gIdx) => (
                  <group key={`disp-guitar-${gIdx}`} position={[gx, 0.12, 0]} rotation={[0, 0, (gIdx - 1) * 0.06]}>
                    <Cyl r={0.18} h={0.08} pos={[0, -0.18, 0]} rot={[Math.PI / 2, 0, 0]} color="#9E623C" />
                    <Cyl r={0.13} h={0.08} pos={[0, 0.06, 0]} rot={[Math.PI / 2, 0, 0]} color="#A86B42" />
                    <Box size={[0.06, 0.46, 0.05]} pos={[0, 0.38, 0]} color="#4D3526" />
                  </group>
                ))}
              </group>
            ) : (
              <group position={[0, -0.35, -0.22]}>
                <StuffedBookshelf pos={[0, -0.55, -0.18]} w={1.85} h={1.65} />
              </group>
            )}
          </group>
        ))}

        <group position={[0, 0, -0.18]}>
          <Box size={[1.76, 0.12, 0.98]} pos={[0, 0.06, 0.39]} color="#5C544C" />
          <Box size={[0.16, 3.12, 0.34]} pos={[-0.78, 1.56, 0.12]} color="#423125" />
          <Box size={[0.16, 3.12, 0.34]} pos={[0.78, 1.56, 0.12]} color="#423125" />
          <Box size={[1.72, 0.18, 0.36]} pos={[0, 3.04, 0.12]} color="#423125" />
          <mesh position={[0, 1.52, -0.38]} layers={LAYER_FX}>
            <planeGeometry args={[1.44, 2.86]} />
            <meshBasicMaterial color="#FFE6AE" />
          </mesh>

          <group position={[-0.68, 0.12, 0.12]} rotation={[0, doorAngle, 0]}>
            <Box size={[1.34, 2.78, 0.07]} pos={[0.67, 1.39, 0]} color="#563F2E" />
            <mesh position={[0.67, 1.66, 0.042]} layers={LAYER_FX}>
              <planeGeometry args={[1.02, 1.52]} />
              <meshBasicMaterial color="#FFF0C4" transparent opacity={0.76} />
            </mesh>
            <Cyl r={0.022} h={0.28} pos={[1.18, 1.18, 0.07]} color="#C8A862" />
          </group>
        </group>

        <group position={[1.18, 3.08, 0.42]}>
          <Box size={[0.68, 0.05, 0.05]} pos={[-0.12, 0.16, 0]} color="#262A32" />
          <Cyl r={0.24} h={0.04} pos={[0.12, -0.12, 0]} rot={[0, Math.PI / 2, 0]} color="#533D2D" />
          <Cyl r={0.14} h={0.05} pos={[0.12, -0.12, 0]} rot={[0, Math.PI / 2, 0]} color="#C8A666" />
        </group>
      </group>

      <PainterlyTree pos={[-4.95, 0, -1.65]} scale={1.06} seed={3156} mood="dusk" time={time} />
      <StreetLampProp pos={[4.35, 0, -0.95]} rotY={Math.PI} height={4.2} lit />
      <pointLight position={[0, 2.35, -1.45]} color="#FFD694" intensity={1.65} distance={6.4} decay={2} />

      <group position={[-2.08, 0, 1.76]}>
        <Box size={[0.64, 3.85, 0.54]} pos={[0, 1.92, 0]} color="#352620" />
      </group>
    </group>
  );
};

export const DawnHarborPierUntyingSkiffRopeSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const skiffDrift = Math.max(0, (u - 0.35) / 0.65);
  const bob = Math.sin(time * 1.85) * 0.042;
  const pitch = Math.cos(time * 1.5) * 0.038;

  return (
    <group>
      <mesh position={[0, -0.30, -6.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[30, 24]} />
        <meshBasicMaterial color="#2D3E58" />
      </mesh>
      {Array.from({ length: 16 }).map((_, wIdx) => (
        <mesh
          key={`dawn-wave-${wIdx}`}
          position={[((wIdx * 2.1) % 10) - 4.4 + Math.sin(time * 1.2 + wIdx) * 0.25, -0.285, -1.6 - wIdx * 0.95]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.65, 0.06]} />
          <meshBasicMaterial color={wIdx > 5 ? "#F6C88E" : "#8AA6C8"} transparent opacity={0.42} />
        </mesh>
      ))}

      <mesh position={[0, 4.6, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[64, 22]} />
        <meshBasicMaterial color="#5A6482" />
      </mesh>
      <mesh position={[0, 2.2, -16.1]} layers={LAYER_FX}>
        <planeGeometry args={[64, 14]} />
        <meshBasicMaterial color="#F4B882" transparent opacity={0.28} />
      </mesh>
      <mesh position={[3.45, 2.45, -15.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.68, 26]} />
        <meshBasicMaterial color="#FFF0BE" transparent opacity={0.88} />
      </mesh>

      {[-2.4, -1.6, -0.9].map((bx, bIdx) => (
        <group key={`gull-${bIdx}`} position={[bx + u * 1.4, 3.45 + bIdx * 0.28, -11.5]} rotation={[0, 0, 0.08]}>
          <Box size={[0.22, 0.02, 0.02]} pos={[-0.09, 0, 0]} rot={[0, 0, 0.28]} color="#2B3140" shadow={false} />
          <Box size={[0.22, 0.02, 0.02]} pos={[0.09, 0, 0]} rot={[0, 0, -0.28]} color="#2B3140" shadow={false} />
        </group>
      ))}

      <group position={[0.92, 0, -0.82]}>
        <Box size={[4.35, 0.14, 6.2]} pos={[0, 0.15, 0.35]} color="#5C4838" />
        {Array.from({ length: 15 }).map((_, pIdx) => (
          <Box
            key={`dpier-${pIdx}`}
            size={[4.26, 0.03, 0.35]}
            pos={[0, 0.23, -2.42 + pIdx * 0.39]}
            color={pIdx % 2 === 0 ? "#6B5442" : "#5E4939"}
          />
        ))}
        {[
          [-1.92, -2.25],
          [-1.92, -0.45],
          [-1.92, 1.35],
          [1.92, -2.25],
        ].map(([px, pz], idx) => (
          <Cyl key={`dpiling-${idx}`} r={0.14} h={1.38} pos={[px, 0.26, pz]} color="#453529" />
        ))}

        <Cyl r={0.15} h={0.38} pos={[-1.65, 0.42, -0.52]} color="#4B3B2E" />
        <Cyl r={0.24} h={0.07} pos={[-1.08, 0.28, -0.35]} color="#8E4A2E" />
        <Cyl r={0.18} h={0.06} pos={[-1.02, 0.33, -0.32]} color="#743B24" />
      </group>

      {Array.from({ length: 6 }).map((_, rIdx) => {
        const f = rIdx / 5;
        const rx = -0.78 - f * (0.86 + skiffDrift * 0.42);
        const ry = 0.44 - f * 0.46 - Math.sin(f * Math.PI) * (0.18 + skiffDrift * 0.12);
        const rz = -1.32 - f * skiffDrift * 0.32;
        return (
          <Cyl
            key={`hemp-${rIdx}`}
            r={0.018}
            h={0.24}
            pos={[rx, ry, rz]}
            rot={[0.15, -0.25, 1.18]}
            color="#B89E72"
          />
        );
      })}

      <group
        position={[-1.95 - skiffDrift * 0.48, -0.20 + bob, -1.12 - skiffDrift * 0.38]}
        rotation={[pitch, 0.38 + skiffDrift * 0.18, bob * 0.8]}
      >
        <Box size={[0.98, 0.36, 2.32]} pos={[0, 0.18, 0]} color="#E6DFD0" />
        <Box size={[1.04, 0.09, 2.38]} pos={[0, 0.35, 0]} color="#4E6B7E" />
        <Box size={[0.80, 0.24, 2.02]} pos={[0, 0.24, 0]} color="#6E5540" />
        {[-0.58, 0.08, 0.68].map((tz, tIdx) => (
          <Box key={`skiff-seat-${tIdx}`} size={[0.90, 0.045, 0.24]} pos={[0, 0.32, tz]} color="#7E624A" />
        ))}
        <Cyl r={0.022} h={1.78} pos={[-0.58, 0.38, 0.08]} rot={[0.08, 0.22, 1.38]} color="#B69668" />
        <Cyl r={0.022} h={1.78} pos={[0.58, 0.38, 0.08]} rot={[0.08, -0.22, -1.38]} color="#B69668" />
        <Box size={[0.38, 0.28, 0.24]} pos={[0, 0.42, -0.58]} color="#5C6B54" />
      </group>

      <pointLight position={[0.45, 2.45, -1.25]} color="#FFD699" intensity={1.45} distance={7.2} decay={2} />

      <group position={[2.16, 0, 1.78]}>
        <Cyl r={0.17} h={2.15} pos={[0, 0.82, 0]} color="#2D231B" />
      </group>
    </group>
  );
};

export const BustlingStationConcourseBuyingTicketSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const ticketSlide = Math.min(1, Math.max(0, (u - 0.38) / 0.42)) * 0.18;

  return (
    <group>
      <Box size={[18.0, 0.20, 11.2]} pos={[0, -0.10, -2.0]} color="#5E5B55" />
      {Array.from({ length: 13 }).map((_, bx) => (
        <Box
          key={`brass-inlay-${bx}`}
          size={[0.025, 0.012, 10.6]}
          pos={[-6.0 + bx * 1.0, 0.005, -2.0]}
          color="#8E7E5C"
          shadow={false}
        />
      ))}

      <Box size={[18.0, 5.4, 0.28]} pos={[0, 2.65, -5.45]} color="#4D535E" />
      {[-5.6, -2.8, 0, 2.8, 5.6].map((px, pIdx) => (
        <group key={`conc-col-${pIdx}`} position={[px, 0, -5.22]}>
          <Box size={[0.56, 5.2, 0.42]} pos={[0, 2.6, 0]} color="#5C6370" />
          {pIdx < 4 ? (
            <mesh position={[1.4, 3.85, 0.06]} layers={LAYER_FX}>
              <planeGeometry args={[2.05, 1.68]} />
              <meshBasicMaterial color="#FFEAB8" transparent opacity={0.62} />
            </mesh>
          ) : null}
        </group>
      ))}

      {[-2.2, 1.4].map((sx, sIdx) => (
        <mesh key={`sun-beam-${sIdx}`} position={[sx, 2.55, -2.85]} rotation={[0.42, 0, -0.28]} layers={LAYER_FX}>
          <planeGeometry args={[1.35, 5.4]} />
          <meshBasicMaterial color="#FFF0C4" transparent opacity={0.075} side={2} depthWrite={false} />
        </mesh>
      ))}

      <group position={[-2.65, 3.45, -4.85]}>
        <Box size={[3.85, 1.16, 0.22]} pos={[0, 0, 0]} color="#2B323E" />
        {[-0.32, -0.10, 0.12, 0.34].map((ry, rIdx) => (
          <group key={`live-row-${rIdx}`} position={[0, ry, 0.12]}>
            <mesh position={[-0.78, 0, 0]} layers={LAYER_FX}>
              <planeGeometry args={[1.65, 0.11]} />
              <meshBasicMaterial color="#FFD684" />
            </mesh>
            <mesh position={[0.88, 0, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.92, 0.11]} />
              <meshBasicMaterial color={rIdx === 0 ? "#8AD8A6" : "#FFD684"} />
            </mesh>
          </group>
        ))}
      </group>

      <group position={[1.28, 0, -3.15]}>
        <Box size={[3.65, 2.85, 1.45]} pos={[0, 1.42, -0.72]} color="#4B3B2E" />
        <Box size={[3.78, 0.08, 0.56]} pos={[0, 1.02, 0.08]} color="#C8BEAE" />
        {[-1.05, 0.85].map((wx, wIdx) => (
          <group key={`booth-win-${wIdx}`} position={[wx, 1.78, 0.02]}>
            <mesh position={[0, 0, -0.28]} layers={LAYER_FX}>
              <planeGeometry args={[1.28, 1.26]} />
              <meshBasicMaterial color="#FFE4A8" />
            </mesh>
            <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
              <planeGeometry args={[1.26, 1.24]} />
              <meshBasicMaterial color="#DCEBFA" transparent opacity={0.22} />
            </mesh>
            <Cyl r={0.11} h={0.02} pos={[0, 0.08, 0.04]} rot={[Math.PI / 2, 0, 0]} color="#B89B60" />
            <Box size={[0.36, 0.04, 0.18]} pos={[0, -0.68, 0.08]} color="#353B45" />
          </group>
        ))}
        <Box
          size={[0.20, 0.012, 0.11]}
          pos={[0.23, 1.07, 0.10 + ticketSlide]}
          rot={[0, -0.08, 0]}
          color="#F2E4BA"
        />
        <ProceduralNPC pos={[0.20, 0.10, -0.52]} rotY={0} seed={3158} mode="sit" time={time} />
        <pointLight position={[0.20, 2.15, 0.45]} color="#FFD898" intensity={1.58} distance={6.4} decay={2} />
      </group>

      <ProceduralNPC
        lane={[[-13.5, 0, -1.65], [13.5, 0, -1.65]]}
        speed={0.86}
        time={time + u * 2.4}
        seed={3161}
      />
      <ProceduralNPC
        lane={[[13.2, 0, -0.82], [-13.2, 0, -0.82]]}
        speed={0.78}
        time={time + 4.2 + u * 2.4}
        seed={3162}
      />
      <ProceduralNPC
        lane={[[-12.8, 0, -4.15], [13.2, 0, -4.15]]}
        speed={0.92}
        time={time + 7.1 + u * 2.4}
        seed={3163}
        isBlank
      />

      <group position={[-2.16, 0, 1.84]}>
        <Box size={[0.58, 0.36, 0.58]} pos={[0, 0.18, 0]} color="#3D3A36" />
        <Cyl r={0.22} h={4.2} pos={[0, 2.28, 0]} color="#4B4843" />
      </group>
    </group>
  );
};
