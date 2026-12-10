// EP33 Act I — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Cô đơn nên cần một người vs. Thật lòng thương một người: Đừng đi siêu thị khi bụng đang quá đói"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="midnight-cart" />)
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
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  SpeechRibbon3D,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
  WardrobeCabinet,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const midnightStoreRainLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1B2436",
  fogNear: 6.2,
  fogFar: 27,
  sun: { pos: [-2.8, 5.2, 2.6], color: "#F2C684", intensity: 1.12, shadow: 14 },
  hemi: { sky: "#546A8E", ground: "#222836", intensity: 0.62 },
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.40,
};

export const staleSnackMorningKitchenLook: Look = {
  ...mutedOfficeLook,
  fog: "#7D8590",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [2.4, 4.8, 2.8], color: "#E4D8C6", intensity: 1.18, shadow: 12 },
  hemi: { sky: "#A6B0BE", ground: "#4E4A46", intensity: 0.66 },
  exposure: 0.93,
  bloom: 0.38,
  aperture: 0.40,
};

export const lonelyPhone130AMLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1E283C",
  fogNear: 5.5,
  fogFar: 22,
  sun: { pos: [-3.2, 4.2, 2.6], color: "#9CB8E2", intensity: 0.96, shadow: 10 },
  hemi: { sky: "#58729E", ground: "#2A2834", intensity: 0.58 },
  exposure: 0.93,
  bloom: 0.46,
  aperture: 0.36,
};

export const rainyBusShelterUmbrellaLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1C2538",
  fogNear: 6.0,
  fogFar: 26,
  sun: { pos: [-2.6, 4.9, 2.4], color: "#E6BC82", intensity: 1.08, shadow: 14 },
  hemi: { sky: "#4E6488", ground: "#202634", intensity: 0.60 },
  exposure: 0.94,
  bloom: 0.54,
  aperture: 0.38,
};

export const noisyLateCafeUnseenLook: Look = {
  ...nostalgicDuskLook,
  fog: "#382E34",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [1.8, 4.6, 2.5], color: "#F2C488", intensity: 1.16, shadow: 12 },
  hemi: { sky: "#8E7A7E", ground: "#2E2628", intensity: 0.62 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.44,
};

export const convenienceAlleyLook: Look = {
  ...melancholyAlleyLook,
  exposure: 0.94,
};

export const MidnightConvenienceStoreRainSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const puddlePulse = 0.20 + 0.05 * Math.sin(time * 2.8);
  const signFlicker = 0.88 + (Math.sin(time * 15.3) > 0.86 ? -0.14 : 0.04 * Math.cos(time * 5.2));

  return (
    <group>
      <Box size={[15.4, 0.24, 6.2]} pos={[0, -0.12, 1.8]} color="#212630" />
      <Box size={[15.4, 0.18, 5.4]} pos={[0, 0.05, -1.5]} color="#3F4550" />
      <Box size={[15.4, 0.16, 0.22]} pos={[0, 0.06, 1.12]} color="#5A616E" />
      {Array.from({ length: 12 }).map((_, i) => (
        <Box
          key={`curb-seam-${i}`}
          size={[0.03, 0.17, 0.24]}
          pos={[-6.05 + i * 1.1, 0.062, 1.12]}
          color="#353B46"
          shadow={false}
        />
      ))}
      {Array.from({ length: 22 }).map((_, i) => (
        <Box
          key={`tactile-${i}`}
          size={[0.36, 0.02, 0.18]}
          pos={[-5.25 + i * 0.5, 0.145, 0.82]}
          color="#9A844C"
          shadow={false}
        />
      ))}

      <mesh position={[-0.95, 0.012, 1.95]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.65, 0.72, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.78, 24]} />
        <meshBasicMaterial color="#E8B874" transparent opacity={puddlePulse} />
      </mesh>
      <mesh position={[1.35, 0.012, 2.25]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.58, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.64, 22]} />
        <meshBasicMaterial color="#9CB8DC" transparent opacity={puddlePulse * 0.85} />
      </mesh>

      <UrbanApartmentFacade pos={[0, 4.35, -3.95]} width={11.8} height={8.4} floors={3} cols={4} isNight seed={3301} />
      <OverheadWires spanX={11.5} y={4.85} zPositions={[-0.4, -2.8]} sag={0.38} />

      <group position={[0, 0.14, -1.55]}>
        <Box size={[7.6, 0.08, 3.8]} pos={[0, -0.02, 0]} color="#CFC7B8" />
        {Array.from({ length: 10 }).map((_, tx) => (
          <Box
            key={`stile-${tx}`}
            size={[0.02, 0.01, 3.6]}
            pos={[-3.15 + tx * 0.7, 0.025, 0]}
            color="#ACA393"
            shadow={false}
          />
        ))}
        <Box size={[7.6, 3.25, 0.18]} pos={[0, 1.62, -1.85]} color="#D6CEBF" />
        <Box size={[0.20, 3.25, 3.8]} pos={[-3.72, 1.62, 0]} color="#424956" />
        <Box size={[0.20, 3.25, 3.8]} pos={[3.72, 1.62, 0]} color="#424956" />
        <Box size={[7.6, 0.18, 3.8]} pos={[0, 3.24, 0]} color="#3A414E" />

        {[-2.15, 0.0, 2.15].map((lx, lIdx) => (
          <group key={`ceil-tube-${lIdx}`} position={[lx, 3.12, -0.35]}>
            <Box size={[1.55, 0.05, 0.24]} pos={[0, 0.02, 0]} color="#8C939E" />
            <mesh position={[0, -0.015, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <planeGeometry args={[1.44, 0.16]} />
              <meshBasicMaterial color="#FFF3D6" transparent opacity={0.92} />
            </mesh>
          </group>
        ))}

        <group position={[-2.45, 0, -0.65]}>
          <Box size={[1.58, 0.94, 0.68]} pos={[0, 0.47, 0]} color="#5C4A3C" />
          <Box size={[1.64, 0.06, 0.74]} pos={[0, 0.96, 0.02]} color="#D8CFC0" />
          <Box size={[0.38, 0.30, 0.14]} pos={[0.28, 1.15, 0.08]} rot={[0, 0.22, 0]} color="#2B313B" />
          <mesh position={[0.28, 1.16, 0.155]} rotation={[0, 0.22, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.30, 0.20]} />
            <meshBasicMaterial color="#9EC4DF" />
          </mesh>
          <Box size={[0.46, 0.44, 0.38]} pos={[-0.38, 1.21, 0.04]} color="#B89B74" />
          {[0.08, 0.20, 0.32].map((sy, sIdx) => (
            <Box key={`bun-tray-${sIdx}`} size={[0.38, 0.02, 0.30]} pos={[-0.38, 1.02 + sy, 0.04]} color="#DFD5C3" />
          ))}
          <Cyl r={0.075} h={0.22} pos={[0.64, 1.10, -0.06]} color="#8E5448" />
          <ProceduralNPC pos={[-0.06, 0, -0.58]} rotY={0.18} seed={3302} mode="stand" time={time} />
        </group>

        {[-1.55, -0.55, 0.45].map((cx, cIdx) => (
          <group key={`cooler-${cIdx}`} position={[cx, 0, -1.52]}>
            <Box size={[0.92, 2.24, 0.48]} pos={[0, 1.12, 0]} color="#353E4C" />
            <mesh position={[0, 1.14, 0.245]} layers={LAYER_FX}>
              <planeGeometry args={[0.80, 1.92]} />
              <meshBasicMaterial color="#DCEAF6" transparent opacity={0.28} />
            </mesh>
            {[0.42, 0.82, 1.22, 1.62, 1.96].map((sy, rIdx) => (
              <group key={`c-row-${rIdx}`} position={[0, sy, 0.06]}>
                <Box size={[0.82, 0.025, 0.34]} pos={[0, 0, 0]} color="#7D8794" />
                {Array.from({ length: 5 }).map((_, bIdx) => (
                  <Cyl
                    key={`can-${rIdx}-${bIdx}`}
                    r={0.045}
                    h={0.16}
                    pos={[-0.28 + bIdx * 0.14, 0.095, 0.04]}
                    color={
                      (rIdx + bIdx + cIdx) % 4 === 0
                        ? "#B85C4E"
                        : (rIdx + bIdx) % 3 === 0
                          ? "#567896"
                          : (rIdx + bIdx) % 2 === 0
                            ? "#6A8668"
                            : "#C89E5B"
                    }
                  />
                ))}
              </group>
            ))}
          </group>
        ))}

        {[1.55, 2.68].map((gx, gIdx) => (
          <group key={`gondola-${gIdx}`} position={[gx, 0, -0.68]}>
            <Box size={[0.82, 1.72, 1.48]} pos={[0, 0.86, 0]} color="#4B525E" />
            {[0.28, 0.66, 1.04, 1.42].map((sy, sIdx) => (
              <group key={`gshelf-${sIdx}`} position={[0, sy, 0]}>
                <Box size={[0.88, 0.03, 1.44]} pos={[0, 0, 0]} color="#CFC8BA" />
                {Array.from({ length: 5 }).map((_, pIdx) => (
                  <Box
                    key={`pkgL-${pIdx}`}
                    size={[0.16, 0.22, 0.18]}
                    pos={[-0.28, 0.125, -0.52 + pIdx * 0.26]}
                    color={
                      (pIdx + sIdx + gIdx) % 4 === 0
                        ? "#C67458"
                        : (pIdx + sIdx) % 3 === 0
                          ? "#D4A862"
                          : (pIdx + sIdx) % 2 === 0
                            ? "#5C7994"
                            : "#7A8C68"
                    }
                  />
                ))}
                {Array.from({ length: 5 }).map((_, pIdx) => (
                  <Cyl
                    key={`cupR-${pIdx}`}
                    r={0.068}
                    h={0.18}
                    pos={[0.26, 0.105, -0.52 + pIdx * 0.26]}
                    color={(pIdx + sIdx) % 2 === 0 ? "#C86852" : "#C9AE74"}
                  />
                ))}
              </group>
            ))}
          </group>
        ))}

        <Box size={[7.6, 0.52, 0.36]} pos={[0, 3.06, 1.88]} color="#2F3744" />
        <Box size={[7.4, 0.11, 0.40]} pos={[0, 2.94, 1.92]} color="#C88B4E" />
        <Box size={[7.4, 0.09, 0.40]} pos={[0, 3.10, 1.92]} color="#4E6E5D" />
        <Box size={[7.4, 0.08, 0.40]} pos={[0, 3.23, 1.92]} color="#D6BA82" />
        <mesh position={[0, 3.08, 2.13]} layers={LAYER_FX}>
          <planeGeometry args={[7.15, 0.34]} />
          <meshBasicMaterial color="#FFE4AC" transparent opacity={0.38 * signFlicker} />
        </mesh>

        <Box size={[2.35, 2.76, 0.08]} pos={[-2.55, 1.38, 1.86]} color="#353D4A" />
        <mesh position={[-2.55, 1.42, 1.91]} layers={LAYER_FX}>
          <planeGeometry args={[2.12, 2.42]} />
          <meshBasicMaterial color="#B8D2E8" transparent opacity={0.18} />
        </mesh>
        <Box size={[2.35, 2.76, 0.08]} pos={[2.55, 1.38, 1.86]} color="#353D4A" />
        <mesh position={[2.55, 1.42, 1.91]} layers={LAYER_FX}>
          <planeGeometry args={[2.12, 2.42]} />
          <meshBasicMaterial color="#B8D2E8" transparent opacity={0.18} />
        </mesh>
        <Box size={[0.10, 2.78, 0.12]} pos={[-1.32, 1.39, 1.88]} color="#4A5362" />
        <Box size={[0.10, 2.78, 0.12]} pos={[1.32, 1.39, 1.88]} color="#4A5362" />

        <Cyl r={0.16} h={0.54} pos={[-1.08, 0.27, 1.56]} color="#4E5664" />
        <Cyl r={0.025} h={0.76} pos={[-1.12, 0.48, 1.54]} rot={[0.14, 0, -0.18]} color="#252B36" />
        <Cyl r={0.025} h={0.74} pos={[-1.03, 0.47, 1.58]} rot={[-0.10, 0, 0.16]} color="#684A44" />

        <pointLight position={[0.15, 2.65, -0.25]} color="#FFE2AA" intensity={2.15} distance={7.4} decay={2} />
        <pointLight position={[-1.65, 2.45, 0.65]} color="#FFD696" intensity={1.35} distance={6.2} decay={2} />
      </group>

      <group position={[-2.12, 0.14, 1.72]}>
        <Cyl r={0.09} h={0.86} pos={[0, 0.43, 0]} color="#3A4250" />
        <Box size={[0.19, 0.05, 0.19]} pos={[0, 0.025, 0]} color="#282E38" />
        <Cyl r={0.095} h={0.08} pos={[0, 0.72, 0]} color="#B89856" />
      </group>
      <group position={[2.18, 0.14, 1.65]} rotation={[0, -0.42, 0]}>
        <Cyl r={0.32} h={0.04} pos={[-0.44, 0.34, 0]} rot={[Math.PI / 2, 0, 0]} color="#2A303A" />
        <Cyl r={0.32} h={0.04} pos={[0.44, 0.34, 0]} rot={[Math.PI / 2, 0, 0]} color="#2A303A" />
        <Cyl r={0.02} h={0.62} pos={[-0.12, 0.56, 0]} rot={[0, 0, -0.58]} color="#54687E" />
        <Cyl r={0.02} h={0.58} pos={[0.22, 0.62, 0]} rot={[0, 0, 0.24]} color="#54687E" />
        <Box size={[0.26, 0.22, 0.30]} pos={[0.36, 0.78, 0]} color="#3F4652" />
      </group>
    </group>
  );
};

