// EP34 Act IV — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building & Zero Furniture Clipping)
// Topic: "Độ sâu của con đường đã chọn & Bình minh vừa vặn (Depth of Commitment & Serene Sufficiency)"
// Shots 19, 20, 21, 22, 23, 24
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroMorningTeaWindowLook: Look = {
  ...nostalgicDuskLook,
  fog: "#383634",
  fogNear: 4.8,
  fogFar: 20,
  sun: { pos: [-2.6, 4.4, 2.2], color: "#FFE0AA", intensity: 1.18, shadow: 10 },
  hemi: { sky: "#A6B4C4", ground: "#3A312A", intensity: 0.64 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.44,
};

export const woodworkingSingleChairLook: Look = {
  ...melancholyAlleyLook,
  fog: "#332B25",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [2.8, 5.2, 2.2], color: "#F8D296", intensity: 1.20, shadow: 12 },
  hemi: { sky: "#9C8F80", ground: "#382D24", intensity: 0.64 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.40,
};

export const morningBakeryStreetWalkLook: Look = {
  ...nostalgicDuskLook,
  fog: "#38404C",
  fogNear: 7.2,
  fogFar: 28,
  sun: { pos: [3.4, 5.8, 2.6], color: "#FFE0A6", intensity: 1.22, shadow: 14 },
  hemi: { sky: "#9BB0C4", ground: "#3B3630", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.38,
};

export const riversideBenchReadingLook: Look = {
  ...nostalgicDuskLook,
  fog: "#394654",
  fogNear: 7.4,
  fogFar: 29,
  sun: { pos: [3.2, 5.6, 2.4], color: "#FFE2AD", intensity: 1.20, shadow: 14 },
  hemi: { sky: "#9EB4C8", ground: "#3C3832", intensity: 0.66 },
  exposure: 0.98,
  bloom: 0.46,
  aperture: 0.38,
};

export const hillsideSingleFootpathLook: Look = {
  ...melancholyAlleyLook,
  fog: "#3B4654",
  fogNear: 7.6,
  fogFar: 30,
  sun: { pos: [3.6, 5.4, -2.4], color: "#FFE0A4", intensity: 1.22, shadow: 14 },
  hemi: { sky: "#A4B8CC", ground: "#3E4236", intensity: 0.66 },
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const sunlitTreeAvenueCraneFinaleLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3E4958",
  fogNear: 8.5,
  fogFar: 32,
  sun: { pos: [2.8, 6.2, -3.2], color: "#FFE4AE", intensity: 1.24, shadow: 16 },
  hemi: { sky: "#A8BCCE", ground: "#403B34", intensity: 0.68 },
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.34,
};

export const MacroMorningTeaSteamWindowShineCloseUpSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainBreath = Math.sin(time * 1.4) * 0.03;

  return (
    <group>
      <mesh position={[-1.5, 6.5, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7C94AE" />
      </mesh>
      <mesh position={[-1.5, 2.2, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[48, 7.2]} />
        <meshBasicMaterial color="#F4D7A2" transparent opacity={0.44} />
      </mesh>

      <Box size={[5.6, 0.14, 5.2]} pos={[0, -0.07, -0.8]} color="#544234" />
      <Box size={[5.6, 3.8, 0.18]} pos={[0.85, 1.85, -2.25]} color="#5C534A" />
      <Box size={[0.18, 0.88, 5.2]} pos={[-1.08, 0.44, -0.8]} color="#534A42" />
      <Box size={[0.18, 0.72, 5.2]} pos={[-1.08, 3.38, -0.8]} color="#534A42" />

      <group position={[-1.02, 1.92, -0.55]}>
        <Box size={[0.26, 0.08, 2.65]} pos={[0.06, -1.02, 0]} color="#6E5643" />
        <Box size={[0.14, 2.08, 0.10]} pos={[0, 0, -1.25]} color="#5E4938" />
        <Box size={[0.14, 2.08, 0.10]} pos={[0, 0, -0.05]} color="#5E4938" />
        <Box size={[0.14, 2.08, 0.10]} pos={[0, 0, 1.15]} color="#5E4938" />
        <Box size={[0.12, 0.07, 2.50]} pos={[0, 0.12, -0.05]} color="#5E4938" />
        <mesh position={[-0.02, 0, -0.05]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.38, 1.96]} />
          <meshBasicMaterial color="#FFE6B8" transparent opacity={0.16} />
        </mesh>

        <group position={[0.12, 0.05, -1.08]} rotation={[0, 0, curtainBreath]}>
          {[0, 1, 2].map((pIdx) => (
            <Box
              key={`macro-curtain-${pIdx}`}
              size={[0.09, 2.28, 0.14]}
              pos={[(pIdx % 2) * 0.02, 0, pIdx * 0.12]}
              color={pIdx % 2 === 0 ? "#D8CEBC" : "#C4B9A6"}
            />
          ))}
        </group>

        <Box size={[0.22, 0.04, 0.28]} pos={[0.08, -0.96, 0.42]} rot={[0, 0.16, 0]} color="#586E5E" />
        <Cyl r={0.055} h={0.14} pos={[0.08, -0.91, -0.46]} color="#B87A5C" />
      </group>

      <group position={[0.62, 1.56, -2.12]}>
        <Box size={[0.58, 0.72, 0.04]} pos={[0, 0, 0]} color="#5A4535" />
        <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
          <planeGeometry args={[0.48, 0.62]} />
          <meshBasicMaterial color="#E6DECE" />
        </mesh>
        <mesh position={[0, -0.04, 0.028]} layers={LAYER_FX}>
          <circleGeometry args={[0.14, 18]} />
          <meshBasicMaterial color="#7C9478" />
        </mesh>
      </group>

      <group position={[-0.08, 0, -0.56]}>
        <Box size={[0.48, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#5E4735" />
        <Box size={[0.46, 0.46, 0.05]} pos={[0, 0.70, -0.21]} color="#564130" />
        {[
          [-0.19, -0.19],
          [0.19, -0.19],
          [-0.19, 0.19],
          [0.19, 0.19],
        ].map(([lx, lz], idx) => (
          <Box key={`mchair-leg-${idx}`} size={[0.05, 0.45, 0.05]} pos={[lx, 0.225, lz]} color="#483628" />
        ))}
      </group>

      <group position={[-0.02, 0.88, -0.22]}>
        <Cyl r={0.058} r2={0.048} h={0.12} pos={[0, 0, 0]} color="#DFD6C4" />
        <Cyl r={0.050} h={0.015} pos={[0, 0.056, 0]} color="#B88C58" />
        {[0, 1, 2].map((sIdx) => {
          const p = (time * 0.40 + sIdx * 0.33) % 1;
          return (
            <mesh
              key={`macro-steam-${sIdx}`}
              position={[Math.sin(p * 4.5 + sIdx) * 0.026, 0.09 + p * 0.26, 0]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.018 + p * 0.022, 8, 8]} />
              <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.34} />
            </mesh>
          );
        })}
      </group>

      <UrbanApartmentFacade pos={[-5.8, 3.8, -7.8]} rotY={0.42} width={8.8} height={7.6} seed={3419} isNight={false} floors={4} cols={4} />
      <PainterlyTree pos={[-3.6, -0.8, -4.4]} seed={3471} mood="sunny" scale={1.08} time={time} />

      <pointLight position={[-0.85, 1.75, 0.15]} color="#FFE2AA" intensity={1.45} distance={4.8} decay={2} />
    </group>
  );
};

export const WoodworkingBenchCraftingSingleChairSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.6, 0.14, 7.2]} pos={[0, -0.07, -1.2]} color="#534031" />
      {Array.from({ length: 10 }).map((_, px) => (
        <Box
          key={`shop-plank-${px}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.6 + px * 0.8, 0.004, -1.2]}
          color="#3E2F23"
          shadow={false}
        />
      ))}

      {Array.from({ length: 11 }).map((_, cIdx) => (
        <Box
          key={`shaving-${cIdx}`}
          size={[0.07, 0.016, 0.04]}
          pos={[-0.95 + cIdx * 0.20, 0.01, -0.35 + ((cIdx * 3) % 4) * 0.14]}
          rot={[0, cIdx * 0.7, 0.12]}
          color="#D8BE94"
          shadow={false}
        />
      ))}

      <Box size={[8.6, 4.2, 0.18]} pos={[0, 2.05, -3.45]} color="#5A5046" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.65, 2.05, -1.2]} color="#4F463D" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.75, 2.05, -1.2]} color="#4C433A" />
      <RoomTrim w={8.2} d={6.9} h={4.1} backZ={-3.45} leftX={-3.65} color="#3B2D22" />

      <group position={[2.25, 2.38, -3.28]}>
        <Box size={[1.95, 1.56, 0.14]} pos={[0, 0, 0]} color="#4E3D2F" />
        <mesh position={[0, 0, 0.08]} layers={LAYER_FX}>
          <planeGeometry args={[1.76, 1.38]} />
          <meshBasicMaterial color="#F8DFAD" transparent opacity={0.78} />
        </mesh>
        <Box size={[0.06, 1.42, 0.10]} pos={[-0.44, 0, 0.06]} color="#4E3D2F" />
        <Box size={[0.06, 1.42, 0.10]} pos={[0.44, 0, 0.06]} color="#4E3D2F" />
        <Box size={[1.80, 0.06, 0.10]} pos={[0, 0, 0.06]} color="#4E3D2F" />
      </group>

      <mesh position={[0.75, 1.65, -1.55]} rotation={[0.24, 0.18, 0.56]} layers={LAYER_FX}>
        <planeGeometry args={[1.45, 3.6]} />
        <meshBasicMaterial color="#FFE5AF" transparent opacity={0.09} side={2} />
      </mesh>

      <group position={[-0.65, 2.15, -3.28]}>
        <Box size={[2.25, 1.24, 0.05]} pos={[0, 0, 0]} color="#6B533F" />
        {Array.from({ length: 7 }).map((_, tIdx) => (
          <group key={`tool-${tIdx}`} position={[-0.88 + tIdx * 0.29, 0.12, 0.05]}>
            <Cyl r={0.018} h={0.14} pos={[0, 0.14, 0]} color="#7D5E42" />
            <Box size={[0.045, 0.22, 0.02]} pos={[0, -0.04, 0]} color="#8C96A4" />
          </group>
        ))}
        <Box size={[0.34, 0.08, 0.08]} pos={[-0.65, -0.36, 0.07]} color="#543F2E" />
        <Box size={[0.28, 0.07, 0.07]} pos={[-0.15, -0.36, 0.07]} color="#5E4734" />
        <Box size={[0.32, 0.04, 0.02]} pos={[0.45, -0.32, 0.06]} color="#B69B68" />
        <Box size={[0.04, 0.26, 0.02]} pos={[0.31, -0.43, 0.06]} color="#B69B68" />
      </group>

      <group position={[-2.78, 0, -2.15]}>
        {Array.from({ length: 6 }).map((_, bIdx) => (
          <Box
            key={`plank-stock-${bIdx}`}
            size={[0.18, 2.15 + (bIdx % 3) * 0.22, 0.05]}
            pos={[-0.32 + bIdx * 0.14, 1.08, (bIdx % 2) * 0.06]}
            rot={[0.08, 0, -0.06]}
            color={bIdx % 2 === 0 ? "#8A6B4C" : "#765A3F"}
          />
        ))}
      </group>

      <group position={[0.05, 0, -0.78]}>
        <Box size={[1.58, 0.075, 0.64]} pos={[0, 0.76, 0]} color="#7D5F44" />
        {[
          [-0.68, -0.25],
          [0.68, -0.25],
          [-0.68, 0.25],
          [0.68, 0.25],
        ].map(([lx, lz], idx) => (
          <Box key={`wb-leg-${idx}`} size={[0.085, 0.75, 0.085]} pos={[lx, 0.375, lz]} color="#5C4532" />
        ))}
        <Box size={[1.38, 0.06, 0.06]} pos={[0, 0.20, -0.25]} color="#5C4532" />
        <Box size={[1.38, 0.06, 0.06]} pos={[0, 0.20, 0.25]} color="#5C4532" />
        <Box size={[0.26, 0.12, 0.08]} pos={[-0.52, 0.72, 0.35]} color="#4B392A" />
        <Cyl r={0.018} h={0.18} pos={[-0.52, 0.72, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#7A828E" />

        <group position={[-0.04, 0.80, 0.02]} rotation={[0, 0.26, 0]}>
          <Box size={[0.38, 0.04, 0.36]} pos={[0, 0.28, 0]} color="#B69165" />
          <Box size={[0.36, 0.34, 0.038]} pos={[0, 0.47, -0.16]} color="#AD885D" />
          {[
            [-0.15, -0.14],
            [0.15, -0.14],
            [-0.15, 0.14],
            [0.15, 0.14],
          ].map(([cx, cz], cIdx) => (
            <Box key={`craft-leg-${cIdx}`} size={[0.038, 0.28, 0.038]} pos={[cx, 0.14, cz]} color="#9E7B53" />
          ))}
        </group>

        <Box size={[0.24, 0.07, 0.08]} pos={[0.48, 0.835, 0.12]} rot={[0, -0.24, 0]} color="#5A4331" />
        <Box size={[0.11, 0.05, 0.07]} pos={[-0.46, 0.825, -0.06]} rot={[0, 0.18, 0]} color="#C8A87A" />
      </group>

      {Array.from({ length: 8 }).map((_, dIdx) => {
        const dy = 1.1 + ((time * 0.16 + dIdx * 0.23) % 1.4);
        return (
          <mesh
            key={`mote-${dIdx}`}
            position={[-0.35 + (dIdx % 4) * 0.32, dy, -0.95 + (dIdx % 3) * 0.22]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.012, 8]} />
            <meshBasicMaterial color="#FFF2CA" transparent opacity={0.48} />
          </mesh>
        );
      })}

      <pointLight position={[0.55, 2.35, -0.45]} color="#FFE0A4" intensity={1.58} distance={6.2} decay={2} />

      <group position={[1.98, 0, 1.66]}>
        <Box size={[0.68, 0.08, 0.14]} pos={[0, 0.76, 0]} color="#2E231B" />
        <Box size={[0.07, 0.80, 0.07]} pos={[-0.26, 0.38, 0]} rot={[0, 0, 0.12]} color="#261C15" />
        <Box size={[0.07, 0.80, 0.07]} pos={[0.26, 0.38, 0]} rot={[0, 0, -0.12]} color="#261C15" />
      </group>
    </group>
  );
};

export const LocalMorningMarketBakerySingleLoafWalkSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.6, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7E98B4" />
      </mesh>
      <mesh position={[1.8, 3.4, -18.8]} layers={LAYER_FX}>
        <planeGeometry args={[52, 8.4]} />
        <meshBasicMaterial color="#F6DBA6" transparent opacity={0.46} />
      </mesh>

      <Box size={[22.0, 0.20, 16.0]} pos={[0, -0.10, -3.6]} color="#434852" />
      <Box size={[22.0, 0.12, 3.6]} pos={[0, 0.06, -1.65]} color="#68625A" />
      {Array.from({ length: 15 }).map((_, sx) => (
        <Box
          key={`bwalk-seam-${sx}`}
          size={[0.025, 0.008, 3.5]}
          pos={[-7.0 + sx * 1.0, 0.124, -1.65]}
          color="#524D46"
          shadow={false}
        />
      ))}

      <group position={[-2.15, 0.12, -2.95]}>
        <Box size={[3.65, 3.25, 1.35]} pos={[0, 1.62, -0.45]} color="#C2B094" />
        <Box size={[3.75, 0.22, 1.45]} pos={[0, 3.28, -0.42]} color="#5C4736" />
        <Box size={[2.25, 1.46, 0.12]} pos={[0.32, 1.56, 0.24]} color="#584333" />
        <mesh position={[0.32, 1.56, 0.31]} layers={LAYER_FX}>
          <planeGeometry args={[2.04, 1.26]} />
          <meshBasicMaterial color="#FFE2AA" transparent opacity={0.82} />
        </mesh>

        <Box size={[2.02, 0.06, 0.34]} pos={[0.32, 1.08, 0.38]} color="#6E543F" />
        {Array.from({ length: 6 }).map((_, lIdx) => (
          <Cyl
            key={`loaf-${lIdx}`}
            r={0.10}
            h={0.16}
            pos={[-0.42 + lIdx * 0.29, 1.16, 0.38]}
            rot={[0, 0.3, Math.PI / 2]}
            color={lIdx % 2 === 0 ? "#C88E4B" : "#B87C3E"}
          />
        ))}

        <Box size={[0.88, 2.28, 0.10]} pos={[-1.18, 1.14, 0.24]} color="#543F30" />
        <mesh position={[-1.18, 1.52, 0.30]} layers={LAYER_FX}>
          <planeGeometry args={[0.64, 1.12]} />
          <meshBasicMaterial color="#F8D89C" transparent opacity={0.74} />
        </mesh>

        {Array.from({ length: 7 }).map((_, aIdx) => (
          <Box
            key={`awning-${aIdx}`}
            size={[0.50, 0.08, 0.92]}
            pos={[-1.50 + aIdx * 0.50, 2.54, 0.62]}
            rot={[0.32, 0, 0]}
            color={aIdx % 2 === 0 ? "#9E5344" : "#E6DEC8"}
          />
        ))}
      </group>

      <group position={[0.45, 0.12, -2.55]} rotation={[0, 0.18, 0]}>
        <Cyl r={0.28} h={0.03} pos={[-0.38, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#343A44" />
        <Cyl r={0.28} h={0.03} pos={[0.38, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#343A44" />
        <Box size={[0.76, 0.035, 0.035]} pos={[0, 0.48, 0]} rot={[0, 0, -0.12]} color="#587066" />
        <Box size={[0.24, 0.20, 0.22]} pos={[-0.34, 0.58, 0]} color="#9E7D56" />
      </group>

      <UrbanApartmentFacade pos={[4.2, 3.8, -5.8]} width={8.8} height={7.6} seed={3421} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[-3.2, 3.8, -8.2]} width={9.4} height={7.6} seed={3472} isNight={false} floors={4} cols={4} />
      <PainterlyTree pos={[2.25, 0.12, -3.15]} seed={3473} mood="sunny" scale={1.12} time={time} />
      <StreetLampProp pos={[1.35, 0.12, -1.95]} rotY={Math.PI} height={4.2} lit={false} />
      <OverheadWires y={4.75} spanX={13.0} zPositions={[-2.8, -5.6]} sag={0.34} />

      <mesh position={[0.25, 0.008, 0.45]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.5, 0.72, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.68, 20]} />
        <meshBasicMaterial color="#C8DCEF" transparent opacity={0.26} />
      </mesh>

      <ProceduralNPC lane={[[-15.0, 0.12, -2.18], [15.0, 0.12, -2.18]]} speed={0.72} time={time + 2.5} seed={3474} />
      <ProceduralNPC lane={[[15.0, 0, -4.35], [-15.0, 0, -4.35]]} speed={0.78} time={time + 5.1} seed={3475} />

      <pointLight position={[-1.45, 2.35, -1.35]} color="#FFE0A2" intensity={1.38} distance={6.4} decay={2} />

      <group position={[2.16, 0, 1.80]}>
        <Cyl r={0.075} h={3.8} pos={[0, 1.9, 0]} color="#262C36" />
      </group>
    </group>
  );
};

export const RiversideStonePathSingleWoodenBenchTreeSet: React.FC<{ time: number }> = ({ time }) => {
  const waterGlint = 0.28 + 0.08 * Math.sin(time * 2.2);

  return (
    <group>
      <mesh position={[0, 8.6, -20.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#809AB6" />
      </mesh>
      <mesh position={[2.2, 3.2, -19.8]} layers={LAYER_FX}>
        <planeGeometry args={[54, 8.2]} />
        <meshBasicMaterial color="#F8DFA8" transparent opacity={0.44} />
      </mesh>

      <Box size={[18.0, 0.28, 3.8]} pos={[0, -0.14, -0.35]} color="#6A655D" />
      {Array.from({ length: 15 }).map((_, tx) => (
        <Box
          key={`prom-tile-${tx}`}
          size={[0.025, 0.008, 3.6]}
          pos={[-7.0 + tx * 1.0, 0.004, -0.35]}
          color="#524E47"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -2.08]}>
        <Box size={[17.8, 0.22, 0.28]} pos={[0, 0.11, 0]} color="#5C5850" />
        <Box size={[17.8, 0.10, 0.24]} pos={[0, 0.88, 0]} color="#6E6960" />
        {Array.from({ length: 23 }).map((_, bIdx) => (
          <Cyl
            key={`river-baluster-${bIdx}`}
            r={0.048}
            r2={0.062}
            h={0.62}
            pos={[-7.7 + bIdx * 0.7, 0.53, 0]}
            color="#625E56"
          />
        ))}
      </group>

      <Box size={[32.0, 0.20, 14.0]} pos={[0, -0.82, -8.8]} color="#4B667C" />
      {Array.from({ length: 8 }).map((_, rIdx) => (
        <mesh
          key={`river-glint-${rIdx}`}
          position={[-3.2 + rIdx * 1.15, -0.70, -4.2 - (rIdx % 3) * 1.45]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.35, 0.12]} />
          <meshBasicMaterial color="#FFE8B6" transparent opacity={waterGlint} />
        </mesh>
      ))}

      <group position={[0, -0.25, -6.2]}>
        <Box size={[18.0, 0.22, 1.35]} pos={[0, 0.65, 0]} color="#58544E" />
        <Box size={[18.0, 0.08, 0.08]} pos={[0, 1.25, 0.58]} color="#4A4742" />
        {[-4.8, -1.6, 1.6, 4.8].map((ax, aIdx) => (
          <Box key={`bridge-pier-${aIdx}`} size={[0.68, 1.35, 1.25]} pos={[ax, 0.0, 0]} color="#4E4A44" />
        ))}
      </group>

      <ProceduralNPC lane={[[-15.0, 0.52, -6.15], [15.0, 0.52, -6.15]]} speed={0.86} time={time} seed={3481} isBlank />
      <ProceduralNPC lane={[[15.0, 0.52, -6.35], [-15.0, 0.52, -6.35]]} speed={0.78} time={time + 3.4} seed={3482} isBlank />

      <ParkBenchProp pos={[-0.24, 0, -0.88]} seed={3422} />
      <PainterlyTree pos={[-1.85, 0, -1.42]} seed={3483} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[3.15, 0, -1.55]} seed={3484} mood="sunny" scale={1.06} time={time} />
      <StreetLampProp pos={[1.95, 0, -1.85]} rotY={Math.PI * 0.5} height={4.2} lit={false} />

      <UrbanApartmentFacade pos={[-4.5, 3.8, -13.5]} width={10.5} height={7.6} seed={3485} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -13.8]} width={10.5} height={7.6} seed={3486} isNight={false} floors={4} cols={5} />

      <mesh position={[-0.35, 0.008, -0.52]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.8, 1.1, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.85, 20]} />
        <meshBasicMaterial color="#FFE5AA" transparent opacity={0.14} />
      </mesh>
    </group>
  );
};

export const HillsideSingleFootpathOverlookingCityMazeSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 8.8, -22.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#839EB8" />
      </mesh>
      <mesh position={[1.6, 2.8, -21.2]} layers={LAYER_FX}>
        <planeGeometry args={[58, 8.8]} />
        <meshBasicMaterial color="#F8DCA4" transparent opacity={0.50} />
      </mesh>
      <mesh position={[2.8, 4.4, -20.6]} layers={LAYER_FX}>
        <circleGeometry args={[1.15, 28]} />
        <meshBasicMaterial color="#FFF3CC" transparent opacity={0.86} />
      </mesh>

      <Box size={[18.0, 0.42, 5.2]} pos={[0, -0.21, -0.35]} color="#5A6E4E" />
      <Box size={[18.0, 0.65, 2.4]} pos={[0, -0.62, -2.85]} rot={[-0.24, 0, 0]} color="#4E6144" />

      {Array.from({ length: 8 }).map((_, pIdx) => (
        <Box
          key={`footpath-${pIdx}`}
          size={[0.92, 0.02, 0.72]}
          pos={[-2.2 + pIdx * 0.62, 0.008, -1.95 + Math.sin(pIdx * 0.5) * 0.45 + pIdx * 0.22]}
          rot={[0, 0.36, 0]}
          color="#8E795E"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -1.96]}>
        {Array.from({ length: 11 }).map((_, fIdx) => (
          <Box
            key={`ridge-post-${fIdx}`}
            size={[0.09, 0.88, 0.09]}
            pos={[-5.0 + fIdx * 1.0, 0.44, 0]}
            rot={[0, 0, ((fIdx % 3) - 1) * 0.04]}
            color="#68523E"
          />
        ))}
        <Box size={[10.4, 0.07, 0.05]} pos={[0, 0.72, 0.03]} color="#765D47" />
        <Box size={[10.4, 0.07, 0.05]} pos={[0, 0.40, 0.03]} color="#765D47" />
      </group>

      {Array.from({ length: 14 }).map((_, gIdx) => (
        <Box
          key={`grass-tuft-${gIdx}`}
          size={[0.14, 0.18, 0.06]}
          pos={[-3.6 + gIdx * 0.56, 0.08, -1.72 + ((gIdx * 3) % 4) * 0.28]}
          rot={[0, gIdx * 0.5, 0.08]}
          color={gIdx % 3 === 0 ? "#7B925E" : "#677E50"}
        />
      ))}

      <PainterlyTree pos={[2.25, 0, -1.52]} seed={3491} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[-3.45, -0.15, -2.15]} seed={3492} mood="sunny" scale={0.98} time={time} />

      <group position={[0, -3.65, -11.5]}>
        <Box size={[34.0, 0.24, 16.0]} pos={[0, 0, 0]} color="#485668" />
        {Array.from({ length: 9 }).map((_, rx) => (
          <Box
            key={`city-ave-x-${rx}`}
            size={[0.28, 0.02, 15.2]}
            pos={[-11.2 + rx * 2.8, 0.13, 0]}
            color="#353F4D"
            shadow={false}
          />
        ))}
        {Array.from({ length: 5 }).map((_, rz) => (
          <Box
            key={`city-ave-z-${rz}`}
            size={[31.0, 0.02, 0.28]}
            pos={[0, 0.13, -5.6 + rz * 2.8]}
            color="#353F4D"
            shadow={false}
          />
        ))}
        {Array.from({ length: 24 }).map((_, bIdx) => {
          const bx = -10.0 + (bIdx % 8) * 2.8 + ((bIdx * 3) % 2) * 0.35;
          const bz = -4.4 + Math.floor(bIdx / 8) * 2.8;
          const bh = 0.85 + ((bIdx * 7) % 5) * 0.42;
          return (
            <Box
              key={`mini-tower-${bIdx}`}
              size={[1.05, bh, 0.96]}
              pos={[bx, 0.12 + bh / 2, bz]}
              color={bIdx % 3 === 0 ? "#6C7D90" : bIdx % 3 === 1 ? "#8A8278" : "#5D6E82"}
            />
          );
        })}
        <mesh position={[0, 0.95, 1.5]} layers={LAYER_FX}>
          <planeGeometry args={[36, 2.8]} />
          <meshBasicMaterial color="#C8D6E4" transparent opacity={0.22} />
        </mesh>
      </group>
    </group>
  );
};

export const CranePullbackSunlitTreeLinedAvenueChosenPathFinaleSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 9.2, -22.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#85A0BC" />
      </mesh>
      <mesh position={[0, 3.4, -21.6]} layers={LAYER_FX}>
        <planeGeometry args={[58, 9.2]} />
        <meshBasicMaterial color="#FCE0A6" transparent opacity={0.52} />
      </mesh>
      <mesh position={[0.4, 4.6, -21.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.35, 28]} />
        <meshBasicMaterial color="#FFF5D2" transparent opacity={0.88} />
      </mesh>

      <Box size={[5.2, 0.20, 24.0]} pos={[0, -0.10, -6.5]} color="#6E675D" />
      {Array.from({ length: 16 }).map((_, sz) => (
        <Box
          key={`ave-stone-${sz}`}
          size={[5.0, 0.008, 0.025]}
          pos={[0, 0.004, 2.8 - sz * 1.2]}
          color="#565048"
          shadow={false}
        />
      ))}

      {([-1, 1] as const).map((side) => (
        <group key={`side-prom-${side}`} position={[side * 3.85, 0, -6.5]}>
          <Box size={[2.55, 0.24, 24.0]} pos={[0, 0.02, 0]} color="#5C5850" />
          <Box size={[0.18, 0.28, 24.0]} pos={[-side * 1.22, 0.04, 0]} color="#4B4740" />
        </group>
      ))}

      <PainterlyTree pos={[-2.95, 0.12, -1.65]} seed={3493} mood="sunny" scale={1.15} time={time} />
      <PainterlyTree pos={[2.95, 0.12, -1.85]} seed={3494} mood="sunny" scale={1.12} time={time} />
      <PainterlyTree pos={[-3.05, 0.12, -5.65]} seed={3495} mood="sunny" scale={1.18} time={time} />
      <PainterlyTree pos={[3.05, 0.12, -5.85]} seed={3496} mood="sunny" scale={1.16} time={time} />
      <PainterlyTree pos={[-3.15, 0.12, -9.85]} seed={3497} mood="sunny" scale={1.14} time={time} />
      <PainterlyTree pos={[3.15, 0.12, -10.05]} seed={3498} mood="sunny" scale={1.14} time={time} />

      <UrbanApartmentFacade pos={[-6.15, 3.8, -5.5]} rotY={Math.PI / 2 - 0.08} width={11.5} height={7.6} seed={3424} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[6.15, 3.8, -5.5]} rotY={-Math.PI / 2 + 0.08} width={11.5} height={7.6} seed={3499} isNight={false} floors={4} cols={5} />
      <UrbanApartmentFacade pos={[-5.95, 3.8, -14.8]} rotY={0.26} width={9.8} height={7.6} seed={3441} isNight={false} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.95, 3.8, -14.8]} rotY={-0.26} width={9.8} height={7.6} seed={3442} isNight={false} floors={4} cols={4} />

      <StreetLampProp pos={[-2.75, 0.12, -3.65]} rotY={0} height={4.3} lit={false} />
      <StreetLampProp pos={[2.75, 0.12, -3.65]} rotY={Math.PI} height={4.3} lit={false} />
      <StreetLampProp pos={[-2.75, 0.12, -7.85]} rotY={0} height={4.3} lit={false} />
      <StreetLampProp pos={[2.75, 0.12, -7.85]} rotY={Math.PI} height={4.3} lit={false} />

      <ParkBenchProp pos={[-3.25, 0.14, -3.15]} rotY={Math.PI / 2} seed={3443} />
      <ParkBenchProp pos={[3.25, 0.14, -7.15]} rotY={-Math.PI / 2} seed={3444} />
      <OverheadWires y={4.85} spanX={11.8} zPositions={[-3.5, -7.5, -11.5]} sag={0.34} />

      {[-1.2, -3.8, -6.6, -9.4].map((dz, dIdx) => (
        <mesh
          key={`sun-dapple-${dIdx}`}
          position={[((dIdx % 2) - 0.5) * 0.7, 0.008, dz]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.8, 1.0, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.92, 20]} />
          <meshBasicMaterial color="#FFE6AF" transparent opacity={0.16} />
        </mesh>
      ))}

      <ProceduralNPC lane={[[-3.55, 0.14, 14.0], [-3.55, 0.14, -18.0]]} speed={0.74} time={time} seed={3445} />
      <ProceduralNPC lane={[[3.55, 0.14, -18.0], [3.55, 0.14, 14.0]]} speed={0.70} time={time + 3.2} seed={3446} />
      <ProceduralNPC lane={[[3.85, 0.14, 14.0], [3.85, 0.14, -18.0]]} speed={0.66} time={time + 6.1} seed={3447} />
    </group>
  );
};
