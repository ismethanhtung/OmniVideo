// EP33 Act II — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Shots 07, 08, 10, 11 (Shot 09 is motif="scarcity-mirror", Shot 12 is motif="full-table-love")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const crackedBasinCourtyardLook: Look = {
  ...melancholyAlleyLook,
  fog: "#383A42",
  fogNear: 6.0,
  fogFar: 26,
  sun: { pos: [-2.4, 5.2, 2.8], color: "#DFBA8C", intensity: 1.18, shadow: 14 },
  hemi: { sky: "#8E8A86", ground: "#323036", intensity: 0.64 },
  exposure: 0.94,
  bloom: 0.46,
  aperture: 0.38,
};

export const duskLanternCrowdLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3A313E",
  fogNear: 6.5,
  fogFar: 28,
  sun: { pos: [-2.2, 5.0, 3.0], color: "#F4C488", intensity: 1.24, shadow: 14 },
  hemi: { sky: "#9A8292", ground: "#2E2A36", intensity: 0.64 },
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.40,
};

export const silentSofaTwoWorldsLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#20293B",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [-2.8, 4.4, 2.6], color: "#A4BCE0", intensity: 0.98, shadow: 11 },
  hemi: { sky: "#5C7298", ground: "#2A262E", intensity: 0.58 },
  exposure: 0.93,
  bloom: 0.46,
  aperture: 0.38,
};

export const rainyBridgeChestGapLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1A2334",
  fogNear: 6.2,
  fogFar: 28,
  sun: { pos: [-2.6, 5.0, 2.4], color: "#E8BE84", intensity: 1.06, shadow: 14 },
  hemi: { sky: "#485E84", ground: "#1E2430", intensity: 0.58 },
  exposure: 0.93,
  bloom: 0.56,
  aperture: 0.40,
};

