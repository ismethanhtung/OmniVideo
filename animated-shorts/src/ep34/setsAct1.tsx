// EP34 Act I — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building & Zero Furniture Clipping)
// Topic: "Nghịch lý của sự lựa chọn (The Paradox of Choice — Barry Schwartz)"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="choice-labyrinth" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  melancholyAlleyLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  LivedInBed,
  OverheadWires,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const supermarketMidnightAisleLook: Look = {
  ...mutedOfficeLook,
  fog: "#222933",
  fogNear: 6.8,
  fogFar: 27,
  sun: { pos: [1.6, 5.8, 2.4], color: "#C8D6EA", intensity: 0.94, shadow: 13 },
  hemi: { sky: "#6E7E94", ground: "#2A2F38", intensity: 0.58 },
  exposure: 0.93,
  bloom: 0.48,
  aperture: 0.40,
};

export const sixWayNeonRainCrosswalkLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1C2332",
  fogNear: 7.2,
  fogFar: 28,
  sun: { pos: [-3.0, 5.6, 2.6], color: "#9FB8DA", intensity: 0.90, shadow: 14 },
  hemi: { sky: "#566884", ground: "#202530", intensity: 0.56 },
  exposure: 0.92,
  bloom: 0.54,
  aperture: 0.38,
};

export const livingRoomStreamingGridLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1F2432",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-2.2, 4.4, 2.0], color: "#96B2DC", intensity: 0.88, shadow: 11 },
  hemi: { sky: "#5C6D8A", ground: "#282321", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.46,
  aperture: 0.42,
};

export const midnightFortyTabsDeskLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#202636",
  fogNear: 5.6,
  fogFar: 22,
  sun: { pos: [2.1, 4.6, 2.2], color: "#E2BA84", intensity: 0.96, shadow: 11 },
  hemi: { sky: "#606E88", ground: "#292422", intensity: 0.55 },
  exposure: 0.93,
  bloom: 0.46,
  aperture: 0.42,
};

export const overflowingWardrobeMorningLook: Look = {
  ...melancholyAlleyLook,
  fog: "#2B2D36",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [2.6, 4.8, 2.4], color: "#D6C4A8", intensity: 1.02, shadow: 12 },
  hemi: { sky: "#7C8494", ground: "#322B26", intensity: 0.60 },
  exposure: 0.94,
  bloom: 0.44,
  aperture: 0.38,
};

export const MegaSupermarketSauceAisleMidnightSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tubeFlicker = 0.78 + (Math.sin(time * 11.4) > 0.84 ? -0.22 : 0.06 * Math.sin(time * 3.7));
  const jarColors = ["#8F4B3E", "#C48A4A", "#5B7460", "#76536A", "#A86346", "#586D86", "#B69B58", "#6C5444"];

  return (
    <group>
      <Box size={[13.6, 0.24, 14.0]} pos={[0, -0.12, -3.2]} color="#3F454F" />
      {Array.from({ length: 11 }).map((_, gx) => (
        <Box
          key={`aisle-seam-x-${gx}`}
          size={[0.022, 0.008, 13.6]}
          pos={[-4.5 + gx * 0.9, 0.004, -3.2]}
          color="#2E333C"
          shadow={false}
        />
      ))}
      {Array.from({ length: 13 }).map((_, gz) => (
        <Box
          key={`aisle-seam-z-${gz}`}
          size={[13.2, 0.008, 0.022]}
          pos={[0, 0.004, 1.8 - gz * 1.0]}
          color="#2E333C"
          shadow={false}
        />
      ))}
      <mesh position={[0, 0.009, -1.6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.2, 8.8]} />
        <meshBasicMaterial color="#ADC2DC" transparent opacity={0.10 * tubeFlicker} />
      </mesh>

      <Box size={[13.6, 4.5, 0.24]} pos={[0, 2.25, -9.8]} color="#2D333E" />
      <Box size={[13.6, 0.22, 14.0]} pos={[0, 4.18, -3.2]} color="#282E38" />

      {[-0.8, -3.2, -5.6, -8.0].map((lz, lIdx) => (
        <group key={`ceil-trough-${lIdx}`} position={[0, 4.02, lz]}>
          <Box size={[1.86, 0.08, 0.32]} pos={[0, 0.04, 0]} color="#434B58" />
          <Cyl r={0.016} h={0.34} pos={[-0.76, 0.20, 0]} color="#353C47" />
          <Cyl r={0.016} h={0.34} pos={[0.76, 0.20, 0]} color="#353C47" />
          <mesh position={[0, -0.006, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.68, 0.20]} />
            <meshBasicMaterial
              color="#E4EEFC"
              transparent
              opacity={lIdx === 1 ? tubeFlicker : 0.82}
            />
          </mesh>
        </group>
      ))}

      {([-1, 1] as const).map((side) => {
        const wallX = side * 1.92;
        const innerDir = -side;
        return (
          <group key={`gondola-${side}`} position={[wallX, 0, -2.65]}>
            <Box size={[0.10, 2.78, 8.6]} pos={[0, 1.39, 0]} color="#38404C" />
            <Box size={[0.62, 0.14, 8.6]} pos={[innerDir * 0.28, 0.07, 0]} color="#2A303A" />
            {Array.from({ length: 7 }).map((_, pIdx) => (
              <Box
                key={`post-${side}-${pIdx}`}
                size={[0.08, 2.82, 0.08]}
                pos={[innerDir * 0.04, 1.41, -4.1 + pIdx * 1.36]}
                color="#495362"
              />
            ))}
            {[0.44, 0.88, 1.32, 1.76, 2.20, 2.62].map((sy, sIdx) => (
              <group key={`shelf-tier-${side}-${sIdx}`} position={[0, sy, 0]}>
                <Box size={[0.56, 0.04, 8.5]} pos={[innerDir * 0.26, 0, 0]} color="#535D6C" />
                <Box size={[0.025, 0.055, 8.5]} pos={[innerDir * 0.54, -0.01, 0]} color="#C8BC9E" />
                {sIdx < 5 &&
                  Array.from({ length: 16 }).map((_, jIdx) => {
                    const jz = -3.95 + jIdx * 0.52;
                    const cIdx = (sIdx * 7 + jIdx * 3 + (side > 0 ? 5 : 0)) % jarColors.length;
                    const jarH = 0.22 + ((jIdx + sIdx) % 3) * 0.04;
                    const jarR = 0.068 + ((jIdx * 2 + sIdx) % 2) * 0.012;
                    return (
                      <group key={`jar-${side}-${sIdx}-${jIdx}`} position={[innerDir * 0.30, 0.02, jz]}>
                        <Cyl r={jarR} h={jarH} pos={[0, jarH / 2, 0]} color={jarColors[cIdx]} />
                        <Cyl r={jarR * 0.88} h={0.036} pos={[0, jarH + 0.018, 0]} color="#D6CCB8" />
                        <Box
                          size={[0.02, jarH * 0.52, jarR * 1.35]}
                          pos={[innerDir * jarR * 0.86, jarH * 0.52, 0]}
                          color="#EAE2D2"
                          shadow={false}
                        />
                        <Box
                          size={[0.08, 0.035, 0.11]}
                          pos={[innerDir * 0.245, -0.028, 0]}
                          color={jIdx % 4 === 0 ? "#D49B54" : "#DFD8C8"}
                          shadow={false}
                        />
                      </group>
                    );
                  })}
              </group>
            ))}
          </group>
        );
      })}

      <group position={[0, 0, -8.35]}>
        <Box size={[2.25, 2.15, 0.62]} pos={[0, 1.08, 0]} color="#3C4452" />
        {[0.48, 0.96, 1.44, 1.90].map((ey, eIdx) => (
          <group key={`endcap-${eIdx}`} position={[0, ey, 0.26]}>
            <Box size={[2.12, 0.04, 0.36]} pos={[0, 0, 0]} color="#556070" />
            {Array.from({ length: 7 }).map((_, kIdx) => (
              <Box
                key={`endbox-${eIdx}-${kIdx}`}
                size={[0.22, 0.28, 0.20]}
                pos={[-0.78 + kIdx * 0.26, 0.16, 0]}
                color={jarColors[(eIdx * 3 + kIdx) % jarColors.length]}
              />
            ))}
          </group>
        ))}
      </group>

      <group position={[-0.72, 0, -0.68]} rotation={[0, 0.26, 0]}>
        <Box size={[0.52, 0.04, 0.78]} pos={[0, 0.22, 0]} color="#6E7886" />
        <Box size={[0.54, 0.42, 0.82]} pos={[0, 0.64, 0]} color="#7D8898" />
        <Box size={[0.48, 0.38, 0.74]} pos={[0, 0.66, 0]} color="#39414D" />
        <Cyl r={0.022} h={0.56} pos={[0, 0.92, 0.46]} rot={[0, 0, Math.PI / 2]} color="#B85C4A" />
        <Cyl r={0.024} h={0.72} pos={[-0.25, 0.56, 0.43]} rot={[-0.16, 0, 0]} color="#6E7886" />
        <Cyl r={0.024} h={0.72} pos={[0.25, 0.56, 0.43]} rot={[-0.16, 0, 0]} color="#6E7886" />
        {[
          [-0.22, -0.32],
          [0.22, -0.32],
          [-0.22, 0.32],
          [0.22, 0.32],
        ].map(([wx, wz], wIdx) => (
          <Cyl key={`cart-wheel-${wIdx}`} r={0.065} h={0.04} pos={[wx, 0.065, wz]} rot={[0, 0, Math.PI / 2]} color="#252A32" />
        ))}
      </group>

      <ProceduralNPC
        lane={[[-13.5, 0, -7.25], [13.5, 0, -7.25]]}
        speed={0.52}
        time={time}
        seed={3401}
        isBlank
      />

      <pointLight position={[0.15, 3.15, -0.85]} color="#D6E6FC" intensity={1.55 * tubeFlicker} distance={7.2} decay={2} />
      <pointLight position={[0, 3.15, -4.45]} color="#C2D6F2" intensity={1.15} distance={7.5} decay={2} />

      <group position={[-1.98, 0, 1.78]}>
        <Box size={[0.16, 3.4, 0.52]} pos={[0, 1.7, 0]} color="#202630" />
        {[0.68, 1.32, 1.96].map((fy, fIdx) => (
          <group key={`fg-rack-${fIdx}`} position={[0.18, fy, 0]}>
            <Box size={[0.38, 0.045, 0.48]} pos={[0, 0, 0]} color="#2C3442" />
            <Cyl r={0.08} h={0.26} pos={[0.04, 0.15, -0.10]} color="#5A3934" />
            <Cyl r={0.075} h={0.24} pos={[0.06, 0.14, 0.12]} color="#475A6E" />
          </group>
        ))}
      </group>
    </group>
  );
};

export const SixWayNeonCrosswalkRainyNightSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const beaconPulse = 0.62 + 0.32 * Math.sin(time * 3.8);
  const rippleScale = 0.85 + 0.18 * Math.sin(time * 2.5);

  return (
    <group>
      <mesh position={[0, 8.6, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#171E2C" />
      </mesh>

      <Box size={[28.0, 0.24, 24.0]} pos={[0, -0.12, -3.5]} color="#232833" />

      {[-1.02, -0.52, 0.0, 0.52, 1.02, 1.56].map((ang, rIdx) => (
        <group key={`spoke-walk-${rIdx}`} position={[0, 0.006, -0.82]} rotation={[0, ang, 0]}>
          {Array.from({ length: 6 }).map((_, sIdx) => (
            <Box
              key={`zebra-${rIdx}-${sIdx}`}
              size={[0.34, 0.008, 1.48]}
              pos={[-0.85 + sIdx * 0.34, 0, -2.55]}
              color="#7B8392"
              shadow={false}
            />
          ))}
        </group>
      ))}

      <group position={[0, 0, -0.72]}>
        <Cyl r={1.08} r2={1.16} h={0.08} pos={[0, 0.04, 0]} color="#484F5D" />
        <Cyl r={0.94} r2={0.98} h={0.02} pos={[0, 0.085, 0]} color="#575F6F" />
        {[-0.78, 0.78].map((bx, bIdx) => (
          <group key={`bollard-${bIdx}`} position={[bx, 0.08, 0.38]}>
            <Cyl r={0.055} h={0.58} pos={[0, 0.29, 0]} color="#323946" />
            <Cyl r={0.058} h={0.08} pos={[0, 0.46, 0]} color="#C8924E" />
          </group>
        ))}
      </group>

      <UrbanApartmentFacade pos={[-6.2, 3.8, -8.4]} rotY={0.42} width={8.6} height={7.6} seed={3411} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[0.2, 3.8, -10.2]} rotY={0.02} width={9.4} height={7.6} seed={3412} isNight floors={4} cols={5} />
      <UrbanApartmentFacade pos={[6.4, 3.8, -8.2]} rotY={-0.44} width={8.6} height={7.6} seed={3413} isNight floors={4} cols={4} />

      {[
        { pos: [-4.45, 2.85, -6.2] as [number, number, number], rotY: 0.45, w: 1.55, h: 0.72, col: "#D89E5C" },
        { pos: [-2.85, 3.75, -7.4] as [number, number, number], rotY: 0.28, w: 0.88, h: 1.48, col: "#7DA2C8" },
        { pos: [-0.95, 3.15, -8.2] as [number, number, number], rotY: 0.06, w: 1.72, h: 0.66, col: "#C86B56" },
        { pos: [1.35, 3.62, -8.0] as [number, number, number], rotY: -0.08, w: 1.42, h: 0.82, col: "#DFB874" },
        { pos: [3.25, 2.95, -7.1] as [number, number, number], rotY: -0.32, w: 0.96, h: 1.52, col: "#7D9E8E" },
        { pos: [4.75, 3.38, -5.9] as [number, number, number], rotY: -0.48, w: 1.58, h: 0.68, col: "#C88758" },
      ].map((sg, idx) => (
        <group key={`lightbox-${idx}`} position={sg.pos} rotation={[0, sg.rotY, 0]}>
          <Box size={[sg.w + 0.14, sg.h + 0.14, 0.18]} pos={[0, 0, 0]} color="#242B38" />
          <mesh position={[0, 0, 0.10]} layers={LAYER_FX}>
            <planeGeometry args={[sg.w, sg.h]} />
            <meshBasicMaterial color={sg.col} transparent opacity={0.86} />
          </mesh>
          <Box size={[sg.w * 0.58, 0.06, 0.03]} pos={[-sg.w * 0.12, 0.08, 0.11]} color="#2B3240" shadow={false} />
          <Box size={[sg.w * 0.36, 0.05, 0.03]} pos={[sg.w * 0.14, -0.10, 0.11]} color="#2B3240" shadow={false} />
        </group>
      ))}

      {[
        { x: -3.2, z: -3.6, col: "#D89E5C" },
        { x: -0.8, z: -4.4, col: "#C86B56" },
        { x: 1.4, z: -4.2, col: "#DFB874" },
        { x: 3.3, z: -3.5, col: "#7DA2C8" },
      ].map((rf, rIdx) => (
        <mesh
          key={`wet-refl-${rIdx}`}
          position={[rf.x, 0.011, rf.z]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[0.8, 1.8 * rippleScale, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.72, 20]} />
          <meshBasicMaterial color={rf.col} transparent opacity={0.15} />
        </mesh>
      ))}

      <StreetLampProp pos={[-3.45, 0, -2.65]} rotY={0.35} height={4.4} lit />
      <StreetLampProp pos={[3.55, 0, -2.55]} rotY={Math.PI - 0.35} height={4.4} lit />
      <OverheadWires y={4.85} spanX={13.5} zPositions={[-2.8, -5.6, -8.4]} sag={0.38} />

      <group position={[-1.92, 0, -2.35]}>
        <Cyl r={0.055} h={3.35} pos={[0, 1.68, 0]} color="#2C3340" />
        <Box size={[0.24, 0.64, 0.20]} pos={[0, 2.95, 0.08]} color="#1E232C" />
        <mesh position={[0, 2.95, 0.19]} layers={LAYER_FX}>
          <circleGeometry args={[0.065, 14]} />
          <meshBasicMaterial color="#E6AE5C" transparent opacity={beaconPulse} />
        </mesh>
      </group>

      <ProceduralNPC lane={[[-14.5, 0, -2.95], [14.5, 0, -2.95]]} speed={0.82} time={time} seed={3414} isBlank />
      <ProceduralNPC lane={[[14.5, 0, -4.15], [-14.5, 0, -4.15]]} speed={0.76} time={time + 2.1} seed={3415} isBlank />
      <ProceduralNPC lane={[[-12.5, 0, -5.65], [13.5, 0, -3.35]]} speed={0.72} time={time + 4.3} seed={3416} isBlank />
      <ProceduralNPC lane={[[12.5, 0, -5.85], [-13.5, 0, -3.45]]} speed={0.68} time={time + 1.2} seed={3417} isBlank />

      <pointLight position={[0.05, 2.65, -0.35]} color="#C8DCF8" intensity={1.35} distance={6.4} decay={2} />

      <group position={[2.18, 0, 1.84]}>
        <Cyl r={0.09} h={3.6} pos={[0, 1.8, 0]} color="#1B202A" />
        <Box size={[0.34, 0.44, 0.28]} pos={[-0.12, 1.38, 0]} color="#232936" />
      </group>
    </group>
  );
};

