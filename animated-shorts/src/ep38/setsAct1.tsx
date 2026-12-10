// EP38 Act I — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture-Body Clipping)
// Topic: "Ranh giới mong manh giữa ‘bao dung’ và ‘tự phản bội bản thân’"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="patched-coat" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  lonelyNightRoomLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const midnightSewingDraftLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1E2433",
  fogNear: 5.8,
  fogFar: 23,
  sun: { pos: [-2.8, 4.6, 2.4], color: "#9CB4D6", intensity: 0.86, shadow: 12 },
  hemi: { sky: "#5C6D8A", ground: "#282320", intensity: 0.56 },
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.42,
};

export const leakingPorcelainKitchenLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#262328",
  fogNear: 5.6,
  fogFar: 22,
  sun: { pos: [2.2, 4.5, 2.5], color: "#EBC086", intensity: 1.12, shadow: 11 },
  hemi: { sky: "#827874", ground: "#2D2521", intensity: 0.60 },
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.42,
};

export const rainyBusShelterBouquetLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1B2332",
  fogNear: 6.4,
  fogFar: 27,
  sun: { pos: [-3.4, 5.4, 2.6], color: "#9BB3D4", intensity: 0.88, shadow: 14 },
  hemi: { sky: "#546682", ground: "#1F232C", intensity: 0.56 },
  exposure: 0.92,
  bloom: 0.56,
  aperture: 0.38,
};

export const bruisedApartmentCorridorLook: Look = {
  ...mutedOfficeLook,
  fog: "#222834",
  fogNear: 5.4,
  fogFar: 22,
  sun: { pos: [1.4, 4.4, 2.8], color: "#C6D2E4", intensity: 0.94, shadow: 12 },
  hemi: { sky: "#68758A", ground: "#2A2624", intensity: 0.56 },
  exposure: 0.93,
  bloom: 0.48,
  aperture: 0.40,
};