export const CrackedClayBasinCourtyardFountainSet: React.FC<{ time: number }> = ({ time }) => {
  const seepDropY = 0.72 - ((time * 0.85) % 0.52);
  const puddleSpread = 0.92 + 0.08 * Math.sin(time * 2.2);

  return (
    <group>
      <Box size={[13.6, 0.24, 9.2]} pos={[0, -0.12, -1.2]} color="#43454C" />
      {Array.from({ length: 10 }).map((_, rx) =>
        Array.from({ length: 6 }).map((__, rz) => (
          <Box
            key={`flag-${rx}-${rz}`}
            size={[1.12, 0.02, 1.18]}
            pos={[-5.1 + rx * 1.16 + (rz % 2) * 0.22, 0.008, -4.2 + rz * 1.24]}
            color={(rx + rz) % 3 === 0 ? "#4D5058" : (rx + rz) % 2 === 0 ? "#3E4148" : "#484A52"}
            shadow={false}
          />
        ))
      )}

      <Box size={[12.8, 0.04, 0.28]} pos={[0, 0.005, 0.48]} color="#282B32" shadow={false} />
      {Array.from({ length: 18 }).map((_, gIdx) => (
        <Box
          key={`grate-${gIdx}`}
          size={[0.04, 0.02, 0.24]}
          pos={[-3.4 + gIdx * 0.4, 0.016, 0.48]}
          color="#565D68"
          shadow={false}
        />
      ))}

      <Box size={[13.2, 3.35, 0.28]} pos={[0, 1.66, -4.45]} color="#685F56" />
      <Box size={[13.4, 0.14, 0.38]} pos={[0, 3.38, -4.45]} color="#4E463E" />
      <Box size={[0.28, 3.35, 8.6]} pos={[-4.85, 1.66, -1.1]} color="#5E564E" />
      <Box size={[0.28, 3.35, 8.6]} pos={[4.85, 1.66, -1.1]} color="#5A524A" />

      <group position={[-2.15, 0, -4.32]}>
        <Box size={[1.76, 2.58, 0.24]} pos={[0, 1.29, 0]} color="#2A2E36" />
        {Array.from({ length: 7 }).map((_, bIdx) => (
          <Cyl
            key={`gate-bar-${bIdx}`}
            r={0.018}
            h={2.42}
            pos={[-0.66 + bIdx * 0.22, 1.24, 0.06]}
            color="#363C46"
          />
        ))}
        <Box size={[1.68, 0.06, 0.08]} pos={[0, 1.42, 0.06]} color="#363C46" />
      </group>

      <PainterlyTree pos={[2.55, 0, -5.25]} mood="dusk" scale={1.18} seed={3321} time={time} />
      <PainterlyTree pos={[-3.65, 0, -5.45]} mood="rainy" scale={1.02} seed={3322} time={time} />
      <OverheadWires spanX={10.5} y={4.55} zPositions={[-2.6, -4.8]} sag={0.36} />

      <group position={[3.18, 0, -3.45]}>
        {Array.from({ length: 6 }).map((_, tIdx) => (
          <Box
            key={`roof-tile-${tIdx}`}
            size={[0.56, 0.05, 0.38]}
            pos={[0, 0.03 + tIdx * 0.055, 0]}
            rot={[0, (tIdx % 2) * 0.06, 0]}
            color="#585D66"
          />
        ))}
        <Cyl r={0.022} h={1.58} pos={[0.52, 0.78, 0.08]} rot={[0, 0, -0.22]} color="#8C7352" />
        <Cyl r={0.11} r2={0.04} h={0.38} pos={[0.66, 0.20, 0.08]} rot={[0, 0, -0.22]} color="#9E845E" />
      </group>

      <group position={[-3.72, 0, -1.85]}>
        <Box size={[1.45, 0.14, 4.2]} pos={[0.25, 2.74, 0]} rot={[0, 0, -0.18]} color="#463C35" />
        {[-1.6, -0.5, 0.6, 1.7].map((rz, rIdx) => (
          <group key={`eave-rafter-${rIdx}`} position={[0, 0, rz]}>
            <Box size={[1.42, 0.07, 0.08]} pos={[0.24, 2.66, 0]} rot={[0, 0, -0.18]} color="#5A4638" />
            {rIdx % 2 === 0 ? (
              <Box size={[0.12, 2.62, 0.12]} pos={[0.78, 1.31, 0]} color="#4E3D30" />
            ) : null}
          </group>
        ))}
        <Cyl r={0.042} h={3.25} pos={[-0.92, 1.62, -1.85]} color="#565E6A" />
        <Cyl r={0.24} r2={0.20} h={0.56} pos={[-0.78, 0.28, -1.65]} color="#4B5562" />
        <Cyl r={0.18} r2={0.13} h={0.34} pos={[-0.58, 0.17, -0.45]} color="#8A5846" />
        <Cyl r={0.14} r2={0.10} h={0.26} pos={[-0.42, 0.13, 0.12]} color="#7D5242" />
        <Cyl r={0.010} h={0.38} pos={[0.72, 2.42, -0.5]} color="#2A2624" />
        <Box size={[0.16, 0.22, 0.16]} pos={[0.72, 2.16, -0.5]} color="#3C3632" />
      </group>

      <group position={[0.38, 0, -0.86]}>
        <Box size={[1.48, 0.18, 1.32]} pos={[0, 0.09, 0]} color="#53565E" />
        <Box size={[1.12, 0.38, 1.02]} pos={[0, 0.36, 0]} color="#5E616A" />

        <Box size={[0.28, 1.48, 0.26]} pos={[0.48, 0.92, -0.28]} color="#4B4F58" />
        <Cyl r={0.028} h={0.34} pos={[0.32, 1.38, -0.22]} rot={[0, 0, Math.PI / 2]} color="#68727E" />
        <Cyl r={0.024} h={0.12} pos={[0.16, 1.33, -0.22]} color="#68727E" />
        <Box size={[0.10, 0.03, 0.03]} pos={[0.28, 1.45, -0.22]} color="#8E6852" />

        <Cyl r={0.018} h={0.44} pos={[0.16, 1.06, -0.22]} color="#9EC2DF" />

        <Cyl r={0.46} r2={0.34} h={0.44} pos={[-0.04, 0.76, 0]} color="#9B5E4A" />
        <Cyl r={0.42} h={0.06} pos={[-0.04, 0.86, 0]} color="#465A6E" />

        <Box size={[0.028, 0.42, 0.04]} pos={[-0.14, 0.75, 0.39]} rot={[0.16, 0, 0.28]} color="#1D1918" />
        <Box size={[0.024, 0.24, 0.04]} pos={[-0.04, 0.66, 0.40]} rot={[0.18, 0, -0.36]} color="#1D1918" />
        <mesh position={[-0.12, seepDropY, 0.43]} layers={LAYER_FX}>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshBasicMaterial color="#A8C8E4" transparent opacity={0.78} />
        </mesh>

        <Cyl r={0.15} r2={0.12} h={0.30} pos={[-0.64, 0.15, 0.48]} rot={[0, 0, 0.08]} color="#6C7480" />
        <Cyl r={0.014} h={0.56} pos={[-0.44, 0.62, 0.42]} rot={[0.42, 0.2, -0.64]} color="#7D6248" />
      </group>

      <mesh position={[0.24, 0.012, -0.22]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45 * puddleSpread, 0.76 * puddleSpread, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.68, 24]} />
        <meshBasicMaterial color="#7C98B8" transparent opacity={0.28} />
      </mesh>
      <mesh position={[0.12, 0.014, 0.16]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.92 * puddleSpread, 0.48 * puddleSpread, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.48, 20]} />
        <meshBasicMaterial color="#98B4D2" transparent opacity={0.22} />
      </mesh>

      <pointLight position={[0.25, 2.45, 0.35]} color="#EAC89A" intensity={1.32} distance={6.4} decay={2} />

      <group position={[-2.08, 0, 1.72]}>
        <Box size={[0.46, 2.45, 0.46]} pos={[0, 1.22, 0]} color="#35373E" />
        <Box size={[0.56, 0.14, 0.56]} pos={[0, 2.48, 0]} color="#2B2D34" />
      </group>
    </group>
  );
};

