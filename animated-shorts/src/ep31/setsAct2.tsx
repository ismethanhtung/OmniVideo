// EP31 Act II — Auteur Flagship v2.11 (>= 600 Lines of Substantive 3D World-Building)
// Topic: "Cái giá âm thầm của việc luôn chọn phương án an toàn nhất (Counterfactual Thinking · Neal Roese)"
// Shots 07, 08, 10, 11 (Shot 09 is motif="viaduct-train", Shot 12 is motif="unlived-compass")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  ChainLinkFence,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  UrbanApartmentFacade,
  WallACUnit,
} from "../engine/ling/decor3d";

export const archiveOfficeDuskContrailLook: Look = {
  ...mutedOfficeLook,
  fog: "#333D4E",
  fogNear: 6.2,
  fogFar: 26,
  sun: { pos: [2.8, 4.4, -5.8], color: "#F2BA80", intensity: 1.22, shadow: 14 },
  hemi: { sky: "#7C8AA0", ground: "#2A303C", intensity: 0.62 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.40,
};

export const dustyClosetUntouchedDreamsLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#25201D",
  fogNear: 5.0,
  fogFar: 20,
  sun: { pos: [-1.4, 3.8, 2.8], color: "#F0C284", intensity: 0.92, shadow: 10 },
  hemi: { sky: "#8E7A68", ground: "#28211D", intensity: 0.54 },
  exposure: 0.94,
  bloom: 0.50,
  aperture: 0.44,
};

export const glassBellJarSpecimenRoomLook: Look = {
  ...nostalgicDuskLook,
  fog: "#343948",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [2.2, 5.0, -4.5], color: "#EAC08A", intensity: 1.24, shadow: 13 },
  hemi: { sky: "#8890A4", ground: "#2F2A28", intensity: 0.62 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.38,
};

export const twilightOverpassDivergingRoadsLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#222B3E",
  fogNear: 6.5,
  fogFar: 30,
  sun: { pos: [-3.4, 4.6, -8.0], color: "#EDA86E", intensity: 1.28, shadow: 15 },
  hemi: { sky: "#5C6D8E", ground: "#202634", intensity: 0.64 },
  exposure: 0.94,
  bloom: 0.58,
  aperture: 0.38,
};

export const ArchiveOfficeWindowDuskContrailSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const jamBlink = Math.sin(time * 8.4) > 0.1;
  const planeProgress = 0.15 + u * 0.75;
  const planeX = -1.15 + planeProgress * 2.45;
  const planeY = 1.95 + planeProgress * 0.92;

  return (
    <group>
      <Box size={[11.4, 0.16, 8.2]} pos={[0, -0.08, -1.2]} color="#323844" />
      {Array.from({ length: 12 }).map((_, tx) => (
        <Box
          key={`atile-${tx}`}
          size={[0.02, 0.01, 7.8]}
          pos={[-4.95 + tx * 0.9, 0.004, -1.2]}
          color="#262B35"
          shadow={false}
        />
      ))}
      <Box size={[0.18, 4.3, 8.2]} pos={[-4.25, 2.1, -1.2]} color="#3D4554" />
      <Box size={[0.18, 4.3, 8.2]} pos={[4.25, 2.1, -1.2]} color="#3A4250" />
      <Box size={[11.4, 1.02, 0.18]} pos={[0, 0.51, -3.92]} color="#3B4352" />
      <Box size={[11.4, 0.88, 0.18]} pos={[0, 3.82, -3.92]} color="#38404E" />
      <Box size={[2.85, 2.42, 0.18]} pos={[-3.32, 2.20, -3.92]} color="#3F4756" />
      <Box size={[2.35, 2.42, 0.18]} pos={[3.52, 2.20, -3.92]} color="#3B4352" />
      <RoomTrim w={8.5} d={7.8} h={4.2} backZ={-3.92} leftX={-4.25} color="#2B313C" />
      <WallACUnit pos={[-3.15, 3.35, -3.76]} />

      <mesh position={[0.4, 3.1, -11.5]} layers={LAYER_FX}>
        <planeGeometry args={[22, 10]} />
        <meshBasicMaterial color="#384868" />
      </mesh>
      <mesh position={[0.4, 1.45, -11.2]} layers={LAYER_FX}>
        <planeGeometry args={[22, 3.8]} />
        <meshBasicMaterial color="#DF9B6C" transparent opacity={0.44} />
      </mesh>
      <mesh position={[-1.4, 2.15, -11.0]} scale={[2.4, 0.45, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.85, 20]} />
        <meshBasicMaterial color="#C88462" transparent opacity={0.34} />
      </mesh>
      <mesh position={[2.1, 2.55, -10.9]} scale={[2.8, 0.42, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.78, 20]} />
        <meshBasicMaterial color="#B87A64" transparent opacity={0.30} />
      </mesh>

      <mesh
        position={[(planeX - 1.15) * 0.5, (planeY + 1.95) * 0.5, -10.6]}
        rotation={[0, 0, Math.atan2(0.92, 2.45)]}
        layers={LAYER_FX}
      >
        <planeGeometry args={[Math.hypot(planeX + 1.15, planeY - 1.95), 0.045]} />
        <meshBasicMaterial color="#FFEAD2" transparent opacity={0.78} />
      </mesh>
      <mesh position={[planeX, planeY, -10.55]} layers={LAYER_FX}>
        <circleGeometry args={[0.036, 10]} />
        <meshBasicMaterial color="#FFF8E8" />
      </mesh>

      <UrbanApartmentFacade pos={[-3.6, 2.1, -8.8]} width={5.6} floors={3} isNight seed={3121} />
      <UrbanApartmentFacade pos={[3.8, 2.1, -9.2]} width={5.6} floors={3} isNight seed={3122} />

      <group position={[0.45, 2.20, -3.88]}>
        <Box size={[4.12, 0.10, 0.18]} pos={[0, 1.18, 0]} color="#2A313D" />
        <Box size={[4.20, 0.10, 0.26]} pos={[0, -1.18, 0.04]} color="#4B5362" />
        {[-2.02, -0.68, 0.68, 2.02].map((mx, mIdx) => (
          <Box key={`mull-${mIdx}`} size={[0.08, 2.36, 0.14]} pos={[mx, 0, 0]} color="#2A313D" />
        ))}
        <Box size={[4.04, 0.06, 0.12]} pos={[0, -0.18, 0]} color="#2A313D" />
      </group>

      {[-3.68, 3.62].map((sx, sIdx) => (
        <group key={`rack-${sIdx}`} position={[sx, 0, -1.65]} rotation={[0, sIdx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <Box size={[2.65, 2.55, 0.48]} pos={[0, 1.28, 0]} color="#3F4856" />
          {[0.24, 0.76, 1.28, 1.80, 2.32].map((ry, rIdx) => (
            <group key={`shelf-${sIdx}-${rIdx}`}>
              <Box size={[2.56, 0.04, 0.46]} pos={[0, ry, 0.01]} color="#535E6E" />
              {rIdx < 4
                ? Array.from({ length: 12 }).map((_, bIdx) => (
                    <Box
                      key={`binder-${sIdx}-${rIdx}-${bIdx}`}
                      size={[0.15, 0.42, 0.34]}
                      pos={[-1.12 + bIdx * 0.20, ry + 0.23, 0.04]}
                      color={(bIdx + rIdx) % 3 === 0 ? "#5C6B78" : (bIdx + rIdx) % 3 === 1 ? "#746B5E" : "#4D5664"}
                    />
                  ))
                : null}
            </group>
          ))}
          <Cyl r={0.12} h={0.04} pos={[0, 1.12, 0.27]} rot={[Math.PI / 2, 0, 0]} color="#8C95A2" />
        </group>
      ))}

      <group position={[-2.35, 0, -2.55]}>
        <Box size={[0.98, 0.96, 0.72]} pos={[0, 0.48, 0]} color="#6E7682" />
        <Box size={[0.94, 0.09, 0.68]} pos={[0, 1.00, 0]} color="#4D5562" />
        <Box size={[0.32, 0.04, 0.26]} pos={[0.56, 0.68, 0]} rot={[0, 0, -0.18]} color="#565F6C" />
        <Box size={[0.24, 0.02, 0.18]} pos={[0.54, 0.71, 0]} rot={[0, 0.14, -0.12]} color="#E6DFD0" />
        <mesh position={[0.34, 0.98, 0.36]} layers={LAYER_FX}>
          <circleGeometry args={[0.022, 10]} />
          <meshBasicMaterial color={jamBlink ? "#E88B48" : "#5E3C26"} />
        </mesh>
      </group>

      <group position={[-0.25, 0, -0.92]}>
        <Box size={[1.88, 0.06, 0.88]} pos={[0, 0.74, 0]} color="#685340" />
        <Box size={[0.48, 0.72, 0.82]} pos={[-0.66, 0.36, 0]} color="#495260" />
        <Box size={[0.48, 0.72, 0.82]} pos={[0.66, 0.36, 0]} color="#495260" />
        <Box size={[0.32, 0.12, 0.26]} pos={[-0.58, 0.82, 0.06]} rot={[0, 0.15, 0]} color="#7D848E" />
        <Box size={[0.18, 0.04, 0.16]} pos={[-0.58, 0.90, -0.02]} rot={[0.22, 0.15, 0]} color="#ECE6D8" />
        <Cyl r={0.09} h={0.14} pos={[0.52, 0.84, -0.14]} color="#565E6A" />
        {[-0.04, 0.0, 0.04].map((rx, rIdx) => (
          <Cyl key={`stamp-${rIdx}`} r={0.018} h={0.08} pos={[0.52 + rx, 0.93, -0.14]} color="#6E4838" />
        ))}
        <DrinkMugProp pos={[0.38, 0.77, 0.18]} seed={3125} steam={false} time={time} />

        <group position={[0, 0, 0.38]}>
          <Cyl r={0.04} h={0.42} pos={[0, 0.21, 0]} color="#282E38" />
          <Box size={[0.48, 0.06, 0.46]} pos={[0, 0.45, 0]} color="#343C48" />
          <Box size={[0.44, 0.42, 0.06]} pos={[0, 0.68, 0.22]} color="#2E3540" />
        </group>
      </group>

      {[-1.4, 1.4].map((lx, lIdx) => (
        <group key={`ceil-fl-${lIdx}`} position={[lx, 3.86, -1.35]}>
          <Box size={[1.56, 0.06, 0.24]} pos={[0, 0, 0]} color="#48505E" />
          <mesh position={[0, -0.04, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[1.44, 0.16]} />
            <meshBasicMaterial color="#D6E4F8" transparent opacity={0.68} />
          </mesh>
        </group>
      ))}
      <pointLight position={[-0.45, 2.75, -0.55]} color="#C8DAF2" intensity={1.18} distance={6.4} decay={2} />
      <pointLight position={[0.95, 2.35, -2.85]} color="#F6BD82" intensity={1.38} distance={6.2} decay={2} />

      <group position={[2.08, 0, 1.76]}>
        <Box size={[0.68, 1.56, 0.68]} pos={[0, 0.78, 0]} color="#252C38" />
        <Box size={[0.62, 0.42, 0.04]} pos={[0, 1.26, -0.34]} color="#2F3746" />
        <Box size={[0.62, 0.42, 0.04]} pos={[0, 0.78, -0.34]} color="#2F3746" />
        <Box size={[0.62, 0.42, 0.04]} pos={[0, 0.30, -0.34]} color="#2F3746" />
        <Cyl r={0.016} h={0.12} pos={[0, 1.26, -0.37]} rot={[0, 0, Math.PI / 2]} color="#7E8896" />
        <Cyl r={0.016} h={0.12} pos={[0, 0.78, -0.37]} rot={[0, 0, Math.PI / 2]} color="#7E8896" />
      </group>

      <group position={[2.55, 0, -2.65]} rotation={[0, -0.22, 0]}>
        <Cyl r={0.022} h={2.45} pos={[-0.24, 1.22, 0]} rot={[-0.14, 0, 0]} color="#5A4636" />
        <Cyl r={0.022} h={2.45} pos={[0.24, 1.22, 0]} rot={[-0.14, 0, 0]} color="#5A4636" />
        {[0.38, 0.78, 1.18, 1.58, 1.98].map((ry, rIdx) => (
          <Box key={`lrung-${rIdx}`} size={[0.46, 0.03, 0.06]} pos={[0, ry, -ry * 0.14 + 0.16]} color="#685240" />
        ))}
      </group>
    </group>
  );
};

export const DustyClosetUntouchedGuitarPaintboxSet: React.FC<{ time: number }> = ({ time }) => {
  const bulbSway = Math.sin(time * 1.05) * 0.025;

  return (
    <group>
      <Box size={[7.2, 0.16, 6.6]} pos={[0, -0.08, -1.1]} color="#423225" />
      {Array.from({ length: 9 }).map((_, px) => (
        <Box
          key={`cplank-${px}`}
          size={[0.02, 0.01, 6.2]}
          pos={[-2.8 + px * 0.7, 0.004, -1.1]}
          color="#2F2319"
          shadow={false}
        />
      ))}
      <Box size={[7.2, 4.0, 0.18]} pos={[0, 1.98, -3.25]} color="#4B4037" />
      <Box size={[0.18, 4.0, 6.6]} pos={[-2.85, 1.98, -1.1]} color="#443930" />
      <Box size={[0.18, 4.0, 6.6]} pos={[2.85, 1.98, -1.1]} color="#40362D" />
      <RoomTrim w={5.8} d={6.2} h={3.9} backZ={-3.25} leftX={-2.85} color="#33261C" />

      <group position={[-0.35, 0, -2.72]}>
        <Box size={[3.65, 0.05, 0.56]} pos={[0, 1.18, 0]} color="#5E4735" />
        <Box size={[3.65, 0.05, 0.56]} pos={[0, 1.96, 0]} color="#5E4735" />
        <Box size={[3.65, 0.05, 0.56]} pos={[0, 2.68, 0]} color="#5E4735" />
        {[-1.72, -0.58, 0.58, 1.72].map((ux, uIdx) => (
          <Box key={`upright-${uIdx}`} size={[0.06, 2.82, 0.54]} pos={[ux, 1.41, 0]} color="#4E3A2B" />
        ))}

        <Box size={[0.78, 0.34, 0.46]} pos={[-1.15, 2.16, 0]} color="#8C7B68" />
        <Box size={[0.74, 0.22, 0.44]} pos={[-1.15, 2.44, 0]} color="#6E7D8C" />
        <Box size={[0.68, 0.42, 0.46]} pos={[0.02, 2.20, 0]} color="#9E8A70" />
        <Box size={[0.70, 0.04, 0.48]} pos={[0.02, 2.22, 0]} color="#7D6B54" />
        <Box size={[0.62, 0.36, 0.44]} pos={[1.15, 2.18, 0]} rot={[0, 0.08, 0]} color="#857460" />

        <Box size={[0.42, 0.22, 0.34]} pos={[1.08, 1.32, 0.02]} color="#786A5C" />
        <Box size={[0.38, 0.18, 0.30]} pos={[1.12, 1.52, 0.04]} rot={[0, -0.10, 0]} color="#626C78" />
        <Cyl r={0.18} h={0.44} pos={[0.18, 1.42, 0.04]} color="#7E868E" />
        <Cyl r={0.07} h={0.18} pos={[-0.48, 1.30, 0.08]} color="#C8C2B4" />
      </group>

      <group position={[-1.08, 0, -1.52]}>
        <group position={[-0.36, 0, -0.12]} rotation={[0.14, 0.32, -0.12]}>
          <Cyl r={0.28} h={0.16} pos={[0, 0.34, 0]} rot={[Math.PI / 2, 0, 0]} color="#2A231F" />
          <Cyl r={0.21} h={0.16} pos={[0, 0.68, 0]} rot={[Math.PI / 2, 0, 0]} color="#2A231F" />
          <Box size={[0.14, 0.62, 0.14]} pos={[0, 1.12, 0]} color="#2A231F" />
          <Box size={[0.16, 0.22, 0.15]} pos={[0, 1.48, 0]} color="#352C26" />
          {[-0.22, 0.22].map((ly, lIdx) => (
            <Box key={`latch-${lIdx}`} size={[0.04, 0.06, 0.18]} pos={[0.20, 0.48 + ly, 0.02]} color="#A88E5B" />
          ))}
          <mesh position={[0, 0.80, 0.09]} scale={[1.1, 0.45, 1]} layers={LAYER_FX}>
            <circleGeometry args={[0.18, 16]} />
            <meshBasicMaterial color="#8E867A" transparent opacity={0.24} />
          </mesh>
        </group>

        <group position={[0.32, 0, 0.14]}>
          <Box size={[0.58, 0.42, 0.44]} pos={[0, 0.21, 0]} color="#7A6854" />
          <Box size={[0.48, 0.13, 0.34]} pos={[0, 0.49, 0]} rot={[0, -0.14, 0]} color="#7C563C" />
          <Box size={[0.50, 0.025, 0.35]} pos={[0, 0.56, 0]} rot={[0, -0.14, 0]} color="#8C6446" />
          <Box size={[0.12, 0.145, 0.36]} pos={[0.04, 0.495, 0]} rot={[0, -0.14, 0]} color="#DED4BE" />
          <Box size={[0.05, 0.03, 0.02]} pos={[0, 0.49, 0.18]} rot={[0, -0.14, 0]} color="#B89B62" />
        </group>

        <group position={[0.82, 0, -0.06]}>
          <Cyl r={0.065} h={0.86} pos={[0, 0.43, 0]} rot={[0.08, 0, 0.10]} color="#DFD6C4" />
          <Cyl r={0.058} h={0.78} pos={[0.14, 0.39, 0.06]} rot={[-0.06, 0, -0.08]} color="#CFC5B2" />
          <Box size={[0.32, 0.045, 0.42]} pos={[-0.12, 0.025, 0.38]} rot={[0, 0.22, 0]} color="#4B5B6E" />
        </group>
      </group>

      <group position={[1.95, 0, -1.88]}>
        <Cyl r={0.018} h={1.85} pos={[0, 1.92, 0]} rot={[0, 0, Math.PI / 2]} color="#685A4E" />
        {[-0.42, -0.18, 0.06, 0.30].map((cx, cIdx) => (
          <Box
            key={`bag-garment-${cIdx}`}
            size={[0.20, 1.18, 0.44]}
            pos={[cx, 1.24, 0]}
            color={cIdx % 2 === 0 ? "#5D646E" : "#6D6860"}
          />
        ))}
      </group>

      <group position={[-0.15, 3.78, -1.25]} rotation={[0, 0, bulbSway]}>
        <Cyl r={0.010} h={1.12} pos={[0, -0.56, 0]} color="#26211D" />
        <Cyl r={0.042} h={0.09} pos={[0, -1.14, 0]} color="#9E8354" />
        <mesh position={[0, -1.24, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.09, 12, 10]} />
          <meshBasicMaterial color="#FFE4AC" />
        </mesh>
        <pointLight position={[0, -1.36, 0.18]} color="#FFD28E" intensity={1.62} distance={5.6} decay={2} />
      </group>

      {Array.from({ length: 16 }).map((_, mIdx) => {
        const mx = -1.2 + ((mIdx * 0.37) % 2.4);
        const my = 0.55 + ((mIdx * 0.29 + time * 0.08) % 2.1);
        const mz = -1.9 + ((mIdx * 0.43) % 1.6);
        return (
          <mesh key={`mote-${mIdx}`} position={[mx, my, mz]} layers={LAYER_FX}>
            <circleGeometry args={[0.014, 8]} />
            <meshBasicMaterial color="#FFE6B8" transparent opacity={0.38} />
          </mesh>
        );
      })}

      <group position={[-1.96, 0, 1.66]}>
        <Box size={[0.92, 3.8, 0.18]} pos={[-0.42, 1.9, 0]} color="#261E18" />
        <group position={[0.06, 0, 0]} rotation={[0, -0.78, 0]}>
          <Box size={[0.74, 3.55, 0.06]} pos={[0.37, 1.78, 0]} color="#3F3024" />
          {Array.from({ length: 9 }).map((_, lIdx) => (
            <Box
              key={`clouver-${lIdx}`}
              size={[0.58, 0.04, 0.08]}
              pos={[0.37, 1.45 + lIdx * 0.16, 0]}
              color="#31241B"
            />
          ))}
        </group>
      </group>

      {[-2.1, -0.7, 0.7, 2.1].map((rx, rIdx) => (
        <Box key={`attic-beam-${rIdx}`} size={[0.14, 0.18, 6.4]} pos={[rx, 3.84, -1.1]} color="#36291E" />
      ))}
      <group position={[1.72, 0, -0.62]} rotation={[0, -0.36, 0]}>
        <Box size={[0.82, 0.48, 0.52]} pos={[0, 0.24, 0]} color="#4E3B2C" />
        <Box size={[0.84, 0.08, 0.54]} pos={[0, 0.48, 0]} color="#5C4634" />
        {[-0.26, 0.26].map((sx, sIdx) => (
          <Box key={`strap-${sIdx}`} size={[0.06, 0.50, 0.55]} pos={[sx, 0.25, 0]} color="#33261C" />
        ))}
        <Box size={[0.08, 0.10, 0.03]} pos={[0, 0.34, 0.28]} color="#A68B56" />
        {Array.from({ length: 6 }).map((_, vIdx) => (
          <Box
            key={`vinyl-${vIdx}`}
            size={[0.018, 0.34, 0.34]}
            pos={[-0.58 + vIdx * 0.026, 0.17, 0.04]}
            rot={[0, 0, -0.14]}
            color={vIdx % 2 === 0 ? "#68584A" : "#4D5D6E"}
          />
        ))}
      </group>
    </group>
  );
};

export const GlassBellJarSpecimenRoomSet: React.FC<{ time: number }> = ({ time }) => {
  const leafDrift = (time * 0.55) % 3.6;

  return (
    <group>
      <Box size={[10.8, 0.18, 8.6]} pos={[0, -0.09, -1.4]} color="#4A3A2E" />
      {Array.from({ length: 11 }).map((_, fx) => (
        <Box
          key={`gplank-${fx}`}
          size={[0.025, 0.01, 8.2]}
          pos={[-4.5 + fx * 0.9, 0.005, -1.4]}
          color="#362920"
          shadow={false}
        />
      ))}
      <Box size={[0.22, 4.6, 8.6]} pos={[-4.35, 2.25, -1.4]} color="#484C58" />
      <Box size={[0.22, 4.6, 8.6]} pos={[4.35, 2.25, -1.4]} color="#454954" />
      <Box size={[10.8, 0.95, 0.22]} pos={[0, 0.48, -4.15]} color="#3E424E" />
      <Box size={[10.8, 0.85, 0.22]} pos={[0, 4.15, -4.15]} color="#3B3F4A" />
      {[-3.8, -1.35, 1.35, 3.8].map((px, pIdx) => (
        <Box key={`arch-col-${pIdx}`} size={[0.36, 3.2, 0.28]} pos={[px, 2.35, -4.12]} color="#4E5360" />
      ))}
      <RoomTrim w={8.6} d={8.2} h={4.4} backZ={-4.15} leftX={-4.35} color="#352920" />

      <mesh position={[0, 3.2, -10.5]} layers={LAYER_FX}>
        <planeGeometry args={[22, 10]} />
        <meshBasicMaterial color="#4C5D78" />
      </mesh>
      <mesh position={[0, 1.35, -10.2]} layers={LAYER_FX}>
        <planeGeometry args={[22, 3.4]} />
        <meshBasicMaterial color="#E2B882" transparent opacity={0.36} />
      </mesh>
      <PainterlyTree pos={[-2.55, 0, -6.35]} scale={1.12} seed={3131} mood="autumn" time={time * 1.6} />
      <PainterlyTree pos={[0.25, 0, -6.85]} scale={1.18} seed={3132} mood="dusk" time={time * 1.5} />
      <PainterlyTree pos={[2.75, 0, -6.25]} scale={1.08} seed={3133} mood="autumn" time={time * 1.7} />

      {Array.from({ length: 10 }).map((_, lIdx) => {
        const lx = -3.2 + ((lIdx * 0.85 + leafDrift * 1.4) % 6.8);
        const ly = 3.2 - ((lIdx * 0.42 + leafDrift * 0.5) % 2.4);
        return (
          <mesh
            key={`wind-leaf-${lIdx}`}
            position={[lx, ly, -5.15]}
            rotation={[0, 0, time * 2.2 + lIdx]}
            scale={[1.5, 0.7, 1]}
            layers={LAYER_FX}
          >
            <circleGeometry args={[0.045, 8]} />
            <meshBasicMaterial color={lIdx % 2 === 0 ? "#D68E4E" : "#C46B44"} transparent opacity={0.82} />
          </mesh>
        );
      })}

      {[-2.45, 2.45].map((sx, sIdx) => (
        <group key={`side-ped-${sIdx}`} position={[sx, 0, -1.95]}>
          <Box size={[0.58, 0.98, 0.58]} pos={[0, 0.49, 0]} color="#523E30" />
          <Box size={[0.64, 0.06, 0.64]} pos={[0, 1.00, 0]} color="#68503E" />
          <Cyl r={0.22} h={0.04} pos={[0, 1.05, 0]} color="#5C2E34" />
          {sIdx === 0 ? (
            <group position={[0, 1.22, 0]}>
              <Cyl r={0.008} h={0.22} pos={[0, -0.06, 0]} color="#8C867C" />
              <Box size={[0.14, 0.11, 0.01]} pos={[-0.07, 0.02, 0]} rot={[0, 0.25, 0.18]} color="#C89E62" />
              <Box size={[0.14, 0.11, 0.01]} pos={[0.07, 0.02, 0]} rot={[0, -0.25, -0.18]} color="#C89E62" />
            </group>
          ) : (
            <group position={[0, 1.18, 0]}>
              <Cyl r={0.09} h={0.03} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#B89A5E" />
              <Cyl r={0.025} h={0.04} pos={[0, 0.11, 0]} color="#B89A5E" />
            </group>
          )}
          <mesh position={[0, 1.28, 0]} layers={LAYER_FX}>
            <cylinderGeometry args={[0.23, 0.23, 0.46, 20, 1, true]} />
            <meshBasicMaterial color="#B8D0E8" transparent opacity={0.18} side={2} depthWrite={false} />
          </mesh>
        </group>
      ))}

      <group position={[0, 0, -0.88]}>
        <Cyl r={1.16} h={0.14} pos={[0, 0.07, 0]} color="#4B372A" />
        <Cyl r={1.04} h={0.09} pos={[0, 0.17, 0]} color="#624938" />
        <Cyl r={0.98} h={0.03} pos={[0, 0.22, 0]} color="#5E2E35" />
        <Cyl r={1.01} h={0.06} pos={[0, 0.24, 0]} color="#8E7550" />

        <mesh position={[0, 1.48, 0]} layers={LAYER_FX}>
          <cylinderGeometry args={[0.96, 0.96, 2.44, 28, 1, true]} />
          <meshBasicMaterial color="#BCD4EC" transparent opacity={0.15} side={2} depthWrite={false} />
        </mesh>
        <mesh position={[0, 2.70, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.96, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshBasicMaterial color="#C8DEF2" transparent opacity={0.16} side={2} depthWrite={false} />
        </mesh>
        <mesh position={[-0.64, 1.52, 0.68]} rotation={[0, -0.45, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.14, 2.18]} />
          <meshBasicMaterial color="#EAF4FF" transparent opacity={0.22} />
        </mesh>
        <mesh position={[0.68, 1.46, 0.64]} rotation={[0, 0.45, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.07, 2.05]} />
          <meshBasicMaterial color="#FFE8BE" transparent opacity={0.18} />
        </mesh>
        <Cyl r={0.16} h={0.08} pos={[0, 3.68, 0]} color="#9E8254" />
        <Cyl r={0.09} h={0.16} pos={[0, 3.78, 0]} color="#B89862" />
      </group>

      {[-1.58, 1.58].map((rx, rIdx) => (
        <group key={`stanchion-${rIdx}`} position={[rx, 0, 0.28]}>
          <Cyl r={0.13} h={0.04} pos={[0, 0.02, 0]} color="#8E7550" />
          <Cyl r={0.024} h={0.86} pos={[0, 0.44, 0]} color="#9E8358" />
          <Cyl r={0.04} h={0.05} pos={[0, 0.89, 0]} color="#B89B66" />
        </group>
      ))}
      <Box size={[3.12, 0.035, 0.035]} pos={[0, 0.78, 0.28]} color="#6E333A" />

      <pointLight position={[0, 3.25, 0.65]} color="#FFE0A6" intensity={1.48} distance={6.4} decay={2} />
      <pointLight position={[-2.2, 2.55, -2.6]} color="#A8C2E4" intensity={1.05} distance={6.5} decay={2} />

      <group position={[-2.02, 0, 1.76]}>
        <Cyl r={0.15} h={0.05} pos={[0, 0.025, 0]} color="#3B3024" />
        <Cyl r={0.032} h={0.96} pos={[0, 0.48, 0]} color="#4B3D2C" />
      </group>

      {[-2.8, 0, 2.8].map((cx, cIdx) => (
        <Box key={`coffer-${cIdx}`} size={[0.18, 0.16, 8.2]} pos={[cx, 4.32, -1.4]} color="#343844" />
      ))}
      {[-2.4, -0.8].map((gz, gIdx) => (
        <group key={`gal-frame-${gIdx}`} position={[-4.20, 2.28, gz]} rotation={[0, Math.PI / 2, 0]}>
          <Box size={[0.96, 1.24, 0.06]} pos={[0, 0, 0]} color="#5C4734" />
          <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
            <planeGeometry args={[0.78, 1.04]} />
            <meshBasicMaterial color={gIdx === 0 ? "#6C7D8E" : "#8A7662"} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

export const TwilightPedestrianOverpassDivergingRoadsSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  return (
    <group>
      <Box size={[28.0, 0.24, 22.0]} pos={[0, -2.85, -8.5]} color="#1B212C" />

      <group position={[-3.4, -2.68, -8.8]} rotation={[0, 0.42, 0]}>
        <Box size={[3.6, 0.08, 18.0]} pos={[0, 0, 0]} color="#262E3C" />
        <Box size={[0.12, 0.09, 17.6]} pos={[0, 0.02, 0]} color="#8E8464" shadow={false} />
        {Array.from({ length: 8 }).map((_, cIdx) => {
          const cz = -8.0 + ((cIdx * 2.3 + (time + u * 2.5) * 3.4) % 16.5);
          return (
            <group key={`left-car-${cIdx}`} position={[-0.75, 0.16, -cz]}>
              <Box size={[0.68, 0.34, 1.25]} pos={[0, 0.14, 0]} color="#384458" />
              <mesh position={[-0.22, 0.12, -0.64]} layers={LAYER_FX}>
                <circleGeometry args={[0.09, 10]} />
                <meshBasicMaterial color="#FFF0BE" />
              </mesh>
              <mesh position={[0.22, 0.12, -0.64]} layers={LAYER_FX}>
                <circleGeometry args={[0.09, 10]} />
                <meshBasicMaterial color="#FFF0BE" />
              </mesh>
              <mesh position={[0, 0.08, 0.95]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.48, 1.35]} />
                <meshBasicMaterial color="#E05A48" transparent opacity={0.42} />
              </mesh>
            </group>
          );
        })}
      </group>

      <group position={[3.4, -2.68, -8.8]} rotation={[0, -0.42, 0]}>
        <Box size={[3.6, 0.08, 18.0]} pos={[0, 0, 0]} color="#242B38" />
        <Box size={[0.12, 0.09, 17.6]} pos={[0, 0.02, 0]} color="#7D765C" shadow={false} />
        {Array.from({ length: 8 }).map((_, cIdx) => {
          const cz = -8.0 + ((cIdx * 2.1 + (time + u * 2.0) * 2.6) % 16.5);
          return (
            <group key={`right-car-${cIdx}`} position={[0.75, 0.16, cz]}>
              <Box size={[0.68, 0.34, 1.25]} pos={[0, 0.14, 0]} color="#323B4C" />
              <mesh position={[0, 0.08, 0.88]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.52, 1.28]} />
                <meshBasicMaterial color="#FFE2A2" transparent opacity={0.38} />
              </mesh>
            </group>
          );
        })}
      </group>

      <mesh position={[0, 4.2, -18.5]} layers={LAYER_FX}>
        <planeGeometry args={[36, 14]} />
        <meshBasicMaterial color="#2D3B56" />
      </mesh>
      <mesh position={[-6.8, 1.85, -18.1]} layers={LAYER_FX}>
        <planeGeometry args={[16, 4.2]} />
        <meshBasicMaterial color="#EA9E68" transparent opacity={0.46} />
      </mesh>
      <UrbanApartmentFacade pos={[6.2, 1.8, -12.6]} width={8.4} floors={4} isNight seed={3136} />
      <UrbanApartmentFacade pos={[11.8, 1.8, -13.8]} width={6.8} floors={4} isNight seed={3137} />
      <PainterlyTree pos={[-7.8, -2.6, -11.5]} scale={1.3} seed={3138} mood="dusk" time={time} />
      <OverheadWires spanX={16.0} y={4.85} zPositions={[-4.5, -8.5]} sag={0.38} />

      <group position={[0, 0, -0.85]}>
        <Box size={[15.5, 0.28, 2.85]} pos={[0, 0.02, 0]} color="#424956" />
        {Array.from({ length: 22 }).map((_, gIdx) => (
          <Box
            key={`deck-groove-${gIdx}`}
            size={[0.04, 0.015, 2.72]}
            pos={[-6.6 + gIdx * 0.62, 0.165, 0]}
            color="#313742"
            shadow={false}
          />
        ))}
        <Box size={[15.5, 0.36, 0.26]} pos={[0, -0.22, -1.32]} color="#353C48" />
        {[-4.8, 4.8].map((px, pIdx) => (
          <Cyl key={`over-pier-${pIdx}`} r={0.34} h={2.85} pos={[px, -1.52, -0.65]} color="#343B46" />
        ))}

        <Box size={[15.5, 0.07, 0.09]} pos={[0, 1.12, -1.32]} color="#5C6676" />
        <Box size={[15.5, 0.05, 0.06]} pos={[0, 0.68, -1.32]} color="#4D5666" />
        {Array.from({ length: 15 }).map((_, rIdx) => (
          <Box
            key={`rail-post-${rIdx}`}
            size={[0.06, 0.98, 0.06]}
            pos={[-6.3 + rIdx * 0.9, 0.64, -1.32]}
            color="#464F5E"
          />
        ))}
        <ChainLinkFence pos={[0, 0.64, -1.35]} width={15.0} height={0.92} opacity={0.28} />

        <Box size={[15.5, 0.07, 0.09]} pos={[0, 1.12, 1.32]} color="#4E5766" />
        {[-5.4, -2.7, 0, 2.7, 5.4].map((rx, rIdx) => (
          <Box key={`f-rail-${rIdx}`} size={[0.06, 0.98, 0.06]} pos={[rx, 0.64, 1.32]} color="#3E4654" />
        ))}
      </group>

      <StreetLampProp pos={[-3.85, 0.16, -2.05]} height={3.9} lit />
      <StreetLampProp pos={[3.95, 0.16, -2.05]} rotY={Math.PI} height={3.9} lit />

      <ProceduralNPC
        lane={[[-13.0, 0.16, -0.35], [13.0, 0.16, -0.35]]}
        speed={0.74}
        time={time + u * 2.0}
        seed={3139}
        isBlank
      />
      <ProceduralNPC
        lane={[[13.2, 0.16, 0.12], [-12.8, 0.16, 0.12]]}
        speed={0.68}
        time={time + 3.5 + u * 2.0}
        seed={3140}
        isBlank
      />

      <group position={[-2.14, 0, 1.84]}>
        <Box size={[0.24, 3.8, 0.24]} pos={[0, 1.85, 0]} color="#1E2430" />
        <Box size={[0.16, 1.65, 0.16]} pos={[0.38, 2.65, -0.18]} rot={[0, 0, 0.52]} color="#252C3A" />
      </group>

      <group position={[-6.2, 0, -2.45]}>
        {Array.from({ length: 8 }).map((_, stIdx) => (
          <Box
            key={`over-step-${stIdx}`}
            size={[1.45, 0.16, 0.36]}
            pos={[-stIdx * 0.32, -stIdx * 0.24, 0]}
            color="#3B4250"
          />
        ))}
        <Box size={[2.85, 0.06, 0.06]} pos={[-1.12, 0.22, -0.68]} rot={[0, 0, 0.64]} color="#525B6B" />
      </group>

      <group position={[0, -2.55, -7.2]}>
        {Array.from({ length: 5 }).map((_, mIdx) => (
          <group key={`med-post-${mIdx}`} position={[0, 0, -mIdx * 2.2]}>
            <Cyl r={0.05} h={2.2} pos={[0, 1.1, 0]} color="#343C4A" />
            <mesh position={[-0.24, 2.18, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.09, 10]} />
              <meshBasicMaterial color="#FFD696" />
            </mesh>
            <mesh position={[0.24, 2.18, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.09, 10]} />
              <meshBasicMaterial color="#FFD696" />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};
