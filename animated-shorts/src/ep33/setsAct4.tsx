// EP33 Act IV — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Shots 19, 20, 21, 22, 23, 24: Intentional Love from Wholeness & Auteur Crane Finale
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
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroMorningWholenessLook: Look = {
  ...melancholyAlleyLook,
  fog: "#DFCAA8",
  fogNear: 5.5,
  fogFar: 24,
  sun: { pos: [-2.4, 4.8, 3.2], color: "#FFE2AE", intensity: 1.48, shadow: 10 },
  hemi: { sky: "#EAD6BA", ground: "#5C524A", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.38,
};

export const sunnyBookshopBenchLook: Look = {
  ...melancholyAlleyLook,
  fog: "#DEC8A6",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [2.8, 6.4, 3.4], color: "#FFE0AA", intensity: 1.58, shadow: 15 },
  hemi: { sky: "#E8D4B6", ground: "#585E54", intensity: 0.80 },
  exposure: 0.98,
  bloom: 0.48,
  aperture: 0.38,
};

export const goldenDuskCanalWalkLook: Look = {
  ...melancholyAlleyLook,
  fog: "#D8AE82",
  fogNear: 7.2,
  fogFar: 32,
  sun: { pos: [-3.6, 5.8, -6.5], color: "#FFD092", intensity: 1.68, shadow: 16 },
  hemi: { sky: "#E4BE98", ground: "#4E5668", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.54,
  aperture: 0.36,
};

export const openWindowSharedTeaLook: Look = {
  ...nostalgicDuskLook,
  fog: "#44383E",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [0.6, 4.6, -3.6], color: "#F8C88C", intensity: 1.32, shadow: 12 },
  hemi: { sky: "#B29892", ground: "#3A302C", intensity: 0.68 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.38,
};

export const eveningTerraceCityLightsLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#24304A",
  fogNear: 6.8,
  fogFar: 30,
  sun: { pos: [-2.8, 5.2, 2.8], color: "#F2C488", intensity: 1.18, shadow: 13 },
  hemi: { sky: "#687EA8", ground: "#342E34", intensity: 0.68 },
  exposure: 0.96,
  bloom: 0.54,
  aperture: 0.38,
};

