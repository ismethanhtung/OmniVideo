// EP38 Act IV — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture-Body Clipping)
// Topic: "Hơi ấm nguyên vẹn khi lồng ngực thôi bị gió lùa — Buổi sớm mai của lòng tự trọng"
// Shots 19, 20, 21, 22, 23, 24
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
  StuffedBookshelf,
  UrbanApartmentFacade,
} from "../engine/ling/decor3d";

export const macroSunlitWindowWarmthLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7E7264",
  fogNear: 5.5,
  fogFar: 24,
  sun: { pos: [2.6, 4.0, -2.2], color: "#FFE1AA", intensity: 1.50, shadow: 10 },
  hemi: { sky: "#D8C5A8", ground: "#4D3F33", intensity: 0.78 },
  exposure: 0.98,
  bloom: 0.52,
  aperture: 0.44,
};

export const morningTailorBoutiqueLaneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#787C84",
  fogNear: 7.4,
  fogFar: 30,
  sun: { pos: [3.6, 5.6, 2.4], color: "#FFE4B2", intensity: 1.48, shadow: 14 },
  hemi: { sky: "#C2CCD6", ground: "#4A453F", intensity: 0.76 },
  exposure: 0.97,
  bloom: 0.48,
  aperture: 0.36,
};

export const autumnCourtyardBenchLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7A7368",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [-3.2, 5.2, 2.6], color: "#FFE1A8", intensity: 1.48, shadow: 13 },
  hemi: { sky: "#CCC0AE", ground: "#4A4136", intensity: 0.76 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.40,
};

export const openStoneGatePathwayLook: Look = {
  ...melancholyAlleyLook,
  fog: "#787872",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [3.4, 5.2, -2.8], color: "#FFE2AC", intensity: 1.50, shadow: 14 },
  hemi: { sky: "#CAC6BA", ground: "#49463E", intensity: 0.76 },
  exposure: 0.97,
  bloom: 0.50,
  aperture: 0.40,
};

export const hillsideHarborPromenadeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7C828A",
  fogNear: 8.8,
  fogFar: 36,
  sun: { pos: [4.4, 4.9, -5.0], color: "#FFDDA2", intensity: 1.54, shadow: 16 },
  hemi: { sky: "#CBD2DA", ground: "#4A4B42", intensity: 0.76 },
  exposure: 0.98,
  bloom: 0.54,
  aperture: 0.34,
};

export const sunlitBookstoreSquareCraneLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7B776F",
  fogNear: 9.5,
  fogFar: 38,
  sun: { pos: [4.6, 5.8, -3.4], color: "#FFE2AE", intensity: 1.52, shadow: 18 },
  hemi: { sky: "#CFC6B6", ground: "#49443E", intensity: 0.76 },
  exposure: 0.98,
  bloom: 0.52,
  aperture: 0.30,
};

