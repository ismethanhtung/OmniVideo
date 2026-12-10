// EP37 Act IV — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Table Clipping)
// Shots 19, 20, 21, 22, 23, 24: Loving Without Caging & Two Paths Under One Warm Sky
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroOpenWindowPeaceLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B294",
  fogNear: 6.0,
  fogFar: 26,
  sun: { pos: [2.8, 4.2, 1.8], color: "#FFE5B4", intensity: 1.56, shadow: 10 },
  hemi: { sky: "#E4D0B2", ground: "#5C524A", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.44,
};

export const warmHomecomingDinnerLook: Look = {
  ...nostalgicDuskLook,
  fog: "#4B3E36",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [3.6, 4.8, -1.8], color: "#FFE2A8", intensity: 1.62, shadow: 13 },
  hemi: { sky: "#D4BC9E", ground: "#46382E", intensity: 0.74 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.40,
};

export const sunlitRiverfrontPromenadeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8B89C",
  fogNear: 7.5,
  fogFar: 32,
  sun: { pos: [3.8, 6.4, -4.5], color: "#FFE6B6", intensity: 1.78, shadow: 16 },
  hemi: { sky: "#DFCEB4", ground: "#58626E", intensity: 0.80 },
  exposure: 0.98,
  bloom: 0.52,
  aperture: 0.36,
};

export const forkedGardenPathWaveLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C6B292",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [2.6, 6.2, -5.0], color: "#FFE3AE", intensity: 1.74, shadow: 15 },
  hemi: { sky: "#E2CCA8", ground: "#566052", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.50,
  aperture: 0.36,
};

export const hillsideBoardwalkVistaLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CEBC9E",
  fogNear: 8.0,
  fogFar: 34,
  sun: { pos: [4.2, 6.8, -8.5], color: "#FFE8BA", intensity: 1.82, shadow: 16 },
  hemi: { sky: "#E6D4B6", ground: "#5C6454", intensity: 0.82 },
  exposure: 0.99,
  bloom: 0.54,
  aperture: 0.34,
};

export const craneOpenGateBoulevardLook: Look = {
  ...melancholyAlleyLook,
  fog: "#D2BE9E",
  fogNear: 8.5,
  fogFar: 36,
  sun: { pos: [3.5, 7.2, -9.0], color: "#FFE7B8", intensity: 1.85, shadow: 18 },
  hemi: { sky: "#E8D6B8", ground: "#58606C", intensity: 0.82 },
  exposure: 0.99,
  bloom: 0.54,
  aperture: 0.34,
};

const WarmFamilyChair: React.FC<{
  pos: [number, number, number];
  rotY?: number;
  wood?: string;
}> = ({ pos, rotY = 0, wood = "#634A37" }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[0.45, 0.046, 0.44]} pos={[0, 0.45, 0]} color={wood} />
    <Box size={[0.048, 0.45, 0.048]} pos={[-0.18, 0.225, -0.18]} color="#4A3628" />
    <Box size={[0.048, 0.45, 0.048]} pos={[0.18, 0.225, -0.18]} color="#4A3628" />
    <Box size={[0.048, 0.45, 0.048]} pos={[-0.18, 0.225, 0.18]} color="#4A3628" />
    <Box size={[0.048, 0.45, 0.048]} pos={[0.18, 0.225, 0.18]} color="#4A3628" />
    <Box size={[0.045, 0.44, 0.045]} pos={[-0.18, 0.67, -0.19]} color="#4A3628" />
    <Box size={[0.045, 0.44, 0.045]} pos={[0.18, 0.67, -0.19]} color="#4A3628" />
    <Box size={[0.42, 0.15, 0.038]} pos={[0, 0.81, -0.19]} color={wood} />
    <Box size={[0.38, 0.07, 0.032]} pos={[0, 0.63, -0.19]} color={wood} />
  </group>
);

export const MacroOpenCasementWindowPeaceSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainSway = Math.sin(time * 1.35) * 0.045;

  return (
    <group>
      <mesh position={[1.2, 6.4, -12.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D8C8A8" />
      </mesh>
      <mesh position={[1.5, 2.2, -11.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.5]} />
        <meshBasicMaterial color="#F5E2B8" transparent opacity={0.46} />
      </mesh>
      <PainterlyTree pos={[1.35, -0.35, -3.65]} seed={3719} mood="sunny" scale={0.98} time={time} />
      <PainterlyTree pos={[-0.65, -0.45, -4.85]} seed={3729} mood="sunny" scale={0.86} time={time} />

      <Box size={[5.8, 0.14, 4.6]} pos={[0, -0.07, -0.8]} color="#534032" />
      <Box size={[2.65, 3.6, 0.18]} pos={[-1.48, 1.78, -1.42]} color="#6E6358" />
      <Box size={[2.65, 0.95, 0.04]} pos={[-1.48, 0.48, -1.31]} color="#564334" />
      <Box size={[2.35, 0.82, 0.18]} pos={[0.98, 0.41, -1.42]} color="#6A5F54" />
      <Box size={[2.35, 0.72, 0.18]} pos={[0.98, 3.22, -1.42]} color="#6A5F54" />
      <Box size={[0.72, 3.6, 0.18]} pos={[2.38, 1.78, -1.42]} color="#6A5F54" />

      <group position={[0.92, 1.84, -1.34]}>
        <Box size={[2.18, 0.09, 0.20]} pos={[0, 1.04, 0]} color="#4E3B2D" />
        <Box size={[2.26, 0.09, 0.26]} pos={[0, -1.04, 0.04]} color="#634B39" />
        <Box size={[0.10, 2.12, 0.18]} pos={[-1.04, 0, 0]} color="#4E3B2D" />
        <Box size={[0.10, 2.12, 0.18]} pos={[1.04, 0, 0]} color="#4E3B2D" />

        <group position={[-1.00, 0, 0.06]} rotation={[0, 1.88, 0]}>
          <Box size={[0.88, 1.98, 0.05]} pos={[0.44, 0, 0]} color="#5A4433" />
          <Box size={[0.80, 0.04, 0.06]} pos={[0.44, 0.02, 0]} color="#4A3729" />
          <Cyl r={0.018} h={0.08} pos={[0.78, -0.08, 0.04]} rot={[Math.PI / 2, 0, 0]} color="#B89B66" />
        </group>

        <group position={[1.00, 0, 0.06]} rotation={[0, -1.94, 0]}>
          <Box size={[0.88, 1.98, 0.05]} pos={[-0.44, 0, 0]} color="#5A4433" />
          <Box size={[0.80, 0.04, 0.06]} pos={[-0.44, 0.02, 0]} color="#4A3729" />
        </group>

        <Cyl r={0.018} h={2.48} pos={[0, 1.18, 0.14]} rot={[0, 0, Math.PI / 2]} color="#3A312A" />
        <group position={[0.92, 0.04, 0.15]} rotation={[0, 0, curtainSway]}>
          <Box size={[0.22, 2.18, 0.05]} pos={[0, 0, 0]} color="#EAE2D2" />
          <Box size={[0.16, 2.16, 0.06]} pos={[0.14, 0, 0.02]} color="#DFD6C4" />
        </group>

        <DrinkMugProp pos={[-0.56, -0.99, 0.08]} seed={3719} steam time={time} />
        <Box size={[0.24, 0.03, 0.17]} pos={[-0.22, -0.98, 0.08]} rot={[0, 0.16, 0]} color="#EFE8D8" />
      </group>

      <group position={[-1.05, 1.82, -1.31]}>
        <Box size={[0.46, 0.58, 0.04]} pos={[0, 0, 0]} color="#4B392B" />
        <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
          <planeGeometry args={[0.36, 0.48]} />
          <meshBasicMaterial color="#DED5C4" />
        </mesh>
        <mesh position={[0, 0.02, 0.028]} layers={LAYER_FX}>
          <circleGeometry args={[0.09, 16]} />
          <meshBasicMaterial color="#7E8F78" />
        </mesh>
      </group>

      <pointLight position={[0.82, 1.62, 0.35]} color="#FFE3AE" intensity={1.55} distance={4.8} decay={2} />
    </group>
  );
};

export const WarmHomecomingOpenWindowDinnerSet: React.FC<{ time: number }> = ({ time }) => {
  const lampPulse = 0.92 + 0.06 * Math.sin(time * 2.2);

  return (
    <group>
      <mesh position={[2.8, 7.2, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D8C49E" />
      </mesh>
      <PainterlyTree pos={[3.15, 0, -4.85]} seed={3720} mood="sunny" scale={1.06} time={time} />

      <Box size={[9.6, 0.16, 7.6]} pos={[0, -0.08, -1.1]} color="#554336" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`hd-plank-${idx}`}
          size={[0.02, 0.008, 7.2]}
          pos={[-4.0 + idx * 0.8, 0.004, -1.1]}
          color="#3F3127"
          shadow={false}
        />
      ))}
      <Box size={[6.2, 4.2, 0.18]} pos={[-1.55, 2.05, -3.55]} color="#6E6358" />
      <Box size={[1.4, 4.2, 0.18]} pos={[3.55, 2.05, -3.55]} color="#6E6358" />
      <Box size={[1.4, 1.0, 0.18]} pos={[2.2, 3.65, -3.55]} color="#6E6358" />
      <Box size={[1.4, 0.9, 0.18]} pos={[2.2, 0.45, -3.55]} color="#6E6358" />
      <Box size={[0.18, 4.2, 7.6]} pos={[-4.15, 2.05, -1.1]} color="#60564C" />
      <RoomTrim w={6.0} d={7.2} h={4.1} backZ={-3.55} leftX={-4.15} color="#403024" />

      <group position={[2.2, 2.02, -3.45]}>
        <Box size={[1.46, 0.10, 0.18]} pos={[0, 1.12, 0]} color="#4E3B2D" />
        <Box size={[1.46, 0.10, 0.22]} pos={[0, -1.12, 0.02]} color="#634B39" />
        <group position={[-0.70, 0, 0.05]} rotation={[0, 1.95, 0]}>
          <Box size={[0.68, 2.16, 0.05]} pos={[0.34, 0, 0]} color="#5C4534" />
        </group>
        <group position={[0.70, 0, 0.05]} rotation={[0, -1.95, 0]}>
          <Box size={[0.68, 2.16, 0.05]} pos={[-0.34, 0, 0]} color="#5C4534" />
        </group>
      </group>

      <group position={[-2.45, 0, -2.95]}>
        <Box size={[1.76, 0.94, 0.52]} pos={[0, 0.47, 0]} color="#5B4433" />
        <Box size={[1.82, 0.05, 0.56]} pos={[0, 0.96, 0.02]} color="#705540" />
        {[-0.56, 0, 0.56].map((dx, dIdx) => (
          <Box key={`hsb-${dIdx}`} size={[0.50, 0.72, 0.03]} pos={[dx, 0.46, 0.27]} color="#4D392A" />
        ))}
        <Cyl r={0.16} h={0.06} pos={[-0.38, 1.02, 0.04]} color="#C8B496" />
        <Cyl r={0.055} h={0.09} pos={[-0.42, 1.07, 0.04]} color="#C87E52" />
        <Cyl r={0.05} h={0.08} pos={[-0.32, 1.07, 0.06]} color="#D4A658" />
        <Box size={[0.36, 0.28, 0.04]} pos={[0.46, 1.13, -0.04]} rot={[-0.12, -0.18, 0]} color="#4D392B" />
      </group>

      <group position={[-0.14, 0, -1.04]}>
        <Box size={[1.66, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#72553F" />
        {[
          [-0.75, -0.27],
          [0.75, -0.27],
          [-0.75, 0.27],
          [0.75, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`hdt-leg-${idx}`} size={[0.062, 0.74, 0.062]} pos={[lx, 0.37, lz]} color="#523D2D" />
        ))}

        <group position={[0.06, 0.77, -0.02]}>
          <Box size={[0.18, 0.24, 0.18]} pos={[0, 0.12, 0]} color="#6E503A" />
          <mesh position={[0, 0.12, 0]} layers={LAYER_FX}>
            <boxGeometry args={[0.14, 0.19, 0.14]} />
            <meshBasicMaterial color="#FFE4AD" transparent opacity={0.88 * lampPulse} />
          </mesh>
        </group>

        <Cyl r={0.14} h={0.09} pos={[-0.36, 0.81, 0.04]} color="#DFD6C6" />
        <DrinkMugProp pos={[-0.52, 0.768, -0.14]} seed={3720} steam time={time} />
        <DrinkMugProp pos={[0.26, 0.768, -0.14]} seed={3721} steam time={time} />
        <DrinkMugProp pos={[0.58, 0.768, 0.04]} seed={3722} steam time={time} />

        {[-0.42, 0.30, 0.62].map((bx, bIdx) => (
          <Cyl
            key={`hbowl-${bIdx}`}
            r={0.08}
            h={0.05}
            pos={[bx, 0.795, bIdx === 2 ? -0.12 : 0.14]}
            color="#F2EAE0"
          />
        ))}

        <Cyl r={0.014} h={1.16} pos={[0, 2.32, 0]} color="#352C24" />
        <Cyl r={0.26} r2={0.32} h={0.18} pos={[0, 1.72, 0]} color="#C2965E" />
        <pointLight position={[0.05, 1.54, 0.18]} color="#FFD99E" intensity={1.78} distance={5.8} decay={2} />
      </group>

      <WarmFamilyChair pos={[-0.52, 0, -1.50]} rotY={0.08} />
      <WarmFamilyChair pos={[0.18, 0, -1.50]} rotY={-0.06} />
      <WarmFamilyChair pos={[0.88, 0, -1.09]} rotY={-1.18} />

      <group position={[-2.05, 0, 1.58]}>
        <Box size={[0.88, 3.6, 0.16]} pos={[-0.38, 1.8, 0]} color="#352920" />
      </group>
    </group>
  );
};