export const LivingRoomStreamingGridColdNoodlesSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const tileFocusIdx = Math.floor(time * 1.8) % 24;
  const tvPulse = 0.88 + 0.08 * Math.sin(time * 5.2);
  const posterPalette = ["#4E6684", "#8C5448", "#5B7468", "#8E744C", "#68587A", "#4A6E74", "#7C6250", "#56647C"];

  return (
    <group>
      <Box size={[8.6, 0.14, 7.2]} pos={[0, -0.07, -1.2]} color="#4A3B30" />
      {Array.from({ length: 10 }).map((_, px) => (
        <Box
          key={`plank-${px}`}
          size={[0.02, 0.008, 6.8]}
          pos={[-3.6 + px * 0.8, 0.004, -1.2]}
          color="#372B22"
          shadow={false}
        />
      ))}
      <Box size={[2.55, 0.016, 1.75]} pos={[0.05, 0.01, -0.58]} color="#5A524C" />
      <Box size={[2.35, 0.008, 1.55]} pos={[0.05, 0.019, -0.58]} color="#685E56" shadow={false} />

      <Box size={[8.6, 4.1, 0.18]} pos={[0, 2.02, -3.45]} color="#474B56" />
      <Box size={[0.18, 4.1, 7.2]} pos={[-3.55, 2.02, -1.2]} color="#3F434E" />
      <Box size={[0.18, 4.1, 7.2]} pos={[3.65, 2.02, -1.2]} color="#3C404A" />
      <RoomTrim w={8.2} d={6.9} h={4.0} backZ={-3.45} leftX={-3.55} color="#352A22" />

      <DetailedCityWindow pos={[0.35, 2.18, -3.28]} w={2.55} h={1.95} isNight skyColor="#23324D" curtainColor="#4D5568" />
      <WallACUnit pos={[-2.15, 3.28, -3.26]} />
      <StuffedBookshelf pos={[2.68, 0, -2.92]} w={1.18} h={2.06} />

      <group position={[-1.48, 0, -0.18]} rotation={[0, 0.78, 0]}>
        <Box size={[1.82, 0.52, 0.48]} pos={[0, 0.26, 0]} color="#4E3D30" />
        <Box size={[0.82, 0.36, 0.04]} pos={[-0.44, 0.26, 0.24]} color="#423327" />
        <Box size={[0.82, 0.36, 0.04]} pos={[0.44, 0.26, 0.24]} color="#423327" />
        <Box size={[0.42, 0.08, 0.28]} pos={[-0.44, 0.56, 0.04]} color="#2A303A" />
        <Box size={[1.66, 0.98, 0.07]} pos={[0, 1.08, -0.04]} color="#1D222B" />
        <Box size={[0.38, 0.06, 0.24]} pos={[0, 0.55, -0.02]} color="#262C36" />
        <Cyl r={0.04} h={0.14} pos={[0, 0.60, -0.04]} color="#262C36" />

        <mesh position={[0, 1.08, 0.002]} layers={LAYER_FX}>
          <planeGeometry args={[1.54, 0.86]} />
          <meshBasicMaterial color="#233146" />
        </mesh>

        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 6 }).map((__, col) => {
            const idx = row * 6 + col;
            const tx = -0.60 + col * 0.24;
            const ty = 1.34 - row * 0.18;
            const isSelected = idx === tileFocusIdx;
            return (
              <group key={`tv-tile-${idx}`} position={[tx, ty, 0.008]}>
                {isSelected ? (
                  <mesh position={[0, 0, -0.002]} layers={LAYER_FX}>
                    <planeGeometry args={[0.22, 0.16]} />
                    <meshBasicMaterial color="#E6D2A2" />
                  </mesh>
                ) : null}
                <mesh layers={LAYER_FX}>
                  <planeGeometry args={[0.19, 0.13]} />
                  <meshBasicMaterial color={posterPalette[idx % posterPalette.length]} transparent opacity={tvPulse} />
                </mesh>
              </group>
            );
          })
        )}
      </group>

      <group position={[0.46, 0, -1.04]}>
        <Box size={[1.92, 0.36, 0.78]} pos={[0, 0.18, 0]} color="#4C5362" />
        <Box size={[1.84, 0.12, 0.72]} pos={[0, 0.41, 0.02]} color="#5A6272" />
        <Box size={[1.92, 0.54, 0.18]} pos={[0, 0.68, -0.32]} color="#474E5C" />
        <Box size={[0.18, 0.56, 0.78]} pos={[-0.88, 0.44, 0]} color="#454C5A" />
        <Box size={[0.18, 0.56, 0.78]} pos={[0.88, 0.44, 0]} color="#454C5A" />
        <Box size={[0.38, 0.32, 0.14]} pos={[-0.56, 0.58, -0.14]} rot={[0, 0.18, -0.14]} color="#8C6D53" />
        <Box size={[0.44, 0.09, 0.56]} pos={[0.58, 0.49, 0.04]} color="#7A6858" />
      </group>

      <group position={[-0.12, 0, -0.22]}>
        <Box size={[1.08, 0.05, 0.50]} pos={[0, 0.42, 0]} color="#684F3C" />
        {[
          [-0.46, -0.19],
          [0.46, -0.19],
          [-0.46, 0.19],
          [0.46, 0.19],
        ].map(([lx, lz], idx) => (
          <Box key={`ct-leg-${idx}`} size={[0.055, 0.42, 0.055]} pos={[lx, 0.21, lz]} color="#4E3A2B" />
        ))}
        <Cyl r={0.135} r2={0.095} h={0.09} pos={[0.12, 0.49, -0.02]} color="#DED6C6" />
        <Cyl r={0.118} h={0.02} pos={[0.12, 0.525, -0.02]} color="#C8A878" />
        <Box size={[0.26, 0.012, 0.012]} pos={[0.12, 0.545, 0.01]} rot={[0, 0.08, 0]} color="#4A3424" />
        <Box size={[0.26, 0.012, 0.012]} pos={[0.12, 0.545, 0.03]} rot={[0, -0.05, 0]} color="#4A3424" />
        <Cyl r={0.046} h={0.11} pos={[-0.24, 0.50, 0.08]} color="#96ADC4" />
        <Box size={[0.20, 0.08, 0.12]} pos={[-0.32, 0.485, -0.10]} color="#6E7886" />
      </group>

      <group position={[1.76, 0, -1.48]}>
        <Cyl r={0.16} h={0.04} pos={[0, 0.02, 0]} color="#35302C" />
        <Cyl r={0.018} h={1.52} pos={[0, 0.78, 0]} color="#4A423C" />
        <Cyl r={0.22} r2={0.28} h={0.28} pos={[0, 1.56, 0]} color="#A88A62" />
        <pointLight position={[-0.15, 1.42, 0.15]} color="#F2C88E" intensity={0.95} distance={4.8} decay={2} />
      </group>

      <pointLight position={[-0.65, 1.24, -0.25]} color="#8EB4E6" intensity={1.18 * tvPulse} distance={4.8} decay={2} />

      <group position={[1.98, 0, 1.66]}>
        <Box size={[0.16, 2.45, 0.48]} pos={[0, 1.22, 0]} color="#25211E" />
        <Box size={[0.28, 0.78, 0.12]} pos={[-0.12, 1.46, 0.06]} color="#3D4654" />
      </group>
    </group>
  );
};

export const BrowserFortyTabsComparisonDeskSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const screenFlicker = 0.90 + 0.06 * Math.sin(time * 6.4);

  return (
    <group>
      <Box size={[8.2, 0.14, 7.0]} pos={[0, -0.07, -1.2]} color="#47392E" />
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.45]} color="#424754" />
      <Box size={[0.18, 4.1, 7.0]} pos={[-3.45, 2.02, -1.2]} color="#3B404C" />
      <Box size={[0.18, 4.1, 7.0]} pos={[3.55, 2.02, -1.2]} color="#383D48" />
      <RoomTrim w={7.9} d={6.7} h={4.0} backZ={-3.45} leftX={-3.45} color="#332820" />

      <DetailedCityWindow pos={[-1.45, 2.20, -3.28]} w={2.35} h={1.92} isNight skyColor="#202F4A" curtainColor="#4A5366" />
      <WallPosterCluster pos={[1.15, 2.25, -3.26]} />
      <WardrobeCabinet pos={[2.58, 0, -2.75]} rotY={-0.18} seed={3405} />
      <LivedInBed pos={[-2.05, 0, -2.25]} rotY={0.04} seed={3455} />

      <group position={[0.22, 0, -0.96]}>
        <Box size={[1.56, 0.055, 0.66]} pos={[0, 0.73, 0]} color="#6B533F" />
        {[
          [-0.72, -0.28],
          [0.72, -0.28],
          [-0.72, 0.28],
          [0.72, 0.28],
        ].map(([lx, lz], lIdx) => (
          <Box key={`desk-leg-${lIdx}`} size={[0.058, 0.73, 0.058]} pos={[lx, 0.365, lz]} color="#4B392B" />
        ))}
        <Box size={[1.44, 0.04, 0.04]} pos={[0, 0.18, 0.28]} color="#4B392B" />

        <group position={[-0.42, 0.76, 0.08]} rotation={[0, 0.34, 0]}>
          <Box size={[0.18, 0.02, 0.14]} pos={[0, 0.01, 0]} color="#2A303A" />
          <Cyl r={0.022} h={0.18} pos={[0, 0.10, -0.03]} color="#363D4A" />
          <Box size={[0.64, 0.38, 0.035]} pos={[0, 0.28, 0]} color="#1D222C" />
          <mesh position={[0, 0.28, -0.020]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.58, 0.32]} />
            <meshBasicMaterial color="#273852" />
          </mesh>
          <mesh position={[0, 0.28, 0.020]} layers={LAYER_FX}>
            <planeGeometry args={[0.58, 0.32]} />
            <meshBasicMaterial color="#2C3F5C" transparent opacity={screenFlicker} />
          </mesh>
          {Array.from({ length: 12 }).map((_, tIdx) => (
            <mesh key={`tab-top-${tIdx}`} position={[-0.25 + tIdx * 0.045, 0.42, 0.023]} layers={LAYER_FX}>
              <planeGeometry args={[0.038, 0.022]} />
              <meshBasicMaterial color={tIdx % 3 === 0 ? "#D8A464" : "#7B9AC2"} />
            </mesh>
          ))}
          {Array.from({ length: 6 }).map((_, wIdx) => (
            <mesh
              key={`win-card-${wIdx}`}
              position={[-0.16 + (wIdx % 3) * 0.16, 0.31 - Math.floor(wIdx / 3) * 0.11, 0.023]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.14, 0.085]} />
              <meshBasicMaterial color={wIdx % 2 === 0 ? "#4D698E" : "#8A6A56"} />
            </mesh>
          ))}
        </group>

        <group position={[0.46, 0.76, 0.06]} rotation={[0, -0.36, 0]}>
          <Box size={[0.38, 0.018, 0.26]} pos={[0, 0.01, 0]} color="#5C6472" />
          <Box size={[0.38, 0.25, 0.016]} pos={[0, 0.135, 0.12]} rot={[0.22, 0, 0]} color="#48505E" />
          <mesh position={[0, 0.135, 0.108]} rotation={[0.22, Math.PI, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.34, 0.21]} />
            <meshBasicMaterial color="#344B6E" />
          </mesh>
        </group>

        <Box size={[0.32, 0.018, 0.24]} pos={[0.02, 0.77, 0.02]} rot={[0, 0.06, 0]} color="#EAE2D2" />
        {[-0.06, -0.02, 0.02, 0.06].map((lz, lIdx) => (
          <Box key={`cross-line-${lIdx}`} size={[0.22, 0.004, 0.008]} pos={[0.02, 0.782, 0.02 + lz]} color="#5C4D42" shadow={false} />
        ))}
        <Cyl r={0.045} h={0.11} pos={[-0.14, 0.815, 0.18]} color="#D6CEC0" />
        <Cyl r={0.045} h={0.11} pos={[0.22, 0.815, 0.20]} color="#6E8296" />
        <Cyl r={0.042} h={0.12} pos={[0.66, 0.82, -0.14]} color="#526478" />
        <Cyl r={0.007} h={0.17} pos={[0.65, 0.87, -0.14]} rot={[0.1, 0, 0.18]} color="#C8644E" />
        <Cyl r={0.007} h={0.16} pos={[0.67, 0.86, -0.13]} rot={[-0.1, 0, -0.15]} color="#D8A854" />

        <Cyl r={0.015} h={0.48} pos={[0.68, 0.98, -0.20]} rot={[0, 0, 0.24]} color="#35312D" />
        <Cyl r={0.013} h={0.40} pos={[0.52, 1.28, -0.12]} rot={[0.16, 0, 0.76]} color="#35312D" />
        <Cyl r={0.11} r2={0.14} h={0.14} pos={[0.35, 1.36, -0.04]} rot={[0.18, 0, 0.42]} color="#B68B56" />
        <pointLight position={[0.24, 1.26, 0.18]} color="#F6CC90" intensity={1.32} distance={4.8} decay={2} />
      </group>

      <group position={[0.22, 0, -1.42]}>
        <Cyl r={0.04} h={0.42} pos={[0, 0.21, 0]} color="#262B34" />
        <Box size={[0.46, 0.055, 0.44]} pos={[0, 0.45, 0]} color="#343B48" />
        <Box size={[0.44, 0.48, 0.055]} pos={[0, 0.72, -0.21]} color="#2E3542" />
      </group>

      <group position={[1.14, 0, -0.88]}>
        <Cyl r={0.14} r2={0.11} h={0.32} pos={[0, 0.16, 0]} color="#535B68" />
        {[-0.05, 0.04, 0.01, -0.18, 0.22].map((px, pIdx) => (
          <Box
            key={`crumple-${pIdx}`}
            size={[0.065, 0.058, 0.062]}
            pos={[px, pIdx < 3 ? 0.33 : 0.032, (pIdx - 2) * 0.05]}
            rot={[pIdx * 0.4, pIdx * 0.6, 0.2]}
            color="#E2DACB"
          />
        ))}
      </group>

      <group position={[-1.98, 0, 1.66]}>
        <Box size={[0.52, 2.85, 0.36]} pos={[0, 1.42, 0]} color="#2A211B" />
        {[0.58, 1.16, 1.74, 2.32].map((sy, sIdx) => (
          <group key={`fg-shelf-${sIdx}`} position={[0.06, sy, 0]}>
            <Box size={[0.46, 0.04, 0.34]} pos={[0, 0, 0]} color="#3A2D24" />
            <Box size={[0.12, 0.28, 0.24]} pos={[0.08, 0.16, -0.04]} color="#4B627A" />
            <Box size={[0.10, 0.25, 0.24]} pos={[0.10, 0.15, 0.09]} color="#7D5248" />
          </group>
        ))}
      </group>
    </group>
  );
};