export const lateNightBathroomMirrorLook: Look = {
  ...mutedOfficeLook,
  fog: "#202731",
  fogNear: 5.0,
  fogFar: 20,
  sun: { pos: [-1.8, 4.2, 2.4], color: "#BFD4EA", intensity: 0.96, shadow: 10 },
  hemi: { sky: "#687C92", ground: "#282A30", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.46,
  aperture: 0.44,
};

export const SewingDeskFifthStitchDraftSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const curtainBillow = Math.sin(time * 2.15) * 0.08 + Math.cos(time * 3.4) * 0.03;
  const threadSway = Math.sin(time * 2.8) * 0.05;
  const lampPulse = 0.94 + 0.06 * Math.sin(time * 5.2);

  return (
    <group>
      <Box size={[8.6, 0.14, 7.2]} pos={[0, -0.07, -1.2]} color="#47372C" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`plank-${idx}`}
          size={[0.022, 0.008, 6.9]}
          pos={[-3.85 + idx * 0.7, 0.004, -1.2]}
          color="#35281F"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.2, 0.18]} pos={[0, 2.05, -3.55]} color="#4D5360" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.75, 2.05, -1.2]} color="#444A56" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.85, 2.05, -1.2]} color="#414753" />
      <RoomTrim w={8.2} d={6.8} h={4.05} backZ={-3.55} leftX={-3.75} color="#342820" />
      <WallACUnit pos={[-2.25, 3.28, -3.40]} />

      <group position={[0.42, 2.12, -3.38]}>
        <mesh position={[0, 0, -0.06]} layers={LAYER_FX}>
          <planeGeometry args={[2.56, 1.98]} />
          <meshBasicMaterial color="#1F2E48" />
        </mesh>
        <mesh position={[-0.68, 0.56, -0.05]} layers={LAYER_FX}>
          <circleGeometry args={[0.16, 18]} />
          <meshBasicMaterial color="#DCE6F7" />
        </mesh>
        {[-0.86, -0.34, 0.22, 0.78].map((tx, tIdx) => (
          <group key={`ntower-${tIdx}`} position={[tx, -0.36 + (tIdx % 2) * 0.12, -0.04]}>
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[0.42, 1.15 + (tIdx % 3) * 0.22]} />
              <meshBasicMaterial color="#2A3A56" />
            </mesh>
            <mesh position={[-0.07, 0.16, 0.004]} layers={LAYER_FX}>
              <planeGeometry args={[0.07, 0.09]} />
              <meshBasicMaterial color="#F2CA78" />
            </mesh>
          </group>
        ))}
        <Box size={[2.74, 0.10, 0.16]} pos={[0, 1.02, 0.04]} color="#5C4A3C" />
        <Box size={[2.84, 0.10, 0.24]} pos={[0, -1.02, 0.08]} color="#685343" />
        <Box size={[0.10, 2.12, 0.16]} pos={[-1.32, 0, 0.04]} color="#5C4A3C" />
        <Box size={[0.10, 2.12, 0.16]} pos={[1.32, 0, 0.04]} color="#5C4A3C" />
        <group position={[-0.58, 0, 0.06]}>
          <Box size={[1.18, 1.92, 0.06]} pos={[0, 0, 0]} color="#6C7380" />
        </group>
        <group position={[0.24, 0, 0.08]} rotation={[0, -0.46, 0]}>
          <Box size={[1.08, 1.92, 0.06]} pos={[0.54, 0, 0]} color="#757D8C" />
          <Cyl r={0.018} h={0.11} pos={[0.98, -0.06, 0.05]} color="#9E8A66" />
        </group>
        <Cyl r={0.022} h={3.35} pos={[0, 1.18, 0.16]} rot={[0, 0, Math.PI / 2]} color="#2F2B28" />
        {[-1, 1].map((side) => (
          <group
            key={`curt-${side}`}
            position={[side * 1.36 + (side === 1 ? curtainBillow * 0.6 : 0.02), -0.14, 0.18 + (side === 1 ? Math.abs(curtainBillow) : 0)]}
            rotation={[side === 1 ? curtainBillow * 1.4 : 0.03, 0, side === 1 ? -curtainBillow * 1.1 : 0]}
          >
            {[0, 1, 2, 3].map((pleat) => (
              <Box
                key={`pleat-${side}-${pleat}`}
                size={[0.14, 2.48, 0.09]}
                pos={[(pleat - 1.5) * 0.12, 0, (pleat % 2) * 0.03]}
                color={pleat % 2 === 0 ? "#69758C" : "#586378"}
              />
            ))}
          </group>
        ))}
        {[0, 1, 2].map((wIdx) => {
          const drift = ((time * 0.72 + wIdx * 0.33) % 1);
          return (
            <mesh
              key={`draft-${wIdx}`}
              position={[0.58 - drift * 0.86, -0.15 - drift * 0.42 + wIdx * 0.18, 0.24 + drift * 1.25]}
              rotation={[0.25, -0.35, -0.18]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.62, 0.018]} />
              <meshBasicMaterial color="#B8D2F0" transparent opacity={(1 - drift) * 0.26} />
            </mesh>
          );
        })}
      </group>

      <LivedInBed pos={[-2.18, 0, -2.32]} rotY={Math.PI / 2} seed={3801} />
      <WardrobeCabinet pos={[2.78, 0, -2.62]} rotY={-0.18} seed={3802} />
      <StuffedBookshelf pos={[-3.18, 0, -0.65]} rotY={Math.PI / 2} w={1.18} h={2.06} />

      <group position={[1.76, 0, -2.15]}>
        <Cyl r={0.22} h={0.04} pos={[0, 0.02, 0]} color="#382C22" />
        <Cyl r={0.028} h={0.86} pos={[0, 0.45, 0]} color="#3F3329" />
        <Cyl r={0.19} r2={0.15} h={0.68} pos={[0, 1.16, 0]} color="#BEB29E" />
        <Box size={[0.42, 0.14, 0.22]} pos={[0, 1.48, 0]} color="#B6AA96" />
        <Cyl r={0.09} h={0.09} pos={[0, 1.58, 0]} color="#3F3329" />
      </group>

      <Box size={[2.25, 0.016, 1.52]} pos={[0.18, 0.008, -1.05]} color="#5C4D46" shadow={false} />

      <group position={[0.18, 0, -0.92]}>
        <Box size={[1.52, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#6A4F3B" />
        {[
          [-0.68, -0.27],
          [0.68, -0.27],
          [-0.68, 0.27],
          [0.68, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`sleg-${idx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#4E392A" />
        ))}
        <Box size={[0.05, 0.05, 0.54]} pos={[-0.68, 0.18, 0]} color="#463325" />
        <Box size={[0.05, 0.05, 0.54]} pos={[0.68, 0.18, 0]} color="#463325" />

        <group position={[0, 0, -0.47]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#584130" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, -0.18]} color="#453224" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, -0.18]} color="#453224" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, 0.18]} color="#453224" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, 0.18]} color="#453224" />
          <Box size={[0.44, 0.44, 0.045]} pos={[0, 0.69, -0.20]} color="#584130" />
        </group>

        <group position={[-0.04, 0.772, 0.05]} rotation={[0, 0.06, 0]}>
          <Box size={[0.64, 0.032, 0.42]} pos={[0, 0.016, 0]} color="#4B5668" />
          <Box size={[0.24, 0.036, 0.16]} pos={[-0.24, 0.022, -0.10]} rot={[0, 0.22, 0]} color="#414B5C" />
          <Box size={[0.24, 0.036, 0.16]} pos={[0.24, 0.022, -0.10]} rot={[0, -0.18, 0]} color="#414B5C" />
          <Box size={[0.022, 0.040, 0.34]} pos={[0.02, 0.022, 0.02]} rot={[0, 0.14, 0]} color="#252A34" />
          {[-0.11, -0.05, 0.01, 0.07, 0.13].map((sz, sIdx) => (
            <Box
              key={`stitch-${sIdx}`}
              size={[0.095, 0.008, 0.012]}
              pos={[0.02 + (sIdx % 2) * 0.01, 0.042, sz]}
              rot={[0, (sIdx - 2) * 0.12, 0]}
              color={sIdx === 4 ? "#D89E6C" : "#B8AEA0"}
              shadow={false}
            />
          ))}
        </group>

        <group position={[0.46, 0.77, 0.08]} rotation={[0, -0.24, 0]}>
          <Box size={[0.24, 0.08, 0.18]} pos={[0, 0.04, 0]} color="#6E8294" />
          <Box size={[0.24, 0.018, 0.18]} pos={[0, 0.14, -0.12]} rot={[-1.05, 0, 0]} color="#7D92A4" />
          <Cyl r={0.036} h={0.05} pos={[-0.05, 0.07, 0.02]} color="#C46B54" />
          <Cyl r={0.024} h={0.065} pos={[0.05, 0.07, -0.02]} color="#D8C298" />
          <Cyl r={0.024} h={0.065} pos={[0.02, 0.07, 0.04]} color="#5C7088" />
        </group>

        <Cyl r={0.052} h={0.06} pos={[0.32, 0.80, -0.16]} color="#A8584C" />
        <Box size={[0.008, 0.09, 0.008]} pos={[0.31, 0.85, -0.16]} rot={[0.2, 0, 0.28 + threadSway]} color="#DCE2EC" shadow={false} />
        <Box size={[0.008, 0.08, 0.008]} pos={[0.33, 0.84, -0.15]} rot={[-0.18, 0, -0.24]} color="#DCE2EC" shadow={false} />

        <group position={[-0.44, 0.775, 0.14]} rotation={[0, 0.42, 0]}>
          <Box size={[0.18, 0.012, 0.022]} pos={[0, 0, 0.01]} rot={[0, 0.14, 0]} color="#8C94A0" />
          <Box size={[0.18, 0.012, 0.022]} pos={[0, 0.004, -0.01]} rot={[0, -0.14, 0]} color="#7B8390" />
          <Cyl r={0.024} h={0.012} pos={[-0.10, 0.004, 0.026]} color="#5C636E" />
          <Cyl r={0.024} h={0.012} pos={[-0.10, 0.004, -0.026]} color="#5C636E" />
        </group>

        <Cyl r={0.052} h={0.11} pos={[-0.56, 0.82, -0.12]} color="#DDD4C4" />
        <Cyl r={0.044} h={0.012} pos={[-0.56, 0.87, -0.12]} color="#5E4634" />

        <group position={[0.60, 0.77, -0.18]}>
          <Cyl r={0.085} h={0.03} pos={[0, 0.015, 0]} color="#3B3530" />
          <Cyl r={0.014} h={0.38} pos={[0.02, 0.20, 0]} rot={[0, 0, 0.24]} color="#453E38" />
          <Cyl r={0.012} h={0.34} pos={[-0.10, 0.46, 0.06]} rot={[0.18, 0, 0.82]} color="#453E38" />
          <Cyl r={0.09} r2={0.14} h={0.15} pos={[-0.24, 0.52, 0.10]} rot={[0.24, 0, 0.42]} color="#B68B56" />
          <mesh position={[-0.26, 0.45, 0.12]} layers={LAYER_FX}>
            <circleGeometry args={[0.065, 14]} />
            <meshBasicMaterial color="#FFE3A8" transparent opacity={0.86 * lampPulse} />
          </mesh>
          <pointLight position={[-0.30, 0.44, 0.16]} color="#FFD392" intensity={1.58 * lampPulse} distance={4.8} decay={2} />
        </group>

        <Cyl r={0.14} r2={0.11} h={0.30} pos={[0.56, 0.15, 0.04]} color="#5A534A" />
        {[-0.04, 0.03, 0.01].map((ox, oIdx) => (
          <Box
            key={`scrap-${oIdx}`}
            size={[0.07, 0.04, 0.06]}
            pos={[0.56 + ox, 0.31 + oIdx * 0.015, 0.04 + (oIdx - 1) * 0.03]}
            rot={[0.2, oIdx * 0.5, 0.15]}
            color={oIdx === 1 ? "#B8A896" : "#4E596B"}
          />
        ))}
      </group>

      <group position={[-2.06, 0, 1.62]}>
        <Cyl r={0.22} h={0.05} pos={[0, 0.025, 0]} color="#2A231E" />
        <Cyl r={0.032} h={1.88} pos={[0, 0.96, 0]} color="#352C25" />
        <Box size={[0.38, 0.035, 0.035]} pos={[0, 1.78, 0]} color="#3F342C" />
        <Box size={[0.30, 0.84, 0.16]} pos={[0.12, 1.28, 0.04]} rot={[0, 0, -0.06]} color="#2E3644" />
      </group>
      <group position={[2.24, 0, 1.68]}>
        <Box size={[0.56, 1.38, 0.38]} pos={[0, 0.69, 0]} color="#2C241E" />
        <Box size={[0.24, 0.28, 0.22]} pos={[-0.08, 1.52, 0]} color="#3D4654" />
      </group>
    </group>
  );
};

export const PorcelainCupCrackedLeakKitchenTableSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const puddleRadius = 0.16 + u * 0.11;
  const dripCycle = (time * 0.85) % 1;

  return (
    <group>
      <Box size={[8.2, 0.14, 6.8]} pos={[0, -0.07, -1.1]} color="#493A30" />
      {Array.from({ length: 10 }).map((_, tx) => (
        <Box
          key={`kfloor-${tx}`}
          size={[0.02, 0.008, 6.5]}
          pos={[-3.6 + tx * 0.8, 0.004, -1.1]}
          color="#362A22"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 4.1, 0.18]} pos={[0, 2.02, -3.38]} color="#625950" />
      <Box size={[0.18, 4.1, 6.8]} pos={[-3.52, 2.02, -1.1]} color="#564E46" />
      <Box size={[0.18, 4.1, 6.8]} pos={[3.58, 2.02, -1.1]} color="#524A42" />
      <RoomTrim w={7.8} d={6.5} h={4.0} backZ={-3.38} leftX={-3.52} color="#3B2E24" />

      <group position={[-0.38, 0, -2.84]}>
        <Box size={[4.75, 0.90, 0.72]} pos={[0, 0.45, 0]} color="#4C3C30" />
        <Box size={[4.86, 0.06, 0.78]} pos={[0, 0.93, 0.02]} color="#B6AEA0" />
        {[-1.76, -0.88, 0, 0.88, 1.76].map((dx, dIdx) => (
          <group key={`cabdoor-${dIdx}`} position={[dx, 0.45, 0.37]}>
            <Box size={[0.82, 0.74, 0.03]} pos={[0, 0, 0]} color="#594638" />
            <Cyl r={0.016} h={0.11} pos={[0.28, 0.16, 0.03]} color="#9E8660" />
          </group>
        ))}
        <Box size={[4.75, 0.84, 0.04]} pos={[0, 1.38, -0.34]} color="#7A756B" />
        {Array.from({ length: 15 }).map((_, bIdx) => (
          <Box
            key={`tileline-${bIdx}`}
            size={[0.015, 0.82, 0.045]}
            pos={[-2.24 + bIdx * 0.32, 1.38, -0.335]}
            color="#5F5A51"
            shadow={false}
          />
        ))}
        <Box size={[0.78, 0.04, 0.50]} pos={[-1.12, 0.98, 0.02]} color="#25282E" />
        <Cyl r={0.14} r2={0.17} h={0.20} pos={[-1.12, 1.10, 0.02]} color="#888F98" />
        <Cyl r={0.04} h={0.04} pos={[-1.12, 1.22, 0.02]} color="#353940" />

        <group position={[0.42, 0.96, -0.04]}>
          <Box size={[0.84, 0.03, 0.38]} pos={[0, 0.02, 0]} color="#686E76" />
          <Box size={[0.82, 0.025, 0.34]} pos={[0, 0.28, 0]} color="#787F88" />
          {[-0.28, -0.16, -0.04, 0.08, 0.20].map((px, pIdx) => (
            <Cyl
              key={`kplate-${pIdx}`}
              r={0.11}
              h={0.02}
              pos={[px, 0.38, 0]}
              rot={[0, 0, Math.PI / 2 - 0.10]}
              color="#DFD8CA"
            />
          ))}
        </group>

        {[1.25, 1.44, 1.63].map((jx, jIdx) => (
          <group key={`sjar-${jIdx}`} position={[jx, 1.04, -0.14]}>
            <Cyl r={0.048} h={0.14} pos={[0, 0, 0]} color={jIdx === 0 ? "#B86D52" : "#C8BFA8"} />
            <Cyl r={0.050} h={0.028} pos={[0, 0.08, 0]} color="#3E332A" />
          </group>
        ))}
        <Box size={[2.35, 0.76, 0.38]} pos={[0.76, 2.30, -0.16]} color="#554335" />
      </group>

      <group position={[2.62, 0, -2.32]}>
        <Box size={[0.88, 1.96, 0.78]} pos={[0, 0.98, 0]} color="#858B94" />
        <Box size={[0.89, 0.024, 0.79]} pos={[0, 1.28, 0]} color="#5B616A" />
        <Cyl r={0.016} h={0.46} pos={[-0.36, 1.56, 0.41]} color="#5B616A" />
        <Cyl r={0.016} h={0.52} pos={[-0.36, 0.86, 0.41]} color="#5B616A" />
        <Box size={[0.16, 0.13, 0.01]} pos={[-0.08, 1.56, 0.395]} rot={[0, 0, 0.07]} color="#DFCA98" shadow={false} />
        <Box size={[0.13, 0.15, 0.01]} pos={[0.16, 1.48, 0.395]} rot={[0, 0, -0.09]} color="#9FB5C6" shadow={false} />
      </group>

      <group position={[-0.22, 0, -0.82]}>
        <Box size={[1.18, 0.055, 0.72]} pos={[0, 0.74, 0]} color="#6E533E" />
        {[
          [-0.51, -0.29],
          [0.51, -0.29],
          [-0.51, 0.29],
          [0.51, 0.29],
        ].map(([lx, lz], idx) => (
          <Box key={`ktleg-${idx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#503B2B" />
        ))}

        <group position={[0.76, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4533" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, -0.18]} color="#473527" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, -0.18]} color="#473527" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, 0.18]} color="#473527" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, 0.18]} color="#473527" />
          <Box size={[0.44, 0.45, 0.045]} pos={[0, 0.70, -0.20]} color="#5C4533" />
        </group>

        <group position={[-0.78, 0, 0.04]} rotation={[0, 0.22, 0]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#5C4533" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, -0.18]} color="#473527" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, -0.18]} color="#473527" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.18, 0.225, 0.18]} color="#473527" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.18, 0.225, 0.18]} color="#473527" />
          <Box size={[0.44, 0.45, 0.045]} pos={[0, 0.70, -0.20]} color="#5C4533" />
        </group>

        <group position={[0.06, 0.77, 0.04]}>
          <Cyl r={0.072} r2={0.058} h={0.14} pos={[0, 0.07, 0]} color="#EAE3D5" />
          <Box size={[0.010, 0.13, 0.014]} pos={[0.01, 0.07, 0.062]} rot={[0, 0, 0.16]} color="#8C5A3C" shadow={false} />
          <Box size={[0.010, 0.09, 0.014]} pos={[-0.02, 0.05, 0.060]} rot={[0, 0, -0.24]} color="#8C5A3C" shadow={false} />
          <Box size={[0.036, 0.016, 0.014]} pos={[0.005, 0.08, 0.064]} rot={[0, 0, -0.08]} color="#C8B68E" shadow={false} />
          <Box size={[0.036, 0.016, 0.014]} pos={[-0.01, 0.045, 0.062]} rot={[0, 0, 0.12]} color="#C8B68E" shadow={false} />
          <mesh position={[0.02, 0.003, 0.03]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[puddleRadius, 22]} />
            <meshBasicMaterial color="#5E3E28" transparent opacity={0.62} />
          </mesh>
        </group>

        <mesh position={[0.14, 0.72 - dripCycle * 0.68, 0.365]} layers={LAYER_FX}>
          <circleGeometry args={[0.014, 10]} />
          <meshBasicMaterial color="#7C563B" transparent opacity={0.82 * (1 - dripCycle * 0.5)} />
        </mesh>

        <Cyl r={0.044} h={0.11} pos={[-0.28, 0.825, -0.14]} rot={[0, 0, Math.PI / 2]} color="#C4B28E" />
        <Cyl r={0.11} r2={0.13} h={0.16} pos={[-0.32, 0.85, 0.12]} color="#8A949E" />
        <Box size={[0.24, 0.022, 0.18]} pos={[0.32, 0.78, 0.18]} rot={[0, 0.18, 0]} color="#8D8478" />

        <Cyl r={0.012} h={1.18} pos={[0, 2.42, 0]} color="#2E2924" />
        <Cyl r={0.24} h={0.16} pos={[0, 1.76, 0]} color="#B68B56" />
        <mesh position={[0, 1.67, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.19, 18]} />
          <meshBasicMaterial color="#FFE2AA" />
        </mesh>
        <pointLight position={[0.12, 1.56, 0.16]} color="#FFD496" intensity={1.58} distance={5.4} decay={2} />
      </group>

      <group position={[-1.96, 0, 1.62]}>
        <Box size={[0.86, 0.94, 0.54]} pos={[0, 0.47, 0]} color="#312720" />
        <Cyl r={0.12} h={0.26} pos={[0.14, 1.07, 0.04]} color="#424A54" />
      </group>
    </group>
  );
};

export const RainyBusShelterLateApologyBouquetSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const carStreakA = -11.0 + ((time * 5.2 + u * 3.0) % 22.0);
  const carStreakB = 11.0 - ((time * 4.4 + 6.5) % 22.0);
  const ripplePulse = 0.22 + 0.08 * Math.sin(time * 3.4);

  return (
    <group>
      <mesh position={[0, 6.2, -14.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#182233" />
      </mesh>

      <Box size={[20.0, 0.22, 5.4]} pos={[0, -0.18, 2.15]} color="#232832" />
      <Box size={[20.0, 0.24, 4.8]} pos={[0, -0.06, -1.65]} color="#393E48" />
      <Box size={[20.0, 0.18, 0.20]} pos={[0, -0.02, 0.62]} color="#505662" />

      {Array.from({ length: 8 }).map((_, dIdx) => (
        <Box
          key={`rdash-${dIdx}`}
          size={[1.15, 0.012, 0.14]}
          pos={[-8.4 + dIdx * 2.4, -0.064, 2.35]}
          color="#7C7A6E"
          shadow={false}
        />
      ))}

      {[-1.65, 0.85, 2.65].map((px, pIdx) => (
        <mesh
          key={`bpuddle-${pIdx}`}
          position={[px, 0.064, -0.12 + (pIdx % 2) * 0.34]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[1.45, 0.65, 1]}
          layers={LAYER_FX}
        >
          <circleGeometry args={[0.58, 20]} />
          <meshBasicMaterial color="#8BA8CC" transparent opacity={ripplePulse} />
        </mesh>
      ))}

      <UrbanApartmentFacade pos={[-0.6, 3.8, -5.25]} width={13.6} floors={3} cols={4} seed={3804} isNight />
      <PainterlyTree pos={[-5.35, 0.06, -2.85]} scale={1.28} seed={3841} mood="rainy" time={time} />
      <PainterlyTree pos={[5.45, 0.06, -2.75]} scale={1.24} seed={3842} mood="night" time={time} />
      <OverheadWires spanX={16.0} y={4.42} zPositions={[-2.9, -4.1]} sag={0.24} />

      <group position={[0.18, 0.06, -0.92]}>
        {[-1.52, 1.52].map((px, pIdx) => (
          <group key={`spost-${pIdx}`} position={[px, 0, -0.26]}>
            <Cyl r={0.055} h={2.58} pos={[0, 1.29, 0]} color="#2B323E" />
            <Box size={[0.08, 0.08, 1.18]} pos={[0, 2.54, 0.44]} color="#343C4A" />
          </group>
        ))}
        <Box size={[3.42, 0.10, 1.42]} pos={[0, 2.62, 0.18]} rot={[0.08, 0, 0]} color="#2F3744" />
        <mesh position={[0, 2.54, 0.18]} rotation={[Math.PI / 2 + 0.08, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.65, 0.24]} />
          <meshBasicMaterial color="#DCE8FA" transparent opacity={0.68} />
        </mesh>

        <Box size={[3.04, 2.18, 0.05]} pos={[0, 1.24, -0.28]} color="#344254" />
        <Box size={[0.06, 2.18, 0.96]} pos={[-1.52, 1.24, 0.20]} color="#2D3644" />
        <Box size={[0.74, 1.54, 0.12]} pos={[-1.12, 1.28, -0.22]} color="#252C38" />
        <mesh position={[-1.12, 1.28, -0.15]} layers={LAYER_FX}>
          <planeGeometry args={[0.58, 1.36]} />
          <meshBasicMaterial color="#9BB2CC" transparent opacity={0.34} />
        </mesh>

        <group position={[0.14, 0, 0.08]}>
          {[-0.86, 0.86].map((lx, lIdx) => (
            <Box key={`sbleg-${lIdx}`} size={[0.08, 0.42, 0.44]} pos={[lx, 0.21, 0]} color="#262C36" />
          ))}
          {[-0.12, 0.0, 0.12].map((sz, sIdx) => (
            <Box key={`sbslat-${sIdx}`} size={[1.96, 0.042, 0.095]} pos={[0, 0.44, sz]} color="#5C4838" />
          ))}

          <group position={[-0.54, 0.48, 0.04]} rotation={[0.12, 0.34, 0.18]}>
            <Cyl r={0.07} r2={0.14} h={0.36} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0.48]} color="#A6957E" />
            {[-0.05, 0.02, 0.06].map((fx, fIdx) => (
              <Cyl
                key={`petal-${fIdx}`}
                r={0.042}
                h={0.05}
                pos={[-0.14 + fx * 0.4, 0.02 + fIdx * 0.01, 0.12 + fx]}
                color={fIdx === 1 ? "#B85C52" : "#C87A6E"}
              />
            ))}
          </group>

          <Box size={[0.15, 0.016, 0.08]} pos={[0.52, 0.47, 0.05]} rot={[0, -0.22, 0]} color="#1E242E" />
        </group>

        <Cyl r={0.18} h={0.58} pos={[1.92, 0.29, -0.06]} color="#3F4754" />
        <Cyl r={0.04} h={2.75} pos={[2.28, 1.38, 0.12]} color="#353D4A" />
        <Cyl r={0.22} h={0.06} pos={[2.28, 2.56, 0.12]} rot={[Math.PI / 2, 0, 0]} color="#4E6882" />
      </group>

      <StreetLampProp pos={[-2.95, 0.06, -0.35]} height={4.15} lit />
      <pointLight position={[0.32, 2.35, -0.45]} color="#C8DCFA" intensity={1.38} distance={6.2} decay={2} />

      <mesh position={[carStreakA, 0.38, 2.65]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 0.09]} />
        <meshBasicMaterial color="#E05A4A" transparent opacity={0.48} />
      </mesh>
      <mesh position={[carStreakB, 0.42, 1.78]} layers={LAYER_FX}>
        <planeGeometry args={[1.85, 0.10]} />
        <meshBasicMaterial color="#FFE2A4" transparent opacity={0.44} />
      </mesh>

      <ProceduralNPC lane={[[-14.0, 0.06, -2.05], [14.0, 0.06, -2.05]]} speed={0.76} time={time + 3.2} seed={3845} isBlank />
    </group>
  );
};

export const HallwayBandagedDoorwayDraftCorridorSet: React.FC<{ time: number }> = ({ time }) => {
  const sensorFlicker = 0.76 + (Math.sin(time * 11.4) > 0.82 ? -0.24 : 0.08 * Math.cos(time * 3.8));

  return (
    <group>
      <Box size={[5.8, 0.16, 9.6]} pos={[0, -0.08, -2.2]} color="#3D4047" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`cor-tile-${idx}`}
          size={[5.4, 0.008, 0.022]}
          pos={[0, 0.004, 1.6 - idx * 0.72]}
          color="#2D3036"
          shadow={false}
        />
      ))}
      <Box size={[5.8, 0.16, 9.6]} pos={[0, 3.76, -2.2]} color="#343840" />
      <Box size={[0.20, 3.88, 9.6]} pos={[-2.18, 1.86, -2.2]} color="#53565E" />
      <Box size={[0.20, 3.88, 9.6]} pos={[2.18, 1.86, -2.2]} color="#4E5159" />
      <Box size={[5.8, 3.88, 0.22]} pos={[0, 1.86, -6.75]} color="#3B404B" />

      <Box size={[0.05, 0.14, 9.4]} pos={[-2.06, 0.07, -2.2]} color="#382E28" shadow={false} />
      <Box size={[0.05, 0.14, 9.4]} pos={[2.06, 0.07, -2.2]} color="#382E28" shadow={false} />

      <group position={[0, 2.15, -6.58]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.65, 1.85]} />
          <meshBasicMaterial color="#24354F" />
        </mesh>
        {[-0.48, 0, 0.48].map((bx, bIdx) => (
          <Box key={`cbar-${bIdx}`} size={[0.04, 1.85, 0.04]} pos={[bx, 0, 0.04]} color="#2A2F38" />
        ))}
        <Box size={[1.76, 0.10, 0.18]} pos={[0, -0.94, 0.06]} color="#4D4842" />
      </group>

      <group position={[-2.04, 0, -1.35]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.28, 2.56, 0.10]} pos={[0, 1.28, 0]} color="#543F31" />
        <Box size={[1.40, 0.10, 0.14]} pos={[0, 2.58, 0.02]} color="#423125" />
        <Cyl r={0.03} h={0.10} pos={[0.46, 1.12, 0.07]} rot={[Math.PI / 2, 0, 0]} color="#9E875E" />
        <Box size={[0.26, 0.22, 0.02]} pos={[-0.08, 1.54, 0.055]} rot={[0, 0, 0.12]} color="#38291F" />
        <Box size={[0.42, 0.34, 0.035]} pos={[0.02, 1.58, 0.075]} rot={[0, 0, -0.14]} color="#7D6B58" />
        <mesh position={[0.02, 1.58, 0.096]} rotation={[0, 0, -0.14]} layers={LAYER_FX}>
          <planeGeometry args={[0.32, 0.24]} />
          <meshBasicMaterial color="#BEB4A2" />
        </mesh>

        <Box size={[0.74, 0.018, 0.46]} pos={[0, 0.01, 0.34]} color="#5A534C" />
        {[-0.12, 0.08].map((sx, sIdx) => (
          <Box
            key={`slipper-${sIdx}`}
            size={[0.11, 0.05, 0.26]}
            pos={[sx, 0.035, 0.34]}
            rot={[0, sIdx === 0 ? 0.05 : -0.04, 0]}
            color="#6E7D8C"
          />
        ))}
      </group>

      {[-4.15, -2.65].map((dz, dIdx) => (
        <group key={`ndoor-${dIdx}`} position={[2.04, 0, dz]} rotation={[0, -Math.PI / 2, 0]}>
          <Box size={[1.18, 2.48, 0.08]} pos={[0, 1.24, 0]} color="#46372C" />
          <Cyl r={0.026} h={0.09} pos={[-0.42, 1.10, 0.06]} rot={[Math.PI / 2, 0, 0]} color="#8C7856" />
        </group>
      ))}

      <group position={[1.98, 1.48, -0.82]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.96, 0.72, 0.18]} pos={[0, 0, 0]} color="#5C6470" />
        {[0, 1, 2].map((rIdx) =>
          [0, 1].map((cIdx) => (
            <Box
              key={`mbox-${rIdx}-${cIdx}`}
              size={[0.26, 0.28, 0.03]}
              pos={[-0.30 + rIdx * 0.30, 0.16 - cIdx * 0.32, 0.095]}
              color="#6C7582"
            />
          ))
        )}
      </group>

      <Cyl r={0.045} h={3.82} pos={[-1.96, 1.91, -3.25]} color="#68707C" />
      <Box size={[0.28, 0.36, 0.16]} pos={[-1.92, 1.56, -3.02]} color="#8C5248" />

      {[-1.15, -3.85].map((lz, lIdx) => (
        <group key={`clight-${lIdx}`} position={[0, 3.66, lz]}>
          <Cyl r={0.18} h={0.07} pos={[0, 0, 0]} color="#4A515C" />
          <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.14, 16]} />
            <meshBasicMaterial color="#DCE8FA" transparent opacity={lIdx === 0 ? sensorFlicker : 0.62} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 3.15, -1.15]} color="#C8DAF4" intensity={1.52 * sensorFlicker} distance={5.8} decay={2} />
      <pointLight position={[0, 3.05, -4.25]} color="#9EB6D6" intensity={0.95} distance={5.6} decay={2} />

      <group position={[-1.62, 0, 1.48]}>
        <Box size={[0.62, 1.04, 0.14]} pos={[0, 0.52, 0]} color="#252932" />
        <Cyl r={0.022} h={1.08} pos={[0.28, 0.54, 0.08]} color="#383E4A" />
      </group>
    </group>
  );
};

