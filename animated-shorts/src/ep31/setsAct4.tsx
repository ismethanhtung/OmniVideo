// EP31 Act IV — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Bước lên chuyến tàu bình minh & Băng qua cầu cạn đá — Không còn chữ ‘Giá như…’ (Shots 19–24)"
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ParkBenchProp,
  ProceduralNPC,
  StreetLampProp,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroPlatformDawnBreezeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#4B4854",
  fogNear: 4.8,
  fogFar: 22,
  sun: { pos: [2.4, 3.8, 2.6], color: "#FFD69C", intensity: 1.38, shadow: 10 },
  hemi: { sky: "#B8A6A8", ground: "#3A363E", intensity: 0.72 },
  exposure: 0.98,
  bloom: 0.54,
  aperture: 0.45,
};

export const sunlitRooftopAtelierBrushLook: Look = {
  ...melancholyAlleyLook,
  fog: "#C8AC8A",
  fogNear: 7.0,
  fogFar: 32,
  sun: { pos: [3.4, 6.2, 2.8], color: "#FFE0A8", intensity: 1.65, shadow: 15 },
  hemi: { sky: "#DFC8AC", ground: "#544C46", intensity: 0.78 },
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.36,
};

export const windyCoastalRoadForwardLook: Look = {
  ...melancholyAlleyLook,
  fog: "#B8A896",
  fogNear: 7.5,
  fogFar: 34,
  sun: { pos: [4.2, 5.8, -12.0], color: "#FFDCA0", intensity: 1.68, shadow: 16 },
  hemi: { sky: "#D8C4AE", ground: "#485464", intensity: 0.78 },
  exposure: 0.99,
  bloom: 0.54,
  aperture: 0.36,
};

export const glowingDepartureTrainBoardingLook: Look = {
  ...nostalgicDuskLook,
  fog: "#4A4652",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [-3.2, 5.2, 3.4], color: "#FFD496", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#B29EA4", ground: "#363842", intensity: 0.70 },
  exposure: 0.98,
  bloom: 0.56,
  aperture: 0.38,
};

export const scenicViaductTrainCarriageLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#5C5864",
  fogNear: 6.0,
  fogFar: 28,
  sun: { pos: [2.8, 4.6, -6.5], color: "#FFD89E", intensity: 1.48, shadow: 12 },
  hemi: { sky: "#C6B2A4", ground: "#3D3129", intensity: 0.72 },
  exposure: 0.98,
  bloom: 0.52,
  aperture: 0.40,
};

export const auteurCraneViaductSunriseLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CFAF8C",
  fogNear: 8.0,
  fogFar: 38,
  sun: { pos: [4.6, 6.5, -16.0], color: "#FFE0A4", intensity: 1.75, shadow: 18 },
  hemi: { sky: "#E4CCB0", ground: "#4C564E", intensity: 0.80 },
  exposure: 1.00,
  bloom: 0.56,
  aperture: 0.34,
};

export const MacroShineEyesPlatformBreezeSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[10.5, 0.22, 6.8]} pos={[0, -0.11, -1.2]} color="#464A54" />
      <Box size={[10.2, 0.025, 0.24]} pos={[0, 0.012, -2.35]} color="#A89056" shadow={false} />
      <Box size={[10.5, 0.18, 4.2]} pos={[0, 3.45, -1.55]} color="#353B46" />

      {[-1.85, 1.95].map((px, pIdx) => (
        <group key={`m-pillar-${pIdx}`} position={[px, 0, -2.15]}>
          <Box size={[0.42, 0.28, 0.42]} pos={[0, 0.14, 0]} color="#323844" />
          <Cyl r={0.13} h={3.25} pos={[0, 1.72, 0]} color="#434B5A" />
          <Cyl r={0.18} h={0.12} pos={[0, 3.32, 0]} color="#363D4A" />
        </group>
      ))}

      <ParkBenchProp pos={[-1.55, 0, -1.55]} rotY={0.15} seed={3171} />

      <group position={[0.45, 0.12, -3.55]}>
        <Box size={[8.6, 2.35, 1.45]} pos={[0, 1.18, 0]} color="#364254" />
        <Box size={[8.6, 0.22, 1.48]} pos={[0, 0.72, 0]} color="#C29B64" />
        {[-2.8, -1.4, 0, 1.4, 2.8].map((wx, wIdx) => (
          <mesh key={`bg-twin-${wIdx}`} position={[wx, 1.45, 0.74]} layers={LAYER_FX}>
            <planeGeometry args={[0.92, 0.72]} />
            <meshBasicMaterial color="#FFE4A8" transparent opacity={0.86} />
          </mesh>
        ))}
      </group>

      <mesh position={[0, 3.2, -9.5]} layers={LAYER_FX}>
        <planeGeometry args={[20, 9]} />
        <meshBasicMaterial color="#68667A" />
      </mesh>
      <mesh position={[2.2, 1.55, -9.2]} layers={LAYER_FX}>
        <planeGeometry args={[16, 3.6]} />
        <meshBasicMaterial color="#F4C28A" transparent opacity={0.48} />
      </mesh>

      {Array.from({ length: 14 }).map((_, bIdx) => {
        const bx = -1.6 + ((bIdx * 0.42 + time * 0.12) % 3.4);
        const by = 0.65 + ((bIdx * 0.27 + Math.sin(time + bIdx) * 0.08) % 1.9);
        const bz = -2.6 + ((bIdx * 0.35) % 1.8);
        return (
          <mesh key={`dawn-mote-${bIdx}`} position={[bx, by, bz]} layers={LAYER_FX}>
            <circleGeometry args={[0.022 + (bIdx % 3) * 0.01, 10]} />
            <meshBasicMaterial color="#FFEAB8" transparent opacity={0.36} />
          </mesh>
        );
      })}

      <group position={[1.45, 2.68, -1.85]}>
        <Cyl r={0.14} h={0.22} pos={[0, 0, 0]} color="#9E8254" />
        <mesh position={[0, -0.12, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.13, 12, 10]} />
          <meshBasicMaterial color="#FFE6AE" />
        </mesh>
      </group>

      <pointLight position={[0.85, 1.95, 0.95]} color="#FFDAA0" intensity={1.32} distance={4.8} decay={2} />
      <pointLight position={[-1.15, 2.15, -1.65]} color="#B8CBE6" intensity={0.88} distance={5.2} decay={2} />
    </group>
  );
};