export const CrowdedDuskLanternStreetExtinguishedSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const lanternSway = Math.sin(time * 1.9) * 0.05;

  return (
    <group>
      <Box size={[18.0, 0.22, 10.4]} pos={[0, -0.11, -1.8]} color="#36323C" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`alley-stone-${idx}`}
          size={[0.03, 0.012, 9.8]}
          pos={[-5.4 + idx * 0.9, 0.005, -1.8]}
          color="#28242D"
          shadow={false}
        />
      ))}

      <UrbanApartmentFacade pos={[-4.55, 3.85, -3.55]} rotY={0.18} width={8.6} height={7.6} floors={3} cols={4} isNight seed={3323} />
      <UrbanApartmentFacade pos={[4.65, 3.85, -3.95]} rotY={-0.18} width={8.8} height={7.6} floors={3} cols={4} isNight seed={3324} />
      <PainterlyTree pos={[0.85, 0, -6.25]} mood="dusk" scale={1.22} seed={3325} time={time} />
      <OverheadWires spanX={11.2} y={4.75} zPositions={[-1.8, -4.4, -6.8]} sag={0.40} />
      <StreetLampProp pos={[-3.45, 0, -2.15]} height={4.3} lit />

      {[-1.35, -3.45].map((lz, rowIdx) => (
        <group key={`lantern-row-${rowIdx}`} position={[0, 3.32 + rowIdx * 0.16, lz]}>
          <Cyl r={0.010} h={9.4} pos={[0, 0.18, 0]} rot={[0, 0, Math.PI / 2]} color="#1E1B22" />
          {[-3.2, -1.9, -0.6, 0.7, 2.0, 3.3].map((lx, kIdx) => (
            <group key={`fest-lan-${rowIdx}-${kIdx}`} position={[lx, 0, 0]} rotation={[0, 0, lanternSway * ((kIdx % 2) * 2 - 1)]}>
              <Cyl r={0.008} h={0.22} pos={[0, 0.06, 0]} color="#241F1C" />
              <Cyl
                r={0.13}
                r2={0.11}
                h={0.26}
                pos={[0, -0.14, 0]}
                color={kIdx % 2 === 0 ? "#D88E52" : "#C8684C"}
                emissive={kIdx % 2 === 0 ? "#E89B54" : "#D66B4A"}
                emissiveIntensity={0.68}
              />
              <Box size={[0.14, 0.03, 0.14]} pos={[0, -0.28, 0]} color="#2E241E" />
            </group>
          ))}
        </group>
      ))}

      <group position={[-2.95, 0, -1.25]} rotation={[0, 0.32, 0]}>
        <Box size={[1.72, 0.86, 0.82]} pos={[0, 0.43, 0]} color="#5C4433" />
        <Box size={[1.82, 0.06, 0.90]} pos={[0, 0.88, 0]} color="#785A44" />
        <Cyl r={0.03} h={1.68} pos={[-0.78, 1.68, -0.32]} color="#4B3728" />
        <Cyl r={0.03} h={1.68} pos={[0.78, 1.68, -0.32]} color="#4B3728" />
        <Box size={[1.88, 0.08, 1.04]} pos={[0, 2.52, -0.04]} rot={[0.16, 0, 0]} color="#8C4E42" />
        {[-0.52, 0.0, 0.52].map((vx, vIdx) => (
          <Cyl
            key={`stall-lan-${vIdx}`}
            r={0.10}
            h={0.22}
            pos={[vx, 2.24, 0.34]}
            color="#DF9E5E"
            emissive="#E6A25C"
            emissiveIntensity={0.62}
          />
        ))}
        {[-0.54, -0.18, 0.18, 0.54].map((bx, bIdx) => (
          <Box key={`stall-box-${bIdx}`} size={[0.26, 0.16, 0.32]} pos={[bx, 0.98, 0.04]} color={bIdx % 2 === 0 ? "#B8986E" : "#7A6652"} />
        ))}
      </group>

      <group position={[3.12, 0, -1.65]} rotation={[0, -0.26, 0]}>
        <Box size={[1.86, 2.48, 0.92]} pos={[0, 1.24, 0]} color="#493B34" />
        <Box size={[1.98, 0.10, 1.18]} pos={[0, 2.38, 0.14]} rot={[0.20, 0, 0]} color="#6E5442" />
        {[-0.52, 0.52].map((wx, wIdx) => (
          <group key={`rshop-shutter-${wIdx}`} position={[wx, 1.38, 0.47]}>
            <Box size={[0.62, 0.96, 0.05]} pos={[0, 0, 0]} color="#5C493A" />
            {Array.from({ length: 6 }).map((_, lIdx) => (
              <Box
                key={`louver-${wIdx}-${lIdx}`}
                size={[0.54, 0.04, 0.06]}
                pos={[0, -0.34 + lIdx * 0.13, 0.02]}
                color="#46362B"
              />
            ))}
          </group>
        ))}
        <Box size={[0.48, 0.38, 0.38]} pos={[-0.46, 0.19, 0.68]} color="#685240" />
        <Box size={[0.44, 0.34, 0.36]} pos={[0.28, 0.17, 0.72]} rot={[0, 0.14, 0]} color="#5E4B3B" />
        <group position={[1.18, 0, 0.52]} rotation={[0, 0.48, 0]}>
          <Cyl r={0.22} h={0.08} pos={[-0.36, 0.22, 0]} rot={[Math.PI / 2, 0, 0]} color="#252830" />
          <Cyl r={0.22} h={0.08} pos={[0.36, 0.22, 0]} rot={[Math.PI / 2, 0, 0]} color="#252830" />
          <Box size={[0.78, 0.32, 0.28]} pos={[0, 0.42, 0]} color="#586B7E" />
          <Box size={[0.18, 0.44, 0.24]} pos={[0.28, 0.68, 0]} rot={[0, 0, 0.22]} color="#465668" />
        </group>
      </group>

      <ProceduralNPC
        lane={[[-14.5, 0, -1.78], [14.5, 0, -1.78]]}
        speed={0.86}
        time={time + u * 1.6}
        seed={3326}
        isBlank
      />
      <ProceduralNPC
        lane={[[-14.5, 0, -2.06], [14.5, 0, -2.06]]}
        speed={0.86}
        time={time + 0.35 + u * 1.6}
        seed={3327}
        isBlank
      />
      <ProceduralNPC
        lane={[[14.5, 0, -2.68], [-14.5, 0, -2.68]]}
        speed={0.78}
        time={time + 3.1 + u * 1.6}
        seed={3328}
        isBlank
      />
      <ProceduralNPC
        lane={[[14.5, 0, -2.96], [-14.5, 0, -2.96]]}
        speed={0.78}
        time={time + 3.45 + u * 1.6}
        seed={3329}
        isBlank
      />

      <pointLight position={[0.2, 3.05, -1.35]} color="#FFB870" intensity={1.65} distance={7.2} decay={2} />

      <group position={[2.12, 0, 1.68]}>
        <Cyl r={0.06} h={2.55} pos={[0, 1.27, 0]} color="#2A2428" />
        <Box size={[0.54, 0.36, 0.06]} pos={[-0.26, 2.28, 0]} color="#3E322C" />
      </group>
    </group>
  );
};