export const SunlitRiverfrontPromenadeTreesSet: React.FC<{ time: number }> = ({ time }) => {
  const shimmerX = Math.sin(time * 1.4) * 0.22;

  return (
    <group>
      <mesh position={[0, 7.8, -16.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#C8D6E0" />
      </mesh>
      <mesh position={[2.2, 3.2, -16.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.4]} />
        <meshBasicMaterial color="#F2DEAE" transparent opacity={0.44} />
      </mesh>

      <Box size={[22.0, 0.16, 7.5]} pos={[0, -0.92, -5.8]} color="#567388" />
      {[-3.2, -0.6, 1.8, 4.0].map((rx, rIdx) => (
        <mesh
          key={`glint-${rIdx}`}
          position={[rx + shimmerX * (rIdx % 2 === 0 ? 1 : -1), -0.83, -4.4 - (rIdx % 2) * 0.8]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.35, 0.10]} />
          <meshBasicMaterial color="#FFF0C4" transparent opacity={0.58} />
        </mesh>
      ))}

      <UrbanApartmentFacade pos={[-3.2, 3.8, -10.8]} width={11.0} height={7.6} seed={3721} floors={3} cols={4} />

      <Box size={[18.0, 0.95, 4.4]} pos={[0, -0.46, -0.35]} color="#6E685E" />
      <Box size={[18.0, 0.08, 4.45]} pos={[0, 0.0, -0.35]} color="#8C8376" />
      {Array.from({ length: 15 }).map((_, sx) => (
        <Box
          key={`pseam-${sx}`}
          size={[0.025, 0.008, 4.2]}
          pos={[-6.3 + sx * 0.9, 0.044, -0.35]}
          color="#6A6258"
          shadow={false}
        />
      ))}

      <group position={[0, 0.04, -2.35]}>
        <Box size={[17.6, 0.14, 0.24]} pos={[0, 0.07, 0]} color="#787064" />
        <Box size={[17.6, 0.07, 0.12]} pos={[0, 0.94, 0]} color="#353B45" />
        {Array.from({ length: 23 }).map((_, bIdx) => (
          <Cyl key={`rbal-${bIdx}`} r={0.022} h={0.80} pos={[-6.6 + bIdx * 0.6, 0.52, 0]} color="#3A414C" />
        ))}
      </group>

      <StreetLampProp pos={[-2.45, 0.04, -2.05]} rotY={0.18} height={4.2} lit={false} />
      <ParkBenchProp pos={[2.35, 0.04, -1.85]} rotY={-0.12} seed={3721} />

      <PainterlyTree pos={[-3.65, 0.04, -1.95]} seed={3721} mood="sunny" scale={1.08} time={time} />
      <PainterlyTree pos={[0.85, 0.04, -2.18]} seed={3731} mood="autumn" scale={0.96} time={time} />
      <PainterlyTree pos={[4.35, 0.04, -2.05]} seed={3741} mood="sunny" scale={1.12} time={time} />

      <ProceduralNPC
        lane={[
          [-14.0, 0.04, -1.58],
          [14.0, 0.04, -1.58],
        ]}
        speed={0.62}
        time={time + 2.0}
        seed={3791}
        isBlank={false}
      />
      <ProceduralNPC
        lane={[
          [14.0, 0.04, -1.92],
          [-14.0, 0.04, -1.92],
        ]}
        speed={0.56}
        time={time + 7.5}
        seed={3792}
        isBlank={false}
      />

      <group position={[-1.98, 0, 1.62]}>
        <Cyl r={0.12} h={2.95} pos={[0, 1.48, 0]} color="#252A32" />
        <Box size={[0.34, 0.24, 0.34]} pos={[0, 0.12, 0]} color="#1F232A" />
      </group>
    </group>
  );
};

export const ForkedGardenPathWarmWaveSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.6, -16.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D6C6A6" />
      </mesh>
      <mesh position={[1.8, 3.0, -15.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 6.8]} />
        <meshBasicMaterial color="#F4E0B2" transparent opacity={0.46} />
      </mesh>

      <Box size={[18.0, 0.18, 12.0]} pos={[0, -0.09, -3.2]} color="#5E6E52" />

      <mesh position={[0, 0.008, 0.25]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.55, 2.35]} />
        <meshBasicMaterial color="#A89C8A" />
      </mesh>
      <mesh position={[-1.45, 0.009, -1.95]} rotation={[-Math.PI / 2, 0, 0.56]} layers={LAYER_FX}>
        <planeGeometry args={[1.28, 3.85]} />
        <meshBasicMaterial color="#9E9688" />
      </mesh>
      <mesh position={[1.48, 0.010, -1.95]} rotation={[-Math.PI / 2, 0, -0.56]} layers={LAYER_FX}>
        <planeGeometry args={[1.28, 3.95]} />
        <meshBasicMaterial color="#C8B28C" />
      </mesh>

      {Array.from({ length: 7 }).map((_, sIdx) => (
        <React.Fragment key={`fork-stone-${sIdx}`}>
          <Box
            size={[0.42, 0.02, 0.28]}
            pos={[-0.45 - sIdx * 0.28, 0.012, -0.82 - sIdx * 0.36]}
            rot={[0, 0.52, 0]}
            color="#8A8276"
            shadow={false}
          />
          <Box
            size={[0.42, 0.02, 0.28]}
            pos={[0.45 + sIdx * 0.28, 0.012, -0.82 - sIdx * 0.36]}
            rot={[0, -0.52, 0]}
            color="#B8A27E"
            shadow={false}
          />
        </React.Fragment>
      ))}

      <group position={[0, 0, -1.58]}>
        <Cyl r={0.055} h={1.26} pos={[0, 0.63, 0]} color="#5C4533" />
        <Box size={[0.46, 0.12, 0.04]} pos={[-0.20, 1.08, 0.02]} rot={[0, 0.36, 0]} color="#7D6248" />
        <Box size={[0.46, 0.12, 0.04]} pos={[0.20, 0.94, 0.02]} rot={[0, -0.36, 0]} color="#8C6E50" />
      </group>

      <group position={[-2.95, 0, -1.35]} rotation={[0, 0.28, 0]}>
        {Array.from({ length: 6 }).map((_, wIdx) => (
          <Box
            key={`gwall-${wIdx}`}
            size={[0.48, 0.42, 0.28]}
            pos={[-1.2 + wIdx * 0.46, 0.21, 0]}
            color={wIdx % 2 === 0 ? "#787066" : "#6C645B"}
          />
        ))}
      </group>

      <ParkBenchProp pos={[2.55, 0, -1.15]} rotY={-0.48} seed={3722} />
      <PainterlyTree pos={[-2.65, 0, -3.45]} seed={3722} mood="dusk" scale={1.05} time={time} />
      <PainterlyTree pos={[0.12, 0, -4.55]} seed={3732} mood="autumn" scale={1.12} time={time} />
      <PainterlyTree pos={[2.95, 0, -3.55]} seed={3742} mood="sunny" scale={1.06} time={time} />
    </group>
  );
};