export const WardrobeOverflowingHangersMorningFloorSet: React.FC<{ time: number }> = ({ time }) => {
  const clockHand = Math.floor(time) * (Math.PI / 30);
  const garmentPalette = [
    "#536880", "#8B584C", "#627668", "#A4885C", "#6E5E76",
    "#4B5D6B", "#9A6E56", "#7A7468", "#5A6E62", "#826458",
  ];

  return (
    <group>
      <Box size={[8.4, 0.14, 6.8]} pos={[0, -0.07, -1.1]} color="#524134" />
      {Array.from({ length: 10 }).map((_, fx) => (
        <Box
          key={`wfloor-${fx}`}
          size={[0.02, 0.008, 6.4]}
          pos={[-3.6 + fx * 0.8, 0.004, -1.1]}
          color="#3E3026"
          shadow={false}
        />
      ))}
      <Box size={[8.4, 4.1, 0.18]} pos={[0, 2.02, -3.25]} color="#595550" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.45, 2.02, -1.1]} color="#4F4B47" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.55, 2.02, -1.1]} color="#4C4844" />
      <RoomTrim w={8.0} d={6.5} h={4.0} backZ={-3.25} leftX={-3.45} color="#3B2E24" />

      <DetailedCityWindow
        pos={[2.18, 2.18, -3.08]}
        w={1.95}
        h={1.88}
        isNight={false}
        skyColor="#94A4B8"
        curtainColor="#686E7A"
      />

      <group position={[-0.78, 0, -2.35]}>
        <Box size={[2.24, 2.42, 0.68]} pos={[0, 1.21, 0]} color="#5C4636" />
        <Box size={[2.10, 2.28, 0.60]} pos={[0, 1.21, 0.05]} color="#3E2F24" />
        <Box size={[2.10, 0.045, 0.58]} pos={[0, 1.84, 0.05]} color="#5C4636" />
        <Box size={[2.10, 0.045, 0.58]} pos={[0, 0.48, 0.05]} color="#5C4636" />
        <Cyl r={0.018} h={2.04} pos={[0, 1.72, 0.08]} rot={[0, 0, Math.PI / 2]} color="#9BA4B0" />

        {Array.from({ length: 24 }).map((_, gIdx) => {
          const gx = -0.96 + gIdx * 0.083;
          const gh = 0.72 + ((gIdx * 5) % 4) * 0.11;
          const tilt = ((gIdx % 3) - 1) * 0.05;
          return (
            <group key={`garment-${gIdx}`} position={[gx, 1.70, 0.08]} rotation={[0, 0, tilt]}>
              <Cyl r={0.006} h={0.09} pos={[0, 0.03, 0]} color="#B6BEC8" />
              <Box
                size={[0.064, gh, 0.42]}
                pos={[0, -gh / 2 - 0.02, 0.02]}
                color={garmentPalette[gIdx % garmentPalette.length]}
              />
            </group>
          );
        })}

        {[-0.68, -0.18, 0.32, 0.78].map((sx, sIdx) => (
          <group key={`cubby-pile-${sIdx}`} position={[sx, 1.88, 0.08]}>
            {[0, 1, 2, 3].map((pIdx) => (
              <Box
                key={`fold-${sIdx}-${pIdx}`}
                size={[0.38, 0.075, 0.42]}
                pos={[((pIdx % 2) - 0.5) * 0.02, pIdx * 0.078 + 0.04, 0]}
                color={garmentPalette[(sIdx * 3 + pIdx) % garmentPalette.length]}
              />
            ))}
          </group>
        ))}

        {Array.from({ length: 6 }).map((_, shIdx) => (
          <Box
            key={`shoe-pair-${shIdx}`}
            size={[0.26, 0.11, 0.32]}
            pos={[-0.78 + shIdx * 0.31, 0.18, 0.10]}
            color={shIdx % 2 === 0 ? "#4D3B2F" : "#666C76"}
          />
        ))}

        <group position={[-1.12, 0, 0.34]} rotation={[0, -2.05, 0]}>
          <Box size={[1.06, 2.34, 0.045]} pos={[0.53, 1.21, 0]} color="#68503E" />
          <Cyl r={0.016} h={0.22} pos={[0.94, 1.18, 0.04]} color="#B89E6E" />
        </group>
        <group position={[1.12, 0, 0.34]} rotation={[0, 1.96, 0]}>
          <Box size={[1.06, 2.34, 0.045]} pos={[-0.53, 1.21, 0]} color="#68503E" />
          <Cyl r={0.016} h={0.22} pos={[-0.94, 1.18, 0.04]} color="#B89E6E" />
        </group>

        <Box size={[0.56, 0.30, 0.46]} pos={[-0.58, 2.57, 0.02]} color="#B8A488" />
        <Box size={[0.52, 0.26, 0.44]} pos={[0.42, 2.55, 0.04]} rot={[0, 0.10, 0]} color="#6B7D90" />
      </group>

      <group position={[1.56, 0, -1.78]} rotation={[0, -0.44, 0]}>
        <Box size={[0.72, 1.76, 0.06]} pos={[0, 0.94, 0]} rot={[-0.10, 0, 0]} color="#5A4535" />
        <mesh position={[0, 0.94, 0.035]} rotation={[-0.10, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.60, 1.62]} />
          <meshBasicMaterial color="#7C8A9C" transparent opacity={0.54} />
        </mesh>
        <Box size={[0.05, 0.96, 0.05]} pos={[0, 0.48, -0.26]} rot={[0.32, 0, 0]} color="#483629" />
      </group>

      <group position={[-1.58, 0, -0.82]} rotation={[0, 0.42, 0]}>
        <Box size={[0.46, 0.05, 0.46]} pos={[0, 0.44, 0]} color="#5A4534" />
        <Box size={[0.44, 0.48, 0.05]} pos={[0, 0.70, -0.20]} color="#5A4534" />
        {[
          [-0.19, -0.19],
          [0.19, -0.19],
          [-0.19, 0.19],
          [0.19, 0.19],
        ].map(([lx, lz], idx) => (
          <Box key={`pile-chair-leg-${idx}`} size={[0.05, 0.44, 0.05]} pos={[lx, 0.22, lz]} color="#463528" />
        ))}
        {[0, 1, 2, 3, 4].map((pIdx) => (
          <Box
            key={`discard-shirt-${pIdx}`}
            size={[0.48, 0.07, 0.42]}
            pos={[((pIdx % 3) - 1) * 0.04, 0.50 + pIdx * 0.065, 0.02]}
            rot={[0.06, (pIdx - 2) * 0.16, ((pIdx % 2) - 0.5) * 0.08]}
            color={garmentPalette[(pIdx * 2 + 1) % garmentPalette.length]}
          />
        ))}
      </group>

      <group position={[0.42, 0, -0.82]}>
        <Cyl r={0.22} r2={0.23} h={0.06} pos={[0, 0.45, 0]} color="#6E5542" />
        {[
          [-0.13, -0.13],
          [0.13, -0.13],
          [-0.13, 0.13],
          [0.13, 0.13],
        ].map(([lx, lz], idx) => (
          <Cyl key={`stool-leg-${idx}`} r={0.026} h={0.44} pos={[lx, 0.22, lz]} color="#4F3C2E" />
        ))}
      </group>

      <group position={[0.88, 2.68, -3.14]}>
        <Cyl r={0.23} h={0.06} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#4B3B2F" />
        <mesh position={[0, 0, 0.034]} layers={LAYER_FX}>
          <circleGeometry args={[0.19, 20]} />
          <meshBasicMaterial color="#E0D8C8" />
        </mesh>
        <Box size={[0.018, 0.11, 0.01]} pos={[-0.04, -0.02, 0.04]} rot={[0, 0, 1.95]} color="#26221E" shadow={false} />
        <Box size={[0.012, 0.15, 0.01]} pos={[0, 0.03, 0.044]} rot={[0, 0, -clockHand]} color="#8E4A3E" shadow={false} />
      </group>

      <pointLight position={[0.45, 2.45, -0.45]} color="#EAD6B8" intensity={1.28} distance={5.8} decay={2} />
    </group>
  );
};