export const SilentApartmentSofaTwoWorldsApartSet: React.FC<{ time: number }> = ({ time }) => {
  const pendulumAng = Math.sin(time * 2.4) * 0.18;

  return (
    <group>
      <Box size={[9.4, 0.16, 7.2]} pos={[0, -0.08, -1.1]} color="#3E322A" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`lplank-${idx}`}
          size={[0.02, 0.01, 6.8]}
          pos={[-4.0 + idx * 0.8, 0.004, -1.1]}
          color="#2B221C"
          shadow={false}
        />
      ))}
      <Box size={[3.15, 0.022, 1.85]} pos={[0, 0.012, -0.52]} color="#495364" shadow={false} />
      <Box size={[0.04, 0.025, 1.85]} pos={[0, 0.015, -0.52]} color="#323946" shadow={false} />

      <Box size={[9.4, 4.2, 0.18]} pos={[0, 2.04, -3.48]} color="#3A4354" />
      <Box size={[0.05, 4.2, 0.20]} pos={[0, 2.04, -3.44]} color="#2A3240" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.85, 2.04, -1.1]} color="#323A4A" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.85, 2.04, -1.1]} color="#303848" />
      <RoomTrim w={9.0} d={6.9} h={4.0} backZ={-3.48} leftX={-3.85} color="#28221E" />

      <DetailedCityWindow
        pos={[-1.85, 2.18, -3.32]}
        w={2.25}
        h={1.86}
        isNight
        skyColor="#202E46"
        curtainColor="#465268"
        sunMoonX={-0.72}
        sunMoonY={0.58}
      />
      <WallACUnit pos={[1.95, 3.24, -3.24]} />
      <StuffedBookshelf pos={[-3.18, 0, -2.85]} w={1.12} h={2.04} />

      <group position={[0, 2.48, -3.34]}>
        <Box size={[0.38, 0.64, 0.12]} pos={[0, 0, 0]} color="#4A392C" />
        <mesh position={[0, 0.12, 0.066]} layers={LAYER_FX}>
          <circleGeometry args={[0.13, 18]} />
          <meshBasicMaterial color="#DED6C6" />
        </mesh>
        <group position={[0, -0.04, 0.064]} rotation={[0, 0, pendulumAng]}>
          <Box size={[0.014, 0.22, 0.01]} pos={[0, -0.11, 0]} color="#A88E5E" shadow={false} />
          <mesh position={[0, -0.22, 0.004]} layers={LAYER_FX}>
            <circleGeometry args={[0.036, 14]} />
            <meshBasicMaterial color="#C8A86C" />
          </mesh>
        </group>
      </group>

      <group position={[2.68, 0, -2.55]}>
        <Box size={[1.18, 0.82, 0.48]} pos={[0, 0.41, 0]} color="#4E3C2E" />
        <Box size={[0.52, 0.68, 0.03]} pos={[-0.28, 0.41, 0.25]} color="#5C4737" />
        <Box size={[0.52, 0.68, 0.03]} pos={[0.28, 0.41, 0.25]} color="#5C4737" />
        <Cyl r={0.12} h={0.22} pos={[0.18, 0.93, 0]} color="#7D6B58" />
        <Cyl r={0.22} r2={0.14} h={0.24} pos={[0.18, 1.18, 0]} color="#C8A676" />
        <pointLight position={[0.18, 1.18, 0.18]} color="#F2BE7E" intensity={1.18} distance={5.4} decay={2} />
      </group>

      <group position={[-2.42, 0, -1.75]}>
        <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#2A2E36" />
        <Cyl r={0.022} h={1.96} pos={[0, 0.98, 0]} color="#3A404C" />
        <Cyl r={0.24} r2={0.15} h={0.26} pos={[0, 2.02, 0]} color="#565E6C" />
      </group>

      {[-0.86, 0.86].map((fx, fIdx) => (
        <group key={`diptych-${fIdx}`} position={[fx, 2.28, -3.36]}>
          <Box size={[0.56, 0.72, 0.04]} pos={[0, 0, 0]} color="#3F332A" />
          <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
            <planeGeometry args={[0.46, 0.62]} />
            <meshBasicMaterial color={fIdx === 0 ? "#5C6C82" : "#7D6E64"} />
          </mesh>
          <mesh position={[0, -0.08, 0.028]} layers={LAYER_FX}>
            <circleGeometry args={[0.11, 16]} />
            <meshBasicMaterial color={fIdx === 0 ? "#9EB4CC" : "#C8A882"} transparent opacity={0.55} />
          </mesh>
        </group>
      ))}

      <group position={[-1.85, 0.56, -3.28]}>
        <Box size={[1.56, 0.58, 0.12]} pos={[0, 0, 0]} color="#5C6472" />
        {Array.from({ length: 11 }).map((_, rIdx) => (
          <Box
            key={`rad-fin-${rIdx}`}
            size={[0.04, 0.52, 0.15]}
            pos={[-0.65 + rIdx * 0.13, 0, 0.01]}
            color="#6E7786"
          />
        ))}
      </group>

      <group position={[3.22, 0, -0.95]}>
        <Cyl r={0.18} h={0.04} pos={[0, 0.02, 0]} color="#3B2E24" />
        <Cyl r={0.026} h={1.78} pos={[0, 0.89, 0]} color="#4B3A2D" />
        <Box size={[0.30, 0.58, 0.22]} pos={[-0.08, 1.24, 0.04]} rot={[0, 0.2, 0.08]} color="#465264" />
        <Cyl r={0.14} h={0.44} pos={[0.32, 0.22, 0.22]} color="#4E5664" />
      </group>

      <group position={[0, 0, -1.14]}>
        <Box size={[2.64, 0.30, 0.68]} pos={[0, 0.21, 0]} color="#4A5568" />
        {[-0.84, 0.0, 0.84].map((cx, cIdx) => (
          <Box key={`sofa-cush-${cIdx}`} size={[0.82, 0.12, 0.64]} pos={[cx, 0.41, 0.02]} color="#556276" />
        ))}
        <Box size={[2.64, 0.58, 0.16]} pos={[0, 0.68, -0.28]} rot={[-0.08, 0, 0]} color="#455062" />
        <Box size={[0.18, 0.56, 0.68]} pos={[-1.34, 0.46, 0]} color="#404A5C" />
        <Box size={[0.18, 0.56, 0.68]} pos={[1.34, 0.46, 0]} color="#404A5C" />
        <Box size={[0.28, 0.28, 0.12]} pos={[-0.14, 0.60, -0.12]} rot={[0.12, 0.18, -0.22]} color="#8C7B68" />
        <Box size={[0.26, 0.26, 0.11]} pos={[0.16, 0.58, -0.14]} rot={[0.10, -0.16, 0.18]} color="#6E7A8A" />

        <OrganicStickman3D
          pos={[-0.86, 0.10, 0.16]}
          rotY={-0.48}
          headColor="#A2AAB6"
          face={FACES.deadpan}
          pose={POSES.sitHoldPhone}
          time={time}
          blinkSeed={3362}
        />
        <Box size={[0.12, 0.012, 0.07]} pos={[-1.02, 0.94, 0.42]} rot={[0.38, -0.48, 0]} color="#202632" />
      </group>

      <group position={[0, 0, 0.08]}>
        <Box size={[1.42, 0.05, 0.64]} pos={[0, 0.42, 0]} color="#5C4636" />
        {[
          [-0.62, -0.24],
          [0.62, -0.24],
          [-0.62, 0.24],
          [0.62, 0.24],
        ].map(([lx, lz], idx) => (
          <Box key={`ct-leg-${idx}`} size={[0.05, 0.42, 0.05]} pos={[lx, 0.21, lz]} color="#423226" />
        ))}
        <Cyl r={0.05} h={0.11} pos={[-0.46, 0.50, -0.04]} color="#8E98A4" />
        <Cyl r={0.05} h={0.11} pos={[0.46, 0.50, 0.06]} color="#C8BEAE" />
        <Box size={[0.18, 0.02, 0.06]} pos={[0, 0.455, 0.12]} rot={[0, 0.18, 0]} color="#262B34" />
        <Box size={[1.18, 0.025, 0.48]} pos={[0, 0.16, 0]} color="#4B392C" />
        {[-0.32, 0.24].map((mx, mIdx) => (
          <Box
            key={`mag-stack-${mIdx}`}
            size={[0.28, 0.045, 0.22]}
            pos={[mx, 0.195, 0.02]}
            rot={[0, mIdx === 0 ? 0.14 : -0.18, 0]}
            color={mIdx === 0 ? "#6C7A8C" : "#9E8B74"}
          />
        ))}
        <Box size={[0.18, 0.08, 0.12]} pos={[-0.04, 0.21, -0.06]} color="#7D8592" />
      </group>

      <pointLight position={[-0.85, 1.95, 0.85]} color="#8EB0DC" intensity={0.92} distance={5.8} decay={2} />

      <group position={[-2.04, 0, 1.66]}>
        <Box size={[0.96, 0.48, 0.42]} pos={[0, 0.24, 0]} color="#25201D" />
        <Box size={[0.88, 0.56, 0.05]} pos={[0.06, 0.82, 0]} rot={[0, 0.32, 0]} color="#161920" />
        <mesh position={[0.38, 0.56, 0.035]} layers={LAYER_FX}>
          <circleGeometry args={[0.018, 10]} />
          <meshBasicMaterial color="#C85A4E" />
        </mesh>
      </group>
    </group>
  );
};

export const RainyBridgeCouplesPassingChestGapSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const waterGlint = 0.22 + 0.06 * Math.sin(time * 2.7);

  return (
    <group>
      <Box size={[22.0, 0.34, 4.6]} pos={[0, -0.17, -0.65]} color="#353B46" />
      {Array.from({ length: 15 }).map((_, idx) => (
        <Box
          key={`bdeck-seam-${idx}`}
          size={[0.03, 0.015, 4.4]}
          pos={[-6.3 + idx * 0.9, 0.006, -0.65]}
          color="#262B34"
          shadow={false}
        />
      ))}

      <mesh position={[0, -1.45, -5.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[28.0, 12.0]} />
        <meshBasicMaterial color="#141C2A" />
      </mesh>
      {[-4.2, -1.6, 1.2, 3.8].map((rx, rIdx) => (
        <mesh
          key={`river-ref-${rIdx}`}
          position={[rx, -1.42, -4.4 - (rIdx % 2) * 1.4]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[0.55, 2.35, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.62, 20]} />
          <meshBasicMaterial color={rIdx % 2 === 0 ? "#E6B46E" : "#7EA2CE"} transparent opacity={waterGlint} />
        </mesh>
      ))}

      <UrbanApartmentFacade pos={[-4.8, 3.4, -8.4]} width={10.2} height={8.2} floors={4} cols={5} isNight seed={3330} />
      <UrbanApartmentFacade pos={[4.9, 3.4, -8.8]} width={10.4} height={8.2} floors={4} cols={5} isNight seed={3331} />
      <PainterlyTree pos={[-5.4, -0.8, -5.8]} mood="night" scale={1.15} seed={3332} time={time} />
      <PainterlyTree pos={[5.2, -0.8, -6.1]} mood="night" scale={1.10} seed={3333} time={time} />

      <group position={[0, 0, -2.55]}>
        <Box size={[20.0, 0.22, 0.28]} pos={[0, 0.11, 0]} color="#464E5C" />
        <Box size={[20.0, 0.08, 0.14]} pos={[0, 1.04, 0]} color="#2A313E" />
        <Box size={[20.0, 0.05, 0.08]} pos={[0, 0.56, 0]} color="#2A313E" />
        {Array.from({ length: 29 }).map((_, pIdx) => (
          <Cyl
            key={`baluster-${pIdx}`}
            r={0.022}
            h={0.86}
            pos={[-7.0 + pIdx * 0.5, 0.58, 0]}
            color="#323A48"
          />
        ))}
        {[-4.8, -1.6, 1.6, 4.8].map((px, kIdx) => (
          <group key={`pier-${kIdx}`} position={[px, 0, 0]}>
            <Box size={[0.42, 1.18, 0.42]} pos={[0, 0.59, 0]} color="#4E5666" />
            <Box size={[0.48, 0.08, 0.48]} pos={[0, 1.20, 0]} color="#5C6576" />
          </group>
        ))}
      </group>

      <StreetLampProp pos={[-3.25, 0, -2.35]} height={4.2} lit />
      <StreetLampProp pos={[3.15, 0, -2.35]} rotY={Math.PI} height={4.2} lit />
      <OverheadWires spanX={14.5} y={4.85} zPositions={[-2.35, -5.2]} sag={0.44} />

      {[-4.8, 0.0, 4.8].map((ax, aIdx) => (
        <group key={`bridge-pier-${aIdx}`} position={[ax, -0.78, -2.45]}>
          <Box size={[0.88, 1.35, 0.86]} pos={[0, 0, 0]} color="#2D333E" />
          <Box size={[1.16, 0.22, 1.04]} pos={[0, 0.52, 0]} color="#38404E" />
        </group>
      ))}

      <group position={[-2.4 + u * 3.8, -1.32, -5.65]} rotation={[0, 0.08, 0]}>
        <Box size={[2.25, 0.26, 0.68]} pos={[0, 0.12, 0]} color="#262E3B" />
        <Box size={[1.08, 0.34, 0.52]} pos={[-0.18, 0.38, 0]} color="#343E4E" />
        <mesh position={[-0.18, 0.40, 0.265]} layers={LAYER_FX}>
          <planeGeometry args={[0.64, 0.16]} />
          <meshBasicMaterial color="#F2C278" transparent opacity={0.76} />
        </mesh>
      </group>

      {[-2.2, -0.6, 1.1, 2.6].map((gx, gIdx) => (
        <Box
          key={`scupper-${gIdx}`}
          size={[0.34, 0.018, 0.22]}
          pos={[gx, 0.008, -2.26]}
          color="#1E232C"
          shadow={false}
        />
      ))}
      {[-1.4, -0.2, 0.85, 1.65, -0.75].map((lx, lIdx) => (
        <Box
          key={`wet-leaf-${lIdx}`}
          size={[0.08, 0.008, 0.05]}
          pos={[lx, 0.010, -0.45 - (lIdx % 3) * 0.42]}
          rot={[0, lIdx * 0.7, 0]}
          color={lIdx % 2 === 0 ? "#8A5E42" : "#9E7A4A"}
          shadow={false}
        />
      ))}

      <mesh position={[0.35, 0.010, -0.35]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.55, 0.68, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.72, 22]} />
        <meshBasicMaterial color="#E6BA78" transparent opacity={0.18} />
      </mesh>

      <ProceduralNPC
        lane={[[-14.5, 0, -0.95], [14.5, 0, -0.95]]}
        speed={0.92}
        time={time + u * 1.8}
        seed={3334}
        isBlank
      />
      <ProceduralNPC
        lane={[[-14.5, 0, -1.24], [14.5, 0, -1.24]]}
        speed={0.92}
        time={time + 0.18 + u * 1.8}
        seed={3335}
        isBlank
      />
      <ProceduralNPC
        lane={[[14.5, 0, -1.58], [-14.5, 0, -1.58]]}
        speed={0.85}
        time={time + 4.6 + u * 1.8}
        seed={3336}
        isBlank
      />
      <ProceduralNPC
        lane={[[14.5, 0, -1.84], [-14.5, 0, -1.84]]}
        speed={0.85}
        time={time + 4.78 + u * 1.8}
        seed={3337}
        isBlank
      />

      <pointLight position={[0.18, 2.35, -0.85]} color="#9EC0EA" intensity={1.12} distance={6.2} decay={2} />

      <group position={[-2.14, 0, 1.68]}>
        <Box size={[0.44, 1.16, 0.44]} pos={[0, 0.58, 0]} color="#262C38" />
        <Box size={[1.15, 0.08, 0.12]} pos={[-0.55, 1.04, 0]} color="#1E2430" />
      </group>
    </group>
  );
};