export const SunlitRooftopAtelierFirstBrushstrokeSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const strokeReveal = Math.min(1, Math.max(0.08, (u - 0.18) / 0.58));
  const linenWave = Math.sin(time * 2.1) * 0.08;

  return (
    <group>
      <Box size={[11.2, 0.20, 8.4]} pos={[0, -0.10, -1.2]} color="#7D5E4C" />
      {Array.from({ length: 11 }).map((_, tx) => (
        <Box
          key={`rtile-${tx}`}
          size={[0.025, 0.012, 8.0]}
          pos={[-4.5 + tx * 0.9, 0.005, -1.2]}
          color="#644A3B"
          shadow={false}
        />
      ))}

      <Box size={[11.2, 0.62, 0.26]} pos={[0, 0.31, -3.35]} color="#8C6252" />
      <Box size={[11.4, 0.08, 0.34]} pos={[0, 0.64, -3.35]} color="#A89C8E" />
      <Box size={[11.2, 0.05, 0.05]} pos={[0, 1.12, -3.35]} color="#3B424E" />
      {Array.from({ length: 13 }).map((_, rIdx) => (
        <Cyl key={`rpost-${rIdx}`} r={0.022} h={0.48} pos={[-4.8 + rIdx * 0.8, 0.88, -3.35]} color="#3B424E" />
      ))}

      <mesh position={[0, 4.4, -15.0]} layers={LAYER_FX}>
        <planeGeometry args={[32, 13]} />
        <meshBasicMaterial color="#7D96B8" />
      </mesh>
      <mesh position={[2.8, 1.85, -14.6]} layers={LAYER_FX}>
        <planeGeometry args={[24, 4.5]} />
        <meshBasicMaterial color="#FFE2AE" transparent opacity={0.52} />
      </mesh>
      <UrbanApartmentFacade pos={[-4.2, 1.8, -8.8]} width={6.8} floors={3} isNight={false} seed={3174} />
      <UrbanApartmentFacade pos={[4.6, 1.6, -9.4]} width={6.8} floors={3} isNight={false} seed={3175} />
      <PainterlyTree pos={[-1.45, -1.2, -6.2]} scale={1.25} seed={3176} mood="sunny" time={time} />
      <PainterlyTree pos={[2.35, -1.2, -6.6]} scale={1.18} seed={3177} mood="sunny" time={time} />
      <OverheadWires spanX={12.0} y={4.45} zPositions={[-5.2, -7.8]} sag={0.30} />

      <group position={[-3.35, 0, -2.45]}>
        <Cyl r={0.035} h={2.55} pos={[0, 1.28, 0]} color="#454C58" />
        <Cyl r={0.035} h={2.55} pos={[1.95, 1.28, -0.35]} color="#454C58" />
        <Cyl r={0.008} h={2.02} pos={[0.98, 2.38, -0.18]} rot={[0, 0.18, Math.PI / 2]} color="#686058" />
        {[0.38, 1.08, 1.62].map((lx, lIdx) => (
          <Box
            key={`sheet-${lIdx}`}
            size={[0.48, 0.76, 0.02]}
            pos={[lx, 1.96, -0.06 - lIdx * 0.09 + linenWave * 0.3]}
            rot={[linenWave, 0.18, 0]}
            color={lIdx === 1 ? "#DCE4EE" : "#F2ECE0"}
          />
        ))}
      </group>

      <group position={[0.42, 0, -1.08]} rotation={[0, -0.28, 0]}>
        <Box size={[0.055, 1.92, 0.055]} pos={[-0.34, 0.94, 0.08]} rot={[-0.12, 0, -0.14]} color="#7D5C40" />
        <Box size={[0.055, 1.92, 0.055]} pos={[0.34, 0.94, 0.08]} rot={[-0.12, 0, 0.14]} color="#7D5C40" />
        <Box size={[0.055, 1.86, 0.055]} pos={[0, 0.90, -0.38]} rot={[0.26, 0, 0]} color="#6E5036" />
        <Box size={[0.88, 0.06, 0.10]} pos={[0, 0.86, 0.14]} rot={[-0.12, 0, 0]} color="#6E5036" />

        <group position={[0, 1.28, 0.09]} rotation={[-0.12, 0, 0]}>
          <Box size={[0.78, 0.64, 0.035]} pos={[0, 0, 0]} color="#F4EFE4" />
          <mesh position={[-0.28 + strokeReveal * 0.24, 0.08, 0.022]} layers={LAYER_FX}>
            <planeGeometry args={[0.52 * strokeReveal, 0.11]} />
            <meshBasicMaterial color="#D8924C" transparent opacity={0.86} />
          </mesh>
          <mesh position={[-0.22 + strokeReveal * 0.20, -0.06, 0.024]} rotation={[0, 0, -0.08]} layers={LAYER_FX}>
            <planeGeometry args={[0.44 * strokeReveal, 0.085]} />
            <meshBasicMaterial color="#4B749E" transparent opacity={0.82} />
          </mesh>
        </group>
      </group>

      <group position={[1.38, 0, -0.92]}>
        <Box size={[0.62, 0.05, 0.48]} pos={[0, 0.72, 0]} color="#6E533E" />
        {[
          [-0.25, -0.18],
          [0.25, -0.18],
          [-0.25, 0.18],
          [0.25, 0.18],
        ].map(([lx, lz], idx) => (
          <Box key={`tab-leg-${idx}`} size={[0.045, 0.72, 0.045]} pos={[lx, 0.36, lz]} color="#563F2E" />
        ))}
        <Box size={[0.34, 0.06, 0.24]} pos={[-0.08, 0.77, -0.02]} color="#7D563C" />
        <Box size={[0.34, 0.02, 0.22]} pos={[-0.08, 0.88, -0.16]} rot={[-1.05, 0, 0]} color="#8C6244" />
        {[-0.16, -0.08, 0.0].map((px, pIdx) => (
          <Box
            key={`pan-${pIdx}`}
            size={[0.055, 0.018, 0.055]}
            pos={[px, 0.805, -0.02]}
            color={pIdx === 0 ? "#C85A46" : pIdx === 1 ? "#DCA64E" : "#4A7298"}
          />
        ))}
        <Cyl r={0.055} h={0.13} pos={[0.18, 0.81, 0.06]} color="#8BB0C8" />
        <DrinkMugProp pos={[0.18, 0.75, -0.12]} seed={3178} steam time={time} />
      </group>

      <pointLight position={[-0.35, 2.45, 0.65]} color="#FFE2A8" intensity={1.38} distance={6.5} decay={2} />

      <group position={[-2.06, 0, 1.74]}>
        <Box size={[0.58, 1.38, 0.48]} pos={[0, 0.69, 0]} color="#5A4036" />
        <Cyl r={0.09} h={0.36} pos={[0, 1.54, 0]} color="#4B4F58" />
      </group>

      <group position={[3.35, 0, -2.55]}>
        <Cyl r={0.58} h={1.32} pos={[0, 1.48, 0]} color="#6E7682" />
        <Cyl r={0.60} h={0.14} pos={[0, 2.18, 0]} color="#5A626E" />
        {[-0.36, 0.36].map((tx, tIdx) => (
          <group key={`wtank-leg-${tIdx}`}>
            <Box size={[0.07, 0.88, 0.07]} pos={[tx, 0.44, -0.32]} color="#434A56" />
            <Box size={[0.07, 0.88, 0.07]} pos={[tx, 0.44, 0.32]} color="#434A56" />
          </group>
        ))}
      </group>
    </group>
  );
};

export const WindyCoastalRoadForwardSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[24.0, 0.24, 9.2]} pos={[0, -0.12, -1.0]} color="#484C54" />
      {[-6.5, -3.2, 0.1, 3.4, 6.7].map((dx, dIdx) => (
        <Box key={`cdash-${dIdx}`} size={[1.45, 0.014, 0.14]} pos={[dx, 0.008, -0.45]} color="#D6C698" shadow={false} />
      ))}
      <Box size={[24.0, 0.014, 0.12]} pos={[0, 0.008, -2.18]} color="#DFD8C8" shadow={false} />

      <Box size={[24.0, 1.65, 4.2]} pos={[0, 0.65, 2.85]} rot={[-0.28, 0, 0]} color="#5D6B52" />
      <Box size={[24.0, 0.35, 1.2]} pos={[0, 0.08, -2.85]} color="#6E685C" />

      <mesh position={[0, -1.85, -11.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[36, 22]} />
        <meshBasicMaterial color="#385472" />
      </mesh>
      {Array.from({ length: 14 }).map((_, wIdx) => (
        <mesh
          key={`sea-cap-${wIdx}`}
          position={[((wIdx * 2.5) % 14) - 6.5 + Math.sin(time * 0.9 + wIdx) * 0.3, -1.82, -4.5 - wIdx * 1.05]}
          rotation={[-Math.PI / 2, 0, 0]}
          layers={LAYER_FX}
        >
          <planeGeometry args={[1.95, 0.08]} />
          <meshBasicMaterial color={wIdx > 6 ? "#FFE4AA" : "#DCE8F4"} transparent opacity={0.44} />
        </mesh>
      ))}

      <mesh position={[0, 4.8, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#7C96B8" />
      </mesh>
      <mesh position={[0, 2.4, -18.1]} layers={LAYER_FX}>
        <planeGeometry args={[68, 16]} />
        <meshBasicMaterial color="#FFE0A6" transparent opacity={0.28} />
      </mesh>
      <mesh position={[4.1, 3.15, -17.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.72, 26]} />
        <meshBasicMaterial color="#FFF4C8" transparent opacity={0.90} />
      </mesh>

      <Box size={[9.5, 1.85, 3.2]} pos={[-8.2, -1.05, -13.8]} rot={[0, 0.22, 0]} color="#465466" />

      <group position={[0, 0, -2.42]}>
        {Array.from({ length: 15 }).map((_, pIdx) => (
          <Box
            key={`cpost-${pIdx}`}
            size={[0.14, 0.78, 0.14]}
            pos={[-8.4 + pIdx * 1.2, 0.39, 0]}
            color="#68523E"
          />
        ))}
        <Cyl r={0.018} h={17.2} pos={[0, 0.62, 0.06]} rot={[0, 0, Math.PI / 2]} color="#8C949E" />
        <Cyl r={0.018} h={17.2} pos={[0, 0.38, 0.06]} rot={[0, 0, Math.PI / 2]} color="#8C949E" />
      </group>

      <group position={[-2.65, 0, -2.12]}>
        <Box size={[0.32, 0.58, 0.22]} pos={[0, 0.29, 0]} color="#C8C0B2" />
        <Box size={[0.32, 0.14, 0.23]} pos={[0, 0.52, 0]} color="#B85648" />
      </group>

      <PainterlyTree pos={[-4.65, 0.15, -3.15]} scale={1.18} seed={3181} mood="sunny" time={time * 1.4} />
      <PainterlyTree pos={[5.45, 0.12, -3.25]} scale={1.08} seed={3182} mood="sunny" time={time * 1.3} />

      {Array.from({ length: 12 }).map((_, fIdx) => {
        const fx = -4.8 + fIdx * 0.88;
        const sway = Math.sin(time * 2.4 + fIdx) * 0.08;
        return (
          <group key={`wildflower-${fIdx}`} position={[fx, 0, 0.95 + (fIdx % 3) * 0.22]} rotation={[0, 0, sway]}>
            <Cyl r={0.01} h={0.28} pos={[0, 0.14, 0]} color="#5A744E" />
            <mesh position={[0, 0.29, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.036, 8]} />
              <meshBasicMaterial color={fIdx % 2 === 0 ? "#E8C668" : "#F2EAE0"} />
            </mesh>
          </group>
        );
      })}

      <group position={[2.08, 0, 1.78]}>
        <Box size={[0.18, 0.98, 0.18]} pos={[0, 0.49, 0]} color="#3E3024" />
      </group>
    </group>
  );
};

export const GlowingDuskToDawnTrainBoardingSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <Box size={[16.5, 0.34, 6.8]} pos={[0, -0.01, 0.65]} color="#4A4E58" />
      {Array.from({ length: 13 }).map((_, sx) => (
        <Box
          key={`pseam-${sx}`}
          size={[0.025, 0.014, 6.4]}
          pos={[-6.0 + sx * 1.0, 0.165, 0.65]}
          color="#373B44"
          shadow={false}
        />
      ))}
      <Box size={[16.2, 0.025, 0.24]} pos={[0, 0.172, -1.18]} color="#B89E5C" shadow={false} />

      <Box size={[16.5, 0.18, 4.8]} pos={[0, 3.88, -0.25]} color="#363D4A" />
      {[-4.6, -2.15, 2.35, 5.0].map((px, pIdx) => (
        <Cyl key={`plat-col-${pIdx}`} r={0.14} h={3.72} pos={[px, 2.02, 0.55]} color="#454D5C" />
      ))}

      <group position={[0.15, 0, -2.42]}>
        <Box size={[15.6, 2.78, 2.05]} pos={[0, 1.58, 0]} color="#344356" />
        <Box size={[15.64, 0.28, 2.08]} pos={[0, 0.98, 0]} color="#C89E62" />
        <Box size={[15.5, 0.20, 1.92]} pos={[0, 3.04, 0]} color="#4B586A" />

        {[-5.6, -4.1, -2.6, 1.9, 3.4, 4.9].map((wx, wIdx) => (
          <group key={`cwin-${wIdx}`} position={[wx, 1.88, 1.03]}>
            <Box size={[1.12, 0.96, 0.06]} pos={[0, 0, 0]} color="#5A4534" />
            <mesh position={[0, 0, 0.04]} layers={LAYER_FX}>
              <planeGeometry args={[0.98, 0.82]} />
              <meshBasicMaterial color="#FFE6AA" />
            </mesh>
          </group>
        ))}

        <group position={[-0.35, 0, 0.98]}>
          <Box size={[1.18, 2.28, 0.36]} pos={[0, 1.38, -0.14]} color="#533E2E" />
          <mesh position={[0, 1.42, -0.28]} layers={LAYER_FX}>
            <planeGeometry args={[1.04, 2.12]} />
            <meshBasicMaterial color="#FFEAB4" />
          </mesh>
          <Box size={[0.16, 2.22, 0.06]} pos={[-0.58, 1.38, 0.06]} rot={[0, -0.58, 0]} color="#3E4E62" />
          <Box size={[0.16, 2.22, 0.06]} pos={[0.58, 1.38, 0.06]} rot={[0, 0.58, 0]} color="#3E4E62" />
          <Box size={[1.06, 0.07, 0.28]} pos={[0, 0.26, 0.16]} color="#5C6470" />
          <Box size={[1.06, 0.07, 0.26]} pos={[0, 0.48, 0.04]} color="#68717E" />
          <Cyl r={0.022} h={1.38} pos={[-0.54, 1.18, 0.14]} color="#C8A862" />
          <Cyl r={0.022} h={1.38} pos={[0.54, 1.18, 0.14]} color="#C8A862" />
          <pointLight position={[0, 1.72, 0.36]} color="#FFD896" intensity={1.65} distance={6.4} decay={2} />
        </group>
      </group>

      <ProceduralNPC pos={[-1.95, 0.16, -0.92]} rotY={0.45} seed={3185} mode="stand" time={time} />
      <ProceduralNPC
        lane={[[-13.0, 0.16, 0.95], [13.0, 0.16, 0.95]]}
        speed={0.78}
        time={time + u * 2.2}
        seed={3186}
      />

      <StreetLampProp pos={[3.65, 0.16, 0.35]} rotY={Math.PI} height={3.6} lit />

      <group position={[-2.14, 0.16, 1.82]}>
        <Box size={[0.78, 0.12, 0.54]} pos={[0, 0.22, 0]} color="#383E48" />
        <Box size={[0.52, 0.38, 0.36]} pos={[0, 0.46, 0]} color="#5C4736" />
        <Cyl r={0.022} h={0.86} pos={[-0.36, 0.65, 0]} color="#6E7682" />
      </group>
    </group>
  );
};

export const ScenicStoneViaductTrainCarriageSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const scrollX = ((time * 1.4 + u * 3.2) % 2.4);

  return (
    <group>
      <Box size={[7.6, 0.18, 5.4]} pos={[0, -0.09, -0.2]} color="#4D392B" />
      <Box size={[7.6, 0.18, 5.4]} pos={[0, 3.18, -0.2]} color="#5C4736" />
      <Box size={[7.6, 0.98, 0.22]} pos={[0, 0.49, -1.78]} color="#563F2F" />
      <Box size={[7.6, 0.68, 0.22]} pos={[0, 2.86, -1.78]} color="#563F2F" />
      <Box size={[2.15, 1.62, 0.22]} pos={[-2.75, 1.75, -1.78]} color="#5C4433" />
      <Box size={[2.15, 1.62, 0.22]} pos={[2.75, 1.75, -1.78]} color="#5C4433" />

      <group position={[0, 1.75, -1.74]}>
        <Box size={[3.42, 0.10, 0.24]} pos={[0, 0.78, 0]} color="#433022" />
        <Box size={[3.48, 0.09, 0.28]} pos={[0, -0.78, 0.02]} color="#684E3A" />
        <Box size={[0.09, 1.56, 0.22]} pos={[-1.68, 0, 0]} color="#433022" />
        <Box size={[0.09, 1.56, 0.22]} pos={[1.68, 0, 0]} color="#433022" />
        <Box size={[0.06, 1.52, 0.18]} pos={[0, 0, 0]} color="#4B3627" />
        {[-1.52, 1.52].map((cx, cIdx) => (
          <Box key={`tcurt-${cIdx}`} size={[0.26, 1.48, 0.08]} pos={[cx, 0, 0.10]} color="#8C6E4E" />
        ))}
      </group>

      <mesh position={[0, 3.4, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[32, 12]} />
        <meshBasicMaterial color="#7C94B6" />
      </mesh>
      <mesh position={[2.4, 1.65, -14.1]} layers={LAYER_FX}>
        <planeGeometry args={[24, 4.4]} />
        <meshBasicMaterial color="#FFE0A6" transparent opacity={0.58} />
      </mesh>
      <mesh position={[3.2, 2.65, -13.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.64, 24]} />
        <meshBasicMaterial color="#FFF4C8" />
      </mesh>

      <Box size={[28.0, 1.2, 8.0]} pos={[0, -2.45, -9.5]} color="#4F624E" />
      <mesh position={[-1.2, -1.82, -9.2]} rotation={[-Math.PI / 2, 0, 0.28]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 9.5]} />
        <meshBasicMaterial color="#8FB0CE" transparent opacity={0.68} />
      </mesh>

      <group position={[-scrollX, 0, 0]}>
        <PainterlyTree pos={[-3.2, -1.85, -6.8]} scale={1.1} seed={3191} mood="sunny" time={time} />
        <PainterlyTree pos={[0.4, -1.85, -7.4]} scale={1.15} seed={3192} mood="sunny" time={time} />
        <PainterlyTree pos={[3.8, -1.85, -6.6]} scale={1.08} seed={3193} mood="sunny" time={time} />
        <UrbanApartmentFacade pos={[-3.8, -0.2, -11.5]} width={4.8} height={4.4} floors={2} isNight={false} seed={3194} />

        <group position={[1.8, -0.45, -4.65]} rotation={[0, 0.24, 0]}>
          <Box size={[14.0, 0.34, 0.88]} pos={[0, 1.12, 0]} color="#6E6A62" />
          <Box size={[14.0, 0.26, 0.16]} pos={[0, 1.38, 0.38]} color="#827D74" />
          {Array.from({ length: 6 }).map((_, aIdx) => (
            <Box key={`c-arch-${aIdx}`} size={[0.52, 2.15, 0.82]} pos={[-5.5 + aIdx * 2.2, 0.05, 0]} color="#5E5A52" />
          ))}
        </group>
      </group>

      <group position={[-0.78, 0, -0.68]}>
        <Box size={[0.52, 0.45, 0.92]} pos={[-0.10, 0.225, 0]} color="#5E2F34" />
        <Box size={[0.14, 0.68, 0.92]} pos={[-0.36, 0.68, 0]} color="#68353B" />
        <Box size={[0.64, 0.05, 0.88]} pos={[0.78, 0.72, -0.10]} color="#6A4E3A" />
        <Cyl r={0.04} h={0.72} pos={[0.78, 0.36, -0.10]} color="#4B3728" />

        <group position={[0.88, 0.75, -0.42]}>
          <Cyl r={0.075} h={0.03} pos={[0, 0.015, 0]} color="#B89B60" />
          <Cyl r={0.016} h={0.28} pos={[0, 0.16, 0]} color="#B89B60" />
          <Cyl r={0.12} h={0.14} pos={[0, 0.32, 0]} color="#DFC48E" />
          <pointLight position={[-0.12, 0.38, 0.22]} color="#FFD898" intensity={1.48} distance={4.8} decay={2} />
        </group>

        <DrinkMugProp pos={[0.66, 0.75, -0.04]} seed={3195} steam time={time} />
        <Box size={[0.18, 0.01, 0.10]} pos={[0.86, 0.755, 0.10]} rot={[0, -0.18, 0]} color="#F2E4BA" />
      </group>

      <group position={[1.88, 0, 1.56]}>
        <Box size={[0.74, 0.88, 0.68]} pos={[0, 0.44, 0]} color="#3F2226" />
      </group>

      <group position={[-0.78, 2.52, -0.68]}>
        <Box size={[1.18, 0.04, 0.52]} pos={[0, 0, 0]} color="#9E8254" />
        <Cyl r={0.016} h={0.36} pos={[-0.52, 0.16, -0.18]} rot={[-0.55, 0, 0]} color="#8C7248" />
        <Cyl r={0.016} h={0.36} pos={[0.52, 0.16, -0.18]} rot={[-0.55, 0, 0]} color="#8C7248" />
        <Box size={[0.54, 0.24, 0.36]} pos={[-0.18, 0.14, 0.02]} color="#5C6B54" />
        <Cyl r={0.09} h={0.44} pos={[0.32, 0.11, 0.04]} rot={[0, 0, Math.PI / 2]} color="#7D5E46" />
      </group>
    </group>
  );
};

export const AuteurCraneViaductSunriseFinaleSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const trainCrossX = -6.8 + u * 13.6;

  return (
    <group>
      <Box size={[18.5, 0.36, 8.8]} pos={[0, -0.18, -0.4]} color="#5A6B4E" />
      <Box size={[2.25, 0.03, 6.2]} pos={[0.15, 0.015, -0.4]} rot={[0, 0.16, 0]} color="#9E8E76" shadow={false} />
      <Box size={[18.5, 0.28, 0.42]} pos={[0, 0.14, -2.85]} color="#7D766B" />

      <ParkBenchProp pos={[2.35, 0, -1.75]} rotY={-0.32} seed={3196} />
      <PainterlyTree pos={[-3.85, 0, -1.45]} scale={1.26} seed={3197} mood="sunny" time={time} />
      <PainterlyTree pos={[4.45, 0, -2.05]} scale={1.18} seed={3198} mood="sunny" time={time} />

      {Array.from({ length: 16 }).map((_, fIdx) => {
        const fx = -5.2 + fIdx * 0.72;
        const fz = -2.2 + ((fIdx * 5) % 4) * 0.62;
        return (
          <group key={`ridge-fl-${fIdx}`} position={[fx, 0, fz]}>
            <Cyl r={0.01} h={0.24} pos={[0, 0.12, 0]} color="#4E6644" />
            <mesh position={[0, 0.25, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.034, 8]} />
              <meshBasicMaterial color={fIdx % 3 === 0 ? "#E8C464" : "#F4EDE0"} />
            </mesh>
          </group>
        );
      })}

      <Box size={[36.0, 1.4, 14.0]} pos={[0, -3.2, -10.5]} color="#455848" />
      <mesh position={[0, -2.15, -8.8]} scale={[8.5, 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.4, 24]} />
        <meshBasicMaterial color="#EAE0CE" transparent opacity={0.28} />
      </mesh>
      <mesh position={[2.2, -1.85, -11.8]} scale={[9.5, 0.72, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.5, 24]} />
        <meshBasicMaterial color="#F2E4CC" transparent opacity={0.32} />
      </mesh>

      <PainterlyTree pos={[-5.4, -2.8, -7.2]} scale={1.35} seed={3199} mood="sunny" time={time} />
      <PainterlyTree pos={[0.8, -2.8, -7.8]} scale={1.42} seed={3200} mood="sunny" time={time} />
      <PainterlyTree pos={[6.2, -2.8, -7.4]} scale={1.32} seed={3201} mood="sunny" time={time} />

      <group position={[0, -2.55, -9.4]}>
        <Box size={[28.0, 0.42, 1.08]} pos={[0, 2.35, 0]} color="#787268" />
        <Box size={[28.0, 0.16, 1.20]} pos={[0, 2.62, 0]} color="#8E877B" />
        {Array.from({ length: 11 }).map((_, pIdx) => {
          const px = -12.0 + pIdx * 2.4;
          return (
            <group key={`v-pier-${pIdx}`} position={[px, 0, 0]}>
              <Box size={[0.64, 2.4, 0.98]} pos={[0, 1.15, 0]} color="#686259" />
              <Box size={[0.84, 0.28, 1.02]} pos={[-0.74, 2.02, 0]} rot={[0, 0, 0.36]} color="#706A60" />
              <Box size={[0.84, 0.28, 1.02]} pos={[0.74, 2.02, 0]} rot={[0, 0, -0.36]} color="#706A60" />
            </group>
          );
        })}

        <group position={[trainCrossX, 2.96, 0.04]}>
          {[-3.6, -1.8, 0, 1.8, 3.6].map((cx, cIdx) => (
            <group key={`f-car-${cIdx}`} position={[cx, 0, 0]}>
              <Box size={[1.66, 0.56, 0.68]} pos={[0, 0, 0]} color="#38485C" />
              <Box size={[1.68, 0.09, 0.70]} pos={[0, -0.08, 0]} color="#C89E62" />
              {[-0.54, -0.18, 0.18, 0.54].map((wx, wIdx) => (
                <mesh key={`fw-${cIdx}-${wIdx}`} position={[wx, 0.06, 0.35]} layers={LAYER_FX}>
                  <planeGeometry args={[0.26, 0.19]} />
                  <meshBasicMaterial color="#FFE8AE" />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      </group>

      <mesh position={[0, 5.2, -19.5]} layers={LAYER_FX}>
        <planeGeometry args={[72, 26]} />
        <meshBasicMaterial color="#7C98BC" />
      </mesh>
      <mesh position={[0, 2.6, -19.1]} layers={LAYER_FX}>
        <planeGeometry args={[72, 18]} />
        <meshBasicMaterial color="#FFE0A4" transparent opacity={0.32} />
      </mesh>
      <mesh position={[4.2, 3.55, -18.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.88, 28]} />
        <meshBasicMaterial color="#FFF6CE" />
      </mesh>

      {[-1.8, -0.9, 0.2, 1.1].map((gx, gIdx) => (
        <group key={`fin-bird-${gIdx}`} position={[gx + u * 1.8, 4.15 + (gIdx % 2) * 0.35, -13.5]}>
          <Box size={[0.24, 0.02, 0.02]} pos={[-0.10, 0, 0]} rot={[0, 0, 0.26]} color="#3A4252" shadow={false} />
          <Box size={[0.24, 0.02, 0.02]} pos={[0.10, 0, 0]} rot={[0, 0, -0.26]} color="#3A4252" shadow={false} />
        </group>
      ))}

      <group position={[-1.85, 0, -2.55]}>
        {[-2.4, -1.2, 0, 1.2, 2.4].map((fx, fIdx) => (
          <Box key={`ridge-post-${fIdx}`} size={[0.12, 0.78, 0.12]} pos={[fx, 0.39, 0]} color="#68503C" />
        ))}
        <Box size={[5.0, 0.06, 0.06]} pos={[0, 0.68, 0.04]} color="#7A5E46" />
        <Box size={[5.0, 0.05, 0.06]} pos={[0, 0.38, 0.04]} color="#7A5E46" />
      </group>

      <group position={[1.65, 0, 1.45]} rotation={[0, -0.35, 0]}>
        <Cyl r={0.055} h={1.68} pos={[0, 0.84, 0]} color="#533E2E" />
        <Box size={[0.56, 0.14, 0.04]} pos={[0.22, 1.48, 0]} rot={[0, 0.18, 0]} color="#8C6E4E" />
        <Box size={[0.48, 0.13, 0.04]} pos={[-0.18, 1.28, 0]} rot={[0, -0.24, 0]} color="#7D6042" />
      </group>
    </group>
  );
};