export const HillsideTimberBoardwalkValleyVistaSet: React.FC<{ time: number }> = ({ time }) => {
  const reedSway = Math.sin(time * 1.6) * 0.07;
  const cloudX = Math.sin(time * 0.35) * 0.25;

  return (
    <group>
      <mesh position={[0, 7.8, -17.0]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#CED8DC" />
      </mesh>
      <mesh position={[2.2, 3.2, -16.4]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#F6E2B4" transparent opacity={0.52} />
      </mesh>
      <mesh position={[2.8, 5.4, -16.0]} layers={LAYER_FX}>
        <circleGeometry args={[1.05, 24]} />
        <meshBasicMaterial color="#FFF7D6" />
      </mesh>
      <mesh position={[-1.4 + cloudX, 6.1, -15.8]} scale={[2.6, 0.45, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.85, 18]} />
        <meshBasicMaterial color="#FAF3E2" transparent opacity={0.42} />
      </mesh>

      <mesh position={[-3.2, -0.15, -12.5]} rotation={[0, 0, 0.06]} layers={LAYER_FX}>
        <planeGeometry args={[42.0, 5.4]} />
        <meshBasicMaterial color="#7D8C7E" />
      </mesh>
      <mesh position={[3.6, -0.35, -10.8]} rotation={[0, 0, -0.05]} layers={LAYER_FX}>
        <planeGeometry args={[42.0, 4.8]} />
        <meshBasicMaterial color="#687868" />
      </mesh>

      <Box size={[20.0, 0.22, 8.5]} pos={[0, -1.65, -7.2]} color="#6E7D5C" />
      <mesh position={[0.8, -1.52, -6.8]} rotation={[-Math.PI / 2, 0, 0.35]} layers={LAYER_FX}>
        <planeGeometry args={[1.15, 9.5]} />
        <meshBasicMaterial color="#D8C39A" />
      </mesh>

      <group position={[1.45, -1.45, -6.6]} rotation={[0, 0.35, 0]}>
        <Box size={[2.8, 0.14, 0.65]} pos={[0, 0.48, 0]} color="#8C8274" />
        {[-0.85, 0, 0.85].map((px, pIdx) => (
          <Box key={`vpier-${pIdx}`} size={[0.26, 0.48, 0.58]} pos={[px, 0.24, 0]} color="#756C60" />
        ))}
      </group>

      <Box size={[12.5, 0.36, 4.4]} pos={[0, -0.18, -0.75]} color="#627050" />
      <Box size={[7.6, 0.08, 1.95]} pos={[-0.35, 0.04, -0.85]} color="#6E543E" />
      {Array.from({ length: 16 }).map((_, bx) => (
        <Box
          key={`bwalk-${bx}`}
          size={[0.025, 0.01, 1.90]}
          pos={[-3.95 + bx * 0.48, 0.084, -0.85]}
          color="#523E2D"
          shadow={false}
        />
      ))}

      <group position={[-0.35, 0.08, -1.78]}>
        {Array.from({ length: 11 }).map((_, pIdx) => (
          <Box key={`hpost-${pIdx}`} size={[0.08, 0.92, 0.08]} pos={[-3.6 + pIdx * 0.72, 0.46, 0]} color="#5A4432" />
        ))}
        <Box size={[7.5, 0.06, 0.09]} pos={[0, 0.90, 0]} color="#6E543E" />
        <Box size={[7.5, 0.05, 0.06]} pos={[0, 0.48, 0]} color="#634B37" />
      </group>

      {Array.from({ length: 12 }).map((_, rIdx) => (
        <group
          key={`reed-${rIdx}`}
          position={[-2.8 + rIdx * 0.54, 0, -2.12 - (rIdx % 3) * 0.22]}
          rotation={[0, 0, reedSway + (rIdx % 2) * 0.05]}
        >
          <Cyl r={0.01} h={0.68} pos={[0, 0.34, 0]} color="#B89E64" />
          <Cyl r={0.022} h={0.14} pos={[0, 0.70, 0]} color="#DFC88E" />
        </group>
      ))}

      <PainterlyTree pos={[-3.25, 0, -2.55]} seed={3723} mood="sunny" scale={1.06} time={time} />
      <PainterlyTree pos={[3.15, -0.35, -3.25]} seed={3733} mood="autumn" scale={0.92} time={time} />
    </group>
  );
};

export const CranePullbackOpenCourtyardGateBoulevardSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <mesh position={[0, 7.8, -17.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#D6C8AC" />
      </mesh>
      <mesh position={[1.5, 3.2, -16.6]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.6]} />
        <meshBasicMaterial color="#F6E2B4" transparent opacity={0.48} />
      </mesh>
      <mesh position={[2.2, 5.5, -16.2]} layers={LAYER_FX}>
        <circleGeometry args={[1.02, 24]} />
        <meshBasicMaterial color="#FFF6D2" />
      </mesh>

      <Box size={[22.0, 0.18, 15.0]} pos={[0, -0.09, -4.5]} color="#555A62" />
      <Box size={[22.0, 0.06, 2.8]} pos={[0, 0.02, -0.95]} color="#7D766B" />
      <Box size={[22.0, 0.06, 2.6]} pos={[0, 0.02, -6.65]} color="#756E64" />
      {[-3.6, -1.2, 1.2, 3.6].map((dx, dIdx) => (
        <Box
          key={`bline-${dIdx}`}
          size={[1.25, 0.015, 0.12]}
          pos={[dx, 0.008, -3.8]}
          color="#CFC6B4"
          shadow={false}
        />
      ))}

      <Box size={[9.5, 0.08, 3.4]} pos={[0, 0.02, 1.45]} color="#6E5D4E" />

      <group position={[0, 0, -0.15]}>
        <Box size={[3.2, 1.48, 0.34]} pos={[-2.95, 0.74, 0]} color="#7A5A48" />
        <Box size={[3.28, 0.10, 0.40]} pos={[-2.95, 1.52, 0]} color="#5E4638" />
        <Box size={[3.2, 1.48, 0.34]} pos={[2.95, 0.74, 0]} color="#7A5A48" />
        <Box size={[3.28, 0.10, 0.40]} pos={[2.95, 1.52, 0]} color="#5E4638" />

        <Box size={[0.52, 2.15, 0.52]} pos={[-1.22, 1.08, 0]} color="#84614E" />
        <Box size={[0.62, 0.12, 0.62]} pos={[-1.22, 2.20, 0]} color="#5C4436" />
        <Box size={[0.52, 2.15, 0.52]} pos={[1.22, 1.08, 0]} color="#84614E" />
        <Box size={[0.62, 0.12, 0.62]} pos={[1.22, 2.20, 0]} color="#5C4436" />

        <Box size={[0.28, 0.36, 0.16]} pos={[-1.22, 1.38, 0.32]} color="#4B6258" />
        <Box size={[0.22, 0.04, 0.03]} pos={[-1.22, 1.46, 0.41]} color="#D6C8B0" />

        <group position={[-0.96, 0, -0.04]} rotation={[0, -1.96, 0]}>
          <Box size={[0.92, 0.05, 0.05]} pos={[0.46, 1.72, 0]} color="#2A2F38" />
          <Box size={[0.92, 0.05, 0.05]} pos={[0.46, 0.24, 0]} color="#2A2F38" />
          {[0.12, 0.30, 0.48, 0.66, 0.84].map((gx, gIdx) => (
            <Cyl key={`gl-${gIdx}`} r={0.016} h={1.54} pos={[gx, 0.98, 0]} color="#2E343E" />
          ))}
        </group>

        <group position={[0.96, 0, -0.04]} rotation={[0, 1.98, 0]}>
          <Box size={[0.92, 0.05, 0.05]} pos={[-0.46, 1.72, 0]} color="#2A2F38" />
          <Box size={[0.92, 0.05, 0.05]} pos={[-0.46, 0.24, 0]} color="#2A2F38" />
          {[-0.12, -0.30, -0.48, -0.66, -0.84].map((gx, gIdx) => (
            <Cyl key={`gr-${gIdx}`} r={0.016} h={1.54} pos={[gx, 0.98, 0]} color="#2E343E" />
          ))}
        </group>
      </group>

      <UrbanApartmentFacade pos={[-5.1, 3.8, -9.4]} width={9.6} height={7.6} seed={3724} floors={3} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -9.8]} width={9.8} height={7.6} seed={3734} floors={3} cols={4} />
      <OverheadWires spanX={14.0} y={4.85} zPositions={[-3.4, -6.8]} sag={0.36} />

      <StreetLampProp pos={[-2.75, 0.04, -2.15]} rotY={0.14} height={4.3} lit={false} />
      <ParkBenchProp pos={[2.85, 0.04, -1.95]} rotY={-0.16} seed={3724} />

      <PainterlyTree pos={[-3.85, 0.04, -2.25]} seed={3724} mood="sunny" scale={1.10} time={time} />
      <PainterlyTree pos={[3.65, 0.04, -2.35]} seed={3744} mood="autumn" scale={1.06} time={time} />
      <PainterlyTree pos={[-1.65, 0.04, -6.25]} seed={3754} mood="sunny" scale={1.04} time={time} />
      <PainterlyTree pos={[2.15, 0.04, -6.35]} seed={3764} mood="sunny" scale={1.08} time={time} />

      <ProceduralNPC
        lane={[
          [-15.0, 0.04, -1.65],
          [15.0, 0.04, -1.65],
        ]}
        speed={0.64}
        time={time + 1.5}
        seed={3794}
        isBlank={false}
      />
      <ProceduralNPC
        lane={[
          [15.0, 0.04, -5.85],
          [-15.0, 0.04, -5.85],
        ]}
        speed={0.58}
        time={time + 6.2}
        seed={3795}
        isBlank={false}
      />
    </group>
  );
};