export const MorningKitchenUnopenedJunkSnacksSet: React.FC<{ time: number }> = ({ time }) => {
  const secHand = Math.floor(time * 1.0) * (Math.PI / 30);

  return (
    <group>
      <Box size={[8.2, 0.16, 7.0]} pos={[0, -0.08, -1.0]} color="#56493E" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`kplank-${idx}`}
          size={[0.02, 0.01, 6.6]}
          pos={[-3.6 + idx * 0.8, 0.004, -1.0]}
          color="#3E332B"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.42]} color="#7D7870" />
      <Box size={[0.18, 4.1, 7.0]} pos={[-3.48, 2.02, -1.0]} color="#6E6962" />
      <Box size={[0.18, 4.1, 7.0]} pos={[3.55, 2.02, -1.0]} color="#68635C" />
      <RoomTrim w={7.8} d={6.7} h={4.0} backZ={-3.42} leftX={-3.48} color="#4A3B30" />

      <DetailedCityWindow
        pos={[1.85, 2.18, -3.28]}
        w={2.05}
        h={1.72}
        isNight={false}
        skyColor="#9EB0C4"
        curtainColor="#6E7682"
        sunMoonX={0.68}
        sunMoonY={0.54}
      />

      <group position={[-1.08, 0, -2.88]}>
        <Box size={[3.65, 0.92, 0.72]} pos={[0, 0.46, 0]} color="#58473A" />
        <Box size={[3.74, 0.06, 0.78]} pos={[0, 0.94, 0.02]} color="#BEB7AA" />
        {[-1.35, -0.45, 0.45, 1.35].map((cx, cIdx) => (
          <group key={`cab-${cIdx}`} position={[cx, 0.45, 0.37]}>
            <Box size={[0.82, 0.76, 0.03]} pos={[0, 0, 0]} color="#655243" />
            <Cyl r={0.016} h={0.12} pos={[0.30, 0.16, 0.03]} color="#9A8664" />
          </group>
        ))}
        <Box size={[3.65, 0.84, 0.04]} pos={[0, 1.39, -0.34]} color="#8C877E" />
        {Array.from({ length: 11 }).map((_, tIdx) => (
          <Box
            key={`tile-v-${tIdx}`}
            size={[0.015, 0.82, 0.045]}
            pos={[-1.6 + tIdx * 0.32, 1.39, -0.335]}
            color="#6E6960"
            shadow={false}
          />
        ))}
        <Box size={[0.74, 0.04, 0.48]} pos={[-0.92, 0.99, 0.02]} color="#2B2F36" />
        <Box size={[0.68, 0.05, 0.46]} pos={[0.25, 0.98, 0.02]} color="#8C949E" />
        <Cyl r={0.022} h={0.28} pos={[0.25, 1.12, -0.18]} color="#7D8590" />
        <Box size={[0.72, 0.24, 0.34]} pos={[1.12, 1.09, -0.02]} color="#757D88" />
        {[-0.18, -0.06, 0.06, 0.18].map((px, pIdx) => (
          <Cyl
            key={`kplate-${pIdx}`}
            r={0.11}
            h={0.02}
            pos={[1.12 + px, 1.16, -0.02]}
            rot={[0, 0, 1.44]}
            color="#E2DBD0"
          />
        ))}
        <Box size={[2.15, 0.74, 0.38]} pos={[0.52, 2.32, -0.16]} color="#5E4B3D" />
      </group>

      <group position={[-2.92, 0, -1.65]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.86, 1.94, 0.76]} pos={[0, 0.97, 0]} color="#969CA4" />
        <Box size={[0.88, 0.025, 0.78]} pos={[0, 1.26, 0]} color="#686E76" />
        <Cyl r={0.016} h={0.46} pos={[-0.34, 1.54, 0.40]} color="#5E646C" />
        <Box size={[0.15, 0.13, 0.01]} pos={[0.06, 1.56, 0.39]} rot={[0, 0, -0.09]} color="#D6BE8E" shadow={false} />
        <Box size={[0.13, 0.15, 0.01]} pos={[0.22, 1.44, 0.39]} rot={[0, 0, 0.12]} color="#9EB6C8" shadow={false} />
      </group>

      <group position={[-0.12, 2.64, -3.30]}>
        <Cyl r={0.23} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4E3F33" />
        <mesh position={[0, 0, 0.035]} layers={LAYER_FX}>
          <circleGeometry args={[0.19, 20]} />
          <meshBasicMaterial color="#E4DDD0" />
        </mesh>
        <Box size={[0.018, 0.11, 0.01]} pos={[-0.05, -0.02, 0.04]} rot={[0, 0, 2.15]} color="#24201C" shadow={false} />
        <Box size={[0.014, 0.15, 0.01]} pos={[0.03, -0.04, 0.044]} rot={[0, 0, -secHand]} color="#8C4E42" shadow={false} />
      </group>

      <group position={[0.28, 0, -0.72]}>
        <Box size={[1.40, 0.065, 0.84]} pos={[0, 0.74, 0]} color="#765B45" />
        {[
          [-0.60, -0.34],
          [0.60, -0.34],
          [-0.60, 0.34],
          [0.60, 0.34],
        ].map(([lx, lz], idx) => (
          <Box key={`mleg-${idx}`} size={[0.065, 0.74, 0.065]} pos={[lx, 0.37, lz]} color="#584332" />
        ))}

        <group position={[0.88, 0, 0.02]} rotation={[0, -Math.PI / 2, 0]}>
          <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#624A38" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#4C392A" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#4C392A" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#4C392A" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#4C392A" />
          <Box size={[0.44, 0.45, 0.045]} pos={[0, 0.70, -0.21]} color="#624A38" />
        </group>

        <Box size={[0.34, 0.36, 0.24]} pos={[-0.46, 0.95, -0.14]} rot={[0, 0.22, 0]} color="#C8B494" />
        {[
          { p: [-0.18, 0.85, -0.18] as [number, number, number], s: [0.24, 0.14, 0.18] as [number, number, number], r: [0.18, 0.35, -0.12] as [number, number, number], c: "#C46852" },
          { p: [0.06, 0.84, -0.06] as [number, number, number], s: [0.22, 0.12, 0.17] as [number, number, number], r: [-0.14, -0.28, 0.16] as [number, number, number], c: "#C89E54" },
          { p: [-0.26, 0.83, 0.14] as [number, number, number], s: [0.20, 0.11, 0.16] as [number, number, number], r: [0.08, 0.52, 0.10] as [number, number, number], c: "#5E7B96" },
          { p: [-0.04, 0.93, -0.12] as [number, number, number], s: [0.19, 0.11, 0.15] as [number, number, number], r: [0.26, -0.18, -0.22] as [number, number, number], c: "#8E6678" },
          { p: [0.18, 0.82, 0.18] as [number, number, number], s: [0.16, 0.07, 0.10] as [number, number, number], r: [0, 0.44, 0] as [number, number, number], c: "#6A8468" },
        ].map((bag, bIdx) => (
          <Box key={`junk-bag-${bIdx}`} size={bag.s} pos={bag.p} rot={bag.r} color={bag.c} />
        ))}
        <Cyl r={0.078} h={0.16} pos={[-0.44, 0.86, 0.18]} color="#C87258" />
        <Cyl r={0.078} h={0.16} pos={[-0.44, 1.02, 0.17]} rot={[0.05, 0, -0.06]} color="#C9A866" />
        <Cyl r={0.048} h={0.14} pos={[0.26, 0.85, -0.20]} color="#547492" />
        <Cyl r={0.048} h={0.14} pos={[0.04, 0.82, 0.26]} rot={[Math.PI / 2, 0, 0.62]} color="#B65B4E" />
        <Box size={[0.09, 0.008, 0.34]} pos={[0.36, 0.78, 0.24]} rot={[0.06, 0.32, 0]} color="#E6E0D2" shadow={false} />

        <Cyl r={0.012} h={1.08} pos={[0, 2.78, 0]} color="#35302C" />
        <Cyl r={0.24} h={0.15} pos={[0, 2.28, 0]} color="#8E7E6C" />
        <pointLight position={[0.25, 2.18, 0.25]} color="#E8DFCE" intensity={1.15} distance={5.6} decay={2} />
      </group>

      <Cyl r={0.18} h={0.44} pos={[-0.68, 0.22, -0.45]} color="#5A606A" />
      <Box size={[0.14, 0.12, 0.14]} pos={[-0.66, 0.47, -0.44]} rot={[0.2, 0.4, 0.3]} color="#C86C54" />

      <group position={[-2.04, 0, 1.64]}>
        <Box size={[1.18, 3.85, 0.18]} pos={[-0.52, 1.92, 0]} color="#423C36" />
        <Box size={[0.10, 3.85, 0.24]} pos={[0.10, 1.92, 0]} color="#544335" />
        <Box size={[0.08, 0.13, 0.025]} pos={[-0.16, 1.24, 0.10]} color="#D6CFC2" />
        <Box size={[0.16, 0.22, 0.03]} pos={[-0.16, 1.54, 0.10]} color="#BFB8AA" />
        <Box size={[0.28, 0.36, 0.08]} pos={[-0.36, 1.08, 0.12]} rot={[0, 0, 0.06]} color="#7A8472" />
      </group>
    </group>
  );
};