export const BathroomMirrorEmptyBandAidBoxNightSet: React.FC<{ time: number }> = ({ time }) => {
  const dropFall = 1.04 - ((time * 0.75) % 0.26);
  const tubeHum = 0.88 + 0.06 * Math.sin(time * 8.5);

  return (
    <group>
      <Box size={[6.4, 0.14, 5.8]} pos={[0, -0.07, -1.0]} color="#39404A" />
      {Array.from({ length: 9 }).map((_, tx) => (
        <Box
          key={`btile-${tx}`}
          size={[0.018, 0.008, 5.5]}
          pos={[-2.6 + tx * 0.65, 0.004, -1.0]}
          color="#2B313A"
          shadow={false}
        />
      ))}
      <Box size={[6.4, 3.9, 0.18]} pos={[0, 1.92, -2.85]} color="#535D68" />
      <Box size={[0.18, 3.9, 5.8]} pos={[-2.65, 1.92, -1.0]} color="#4A535E" />
      <Box size={[0.18, 3.9, 5.8]} pos={[2.75, 1.92, -1.0]} color="#464F59" />
      <RoomTrim w={6.1} d={5.5} h={3.82} backZ={-2.85} leftX={-2.65} color="#343B44" />

      {Array.from({ length: 11 }).map((_, wx) => (
        <Box
          key={`wtile-${wx}`}
          size={[0.015, 2.25, 0.02]}
          pos={[-2.4 + wx * 0.48, 1.12, -2.74]}
          color="#434C56"
          shadow={false}
        />
      ))}

      <group position={[-0.48, 0, -2.26]}>
        <Box size={[1.38, 0.84, 0.56]} pos={[0, 0.42, 0]} color="#4D3E33" />
        <Box size={[1.44, 0.06, 0.60]} pos={[0, 0.87, 0.02]} color="#D6D2C8" />
        {[-0.34, 0.34].map((dx, dIdx) => (
          <group key={`vdoor-${dIdx}`} position={[dx, 0.42, 0.29]}>
            <Box size={[0.62, 0.68, 0.03]} pos={[0, 0, 0]} color="#5A493C" />
            <Cyl r={0.014} h={0.09} pos={[dIdx === 0 ? 0.22 : -0.22, 0.14, 0.03]} color="#9E8A64" />
          </group>
        ))}

        <Box size={[0.68, 0.08, 0.40]} pos={[0, 0.92, 0.04]} color="#EAE6DC" />
        <Box size={[0.56, 0.06, 0.30]} pos={[0, 0.93, 0.04]} color="#BFC6CE" />
        <Cyl r={0.020} h={0.18} pos={[0, 1.02, -0.10]} color="#8E96A0" />
        <Box size={[0.03, 0.03, 0.12]} pos={[0, 1.10, -0.04]} color="#8E96A0" />
        <mesh position={[0, dropFall, 0.02]} layers={LAYER_FX}>
          <circleGeometry args={[0.012, 8]} />
          <meshBasicMaterial color="#C8E0F8" transparent opacity={0.78} />
        </mesh>

        <Cyl r={0.038} h={0.11} pos={[-0.48, 0.96, -0.06]} color="#6E8294" />
        <Box size={[0.012, 0.16, 0.012]} pos={[-0.49, 1.04, -0.06]} rot={[0, 0, 0.18]} color="#C86A58" />
        <Cyl r={0.034} h={0.12} pos={[-0.36, 0.96, -0.08]} color="#C8C2B4" />

        <group position={[0.46, 0.94, 0.06]} rotation={[0, -0.28, 0]}>
          <Box size={[0.20, 0.08, 0.13]} pos={[0, 0, 0]} color="#C46B58" />
          <Box size={[0.19, 0.015, 0.12]} pos={[0, 0.075, -0.08]} rot={[-0.96, 0, 0]} color="#D47D6A" />
          <Box size={[0.09, 0.008, 0.032]} pos={[0.02, -0.032, 0.12]} rot={[0, 0.35, 0]} color="#DFC6A2" />
          <Box size={[0.09, 0.008, 0.032]} pos={[-0.08, -0.032, 0.15]} rot={[0, -0.22, 0]} color="#DFC6A2" />
        </group>

        <group position={[0, 1.72, -0.14]}>
          <Box size={[1.24, 0.98, 0.22]} pos={[0, 0, 0]} color="#524337" />
          <mesh position={[-0.28, 0, 0.115]} layers={LAYER_FX}>
            <planeGeometry args={[0.58, 0.88]} />
            <meshBasicMaterial color="#8BA0B4" transparent opacity={0.62} />
          </mesh>
          {[0.18, -0.16].map((sy, sIdx) => (
            <Box key={`mshelf-${sIdx}`} size={[0.54, 0.025, 0.18]} pos={[0.30, sy, 0.01]} color="#685646" />
          ))}
          <Cyl r={0.032} h={0.11} pos={[0.18, 0.25, 0.02]} color="#B68B56" />
          <Cyl r={0.028} h={0.09} pos={[0.30, 0.24, 0.02]} color="#DCE2E8" />
          <Box size={[0.14, 0.10, 0.08]} pos={[0.26, -0.10, 0.03]} color="#7D90A2" />
          <group position={[0.58, 0, 0.11]} rotation={[0, 0.78, 0]}>
            <Box size={[0.58, 0.92, 0.03]} pos={[-0.29, 0, 0]} color="#5C4B3E" />
            <mesh position={[-0.29, 0, 0.018]} layers={LAYER_FX}>
              <planeGeometry args={[0.50, 0.84]} />
              <meshBasicMaterial color="#7E94A8" transparent opacity={0.54} />
            </mesh>
          </group>
        </group>

        <Box size={[1.16, 0.06, 0.12]} pos={[0, 2.38, -0.06]} color="#5C6470" />
        <mesh position={[0, 2.34, -0.02]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.04, 0.08]} />
          <meshBasicMaterial color="#E2EEFF" transparent opacity={tubeHum} />
        </mesh>
        <pointLight position={[0.08, 2.18, 0.36]} color="#D0E4FA" intensity={1.54 * tubeHum} distance={5.2} decay={2} />
      </group>

      <group position={[-1.78, 1.56, -2.72]}>
        <Cyl r={0.016} h={0.62} pos={[0, 0, 0.06]} rot={[0, 0, Math.PI / 2]} color="#8C949E" />
        <Box size={[0.48, 0.64, 0.04]} pos={[0, -0.32, 0.07]} color="#78889A" />
      </group>
      <Cyl r={0.24} r2={0.19} h={0.54} pos={[1.56, 0.27, -2.08]} color="#8A765E" />
      <Box size={[0.32, 0.12, 0.26]} pos={[1.56, 0.56, -2.08]} rot={[0, 0.25, 0.08]} color="#687382" />

      <group position={[1.82, 0, -2.25]}>
        <Box size={[0.04, 2.45, 0.86]} pos={[-0.42, 1.22, 0]} color="#7C8E9E" />
        <Cyl r={0.02} h={0.28} pos={[0, 2.28, -0.25]} rot={[0.4, 0, 0]} color="#8E96A0" />
      </group>

      <group position={[-1.82, 0, 1.48]}>
        <Box size={[1.22, 3.65, 0.18]} pos={[-0.52, 1.82, 0]} color="#2D333C" />
        <Box size={[0.12, 3.65, 0.24]} pos={[0.12, 1.82, 0]} color="#3F332A" />
        <group position={[0.12, 0, -0.04]} rotation={[0, -0.86, 0]}>
          <Box size={[0.74, 3.40, 0.06]} pos={[0.37, 1.70, 0]} color="#4A3A2E" />
          <Cyl r={0.026} h={0.09} pos={[0.64, 1.04, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#9E8860" />
        </group>
      </group>
    </group>
  );
};