export const MacroSunlitWindowWarmScarfPeacefulSmileSet: React.FC<{ time: number }> = ({ time }) => {
  const linenSway = Math.sin(time * 1.45) * 0.035;

  return (
    <group>
      <mesh position={[0, 5.2, -12.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#E6CDA2" />
      </mesh>
      <mesh position={[1.15, 2.85, -12.4]} layers={LAYER_FX}>
        <circleGeometry args={[0.72, 22]} />
        <meshBasicMaterial color="#FFF5D2" />
      </mesh>

      <Box size={[5.8, 0.14, 4.6]} pos={[0, -0.07, -0.5]} color="#4E3B2D" />
      <Box size={[5.8, 0.98, 0.18]} pos={[0, 0.49, -1.42]} color="#624C3B" />
      <Box size={[1.55, 2.55, 0.18]} pos={[-2.05, 2.18, -1.42]} color="#706052" />
      <Box size={[1.55, 2.55, 0.18]} pos={[2.05, 2.18, -1.42]} color="#706052" />
      <Box size={[5.8, 0.68, 0.20]} pos={[0, 3.12, -1.42]} color="#655548" />
      <RoomTrim w={5.6} d={4.4} h={3.45} backZ={-1.42} leftX={-2.75} color="#3E2E22" />

      <group position={[0, 1.84, -1.38]}>
        <PainterlyTree pos={[-0.78, -1.72, -0.95]} scale={1.08} seed={3891} mood="sunny" time={time} />
        <PainterlyTree pos={[0.92, -1.78, -1.12]} scale={0.96} seed={3892} mood="autumn" time={time} />
        <Box size={[2.68, 0.09, 0.18]} pos={[0, 0.90, 0.04]} color="#523D2D" />
        <Box size={[2.76, 0.10, 0.24]} pos={[0, -0.90, 0.07]} color="#5F4735" />
        <Box size={[0.09, 1.88, 0.18]} pos={[-1.30, 0, 0.04]} color="#523D2D" />
        <Box size={[0.09, 1.88, 0.18]} pos={[1.30, 0, 0.04]} color="#523D2D" />
        <Box size={[0.05, 1.80, 0.08]} pos={[0.08, 0, 0.04]} color="#5A4332" />

        <Cyl r={0.02} h={3.15} pos={[0, 1.04, 0.15]} rot={[0, 0, Math.PI / 2]} color="#3A312A" />
        {[-1, 1].map((side) => (
          <group
            key={`mcurt-${side}`}
            position={[side * 1.34 + linenSway * 0.4, -0.10, 0.16]}
            rotation={[0, 0, linenSway * side * 0.45]}
          >
            {[0, 1, 2].map((pIdx) => (
              <Box
                key={`mpleat-${pIdx}`}
                size={[0.15, 2.24, 0.09]}
                pos={[(pIdx - 1) * 0.13, 0, (pIdx % 2) * 0.025]}
                color={pIdx % 2 === 0 ? "#DFD4C0" : "#CFC2AC"}
              />
            ))}
          </group>
        ))}
      </group>

      <StuffedBookshelf pos={[-2.15, 0, -0.92]} rotY={0.42} w={1.06} h={1.96} />

      <group position={[-0.14, 0, -0.46]}>
        <Box size={[0.76, 0.10, 0.58]} pos={[0, 0.43, 0]} color="#5B6B62" />
        <Box size={[0.74, 0.72, 0.12]} pos={[0, 0.80, -0.24]} rot={[-0.08, 0, 0]} color="#506057" />
        {[
          [-0.30, -0.22],
          [0.30, -0.22],
          [-0.30, 0.22],
          [0.30, 0.22],
        ].map(([lx, lz], idx) => (
          <Box key={`wchair-${idx}`} size={[0.06, 0.40, 0.06]} pos={[lx, 0.20, lz]} color="#483628" />
        ))}
      </group>

      <group position={[0.58, 0, -0.76]}>
        <Cyl r={0.26} h={0.045} pos={[0, 0.68, 0]} color="#6E533D" />
        <Cyl r={0.035} h={0.66} pos={[0, 0.33, 0]} color="#4A3829" />
        <Cyl r={0.18} h={0.035} pos={[0, 0.02, 0]} color="#3F2F22" />
        <DrinkMugProp pos={[-0.07, 0.705, 0.04]} seed={3819} steam time={time} />
        <Box size={[0.18, 0.032, 0.24]} pos={[0.09, 0.72, -0.02]} rot={[0, -0.18, 0]} color="#8C5A44" />
      </group>

      <pointLight position={[0.42, 1.88, -0.32]} color="#FFE2AA" intensity={1.68} distance={5.2} decay={2} />
    </group>
  );
};

export const MorningTailorBoutiqueWarmCoatStreetSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <mesh position={[0, 6.2, -14.8]} layers={LAYER_FX}>
      <planeGeometry args={[68, 24]} />
      <meshBasicMaterial color="#D6C8AC" />
    </mesh>

    <Box size={[18.0, 0.18, 4.6]} pos={[0, -0.09, 1.35]} color="#4E525A" />
    <Box size={[18.0, 0.22, 4.4]} pos={[0, 0.01, -2.05]} color="#666058" />
    <Box size={[18.0, 0.16, 0.18]} pos={[0, 0.04, 0.02]} color="#7A736A" />

    {Array.from({ length: 13 }).map((_, idx) => (
      <Box
        key={`stseam-${idx}`}
        size={[0.026, 0.008, 4.2]}
        pos={[-6.6 + idx * 1.1, 0.124, -2.05]}
        color="#524D46"
        shadow={false}
      />
    ))}

    <UrbanApartmentFacade pos={[0.85, 3.8, -4.55]} width={13.8} floors={3} cols={4} seed={3820} />

    <group position={[-1.48, 0.12, -3.22]}>
      <Box size={[3.06, 2.74, 0.98]} pos={[0, 1.37, -0.36]} color="#6E5A49" />
      <Box size={[3.18, 0.09, 0.94]} pos={[0, 2.46, 0.42]} rot={[0.26, 0, 0]} color="#8C5642" />
      <mesh position={[0, 1.38, 0.14]} layers={LAYER_FX}>
        <planeGeometry args={[2.28, 1.36]} />
        <meshBasicMaterial color="#FFE5B2" />
      </mesh>
      <Box size={[2.42, 0.08, 0.24]} pos={[0, 0.68, 0.18]} color="#543E2E" />

      {[-0.64, 0.0, 0.64].map((cx, cIdx) => (
        <group key={`wcoat-${cIdx}`} position={[cx, 0.74, 0.16]}>
          <Cyl r={0.02} h={0.62} pos={[0, 0.31, 0]} color="#453427" />
          <Box
            size={[0.38, 0.64, 0.12]}
            pos={[0, 0.56, 0]}
            color={cIdx === 0 ? "#8E5B43" : cIdx === 1 ? "#6B7C6E" : "#B89A72"}
          />
        </group>
      ))}

      <group position={[-1.26, 1.38, 0.18]} rotation={[0, -2.35, 0]}>
        <Box size={[0.52, 1.42, 0.04]} pos={[0.26, 0, 0]} color="#4B5D54" />
      </group>
      <group position={[1.26, 1.38, 0.18]} rotation={[0, 2.35, 0]}>
        <Box size={[0.52, 1.42, 0.04]} pos={[-0.26, 0, 0]} color="#4B5D54" />
      </group>
      <pointLight position={[0, 1.72, 0.78]} color="#FFD99A" intensity={1.68} distance={5.8} decay={2} />
    </group>

    <group position={[1.76, 0.12, -2.48]} rotation={[0, -0.22, 0.07]}>
      <Cyl r={0.28} h={0.04} pos={[-0.48, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2D323A" />
      <Cyl r={0.28} h={0.04} pos={[0.48, 0.28, 0]} rot={[Math.PI / 2, 0, 0]} color="#2D323A" />
      <Cyl r={0.015} h={0.62} pos={[-0.12, 0.48, 0]} rot={[0, 0, -0.58]} color="#4E6B66" />
      <Cyl r={0.015} h={0.58} pos={[0.18, 0.52, 0]} rot={[0, 0, 0.42]} color="#4E6B66" />
      <Box size={[0.20, 0.05, 0.14]} pos={[-0.24, 0.74, 0]} color="#5C412E" />
      <Box size={[0.22, 0.20, 0.26]} pos={[0.46, 0.72, 0]} color="#9E825B" />
    </group>

    <group position={[3.05, 0.12, -2.35]}>
      <Cyl r={0.18} h={0.42} pos={[0, 0.21, 0]} color="#6E543E" />
      <Cyl r={0.20} h={0.16} pos={[0, 0.48, 0]} color="#C89B58" />
    </group>

    <PainterlyTree pos={[4.25, 0.12, -2.85]} scale={1.34} seed={3821} mood="sunny" time={time} />
    <PainterlyTree pos={[-4.55, 0.12, -2.75]} scale={1.28} seed={3822} mood="autumn" time={time} />
    <OverheadWires spanX={15.0} y={4.12} zPositions={[-2.6, -3.5]} sag={0.18} />
    <ProceduralNPC lane={[[13.5, 0.12, -1.68], [-13.5, 0.12, -1.68]]} speed={0.74} time={time + 3.8} seed={3825} />

    <StreetLampProp pos={[-2.32, 0, 1.82]} height={3.58} lit />

    <group position={[-3.38, 0.12, -1.78]}>
      <Box size={[0.52, 1.02, 0.42]} pos={[0, 0.51, 0]} color="#3F5850" />
      <Box size={[0.58, 0.12, 0.48]} pos={[0, 1.06, 0]} color="#334841" />
      <Box size={[0.34, 0.06, 0.04]} pos={[0, 0.82, 0.22]} color="#23322D" />
    </group>
  </group>
);

export const SunnyCourtyardGardenBenchReadingWholeHeartSet: React.FC<{ time: number }> = ({ time }) => {
  const leafDrift = (time * 0.35) % 1;

  return (
    <group>
      <mesh position={[0, 6.0, -14.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#DFCAA4" />
      </mesh>

      <Box size={[16.5, 0.22, 10.2]} pos={[0, -0.11, -1.8]} color="#555D49" />
      <Box size={[3.6, 0.03, 8.6]} pos={[0.18, 0.008, -1.4]} color="#6E665B" />
      {Array.from({ length: 10 }).map((_, sIdx) => (
        <Box
          key={`cstone-${sIdx}`}
          size={[1.45 + (sIdx % 2) * 0.35, 0.016, 0.56]}
          pos={[0.18 + ((sIdx % 3) - 1) * 0.18, 0.018, 1.8 - sIdx * 0.72]}
          color={sIdx % 2 === 0 ? "#7A7266" : "#686055"}
          shadow={false}
        />
      ))}

      <UrbanApartmentFacade pos={[-0.45, 3.8, -6.45]} width={13.2} floors={3} cols={4} seed={3823} />
      <PainterlyTree pos={[-2.85, 0, -2.15]} scale={1.42} seed={3826} mood="autumn" time={time} />
      <PainterlyTree pos={[3.35, 0, -2.45]} scale={1.36} seed={3827} mood="sunny" time={time} />
      <PainterlyTree pos={[0.55, 0, -4.85]} scale={1.30} seed={3828} mood="autumn" time={time} />

      <group position={[0.18, 0, -0.96]}>
        {[-0.78, 0.78].map((lx, lIdx) => (
          <group key={`gbleg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.08, 0.44, 0.48]} pos={[0, 0.22, 0]} color="#2F353E" />
            <Box size={[0.08, 0.46, 0.08]} pos={[0, 0.66, -0.21]} color="#2F353E" />
          </group>
        ))}
        {[-0.14, 0.0, 0.14].map((sz, sIdx) => (
          <Box key={`gbslat-${sIdx}`} size={[1.76, 0.045, 0.105]} pos={[0, 0.45, sz]} color="#765B43" />
        ))}
        {[0.58, 0.72].map((by, bIdx) => (
          <Box key={`gbback-${bIdx}`} size={[1.76, 0.09, 0.045]} pos={[0, by, -0.22]} color="#6B523C" />
        ))}
      </group>

      <group position={[1.38, 0, -0.88]} rotation={[0, -0.22, 0]}>
        <Box size={[0.42, 0.38, 0.34]} pos={[0, 0.19, 0]} color="#68503B" />
        <DrinkMugProp pos={[-0.06, 0.39, 0.02]} seed={3829} steam time={time} />
        <Box size={[0.16, 0.04, 0.22]} pos={[0.10, 0.40, -0.02]} rot={[0, 0.18, 0]} color="#8C5D46" />
      </group>

      <group position={[-1.95, 0, -1.15]}>
        <Cyl r={0.22} h={0.08} pos={[0, 0.04, 0]} color="#6E6960" />
        <Cyl r={0.09} r2={0.12} h={0.58} pos={[0, 0.35, 0]} color="#787268" />
        <Cyl r={0.34} r2={0.20} h={0.10} pos={[0, 0.68, 0]} color="#857F74" />
        <mesh position={[0, 0.735, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.26, 18]} />
          <meshBasicMaterial color="#9BBED4" transparent opacity={0.68} />
        </mesh>
      </group>

      <StreetLampProp pos={[2.25, 0, -1.65]} height={3.35} lit />

      {[-1.2, 0.6, 1.5].map((fx, fIdx) => {
        const p = (leafDrift + fIdx * 0.33) % 1;
        return (
          <Box
            key={`fleaf-${fIdx}`}
            size={[0.05, 0.01, 0.035]}
            pos={[fx + Math.sin(p * 6 + fIdx) * 0.22, 2.4 - p * 2.35, -0.65 + fIdx * 0.18]}
            rot={[p * 3, p * 2, p * 4]}
            color={fIdx === 1 ? "#D89E4E" : "#C46D48"}
            shadow={false}
          />
        );
      })}

      <group position={[-2.15, 0, 1.58]}>
        <Box size={[0.10, 0.86, 0.10]} pos={[0, 0.43, 0]} color="#544030" />
        <Box size={[0.92, 0.06, 0.04]} pos={[0.38, 0.68, 0]} color="#624B38" />
        <Box size={[0.92, 0.06, 0.04]} pos={[0.38, 0.38, 0]} color="#624B38" />
      </group>
      <group position={[2.15, 0, 1.58]}>
        <Box size={[0.10, 0.86, 0.10]} pos={[0, 0.43, 0]} color="#544030" />
        <Box size={[0.92, 0.06, 0.04]} pos={[-0.38, 0.68, 0]} color="#624B38" />
        <Box size={[0.92, 0.06, 0.04]} pos={[-0.38, 0.38, 0]} color="#624B38" />
      </group>
    </group>
  );
};

export const OpenGateStonePathwayLeavingThornBehindSet: React.FC<{ time: number }> = ({ time }) => {
  const pondShimmer = Math.sin(time * 1.6) * 0.12;

  return (
    <group>
      <mesh position={[0, 6.0, -15.2]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#E2CCA2" />
      </mesh>
      <mesh position={[3.8, 4.2, -14.8]} layers={LAYER_FX}>
        <circleGeometry args={[0.88, 22]} />
        <meshBasicMaterial color="#FFF3CC" />
      </mesh>

      <Box size={[18.0, 0.22, 12.0]} pos={[0, -0.11, -3.2]} color="#545E4A" />
      <Box size={[2.35, 0.03, 10.8]} pos={[0.05, 0.01, -2.8]} color="#70685D" />

      <Box size={[14.0, 0.18, 5.4]} pos={[2.2, -0.32, -8.8]} color="#425C6E" />
      {[-0.4, 2.2, 4.6].map((rx, rIdx) => (
        <mesh
          key={`prip-${rIdx}`}
          position={[rx + pondShimmer, -0.21, -7.8 - rIdx * 0.55]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.8, 0.30, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.58, 16]} />
          <meshBasicMaterial color="#FFE6B2" transparent opacity={0.28} />
        </mesh>
      ))}

      {[-1.58, 1.58].map((gx, gIdx) => (
        <group key={`gpillar-${gIdx}`} position={[gx, 0, -1.45]}>
          <Box size={[0.58, 2.28, 0.58]} pos={[0, 1.14, 0]} color="#686258" />
          <Box size={[0.68, 0.14, 0.68]} pos={[0, 2.34, 0]} color="#787166" />
          <Box size={[3.6, 0.96, 0.32]} pos={[gIdx === 0 ? -2.05 : 2.05, 0.48, 0]} color="#5D584F" />
          <group position={[gIdx === 0 ? 0.30 : -0.30, 1.08, 0]} rotation={[0, gIdx === 0 ? -2.05 : 2.05, 0]}>
            <Box size={[1.18, 0.06, 0.05]} pos={[gIdx === 0 ? 0.59 : -0.59, 0.78, 0]} color="#2D343E" />
            <Box size={[1.18, 0.06, 0.05]} pos={[gIdx === 0 ? 0.59 : -0.59, -0.78, 0]} color="#2D343E" />
            {Array.from({ length: 7 }).map((_, bIdx) => (
              <Cyl
                key={`grod-${bIdx}`}
                r={0.016}
                h={1.58}
                pos={[(gIdx === 0 ? 1 : -1) * (0.14 + bIdx * 0.16), 0, 0]}
                color="#333B46"
              />
            ))}
          </group>
        </group>
      ))}

      <group position={[-1.28, 0, 0.68]} rotation={[0, 0.24, 0]}>
        <Box size={[0.92, 0.42, 0.46]} pos={[0, 0.21, 0]} color="#6A645A" />
        <Box size={[0.98, 0.06, 0.52]} pos={[0, 0.44, 0]} color="#7A7368" />
        <group position={[0.12, 0.485, 0.04]} rotation={[0, -0.28, 0.08]}>
          <Cyl r={0.012} h={0.48} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#5A4332" />
          {[-0.14, -0.04, 0.06, 0.15].map((tx, tIdx) => (
            <Box
              key={`thorn-${tIdx}`}
              size={[0.016, 0.045, 0.016]}
              pos={[tx, 0.018, (tIdx % 2 - 0.5) * 0.02]}
              rot={[0, 0, tIdx % 2 === 0 ? 0.55 : -0.55]}
              color="#78523D"
            />
          ))}
        </group>
      </group>

      <PainterlyTree pos={[-3.35, 0, -3.25]} scale={1.38} seed={3831} mood="autumn" time={time} />
      <PainterlyTree pos={[3.15, 0, -3.15]} scale={1.42} seed={3832} mood="sunny" time={time} />
      <PainterlyTree pos={[-1.45, 0, -6.15]} scale={1.34} seed={3833} mood="sunny" time={time} />
      <StreetLampProp pos={[2.05, 0, -2.55]} height={3.45} lit />
    </group>
  );
};

export const HillsidePromenadeOverlookingSunlitTownHarborSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const boatGlide = -2.8 + u * 4.6;
  const grassSway = Math.sin(time * 2.0) * 0.06;

  return (
    <group>
      <mesh position={[0, 5.8, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#E4CCA2" />
      </mesh>
      <mesh position={[4.25, 3.25, -15.2]} layers={LAYER_FX}>
        <circleGeometry args={[0.96, 24]} />
        <meshBasicMaterial color="#FFF1C2" transparent opacity={0.88} />
      </mesh>

      <Box size={[15.5, 0.36, 5.6]} pos={[0, -0.18, 0.45]} color="#4F5845" />
      <Box size={[14.8, 0.03, 1.65]} pos={[0, 0.008, 0.05]} color="#6F6354" />
      {Array.from({ length: 15 }).map((_, gIdx) => (
        <Box
          key={`hgrass-${gIdx}`}
          size={[0.04, 0.26 + (gIdx % 3) * 0.07, 0.04]}
          pos={[-4.5 + gIdx * 0.65, 0.14, -1.68 + (gIdx % 2) * 0.16]}
          rot={[0, 0, grassSway + ((gIdx % 3) - 1) * 0.11]}
          color="#667054"
        />
      ))}

      <group position={[0, 0, -1.85]}>
        {[-3.8, -1.9, 0.0, 1.9, 3.8].map((px, pIdx) => (
          <Box key={`rpost-${pIdx}`} size={[0.10, 0.90, 0.10]} pos={[px, 0.45, 0]} color="#5C4634" />
        ))}
        <Box size={[8.0, 0.065, 0.06]} pos={[0, 0.76, 0.03]} color="#6E543E" />
        <Box size={[8.0, 0.055, 0.05]} pos={[0, 0.42, 0.03]} color="#6E543E" />
      </group>

      <PainterlyTree pos={[-3.55, 0, -1.25]} scale={1.36} seed={3835} mood="sunny" time={time} />
      <ParkBenchProp pos={[2.55, 0, -0.58]} rotY={-0.34} seed={3836} />
      <StreetLampProp pos={[-2.25, 0, -1.55]} height={3.38} lit />

      <group position={[1.68, 0, -1.52]}>
        <Cyl r={0.16} h={0.10} pos={[0, 0.05, 0]} color="#6E6A62" />
        <Cyl r={0.12} h={0.09} pos={[0.01, 0.14, 0]} color="#7A756C" />
        <Cyl r={0.08} h={0.08} pos={[-0.01, 0.22, 0]} color="#868076" />
      </group>

      <Box size={[28.0, 0.22, 16.0]} pos={[0, -2.35, -10.2]} color="#445B6E" />
      <mesh position={[3.95, -2.21, -8.8]} rotation={[-Math.PI / 2, 0, 0]} scale={[2.5, 0.85, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.32, 20]} />
        <meshBasicMaterial color="#FFE3A4" transparent opacity={0.30} />
      </mesh>

      <group position={[-3.4, -2.22, -7.8]}>
        {[-1.8, -0.5, 0.9, 2.2].map((hx, hIdx) => (
          <group key={`thouse-${hIdx}`} position={[hx, (hIdx % 2) * 0.22, (hIdx % 3) * -0.45]}>
            <Box size={[1.12, 0.86, 0.92]} pos={[0, 0.43, 0]} color="#CBB99C" />
            <Box size={[1.22, 0.24, 1.02]} pos={[0, 0.96, 0]} color={hIdx % 2 === 0 ? "#8E5644" : "#6E584A"} />
            <mesh position={[0.18, 0.48, 0.47]} layers={LAYER_FX}>
              <planeGeometry args={[0.22, 0.24]} />
              <meshBasicMaterial color="#FFE4AC" />
            </mesh>
          </group>
        ))}
        <Box size={[3.6, 0.22, 0.56]} pos={[2.4, 0.11, 0.85]} color="#686056" />
      </group>

      <group position={[boatGlide, -2.20, -8.6]}>
        <Box size={[0.92, 0.16, 0.32]} pos={[0, 0.08, 0]} color="#5C4432" />
        <Cyl r={0.015} h={0.96} pos={[0.05, 0.56, 0]} color="#DDD4C2" />
        <mesh position={[0.24, 0.58, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.38, 0.72]} />
          <meshBasicMaterial color="#F5EFE2" side={2} />
        </mesh>
      </group>

      <group position={[6.2, -2.15, -11.6]}>
        <Box size={[3.2, 0.58, 1.6]} pos={[0, 0.29, 0]} color="#4B525C" />
        <Cyl r={0.18} r2={0.13} h={1.72} pos={[-0.65, 1.44, 0]} color="#E6DFD0" />
        <mesh position={[-0.65, 2.36, 0.12]} layers={LAYER_FX}>
          <circleGeometry args={[0.09, 12]} />
          <meshBasicMaterial color="#FFE8B0" />
        </mesh>
      </group>
    </group>
  );
};

export const CranePullbackSunlitBookstoreSquareFinaleSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <mesh position={[0, 6.6, -16.5]} layers={LAYER_FX}>
      <planeGeometry args={[68, 24]} />
      <meshBasicMaterial color="#E4CCA4" />
    </mesh>
    <mesh position={[4.8, 4.8, -15.8]} layers={LAYER_FX}>
      <circleGeometry args={[1.05, 24]} />
      <meshBasicMaterial color="#FFF3C8" transparent opacity={0.88} />
    </mesh>

    <Box size={[22.0, 0.24, 14.2]} pos={[0, -0.12, -2.0]} color="#6A6258" />
    <Box size={[22.0, 0.18, 4.8]} pos={[0, -0.14, 4.25]} color="#4E525A" />
    {Array.from({ length: 13 }).map((_, sx) => (
      <Box
        key={`sqseam-${sx}`}
        size={[0.03, 0.012, 11.8]}
        pos={[-7.2 + sx * 1.2, 0.005, -2.0]}
        color="#544D44"
        shadow={false}
      />
    ))}

    <group position={[-0.75, 0, -4.75]}>
      <Box size={[7.2, 3.82, 2.25]} pos={[0, 1.91, -0.85]} color="#6E5F50" />
      <Box size={[7.6, 0.22, 2.65]} pos={[0, 3.92, -0.75]} color="#52453A" />
      {[-1.85, 0.0, 1.85].map((gx, gIdx) => (
        <group key={`bkportal-${gIdx}`} position={[gx, 1.38, 0.28]}>
          <Box size={[1.32, 2.58, 0.12]} pos={[0, 0, 0]} color="#48392D" />
          <mesh position={[0, 0, 0.07]} layers={LAYER_FX}>
            <planeGeometry args={[1.10, 2.36]} />
            <meshBasicMaterial color="#FFE5AF" />
          </mesh>
        </group>
      ))}
      <Box size={[5.8, 0.12, 1.75]} pos={[0, 2.88, 1.02]} rot={[0.14, 0, 0]} color="#4B5D54" />
      {[-2.4, 2.4].map((cx, cIdx) => (
        <Cyl key={`bcol-${cIdx}`} r={0.075} h={2.86} pos={[cx, 1.43, 1.78]} color="#39434C" />
      ))}
      <Cyl r={0.38} h={0.14} pos={[0, 3.52, 0.34]} rot={[Math.PI / 2, 0, 0]} color="#39414A" />
      <mesh position={[0, 3.52, 0.42]} layers={LAYER_FX}>
        <circleGeometry args={[0.31, 22]} />
        <meshBasicMaterial color="#FFF5DC" />
      </mesh>
      <Box size={[0.024, 0.16, 0.02]} pos={[-0.06, 3.46, 0.43]} rot={[0, 0, 0.68]} color="#262A30" shadow={false} />
      <Box size={[0.018, 0.22, 0.02]} pos={[0.02, 3.44, 0.435]} rot={[0, 0, 3.12]} color="#262A30" shadow={false} />
      <pointLight position={[0, 2.62, 1.38]} color="#FFDC9E" intensity={2.02} distance={8.5} decay={2} />
    </group>

    <UrbanApartmentFacade pos={[6.1, 3.8, -5.45]} width={7.2} floors={3} cols={4} seed={3824} />

    {[3.15, 4.55].map((tx, tIdx) => (
      <group key={`sqtable-${tIdx}`} position={[tx, 0, -2.55]}>
        <Cyl r={0.36} h={0.04} pos={[0, 0.72, 0]} color="#745A44" />
        <Cyl r={0.04} h={0.72} pos={[0, 0.36, 0]} color="#383E46" />
        <DrinkMugProp pos={[0.06, 0.74, 0.04]} seed={3840 + tIdx} steam time={time} />
        {[-0.48, 0.48].map((cx, cIdx) => (
          <group key={`sqchair-${cIdx}`} position={[cx, 0, 0]}>
            <Box size={[0.36, 0.04, 0.36]} pos={[0, 0.44, 0]} color="#5C4634" />
            <Box size={[0.04, 0.44, 0.04]} pos={[-0.14, 0.22, -0.14]} color="#353B42" />
            <Box size={[0.04, 0.44, 0.04]} pos={[0.14, 0.22, 0.14]} color="#353B42" />
            <Box size={[0.34, 0.38, 0.04]} pos={[0, 0.65, -0.16]} color="#5C4634" />
          </group>
        ))}
      </group>
    ))}

    <group position={[-4.65, 0, -3.15]}>
      <Box size={[1.68, 2.26, 1.26]} pos={[0, 1.13, 0]} color="#5A4B3E" />
      <Box size={[1.92, 0.14, 1.48]} pos={[0, 2.30, 0.08]} rot={[0.12, 0, 0]} color="#8C5844" />
      <mesh position={[0, 1.36, 0.64]} layers={LAYER_FX}>
        <planeGeometry args={[1.18, 0.86]} />
        <meshBasicMaterial color="#FFE5B0" />
      </mesh>
      {[-0.46, 0.0, 0.46].map((fx, fIdx) => (
        <group key={`flbucket-${fIdx}`} position={[fx, 0, 0.84]}>
          <Cyl r={0.12} h={0.28} pos={[0, 0.14, 0]} color="#7D8690" />
          <Cyl r={0.14} h={0.12} pos={[0, 0.32, 0]} color={fIdx === 1 ? "#DFAA5C" : "#C67662"} />
        </group>
      ))}
    </group>

    {Array.from({ length: 7 }).map((_, cwIdx) => (
      <Box
        key={`sqwalk-${cwIdx}`}
        size={[0.42, 0.012, 1.85]}
        pos={[-2.4 + cwIdx * 0.8, -0.045, 3.35]}
        color="#C2BAAC"
        shadow={false}
      />
    ))}

    <PainterlyTree pos={[-5.25, 0, -2.35]} scale={1.38} seed={3893} mood="autumn" time={time} />
    <PainterlyTree pos={[-3.25, 0, 0.88]} scale={1.28} seed={3894} mood="sunny" time={time} />
    <PainterlyTree pos={[4.35, 0, 0.72]} scale={1.36} seed={3895} mood="autumn" time={time} />
    <PainterlyTree pos={[6.45, 0, -2.15]} scale={1.42} seed={3896} mood="sunny" time={time} />
    <StreetLampProp pos={[-2.45, 0, 1.38]} height={3.65} lit />
    <StreetLampProp pos={[3.15, 0, 1.38]} height={3.65} lit />
    <OverheadWires spanX={16.5} y={4.38} zPositions={[-3.2, -4.3]} sag={0.22} />

    <ProceduralNPC lane={[[-14.5, 0, -1.65], [14.5, 0, -1.65]]} speed={0.78} time={time + 2.2} seed={3897} />
    <ProceduralNPC lane={[[14.5, 0, -0.88], [-14.5, 0, -0.88]]} speed={0.72} time={time + 7.6} seed={3898} />
    <ProceduralNPC lane={[[-14.5, 0, 1.88], [14.5, 0, 1.88]]} speed={0.84} time={time + 12.4} seed={3899} isBlank />

    <group position={[1.88, 0, -2.92]} rotation={[0, -0.28, 0]}>
      <Box size={[0.46, 0.80, 0.04]} pos={[0, 0.40, 0.12]} rot={[-0.18, 0, 0]} color="#4E3B2C" />
      <Box size={[0.46, 0.80, 0.04]} pos={[0, 0.40, -0.12]} rot={[0.18, 0, 0]} color="#453426" />
      <Box size={[0.36, 0.54, 0.02]} pos={[0, 0.44, 0.14]} rot={[-0.18, 0, 0]} color="#2A343A" />
      <Cyl r={0.065} h={0.015} pos={[0, 0.44, 0.155]} rot={[Math.PI / 2 - 0.18, 0, 0]} color="#DFC492" />
    </group>

    <group position={[-1.95, 0, 0.42]}>
      <Box size={[1.18, 0.42, 0.48]} pos={[0, 0.21, 0]} color="#686056" />
      <Box size={[1.26, 0.06, 0.54]} pos={[0, 0.44, 0]} color="#7A7166" />
    </group>
  </group>
);