export const DarkBedroom130AMPhoneClutchSet: React.FC<{ time: number }> = ({ time }) => {
  const screenBreath = 0.26 + 0.06 * Math.sin(time * 3.4);

  return (
    <group>
      <Box size={[8.0, 0.16, 6.8]} pos={[0, -0.08, -1.0]} color="#342C28" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`bplank-${idx}`}
          size={[0.02, 0.01, 6.5]}
          pos={[-3.5 + idx * 0.78, 0.004, -1.0]}
          color="#261F1C"
          shadow={false}
        />
      ))}
      <Box size={[2.45, 0.02, 1.68]} pos={[0.15, 0.012, -0.35]} color="#465062" shadow={false} />
      <Box size={[8.0, 4.1, 0.18]} pos={[0, 2.02, -3.28]} color="#343E50" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.42, 2.02, -1.0]} color="#2D3646" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.45, 2.02, -1.0]} color="#2A3342" />
      <RoomTrim w={7.6} d={6.5} h={4.0} backZ={-3.28} leftX={-3.42} color="#26211E" />

      <DetailedCityWindow
        pos={[1.45, 2.16, -3.14]}
        w={2.45}
        h={1.95}
        isNight
        skyColor="#23324C"
        curtainColor="#445066"
        sunMoonX={0.82}
        sunMoonY={0.62}
      />
      <WallACUnit pos={[-1.45, 3.22, -3.04]} />
      <StuffedBookshelf pos={[-2.62, 0, -2.85]} w={1.18} h={2.06} />
      <WardrobeCabinet pos={[2.75, 0, -1.55]} rotY={-Math.PI / 2} seed={3304} />

      <LivedInBed pos={[-0.55, 0, -1.18]} rotY={0} seed={3305} />

      <group position={[-1.65, 0, -2.28]}>
        <Box size={[0.58, 0.58, 0.46]} pos={[0, 0.29, 0]} color="#4E3D30" />
        <Box size={[0.50, 0.20, 0.03]} pos={[0, 0.42, 0.24]} color="#5C4839" />
        <Box size={[0.50, 0.20, 0.03]} pos={[0, 0.18, 0.24]} color="#5C4839" />
        <Box size={[0.20, 0.09, 0.10]} pos={[0.08, 0.63, 0.04]} rot={[0, 0.24, 0]} color="#1E232C" />
        <mesh position={[0.08, 0.63, 0.095]} rotation={[0, 0.24, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.14, 0.045]} />
          <meshBasicMaterial color="#E69E58" transparent opacity={0.72} />
        </mesh>
        <Cyl r={0.045} h={0.12} pos={[-0.14, 0.64, 0.06]} color="#9EB4C8" />
        <Box size={[0.18, 0.08, 0.12]} pos={[-0.08, 0.62, -0.10]} color="#7A8494" />
      </group>

      <Box size={[0.10, 0.07, 0.025]} pos={[-1.08, 0.36, -3.16]} color="#CFC8BA" />
      <Cyl r={0.008} h={1.45} pos={[-0.68, 0.42, -2.35]} rot={[1.18, 0, -0.46]} color="#DCE2EA" />

      <group position={[1.42, 0, -0.58]} rotation={[0, -0.45, 0]}>
        <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#4A3A2E" />
        <Box size={[0.44, 0.48, 0.05]} pos={[0, 0.71, -0.20]} color="#4A3A2E" />
        <Box size={[0.42, 0.34, 0.28]} pos={[0.04, 0.64, -0.06]} rot={[0.18, 0.12, -0.22]} color="#5A687C" />
      </group>

      <pointLight position={[-0.12, 1.24, -0.22]} color="#8EB8F2" intensity={screenBreath} distance={3.4} decay={2} />
      <pointLight position={[1.35, 2.25, -2.45]} color="#6E8EC4" intensity={0.68} distance={5.8} decay={2} />

      <group position={[1.98, 0, 1.66]}>
        <Box size={[0.92, 0.76, 0.56]} pos={[0, 0.38, 0]} color="#232834" />
        <Cyl r={0.11} h={0.04} pos={[-0.18, 0.78, -0.06]} color="#1B202A" />
        <Cyl r={0.016} h={0.44} pos={[-0.18, 0.98, -0.06]} rot={[0, 0, 0.24]} color="#1B202A" />
        <Cyl r={0.12} h={0.15} pos={[-0.28, 1.18, -0.04]} rot={[0, 0, 0.52]} color="#252C3A" />
      </group>
    </group>
  );
};

export const RainyBusShelterStrangerUmbrellaSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const rippleScale = 0.85 + ((time * 0.75) % 0.55);
  const carStreakX = -8.5 + ((time * 4.8) % 17.0);

  return (
    <group>
      <Box size={[18.0, 0.24, 6.4]} pos={[0, -0.12, 2.1]} color="#1D222C" />
      <Box size={[18.0, 0.18, 5.2]} pos={[0, 0.05, -1.3]} color="#3A404B" />
      <Box size={[18.0, 0.16, 0.22]} pos={[0, 0.06, 1.18]} color="#545B68" />
      {[-5.4, -1.8, 1.8, 5.4].map((lx, lIdx) => (
        <Box key={`road-dash-${lIdx}`} size={[1.45, 0.012, 0.12]} pos={[lx, 0.008, 2.65]} color="#8C8468" shadow={false} />
      ))}

      <mesh position={[carStreakX, 0.26, 2.85]} layers={LAYER_FX}>
        <planeGeometry args={[2.1, 0.12]} />
        <meshBasicMaterial color="#E8745A" transparent opacity={0.34} />
      </mesh>
      <mesh position={[-0.45, 0.012, 1.82]} rotation={[-Math.PI / 2, 0, 0]} scale={[rippleScale * 1.4, rippleScale * 0.65, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.58, 22]} />
        <meshBasicMaterial color="#9BB6DA" transparent opacity={0.22} />
      </mesh>

      <UrbanApartmentFacade pos={[0, 4.15, -4.65]} width={12.8} height={8.0} floors={3} cols={5} isNight seed={3306} />
      <PainterlyTree pos={[4.35, 0.14, -2.85]} mood="rainy" scale={1.08} seed={3307} time={time} />
      <PainterlyTree pos={[-4.65, 0.14, -3.15]} mood="rainy" scale={0.96} seed={3308} time={time} />
      <StreetLampProp pos={[-3.35, 0.14, -1.15]} height={4.3} lit />

      <group position={[-0.55, 0.14, -0.95]}>
        <Box size={[3.85, 0.12, 1.55]} pos={[0, 2.68, 0.12]} rot={[0.06, 0, 0]} color="#2B323E" />
        {[-1.78, 0.0, 1.78].map((px, pIdx) => (
          <Cyl key={`shelter-post-${pIdx}`} r={0.055} h={2.68} pos={[px, 1.34, -0.52]} color="#363E4C" />
        ))}
        {[-0.89, 0.89].map((gx, gIdx) => (
          <mesh key={`shelter-glass-${gIdx}`} position={[gx, 1.38, -0.50]} layers={LAYER_FX}>
            <planeGeometry args={[1.66, 2.18]} />
            <meshBasicMaterial color="#9EB8D6" transparent opacity={0.18} />
          </mesh>
        ))}

        <group position={[1.78, 1.36, -0.02]}>
          <Box size={[0.14, 1.92, 0.96]} pos={[0, 0, 0]} color="#2F3744" />
          <mesh position={[-0.076, 0.04, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.82, 1.66]} />
            <meshBasicMaterial color="#DCE6F2" transparent opacity={0.78} />
          </mesh>
          {[-0.24, 0.0, 0.24].map((rz, rIdx) => (
            <Box
              key={`route-line-${rIdx}`}
              size={[0.015, 1.24, 0.035]}
              pos={[-0.085, 0.04, rz]}
              color={rIdx === 0 ? "#B85C4E" : rIdx === 1 ? "#4E7698" : "#5E866A"}
              shadow={false}
            />
          ))}
        </group>

        <Box size={[2.15, 0.06, 0.44]} pos={[-0.38, 0.45, -0.24]} color="#5C6472" />
        <Box size={[0.08, 0.44, 0.38]} pos={[-1.22, 0.22, -0.24]} color="#343B46" />
        <Box size={[0.08, 0.44, 0.38]} pos={[0.46, 0.22, -0.24]} color="#343B46" />
        <Cyl r={0.18} h={0.54} pos={[-2.18, 0.27, -0.22]} color="#454E5C" />

        <mesh position={[0, 2.59, 0.12]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.85, 0.14]} />
          <meshBasicMaterial color="#DCE8FA" transparent opacity={0.75} />
        </mesh>
        <pointLight position={[-0.25, 2.38, 0.18]} color="#D2E2FA" intensity={1.48} distance={5.8} decay={2} />
      </group>

      <group position={[0.62, 0.14, -0.56]}>
        <OrganicStickman3D
          pos={[0, 0, 0]}
          rotY={1.18}
          isBlank
          headColor="#949BA6"
          pose={POSES.holdStringRight}
          time={time}
          blinkSeed={3351}
        />
        <group position={[0.24, 1.56, 0.12]} rotation={[0.08, 0, -0.10]}>
          <Cyl r={0.014} h={0.86} pos={[0, -0.36, 0]} color="#22262E" />
          <Cyl r={0.76} r2={0.06} h={0.28} pos={[0, 0.08, 0]} seg={12} color="#2B3342" />
        </group>
      </group>

      <ProceduralNPC
        lane={[[-14.0, 0.14, -2.05], [14.0, 0.14, -2.05]]}
        speed={0.84}
        time={time + u * 1.5}
        seed={3309}
        isBlank
      />
      <ProceduralNPC
        lane={[[14.0, 0.14, -2.45], [-14.0, 0.14, -2.45]]}
        speed={0.76}
        time={time + 4.2 + u * 1.5}
        seed={3310}
        isBlank
      />

      <group position={[-2.08, 0.14, 1.72]}>
        <Cyl r={0.045} h={2.25} pos={[0, 1.12, 0]} color="#2A313E" />
        <Cyl r={0.26} h={0.06} pos={[0, 2.18, 0]} rot={[Math.PI / 2, 0, 0]} color="#3F5874" />
      </group>
    </group>
  );
};