export const duskBoulevardCraneFinaleLook: Look = {
  ...melancholyAlleyLook,
  fog: "#CFA67E",
  fogNear: 8.0,
  fogFar: 34,
  sun: { pos: [-3.2, 6.8, -8.5], color: "#FFD296", intensity: 1.66, shadow: 18 },
  hemi: { sky: "#E2BC98", ground: "#4C5466", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.54,
  aperture: 0.34,
};

export const MacroSelfSufficientWarmthWindowSet: React.FC<{ time: number }> = ({ time }) => {
  const curtainBreeze = Math.sin(time * 1.6) * 0.04;

  return (
    <group>
      <Box size={[6.4, 0.14, 5.4]} pos={[0, -0.07, -0.9]} color="#5C4636" />
      <Box size={[6.4, 3.8, 0.16]} pos={[0, 1.88, -2.15]} color="#C2B29C" />
      <Box size={[0.16, 3.8, 5.4]} pos={[-2.25, 1.88, -0.9]} color="#B6A690" />
      <Box size={[0.16, 3.8, 5.4]} pos={[2.25, 1.88, -0.9]} color="#B0A08A" />
      <RoomTrim w={6.1} d={5.1} h={3.7} backZ={-2.15} leftX={-2.25} color="#523E2F" />

      <group position={[-0.78, 1.56, -2.02]}>
        <mesh position={[0, 0, -0.18]} layers={LAYER_FX}>
          <planeGeometry args={[2.15, 1.88]} />
          <meshBasicMaterial color="#DFC69E" />
        </mesh>
        <mesh position={[-0.68, 0.52, -0.16]} layers={LAYER_FX}>
          <circleGeometry args={[0.18, 20]} />
          <meshBasicMaterial color="#FFF4CE" transparent opacity={0.82} />
        </mesh>
        <PainterlyTree pos={[-0.35, -1.45, -1.35]} mood="sunny" scale={0.96} seed={3371} time={time} />

        <Box size={[2.05, 0.09, 0.16]} pos={[0, 0.90, 0.02]} color="#6E543E" />
        <Box size={[2.16, 0.09, 0.26]} pos={[0, -0.90, 0.06]} color="#7D6048" />
        <Box size={[0.09, 1.88, 0.16]} pos={[-0.98, 0, 0.02]} color="#6E543E" />
        <Box size={[0.09, 1.88, 0.16]} pos={[0.98, 0, 0.02]} color="#6E543E" />

        <group position={[-0.94, 0, 0.08]} rotation={[0, 0.72, 0]}>
          <Box size={[0.82, 1.72, 0.05]} pos={[0.41, 0, 0]} color="#785C44" />
          <mesh position={[0.41, 0, 0.03]} layers={LAYER_FX}>
            <planeGeometry args={[0.68, 1.54]} />
            <meshBasicMaterial color="#F2DCAC" transparent opacity={0.22} />
          </mesh>
        </group>

        <group position={[1.08, 0.08, 0.16]} rotation={[0, 0, curtainBreeze]}>
          {[0, 1, 2].map((pIdx) => (
            <Box
              key={`mcurt-${pIdx}`}
              size={[0.13, 2.04, 0.09]}
              pos={[pIdx * 0.12, -0.06, (pIdx % 2) * 0.03]}
              color={pIdx % 2 === 0 ? "#DED4C2" : "#CFC3AE"}
            />
          ))}
        </group>
      </group>

      <group position={[0.88, 0, -1.25]}>
        <Box size={[1.15, 0.76, 0.52]} pos={[0, 0.38, 0]} color="#684E3A" />
        <Box size={[1.22, 0.05, 0.58]} pos={[0, 0.78, 0]} color="#7E6048" />
        <group position={[0.16, 1.12, -0.06]} rotation={[-0.10, -0.28, 0]}>
          <Box size={[0.48, 0.62, 0.04]} pos={[0, 0, 0]} color="#9E8256" />
          <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
            <planeGeometry args={[0.40, 0.54]} />
            <meshBasicMaterial color="#D8E0E8" transparent opacity={0.65} />
          </mesh>
        </group>
        <DrinkMugProp pos={[-0.34, 0.81, 0.08]} seed={3372} steam time={time} />
        <Box size={[0.26, 0.045, 0.20]} pos={[-0.28, 0.83, -0.14]} rot={[0, 0.12, 0]} color="#6A7E6C" />
        <Box size={[0.24, 0.04, 0.18]} pos={[-0.27, 0.875, -0.13]} rot={[0, -0.08, 0]} color="#C8B28E" />
      </group>

      <group position={[-0.08, 0, -0.46]}>
        <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#624A38" />
        <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#4B382A" />
        <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#4B382A" />
        <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#4B382A" />
        <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#4B382A" />
      </group>

      <pointLight position={[-0.65, 1.85, 0.35]} color="#FFE2AE" intensity={1.38} distance={4.8} decay={2} />
    </group>
  );
};

export const SunnyBookshopParkBenchSharedSmileSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <Box size={[16.0, 0.22, 8.4]} pos={[0, -0.11, -1.1]} color="#847B6F" />
      {Array.from({ length: 12 }).map((_, rx) =>
        Array.from({ length: 5 }).map((__, rz) => (
          <Box
            key={`courtyard-paver-${rx}-${rz}`}
            size={[1.08, 0.016, 1.14]}
            pos={[-5.4 + rx * 1.12 + (rz % 2) * 0.24, 0.006, -3.6 + rz * 1.18]}
            color={(rx + rz) % 2 === 0 ? "#8E8477" : "#7A7165"}
            shadow={false}
          />
        ))
      )}

      <UrbanApartmentFacade pos={[5.2, 3.85, -4.45]} width={8.6} height={7.6} floors={3} cols={4} isNight={false} seed={3373} />
      <OverheadWires spanX={12.0} y={4.75} zPositions={[-2.2, -4.6]} sag={0.36} />

      <group position={[-0.45, 0, -2.85]}>
        <Box size={[6.25, 3.65, 1.35]} pos={[0, 1.82, -0.45]} color="#CBB99E" />
        <Box size={[6.35, 0.28, 0.24]} pos={[0, 3.12, 0.26]} color="#4A5D4E" />
        <Box size={[6.35, 0.88, 0.12]} pos={[0, 0.44, 0.25]} color="#425446" />

        {[-1.72, 1.48].map((wx, wIdx) => (
          <group key={`bshop-win-${wIdx}`} position={[wx, 1.76, 0.24]}>
            <Box size={[2.05, 1.68, 0.14]} pos={[0, 0, 0]} color="#4A5D4E" />
            <mesh position={[0, 0, 0.075]} layers={LAYER_FX}>
              <planeGeometry args={[1.86, 1.48]} />
              <meshBasicMaterial color="#F2DFBE" transparent opacity={0.32} />
            </mesh>
            {[-0.48, -0.06, 0.36].map((sy, sIdx) => (
              <group key={`win-shelf-${sIdx}`} position={[0, sy, -0.04]}>
                <Box size={[1.78, 0.04, 0.26]} pos={[0, 0, 0]} color="#684E3A" />
                {Array.from({ length: 9 }).map((_, bIdx) => (
                  <Box
                    key={`wbook-${sIdx}-${bIdx}`}
                    size={[0.14, 0.26 + (bIdx % 3) * 0.03, 0.18]}
                    pos={[-0.72 + bIdx * 0.18, 0.15, 0.02]}
                    color={
                      (bIdx + sIdx + wIdx) % 4 === 0
                        ? "#A85C4C"
                        : (bIdx + sIdx) % 3 === 0
                          ? "#56748E"
                          : (bIdx + sIdx) % 2 === 0
                            ? "#668264"
                            : "#C89E5A"
                    }
                  />
                ))}
              </group>
            ))}
          </group>
        ))}

        <group position={[-0.12, 0, 0.25]}>
          <Box size={[1.06, 2.48, 0.12]} pos={[0, 1.24, 0]} color="#5A4332" />
          <mesh position={[0, 1.56, 0.066]} layers={LAYER_FX}>
            <planeGeometry args={[0.78, 1.18]} />
            <meshBasicMaterial color="#FFE2B0" transparent opacity={0.44} />
          </mesh>
          <Cyl r={0.026} h={0.14} pos={[0.38, 1.12, 0.08]} color="#B89B64" />
        </group>

        <group position={[-2.35, 0, 0.72]}>
          <Box size={[0.96, 0.68, 0.52]} pos={[0, 0.48, 0]} color="#6E543E" />
          <Cyl r={0.12} h={0.05} pos={[-0.36, 0.12, 0.24]} rot={[Math.PI / 2, 0, 0]} color="#2E3238" />
          <Cyl r={0.12} h={0.05} pos={[0.36, 0.12, 0.24]} rot={[Math.PI / 2, 0, 0]} color="#2E3238" />
          {Array.from({ length: 7 }).map((_, cIdx) => (
            <Box
              key={`cart-bk-${cIdx}`}
              size={[0.10, 0.24, 0.34]}
              pos={[-0.34 + cIdx * 0.11, 0.92, 0]}
              color={cIdx % 2 === 0 ? "#8E5E4B" : "#5B748A"}
            />
          ))}
        </group>
      </group>

      <PainterlyTree pos={[-2.95, 0, -1.25]} mood="sunny" scale={1.18} seed={3374} time={time} />
      <PainterlyTree pos={[2.75, 0, -1.45]} mood="sunny" scale={1.14} seed={3375} time={time} />

      <group position={[0.04, 0, -0.82]}>
        {[-0.86, 0.86].map((lx, lIdx) => (
          <group key={`pb-leg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.09, 0.45, 0.52]} pos={[0, 0.225, 0]} color="#2E353E" />
            <Box size={[0.09, 0.48, 0.08]} pos={[0, 0.66, -0.22]} color="#2E353E" />
            <Box size={[0.08, 0.05, 0.48]} pos={[0, 0.64, 0.02]} color="#3A424E" />
          </group>
        ))}
        {[-0.16, -0.05, 0.06, 0.17].map((sz, sIdx) => (
          <Box key={`pb-seat-${sIdx}`} size={[1.92, 0.045, 0.095]} pos={[0, 0.45, sz]} color="#785A42" />
        ))}
        {[0.58, 0.71, 0.84].map((by, bIdx) => (
          <Box key={`pb-back-${bIdx}`} size={[1.92, 0.09, 0.045]} pos={[0, by, -0.22]} color="#6E523C" />
        ))}
        <Box size={[0.22, 0.035, 0.16]} pos={[-0.02, 0.49, 0.06]} rot={[0, 0.14, 0]} color="#C8B492" />
      </group>

      <ProceduralNPC
        lane={[[14.5, 0, -1.85], [-14.5, 0, -1.85]]}
        speed={0.72}
        time={time + u * 1.3}
        seed={3376}
      />

      <group position={[-2.08, 0, 1.68]}>
        <Cyl r={0.11} h={2.65} pos={[0, 1.32, 0]} color="#2C333E" />
        <Cyl r={0.18} h={0.16} pos={[0, 0.08, 0]} color="#232932" />
      </group>
    </group>
  );
};

export const GoldenDuskCanalSideBySideWalkSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const canalShimmer = 0.28 + 0.06 * Math.sin(time * 2.4);

  return (
    <group>
      <Box size={[22.0, 0.24, 4.6]} pos={[0, -0.12, -0.35]} color="#827668" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`towpath-seam-${idx}`}
          size={[0.03, 0.012, 4.4]}
          pos={[-6.3 + idx * 0.9, 0.005, -0.35]}
          color="#655B50"
          shadow={false}
        />
      ))}
      <Box size={[22.0, 0.20, 0.34]} pos={[0, 0.08, -2.52]} color="#94887A" />

      <mesh position={[0, -0.82, -5.15]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28.0, 5.4]} />
        <meshBasicMaterial color="#586E84" />
      </mesh>
      {[-4.2, -1.4, 1.4, 4.2].map((gx, gIdx) => (
        <mesh
          key={`canal-gold-${gIdx}`}
          position={[gx, -0.79, -4.45 - (gIdx % 2) * 0.9]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.95, 0.45, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.62, 22]} />
          <meshBasicMaterial color="#FFD89C" transparent opacity={canalShimmer} />
        </mesh>
      ))}

      <Box size={[24.0, 0.95, 2.6]} pos={[0, -0.35, -8.35]} color="#6E6458" />
      <UrbanApartmentFacade pos={[-4.8, 3.65, -9.25]} width={10.2} height={7.6} floors={3} cols={5} isNight={false} seed={3377} />
      <UrbanApartmentFacade pos={[5.0, 3.65, -9.45]} width={10.2} height={7.6} floors={3} cols={5} isNight={false} seed={3378} />

      <group position={[3.85, -0.25, -5.15]}>
        <Box size={[2.25, 0.28, 5.6]} pos={[0, 1.18, 0]} color="#7D7266" />
        <Box size={[0.16, 0.72, 5.6]} pos={[-1.02, 1.62, 0]} color="#685E54" />
        <Box size={[0.16, 0.72, 5.6]} pos={[1.02, 1.62, 0]} color="#685E54" />
      </group>

      {[-5.2, -1.8, 1.6, 5.0].map((tx, tIdx) => (
        <PainterlyTree
          key={`canal-tree-${tIdx}`}
          pos={[tx, 0, -2.18]}
          mood="dusk"
          scale={1.12 + (tIdx % 2) * 0.08}
          seed={3379 + tIdx}
          time={time}
        />
      ))}

      <StreetLampProp pos={[-3.35, 0, -2.15]} height={4.2} lit />
      <StreetLampProp pos={[3.45, 0, -2.15]} rotY={Math.PI} height={4.2} lit />
      <ParkBenchProp pos={[0.05, 0, -2.02]} seed={3383} />

      <ProceduralNPC
        lane={[[-14.5, 0.14, -7.45], [14.5, 0.14, -7.45]]}
        speed={0.68}
        time={time + u * 1.4}
        seed={3384}
      />

      <group position={[-2.12, 0, 1.66]}>
        <Cyl r={0.13} r2={0.15} h={0.64} pos={[0, 0.32, 0]} color="#353B44" />
        <Cyl r={0.17} h={0.08} pos={[0, 0.62, 0]} color="#2A3038" />
      </group>
    </group>
  );
};

export const OpenWindowWoodenTableSharedTeaSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[8.6, 0.16, 7.0]} pos={[0, -0.08, -1.0]} color="#543F30" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`tplank-${idx}`}
          size={[0.02, 0.01, 6.6]}
          pos={[-4.0 + idx * 0.8, 0.004, -1.0]}
          color="#3C2C21"
          shadow={false}
        />
      ))}
      <Box size={[2.55, 0.02, 1.75]} pos={[0, 0.012, -0.78]} color="#8C745B" shadow={false} />

      <Box size={[8.6, 4.1, 0.18]} pos={[-2.85, 2.02, -3.28]} color="#76685C" />
      <Box size={[8.6, 4.1, 0.18]} pos={[2.85, 2.02, -3.28]} color="#76685C" />
      <Box size={[2.8, 1.05, 0.18]} pos={[0, 0.52, -3.28]} color="#76685C" />
      <Box size={[2.8, 0.92, 0.18]} pos={[0, 3.62, -3.28]} color="#76685C" />
      <Box size={[0.18, 4.1, 7.0]} pos={[-3.65, 2.02, -1.0]} color="#685B50" />
      <Box size={[0.18, 4.1, 7.0]} pos={[3.65, 2.02, -1.0]} color="#64574C" />
      <RoomTrim w={8.2} d={6.7} h={4.0} backZ={-3.28} leftX={-3.65} color="#463427" />

      <group position={[0, 2.10, -3.22]}>
        <mesh position={[0, 0, -1.15]} layers={LAYER_FX}>
          <planeGeometry args={[4.8, 3.2]} />
          <meshBasicMaterial color="#4A4458" />
        </mesh>
        <mesh position={[0, -0.68, -1.12]} layers={LAYER_FX}>
          <planeGeometry args={[4.8, 1.4]} />
          <meshBasicMaterial color="#DFAA78" transparent opacity={0.42} />
        </mesh>
        <PainterlyTree pos={[-0.85, -2.05, -0.95]} mood="dusk" scale={1.08} seed={3385} time={time} />
        <UrbanApartmentFacade pos={[1.35, -0.35, -2.25]} width={4.8} height={4.6} floors={3} cols={3} isNight seed={3386} />

        <Box size={[2.42, 0.09, 0.22]} pos={[0, 1.06, 0.04]} color="#5C4533" />
        <Box size={[2.54, 0.09, 0.28]} pos={[0, -1.06, 0.08]} color="#6B503B" />
        <Box size={[0.09, 2.18, 0.22]} pos={[-1.18, 0, 0.04]} color="#5C4533" />
        <Box size={[0.09, 2.18, 0.22]} pos={[1.18, 0, 0.04]} color="#5C4533" />

        <group position={[-1.14, 0, 0.08]} rotation={[0, 2.15, 0]}>
          <Box size={[0.92, 2.02, 0.05]} pos={[0.46, 0, 0]} color="#684E3A" />
        </group>
        <group position={[1.14, 0, 0.08]} rotation={[0, -2.15, 0]}>
          <Box size={[0.92, 2.02, 0.05]} pos={[-0.46, 0, 0]} color="#684E3A" />
        </group>
      </group>

      <StuffedBookshelf pos={[-2.68, 0, -2.86]} w={1.18} h={2.08} />
      <StuffedBookshelf pos={[2.68, 0, -2.86]} w={1.18} h={2.08} />

      <group position={[0, 0, -0.78]}>
        <Box size={[1.16, 0.065, 0.76]} pos={[0, 0.74, 0]} color="#7A5D46" />
        {[
          [-0.50, -0.30],
          [0.50, -0.30],
          [-0.50, 0.30],
          [0.50, 0.30],
        ].map(([lx, lz], idx) => (
          <Box key={`tea-leg-${idx}`} size={[0.065, 0.74, 0.065]} pos={[lx, 0.37, lz]} color="#5A4432" />
        ))}

        {([-1, 1] as const).map((side) => (
          <group
            key={`tea-chair-${side}`}
            position={[side * 0.76, 0, 0]}
            rotation={[0, side === -1 ? Math.PI / 2 : -Math.PI / 2, 0]}
          >
            <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#684E3A" />
            <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#4E3A2B" />
            <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#4E3A2B" />
            <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#4E3A2B" />
            <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#4E3A2B" />
            <Box size={[0.44, 0.45, 0.045]} pos={[0, 0.70, -0.21]} color="#684E3A" />
          </group>
        ))}

        <Cyl r={0.14} h={0.016} pos={[0, 0.78, -0.04]} color="#9E825C" />
        <Cyl r={0.10} r2={0.08} h={0.14} pos={[0, 0.86, -0.04]} color="#8C5644" />
        <Cyl r={0.06} h={0.025} pos={[0, 0.94, -0.04]} color="#764838" />
        {[0, 1].map((sIdx) => {
          const p = (time * 0.40 + sIdx * 0.5) % 1;
          return (
            <mesh
              key={`tea-steam-${sIdx}`}
              position={[Math.sin(p * 4 + sIdx) * 0.03, 0.98 + p * 0.34, -0.04]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.026 + p * 0.026, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.32} />
            </mesh>
          );
        })}

        <Cyl r={0.046} h={0.075} pos={[-0.34, 0.81, 0.06]} color="#EAE2D2" />
        <Cyl r={0.046} h={0.075} pos={[0.34, 0.81, 0.06]} color="#EAE2D2" />
        <Cyl r={0.12} h={0.02} pos={[0.02, 0.785, 0.20]} color="#DED6C6" />
        {[-0.04, 0.03, 0.05].map((fx, fIdx) => (
          <mesh key={`pear-${fIdx}`} position={[fx, 0.82, 0.18 + (fIdx - 1) * 0.04]} castShadow>
            <sphereGeometry args={[0.036, 8, 8]} />
            <meshStandardMaterial color="#D89852" roughness={0.9} />
          </mesh>
        ))}

        <Cyl r={0.012} h={1.08} pos={[0, 2.94, 0]} color="#322A24" />
        <Cyl r={0.26} h={0.16} pos={[0, 2.42, 0]} color="#C8985C" />
        <mesh position={[0, 2.33, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.21, 18]} />
          <meshBasicMaterial color="#FFE6B6" />
        </mesh>
        <pointLight position={[0, 2.18, 0.18]} color="#FFD698" intensity={1.78} distance={5.8} decay={2} />
      </group>

      <group position={[2.08, 0, 1.66]}>
        <Box size={[0.84, 2.45, 0.36]} pos={[0, 1.22, 0]} color="#3E2F24" />
        <Box size={[0.76, 0.04, 0.32]} pos={[0, 1.18, 0]} color="#523E30" />
      </group>
    </group>
  );
};

export const EveningTerraceOverlookingCityLightsSet: React.FC<{ time: number }> = ({ time }) => {
  const bokehTwinkle = 0.76 + 0.14 * Math.sin(time * 2.2);

  return (
    <group>
      <Box size={[10.8, 0.22, 5.4]} pos={[0, -0.11, -0.45]} color="#5A4535" />
      {Array.from({ length: 14 }).map((_, idx) => (
        <Box
          key={`deck-plank-${idx}`}
          size={[10.4, 0.012, 0.025]}
          pos={[0, 0.005, -2.55 + idx * 0.34]}
          color="#423226"
          shadow={false}
        />
      ))}

      <group position={[0, 0, -2.15]}>
        <Box size={[10.8, 0.42, 0.28]} pos={[0, 0.21, 0]} color="#685C54" />
        <Box size={[10.8, 0.07, 0.16]} pos={[0, 1.02, 0]} color="#5C4433" />
        <Box size={[10.8, 0.04, 0.08]} pos={[0, 0.68, 0]} color="#4B382A" />
        {Array.from({ length: 19 }).map((_, pIdx) => (
          <Box
            key={`terrace-post-${pIdx}`}
            size={[0.05, 0.62, 0.05]}
            pos={[-4.5 + pIdx * 0.5, 0.71, 0]}
            color="#46362A"
          />
        ))}
      </group>

      <group position={[-2.45, 0, -2.12]}>
        <Box size={[0.16, 2.52, 0.16]} pos={[0, 1.26, 0]} color="#4A382B" />
        <Box size={[0.28, 0.34, 0.28]} pos={[0, 2.58, 0]} color="#352B24" />
        <mesh position={[0, 2.58, 0.145]} layers={LAYER_FX}>
          <planeGeometry args={[0.18, 0.22]} />
          <meshBasicMaterial color="#FFE2AA" />
        </mesh>
        <pointLight position={[0.35, 2.48, 0.45]} color="#FFD292" intensity={1.72} distance={6.4} decay={2} />
      </group>

      <group position={[1.42, 0, -1.58]}>
        <Cyl r={0.26} h={0.04} pos={[0, 0.54, 0]} color="#6A513D" />
        <Cyl r={0.04} h={0.54} pos={[0, 0.27, 0]} color="#4A382A" />
        <Cyl r={0.18} h={0.03} pos={[0, 0.015, 0]} color="#4A382A" />
        <DrinkMugProp pos={[-0.08, 0.56, 0.02]} seed={3387} steam time={time} />
        <DrinkMugProp pos={[0.09, 0.56, -0.04]} seed={3388} steam time={time} />
      </group>

      <ParkBenchProp pos={[-2.55, 0, -0.75]} rotY={0.42} seed={3389} />

      <UrbanApartmentFacade pos={[-4.8, 1.4, -8.6]} width={9.6} height={7.6} floors={4} cols={5} isNight seed={3390} />
      <UrbanApartmentFacade pos={[4.6, 1.2, -9.2]} width={9.8} height={7.6} floors={4} cols={5} isNight seed={3391} />
      <PainterlyTree pos={[-5.2, -1.2, -5.6]} mood="night" scale={1.22} seed={3392} time={time} />
      <PainterlyTree pos={[4.8, -1.3, -5.8]} mood="night" scale={1.18} seed={3393} time={time} />
      <OverheadWires spanX={13.5} y={3.85} zPositions={[-4.8, -7.2]} sag={0.42} />

      {Array.from({ length: 16 }).map((_, bIdx) => {
        const bx = -5.6 + bIdx * 0.74;
        const by = 0.15 + ((bIdx * 5) % 4) * 0.38;
        const bz = -6.8 - (bIdx % 3) * 1.1;
        return (
          <mesh key={`city-bokeh-${bIdx}`} position={[bx, by, bz]} layers={LAYER_FX}>
            <circleGeometry args={[0.08 + (bIdx % 3) * 0.025, 14]} />
            <meshBasicMaterial
              color={bIdx % 3 === 0 ? "#FFD896" : bIdx % 2 === 0 ? "#F2B46E" : "#9EC0E8"}
              transparent
              opacity={0.58 * bokehTwinkle}
            />
          </mesh>
        );
      })}

      <group position={[-2.10, 0, 1.68]}>
        <Box size={[0.20, 2.75, 0.20]} pos={[0, 1.37, 0]} color="#382A20" />
        <Box size={[1.15, 0.12, 0.16]} pos={[0.45, 2.68, 0]} color="#463428" />
      </group>
    </group>
  );
};

export const CranePullbackDuskBoulevardFinaleSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <Box size={[10.8, 0.24, 22.0]} pos={[3.6, -0.12, -4.5]} color="#3A3F4A" />
      <Box size={[7.6, 0.18, 22.0]} pos={[-1.4, -0.03, -4.5]} color="#847A6E" />
      <Box size={[0.24, 0.18, 22.0]} pos={[2.35, -0.02, -4.5]} color="#9C9284" />
      {Array.from({ length: 16 }).map((_, idx) => (
        <Box
          key={`blvd-seam-${idx}`}
          size={[7.4, 0.012, 0.03]}
          pos={[-1.4, 0.065, 3.2 - idx * 1.1]}
          color="#685F55"
          shadow={false}
        />
      ))}

      {Array.from({ length: 6 }).map((_, zIdx) => (
        <Box
          key={`fin-zebra-${zIdx}`}
          size={[0.42, 0.012, 1.85]}
          pos={[2.95 + zIdx * 0.78, 0.008, -3.65]}
          color="#DED6C6"
          shadow={false}
        />
      ))}

      <UrbanApartmentFacade pos={[-5.4, 3.85, -3.2]} rotY={Math.PI / 2} width={10.4} height={7.8} floors={3} cols={5} isNight={false} seed={3394} />
      <UrbanApartmentFacade pos={[-5.4, 3.85, -12.6]} rotY={Math.PI / 2} width={9.6} height={7.8} floors={3} cols={4} isNight={false} seed={3395} />
      <UrbanApartmentFacade pos={[8.6, 3.85, -7.8]} rotY={-Math.PI / 2} width={14.0} height={8.0} floors={4} cols={6} isNight seed={3396} />

      <group position={[-4.55, 0.06, -1.85]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[3.65, 2.95, 0.85]} pos={[0, 1.48, 0]} color="#C8B69C" />
        <Box size={[3.75, 0.12, 1.05]} pos={[0, 2.65, 0.42]} rot={[0.22, 0, 0]} color="#A45A48" />
        <mesh position={[0, 1.48, 0.44]} layers={LAYER_FX}>
          <planeGeometry args={[2.85, 1.68]} />
          <meshBasicMaterial color="#FFE2AC" transparent opacity={0.55} />
        </mesh>
      </group>

      <group position={[-4.55, 0.06, -8.25]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[4.15, 2.95, 0.88]} pos={[0, 1.48, 0]} color="#353E4C" />
        <Box size={[4.15, 0.14, 0.96]} pos={[0, 2.74, 0.06]} color="#C88E52" />
        <Box size={[4.15, 0.10, 0.96]} pos={[0, 2.88, 0.06]} color="#4E6E5D" />
        <mesh position={[0, 1.42, 0.45]} layers={LAYER_FX}>
          <planeGeometry args={[3.45, 1.85]} />
          <meshBasicMaterial color="#FFF0CE" transparent opacity={0.44} />
        </mesh>
      </group>

      {[-0.2, -3.8, -7.4, -11.0].map((tz, tIdx) => (
        <PainterlyTree
          key={`blvd-tree-${tIdx}`}
          pos={[1.85, 0.06, tz]}
          mood="dusk"
          scale={1.12 + (tIdx % 2) * 0.08}
          seed={3397 + tIdx}
          time={time}
        />
      ))}

      <StreetLampProp pos={[1.75, 0.06, 1.45]} height={4.3} lit />
      <StreetLampProp pos={[1.75, 0.06, -5.65]} height={4.3} lit />
      <StreetLampProp pos={[1.75, 0.06, -12.45]} height={4.3} lit />
      <ParkBenchProp pos={[1.45, 0.06, -2.05]} rotY={-Math.PI / 2} seed={3399} />
      <OverheadWires spanX={13.0} y={4.95} zPositions={[-1.5, -6.5, -11.5]} sag={0.42} />

      <ProceduralNPC
        lane={[[-2.65, 0.06, -15.5], [-2.65, 0.06, 12.5]]}
        speed={0.74}
        time={time + u * 1.5}
        seed={3401}
      />
      <ProceduralNPC
        lane={[[-0.45, 0.06, 12.5], [-0.45, 0.06, -15.5]]}
        speed={0.70}
        time={time + 4.2 + u * 1.5}
        seed={3402}
      />
    </group>
  );
};