export const NoisyLateNightCafeUnseenAcrossTableSet: React.FC<{ time: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[10.4, 0.16, 8.2]} pos={[0, -0.08, -1.2]} color="#423228" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`cfloor-${idx}`}
          size={[0.02, 0.01, 7.8]}
          pos={[-4.2 + idx * 0.84, 0.004, -1.2]}
          color="#2E221B"
          shadow={false}
        />
      ))}
      <Box size={[10.4, 4.2, 0.18]} pos={[0, 2.04, -4.15]} color="#54433A" />
      <Box size={[0.18, 4.2, 8.2]} pos={[-4.15, 2.04, -1.2]} color="#4B3B33" />
      <Box size={[0.18, 4.2, 8.2]} pos={[4.15, 2.04, -1.2]} color="#473830" />
      <Box size={[10.2, 1.12, 0.06]} pos={[0, 0.56, -4.04]} color="#3C2D24" />

      <DetailedCityWindow
        pos={[2.45, 2.22, -3.98]}
        w={2.35}
        h={1.88}
        isNight
        skyColor="#232F46"
        curtainColor="#5C4C48"
        sunMoonX={0.72}
        sunMoonY={0.58}
      />

      <group position={[-1.65, 0, -3.35]}>
        <Box size={[3.25, 1.06, 0.78]} pos={[0, 0.53, 0]} color="#4B382C" />
        <Box size={[3.35, 0.06, 0.84]} pos={[0, 1.08, 0.02]} color="#A89B8A" />
        <Box size={[0.68, 0.48, 0.44]} pos={[-0.78, 1.35, 0.02]} color="#7D848E" />
        <Cyl r={0.09} h={0.36} pos={[-0.18, 1.28, 0.04]} color="#3A3F48" />
        {[0, 1, 2].map((st) => (
          <Cyl key={`cup-stack-${st}`} r={0.055} h={0.18} pos={[-1.25 + st * 0.14, 1.20, 0.06]} color="#E6DFD2" />
        ))}
        <Box size={[0.58, 0.42, 0.36]} pos={[0.72, 1.32, 0.06]} color="#9C8464" />
        <Box size={[2.85, 0.05, 0.32]} pos={[0, 2.28, -0.36]} color="#5C4536" />
        {Array.from({ length: 7 }).map((_, bIdx) => (
          <Cyl
            key={`bar-jar-${bIdx}`}
            r={0.06}
            h={0.24 + (bIdx % 3) * 0.05}
            pos={[-1.08 + bIdx * 0.36, 2.44, -0.36]}
            color={bIdx % 2 === 0 ? "#8C6248" : "#5D7466"}
          />
        ))}
        <ProceduralNPC pos={[0.18, 0, -0.54]} rotY={0.12} seed={3311} mode="stand" time={time} />
      </group>

      {[
        { x: -2.15, z: -1.85, s1: 3312, s2: 3313 },
        { x: 2.18, z: -2.05, s1: 3314, s2: 3315 },
      ].map((tb, tIdx) => (
        <group key={`bg-table-${tIdx}`} position={[tb.x, 0, tb.z]}>
          <Cyl r={0.44} h={0.05} pos={[0, 0.74, 0]} color="#684E3C" />
          <Cyl r={0.05} h={0.74} pos={[0, 0.37, 0]} color="#2F2B28" />
          <Cyl r={0.24} h={0.04} pos={[0, 0.02, 0]} color="#2F2B28" />
          <ProceduralNPC pos={[-0.56, 0.10, 0]} rotY={Math.PI / 2} seed={tb.s1} mode="sit" isBlank time={time} />
          <ProceduralNPC pos={[0.56, 0.10, 0]} rotY={-Math.PI / 2} seed={tb.s2} mode="sit" isBlank time={time} />
          <SpeechRibbon3D from={[-0.36, 1.32, 0]} to={[0.36, 1.34, 0]} time={time + tIdx * 1.7} amp={0.055} />
        </group>
      ))}

      {[-2.15, 0.08, 2.18].map((lx, lIdx) => (
        <group key={`pendant-${lIdx}`} position={[lx, 0, lIdx === 1 ? -0.68 : -1.95]}>
          <Cyl r={0.012} h={1.32} pos={[0, 3.16, 0]} color="#26221E" />
          <Cyl r={0.22} r2={0.08} h={0.18} pos={[0, 2.52, 0]} color="#B88B54" />
          <mesh position={[0, 2.42, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.065, 12, 10]} />
            <meshBasicMaterial color="#FFE4AD" />
          </mesh>
        </group>
      ))}

      <group position={[0.08, 0, -0.68]}>
        <Box size={[1.00, 0.06, 0.72]} pos={[0, 0.74, 0]} color="#6E533E" />
        <Cyl r={0.055} h={0.74} pos={[0, 0.37, 0]} color="#2C2825" />
        <Box size={[0.48, 0.04, 0.48]} pos={[0, 0.02, 0]} color="#2C2825" />

        <group position={[-0.66, 0, 0.02]} rotation={[0, Math.PI / 2, 0]}>
          <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#5A4332" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#463426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#463426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#463426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#463426" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.70, -0.21]} color="#5A4332" />
        </group>

        <group position={[0.66, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.45, 0]} color="#5A4332" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.19]} color="#463426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.19]} color="#463426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.19]} color="#463426" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.19]} color="#463426" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.70, -0.21]} color="#5A4332" />
        </group>

        <Cyl r={0.052} h={0.15} pos={[-0.26, 0.85, 0.08]} color="#AFC2D4" />
        <Cyl r={0.052} h={0.15} pos={[0.26, 0.85, -0.06]} color="#C8A87E" />
        <Cyl r={0.085} h={0.012} pos={[0.26, 0.775, -0.06]} color="#9EB6CE" />
        <Box size={[0.12, 0.11, 0.06]} pos={[0, 0.82, -0.22]} color="#8C7B6B" />

        <OrganicStickman3D
          pos={[-0.64, 0.10, 0.02]}
          rotY={1.38}
          headColor="#A6AEBA"
          face={FACES.deadpan}
          pose={POSES.sitHoldPhone}
          time={time}
          blinkSeed={3361}
        />
        <Box size={[0.12, 0.012, 0.07]} pos={[-0.36, 0.94, 0.06]} rot={[0.42, 1.38, 0]} color="#222834" />
      </group>

      <pointLight position={[0.08, 2.26, -0.48]} color="#FFD698" intensity={1.72} distance={5.8} decay={2} />
      <pointLight position={[-1.85, 2.35, -2.45]} color="#F2B874" intensity={1.15} distance={5.6} decay={2} />

      <group position={[-2.06, 0, 1.74]}>
        <Cyl r={0.22} h={0.05} pos={[0, 0.025, 0]} color="#241E1A" />
        <Cyl r={0.032} h={1.86} pos={[0, 0.93, 0]} color="#2E2620" />
        <Box size={[0.34, 0.68, 0.24]} pos={[0.10, 1.34, 0.04]} rot={[0, 0.2, -0.08]} color="#3F4858" />
        <Cyl r={0.18} h={0.10} pos={[-0.06, 1.84, 0]} rot={[0.16, 0, 0.24]} color="#4E3F34" />
      </group>
    </group>
  );
};
