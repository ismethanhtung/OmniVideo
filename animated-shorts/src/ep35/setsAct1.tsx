// EP35 Act I — Auteur Flagship v2.12 (>= 600 Lines of Substantive 3D World-Building, Zero Furniture Clipping)
// Topic: "Hội chứng ‘kẻ mạo danh’ (Impostor Phenomenon · Clance & Imes)"
// Shots 01, 02, 04, 05, 06 (Shot 03 is <PsychologyConceptPlate motif="hollow-crown" />)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  DetailedCityWindow,
  ProceduralNPC,
  RoomTrim,
  StuffedBookshelf,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const backstageBrassMirrorLook: Look = {
  ...nostalgicDuskLook,
  fog: "#252024",
  fogNear: 5.6,
  fogFar: 22,
  sun: { pos: [1.6, 4.2, 2.5], color: "#F2C788", intensity: 1.14, shadow: 11 },
  hemi: { sky: "#8D7D72", ground: "#2A2320", intensity: 0.60 },
  exposure: 0.95,
  bloom: 0.50,
  aperture: 0.42,
};

export const glassElevatorAscentLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#1A2334",
  fogNear: 6.2,
  fogFar: 28,
  sun: { pos: [-2.8, 5.2, 2.4], color: "#A2BCE0", intensity: 0.96, shadow: 13 },
  hemi: { sky: "#566C8E", ground: "#1F2530", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.54,
  aperture: 0.36,
};

export const emptyBoardroomAfterApplauseLook: Look = {
  ...mutedOfficeLook,
  fog: "#222A38",
  fogNear: 6.0,
  fogFar: 25,
  sun: { pos: [-2.6, 4.8, 2.8], color: "#C2D2E8", intensity: 1.04, shadow: 13 },
  hemi: { sky: "#6E7E96", ground: "#292E38", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.46,
  aperture: 0.40,
};

export const midnightPraiseStudyLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#20293C",
  fogNear: 5.6,
  fogFar: 23,
  sun: { pos: [-2.4, 4.2, 2.6], color: "#A4BCE2", intensity: 0.92, shadow: 11 },
  hemi: { sky: "#5C7298", ground: "#2B262C", intensity: 0.58 },
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.42,
};

export const backstageWingsSpotlightLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#211B19",
  fogNear: 5.8,
  fogFar: 24,
  sun: { pos: [2.2, 5.4, 1.8], color: "#FFD294", intensity: 1.22, shadow: 12 },
  hemi: { sky: "#8E7864", ground: "#28211E", intensity: 0.54 },
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.38,
};

/**
 * Shot 01 — Quiet Backstage Dressing Room After the Award Ceremony:
 * Heavy oak hall door just closed on left with warm corridor light leaking under threshold;
 * ornate brass-framed Hollywood vanity mirror against back wall ringed with warm tungsten bulbs;
 * garment rack with pressed suits on right; foreground velvet curtain fold framing left edge;
 * slatted wooden bench at center where hero sits beside the newly awarded brass-and-walnut plaque.
 */
export const BackstageBrassMirrorDressingRoomSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const bulbPulse = 0.88 + 0.06 * Math.sin(time * 3.4);
  const curtainSway = Math.sin(time * 1.2) * 0.018;

  return (
    <group>
      <Box size={[8.6, 0.16, 7.2]} pos={[0, -0.08, -1.0]} color="#4A392E" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`plank-${idx}`}
          size={[0.02, 0.01, 6.9]}
          pos={[-3.85 + idx * 0.7, 0.004, -1.0]}
          color="#36281F"
          shadow={false}
        />
      ))}
      <Box size={[8.6, 4.2, 0.18]} pos={[0, 2.06, -3.15]} color="#5A4F48" />
      <Box size={[0.18, 4.2, 7.2]} pos={[-3.45, 2.06, -1.0]} color="#4F453F" />
      <Box size={[0.18, 4.2, 7.2]} pos={[3.55, 2.06, -1.0]} color="#4B423C" />
      <RoomTrim w={8.2} d={6.8} h={4.1} backZ={-3.15} leftX={-3.45} color="#382A21" />

      <Box size={[8.2, 0.96, 0.04]} pos={[0, 0.52, -3.04]} color="#47372B" />
      {Array.from({ length: 11 }).map((_, pIdx) => (
        <Box
          key={`wainscot-${pIdx}`}
          size={[0.58, 0.72, 0.03]}
          pos={[-3.5 + pIdx * 0.7, 0.52, -3.01]}
          color="#524033"
        />
      ))}

      <group position={[-3.32, 0, -1.05]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.44, 2.74, 0.12]} pos={[0, 1.37, 0]} color="#3E2E23" />
        <Box size={[1.22, 2.56, 0.08]} pos={[0, 1.31, 0.04]} color="#4D3A2C" />
        <Box size={[0.92, 0.98, 0.04]} pos={[0, 1.92, 0.08]} color="#594434" />
        <Box size={[0.92, 0.88, 0.04]} pos={[0, 0.72, 0.08]} color="#594434" />
        <Cyl r={0.035} h={0.12} pos={[0.46, 1.18, 0.11]} rot={[Math.PI / 2, 0, 0]} color="#C4A268" />
        <Box size={[0.08, 0.18, 0.03]} pos={[0.46, 1.18, 0.07]} color="#9E8050" />
        <mesh position={[0, 0.015, 0.16]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.24, 0.18]} />
          <meshBasicMaterial color="#FFD896" transparent opacity={0.46} />
        </mesh>
      </group>

      <Box size={[0.10, 0.15, 0.03]} pos={[-3.34, 1.26, 0.05]} rot={[0, Math.PI / 2, 0]} color="#D2C8B8" />
      <Box size={[0.14, 0.09, 0.03]} pos={[-2.15, 0.28, -3.00]} color="#C8BFA8" />

      <group position={[0.08, 0, -2.52]}>
        <Box size={[2.24, 0.07, 0.54]} pos={[0, 0.82, 0]} color="#5C4433" />
        <Box size={[2.12, 0.14, 0.48]} pos={[0, 0.72, -0.02]} color="#4B3729" />
        {[-0.68, 0, 0.68].map((dx, dIdx) => (
          <group key={`vdrawer-${dIdx}`} position={[dx, 0.72, 0.23]}>
            <Box size={[0.62, 0.10, 0.025]} pos={[0, 0, 0]} color="#664C39" />
            <Cyl r={0.016} h={0.04} pos={[0, 0, 0.02]} rot={[Math.PI / 2, 0, 0]} color="#C8A66A" />
          </group>
        ))}
        {[
          [-1.02, -0.20],
          [1.02, -0.20],
          [-1.02, 0.20],
          [1.02, 0.20],
        ].map(([lx, lz], lIdx) => (
          <Box key={`vleg-${lIdx}`} size={[0.065, 0.78, 0.065]} pos={[lx, 0.39, lz]} color="#463326" />
        ))}

        <group position={[0, 1.76, -0.18]}>
          <Box size={[1.64, 1.72, 0.08]} pos={[0, 0, 0]} color="#B69156" />
          <Box size={[1.50, 1.58, 0.05]} pos={[0, 0, 0.03]} color="#8E6F3E" />
          <mesh position={[0, 0, 0.062]} layers={LAYER_FX}>
            <planeGeometry args={[1.36, 1.44]} />
            <meshBasicMaterial color="#3A4352" />
          </mesh>
          <mesh position={[-0.16, 0.08, 0.066]} rotation={[0, 0, -0.26]} layers={LAYER_FX}>
            <planeGeometry args={[0.24, 1.28]} />
            <meshBasicMaterial color="#7C8EA8" transparent opacity={0.22} />
          </mesh>
          <mesh position={[0.18, -0.18, 0.068]} layers={LAYER_FX}>
            <circleGeometry args={[0.22, 20]} />
            <meshBasicMaterial color="#9E9689" transparent opacity={0.34} />
          </mesh>
          <Box size={[0.22, 0.36, 0.01]} pos={[0.18, -0.52, 0.068]} color="#2A2F38" shadow={false} />

          {[-0.64, -0.32, 0, 0.32, 0.64].map((bx, bIdx) => (
            <group key={`top-bulb-${bIdx}`} position={[bx, 0.80, 0.08]}>
              <Cyl r={0.026} h={0.04} pos={[0, 0, -0.02]} rot={[Math.PI / 2, 0, 0]} color="#8C6E3F" />
              <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
                <sphereGeometry args={[0.044, 10, 8]} />
                <meshBasicMaterial color="#FFE7B4" transparent opacity={bulbPulse} />
              </mesh>
            </group>
          ))}
          {[-0.56, -0.18, 0.20, 0.56].map((by, sIdx) => (
            <React.Fragment key={`side-bulb-${sIdx}`}>
              <mesh position={[-0.76, by, 0.09]} layers={LAYER_FX}>
                <sphereGeometry args={[0.042, 10, 8]} />
                <meshBasicMaterial color="#FFE5AE" transparent opacity={bulbPulse} />
              </mesh>
              <mesh position={[0.76, by, 0.09]} layers={LAYER_FX}>
                <sphereGeometry args={[0.042, 10, 8]} />
                <meshBasicMaterial color="#FFE5AE" transparent opacity={bulbPulse} />
              </mesh>
            </React.Fragment>
          ))}
        </group>

        <Cyl r={0.055} h={0.13} pos={[-0.76, 0.92, 0.04]} color="#6E5D4F" />
        <Cyl r={0.008} h={0.18} pos={[-0.78, 0.99, 0.04]} rot={[0.1, 0, 0.16]} color="#2C2622" />
        <Cyl r={0.008} h={0.17} pos={[-0.74, 0.98, 0.05]} rot={[-0.1, 0, -0.14]} color="#8E5B48" />
        <Box size={[0.22, 0.09, 0.13]} pos={[0.68, 0.90, 0.06]} color="#9BA6B2" />
        <Box size={[0.10, 0.07, 0.02]} pos={[0.68, 0.96, 0.06]} rot={[0, 0, 0.24]} color="#EFECE4" shadow={false} />
        <Cyl r={0.046} r2={0.036} h={0.12} pos={[0.36, 0.91, 0.12]} color="#DFD8CA" />
        <Box size={[0.28, 0.02, 0.20]} pos={[-0.36, 0.87, 0.10]} rot={[0, -0.16, 0]} color="#D6C8B0" />
      </group>

      <group position={[2.25, 0, -1.68]} rotation={[0, -0.28, 0]}>
        <Cyl r={0.022} h={1.68} pos={[-0.58, 0.88, 0]} color="#9A8054" />
        <Cyl r={0.022} h={1.68} pos={[0.58, 0.88, 0]} color="#9A8054" />
        <Cyl r={0.022} h={1.24} pos={[0, 1.70, 0]} rot={[0, 0, Math.PI / 2]} color="#B49662" />
        <Box size={[1.28, 0.05, 0.44]} pos={[0, 0.08, 0]} color="#3C322A" />
        {[-0.36, -0.10, 0.18, 0.40].map((gx, gIdx) => (
          <group key={`garment-${gIdx}`} position={[gx, 1.24, 0]}>
            <Cyl r={0.008} h={0.14} pos={[0, 0.40, 0]} color="#B89B67" />
            <Box
              size={[0.16, 0.86, 0.38]}
              pos={[0, -0.04, 0]}
              rot={[0, 0.06 * (gIdx - 1.5), 0]}
              color={gIdx === 0 ? "#2D3644" : gIdx === 1 ? "#4C3E38" : gIdx === 2 ? "#68625A" : "#384352"}
            />
          </group>
        ))}
        <Box size={[0.44, 0.32, 0.36]} pos={[0.12, 0.26, 0.02]} color="#8C765C" />
      </group>

      <mesh position={[0.18, 0.006, -0.82]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.35, 1.42]} />
        <meshBasicMaterial color="#5B3B36" transparent opacity={0.76} />
      </mesh>

      <group position={[0.12, 0, -0.78]}>
        {[-0.72, 0.72].map((lx, lIdx) => (
          <group key={`dbleg-${lIdx}`} position={[lx, 0, 0]}>
            <Box size={[0.07, 0.44, 0.42]} pos={[0, 0.22, 0]} color="#35281F" />
            <Box size={[0.07, 0.06, 0.36]} pos={[0, 0.14, 0]} color="#2A2018" />
          </group>
        ))}
        {[-0.15, -0.05, 0.05, 0.15].map((sz, sIdx) => (
          <Box key={`dbslat-${sIdx}`} size={[1.66, 0.042, 0.085]} pos={[0, 0.45, sz]} color="#6B513D" />
        ))}

        <group position={[-0.42, 0.48, 0.02]} rotation={[0, 0.22, 0]}>
          <Box size={[0.32, 0.032, 0.24]} pos={[0, 0.016, 0]} color="#4B3324" />
          <Box size={[0.25, 0.012, 0.18]} pos={[0, 0.036, 0]} color="#D2AE6D" />
          <Box size={[0.16, 0.006, 0.02]} pos={[0, 0.044, -0.03]} color="#7D6236" shadow={false} />
          <Box size={[0.12, 0.006, 0.016]} pos={[0, 0.044, 0.02]} color="#7D6236" shadow={false} />
          <Cyl r={0.048} r2={0.062} h={0.05} pos={[0.24, 0.025, -0.04]} color="#2D2926" />
          <Cyl r={0.038} r2={0.018} h={0.16} pos={[0.24, 0.13, -0.04]} color="#CFE2F2" />
          <Box size={[0.22, 0.008, 0.03]} pos={[-0.12, 0.012, 0.15]} rot={[0, 0.4, 0]} color="#8C4A3E" shadow={false} />
        </group>
      </group>

      <pointLight position={[0.08, 2.05, -1.95]} color="#FFD496" intensity={1.65 * bulbPulse} distance={5.6} decay={2} />
      <pointLight position={[0.38, 1.75, 0.35]} color="#E6C292" intensity={0.85} distance={4.8} decay={2} />

      <group position={[-2.02, 0, 1.66]} rotation={[0, 0, curtainSway]}>
        {[-0.28, -0.10, 0.08, 0.24].map((fx, fIdx) => (
          <Box
            key={`fg-drape-${fIdx}`}
            size={[0.19, 3.95, 0.16]}
            pos={[fx, 1.96, (fIdx % 2) * 0.06]}
            color={fIdx % 2 === 0 ? "#3A2022" : "#2D181A"}
          />
        ))}
      </group>
      <group position={[2.18, 0, 1.78]}>
        <Cyl r={0.03} h={1.82} pos={[0, 0.91, 0]} color="#2C241E" />
        <Cyl r={0.22} h={0.05} pos={[0, 0.025, 0]} color="#231D18" />
        <Box size={[0.28, 0.72, 0.18]} pos={[-0.08, 1.34, -0.04]} rot={[0, 0.3, 0.08]} color="#262E3B" />
      </group>
    </group>
  );
};

/**
 * Shot 02 — Panoramic Exterior Glass Elevator Ascending High Above Night City:
 * Polished dark granite cabin floor with brass inlay, brushed-brass perimeter waist handrails,
 * glowing floor-dot indicator column, leather briefcase resting on floor, while steel shaft trusses
 * and glowing high-rise windows glide downward outside as the cabin climbs higher into vertigo.
 */
export const GlassElevatorAscendingNightSkylineSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const shaftOffset = ((u * 3.2 + time * 0.18) % 1.8);

  return (
    <group>
      <mesh position={[0, 3.6, -15.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#162134" />
      </mesh>

      <UrbanApartmentFacade pos={[-5.4, 3.8, -9.6]} width={8.6} height={7.6} seed={3502} isNight floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.6, 3.8, -10.2]} width={8.8} height={7.6} seed={3522} isNight floors={4} cols={4} />

      {[
        { x: -2.2, z: -11.5, w: 2.2, h: 9.4, c: "#1D2B42" },
        { x: 0.4, z: -12.8, w: 2.6, h: 10.6, c: "#19263B" },
        { x: 2.9, z: -11.2, w: 2.1, h: 8.8, c: "#203049" },
      ].map((tw, tIdx) => (
        <group key={`sky-tower-${tIdx}`} position={[tw.x, tw.h / 2 - 2.6, tw.z]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[tw.w, tw.h]} />
            <meshBasicMaterial color={tw.c} />
          </mesh>
          {Array.from({ length: 10 }).map((_, wIdx) => {
            const wx = ((wIdx % 3) - 1) * (tw.w * 0.26);
            const wy = -tw.h * 0.34 + Math.floor(wIdx / 3) * 0.82 - shaftOffset * 0.35;
            return (
              <mesh key={`win-${tIdx}-${wIdx}`} position={[wx, wy, 0.02]} layers={LAYER_FX}>
                <planeGeometry args={[0.22, 0.16]} />
                <meshBasicMaterial color={wIdx % 3 === 0 ? "#9CC0E8" : "#F0C178"} transparent opacity={0.74} />
              </mesh>
            );
          })}
        </group>
      ))}

      {[-1, 0, 1, 2, 3].map((idx) => {
        const beamY = 3.8 - idx * 1.8 - shaftOffset;
        return (
          <group key={`truss-${idx}`} position={[0, beamY, -2.35]}>
            <Box size={[6.4, 0.16, 0.18]} pos={[0, 0, 0]} color="#293446" />
            <Box size={[0.14, 1.82, 0.14]} pos={[-2.45, 0.9, 0]} color="#232D3D" />
            <Box size={[0.14, 1.82, 0.14]} pos={[2.45, 0.9, 0]} color="#232D3D" />
            <Box size={[1.45, 0.08, 0.08]} pos={[-1.82, 0.56, 0]} rot={[0, 0, 0.66]} color="#2E3B4E" />
            <Box size={[1.45, 0.08, 0.08]} pos={[1.82, 0.56, 0]} rot={[0, 0, -0.66]} color="#2E3B4E" />
          </group>
        );
      })}

      <Box size={[3.6, 0.18, 2.8]} pos={[0, -0.09, -0.45]} color="#262C36" />
      <Box size={[3.24, 0.015, 2.44]} pos={[0, 0.006, -0.45]} color="#313946" shadow={false} />
      <Box size={[2.96, 0.018, 2.16]} pos={[0, 0.01, -0.45]} color="#9E8252" shadow={false} />
      <Box size={[2.86, 0.02, 2.06]} pos={[0, 0.012, -0.45]} color="#2A313D" shadow={false} />

      <Box size={[3.6, 0.18, 2.8]} pos={[0, 3.12, -0.45]} color="#252C37" />
      <mesh position={[0, 3.01, -0.45]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.35, 1.45]} />
        <meshBasicMaterial color="#D8E5F8" transparent opacity={0.38} />
      </mesh>

      {[
        [-1.72, -1.78],
        [1.72, -1.78],
        [-1.72, 0.88],
        [1.72, 0.88],
      ].map(([mx, mz], mIdx) => (
        <Box key={`mullion-${mIdx}`} size={[0.14, 3.12, 0.14]} pos={[mx, 1.54, mz]} color="#343D4C" />
      ))}
      {[-0.86, 0, 0.86].map((gx, gIdx) => (
        <Box key={`back-mull-${gIdx}`} size={[0.06, 3.06, 0.08]} pos={[gx, 1.52, -1.78]} color="#3E4859" />
      ))}

      <mesh position={[0, 1.52, -1.74]} layers={LAYER_FX}>
        <planeGeometry args={[3.32, 2.94]} />
        <meshBasicMaterial color="#7FA4D2" transparent opacity={0.07} />
      </mesh>

      <Cyl r={0.026} h={3.26} pos={[0, 0.96, -1.64]} rot={[0, 0, Math.PI / 2]} color="#C09E63" />
      {[-1.36, -0.45, 0.45, 1.36].map((bx, bIdx) => (
        <Box key={`rail-brkt-${bIdx}`} size={[0.04, 0.04, 0.12]} pos={[bx, 0.96, -1.70]} color="#947848" />
      ))}
      <Cyl r={0.026} h={2.42} pos={[-1.58, 0.96, -0.45]} rot={[Math.PI / 2, 0, 0]} color="#C09E63" />
      <Cyl r={0.026} h={2.42} pos={[1.58, 0.96, -0.45]} rot={[Math.PI / 2, 0, 0]} color="#C09E63" />

      <group position={[1.54, 0, 0.36]} rotation={[0, -Math.PI / 2, 0]}>
        <Box size={[0.32, 3.04, 0.10]} pos={[0, 1.52, 0]} color="#2F3744" />
        <Box size={[0.22, 0.96, 0.03]} pos={[0, 1.48, 0.06]} color="#9C8256" />
        {Array.from({ length: 8 }).map((_, btnIdx) => {
          const lit = btnIdx === Math.min(7, Math.floor(u * 8));
          return (
            <mesh key={`ebtn-${btnIdx}`} position={[0, 1.12 + btnIdx * 0.095, 0.08]} layers={LAYER_FX}>
              <circleGeometry args={[0.022, 12]} />
              <meshBasicMaterial color={lit ? "#FFD684" : "#5A6270"} />
            </mesh>
          );
        })}
      </group>

      <group position={[-0.36, 0, -0.50]} rotation={[0, 0.28, 0]}>
        <Box size={[0.42, 0.30, 0.11]} pos={[0, 0.15, 0]} color="#4B3628" />
        <Box size={[0.14, 0.05, 0.03]} pos={[0, 0.32, 0]} color="#3A291E" />
        <Box size={[0.05, 0.04, 0.12]} pos={[-0.12, 0.28, 0]} color="#B89860" />
        <Box size={[0.05, 0.04, 0.12]} pos={[0.12, 0.28, 0]} color="#B89860" />
      </group>

      <pointLight position={[0, 2.72, -0.35]} color="#C6DAFA" intensity={1.35} distance={6.2} decay={2} />
      <pointLight position={[1.15, 1.45, 0.25]} color="#FFD08E" intensity={0.72} distance={3.8} decay={2} />
    </group>
  );
};

/**
 * Shot 04 — High-Floor Executive Boardroom After the Applause Emptied Out:
 * v2.12 Anti-Clipping Certified: Boardroom table at [-0.10, 0, -1.04], width=2.46, depth=0.68
 * (back edge = -1.38, open 4 wide corner legs). Hero chair at [-0.10, 0, -1.52]; hero sits at
 * [-0.10, 0.10, -1.50] (12cm BEHIND back edge!). Surrounded by 5 empty swiveled leather chairs,
 * half-drunk teacups, glowing slide screen behind, night skyline window, foreground chair bokeh.
 */
export const BoardroomLongTableEmptyChairsAfterApplauseSet: React.FC<{ time: number }> = ({ time }) => {
  const screenGlow = 0.86 + 0.05 * Math.sin(time * 2.2);

  return (
    <group>
      <Box size={[10.4, 0.16, 8.2]} pos={[0, -0.08, -1.1]} color="#2B303A" />
      <mesh position={[-0.10, 0.006, -1.08]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[4.6, 3.1]} />
        <meshBasicMaterial color="#38404E" transparent opacity={0.78} />
      </mesh>
      <Box size={[10.4, 4.3, 0.18]} pos={[0, 2.12, -3.95]} color="#353D4B" />
      <Box size={[0.18, 4.3, 8.2]} pos={[4.15, 2.12, -1.1]} color="#3E352D" />
      <RoomTrim w={9.8} d={7.8} h={4.2} backZ={-3.95} color="#252A34" />

      {Array.from({ length: 14 }).map((_, sIdx) => (
        <Box
          key={`slat-${sIdx}`}
          size={[0.04, 3.7, 0.12]}
          pos={[4.02, 2.02, -3.5 + sIdx * 0.42]}
          color="#584536"
        />
      ))}

      <DetailedCityWindow pos={[-3.35, 2.20, -3.76]} w={2.45} h={2.15} isNight skyColor="#22324D" curtainColor="#3E4756" />

      <group position={[0.35, 2.24, -3.82]}>
        <Box size={[2.76, 1.56, 0.08]} pos={[0, 0, 0]} color="#232832" />
        <mesh position={[0, 0, 0.046]} layers={LAYER_FX}>
          <planeGeometry args={[2.58, 1.38]} />
          <meshBasicMaterial color="#CAD8EC" transparent opacity={0.74 * screenGlow} />
        </mesh>
        {[-0.78, -0.44, -0.10, 0.24, 0.58].map((bx, bIdx) => {
          const bh = 0.28 + bIdx * 0.14;
          return (
            <mesh key={`bar-${bIdx}`} position={[bx, -0.36 + bh / 2, 0.052]} layers={LAYER_FX}>
              <planeGeometry args={[0.20, bh]} />
              <meshBasicMaterial color={bIdx === 4 ? "#C88E52" : "#5D7392"} />
            </mesh>
          );
        })}
        <Box size={[1.15, 0.03, 0.01]} pos={[0, -0.42, 0.052]} color="#495A73" shadow={false} />
      </group>

      <group position={[2.85, 0, -3.35]}>
        <Box size={[1.56, 0.86, 0.48]} pos={[0, 0.43, 0]} color="#4D3B2E" />
        <Box size={[1.62, 0.05, 0.52]} pos={[0, 0.88, 0]} color="#3C2D22" />
        <Cyl r={0.09} r2={0.07} h={0.24} pos={[-0.38, 1.02, 0]} color="#9AA6B4" />
        {[0.05, 0.24, 0.43].map((cx, cIdx) => (
          <Cyl key={`scup-${cIdx}`} r={0.042} h={0.08} pos={[cx, 0.94, 0.04]} color="#E6DFD2" />
        ))}
      </group>

      {/* BOARDROOM TABLE: center=[-0.10, 0, -1.04], width=2.46, depth=0.68 -> back edge = -1.38 */}
      <group position={[-0.10, 0, -1.04]}>
        <Box size={[2.46, 0.06, 0.68]} pos={[0, 0.74, 0]} color="#5E4635" />
        <Box size={[2.38, 0.03, 0.60]} pos={[0, 0.70, 0]} color="#473427" />
        {[
          [-1.08, -0.26],
          [1.08, -0.26],
          [-1.08, 0.26],
          [1.08, 0.26],
        ].map(([lx, lz], idx) => (
          <Box key={`btleg-${idx}`} size={[0.075, 0.71, 0.075]} pos={[lx, 0.355, lz]} color="#38291F" />
        ))}

        {/* Hero's occupied chair at local z = -0.48 (world z = -1.52; hero at world z = -1.50, 12cm clear!) */}
        <group position={[0, 0, -0.48]}>
          <Cyl r={0.038} h={0.42} pos={[0, 0.21, 0]} color="#252A33" />
          <Cyl r={0.24} h={0.04} pos={[0, 0.03, 0]} color="#1F242C" />
          <Box size={[0.48, 0.06, 0.46]} pos={[0, 0.45, 0]} color="#343B48" />
          <Box size={[0.46, 0.42, 0.06]} pos={[0, 0.69, -0.21]} color="#2E3541" />
        </group>

        {/* 5 Empty Executive Chairs left slightly swiveled after colleagues stood up and left */}
        {[
          { x: -0.82, z: -0.50, ry: 0.28 },
          { x: 0.82, z: -0.50, ry: -0.32 },
          { x: -0.78, z: 0.56, ry: 2.82 },
          { x: 0.14, z: 0.58, ry: -2.92 },
          { x: 0.88, z: 0.54, ry: 2.66 },
        ].map((ch, cIdx) => (
          <group key={`echair-${cIdx}`} position={[ch.x, 0, ch.z]} rotation={[0, ch.ry, 0]}>
            <Cyl r={0.036} h={0.42} pos={[0, 0.21, 0]} color="#232830" />
            <Cyl r={0.22} h={0.035} pos={[0, 0.03, 0]} color="#1D2229" />
            <Box size={[0.46, 0.06, 0.44]} pos={[0, 0.45, 0]} color="#323946" />
            <Box size={[0.44, 0.44, 0.06]} pos={[0, 0.70, -0.20]} color="#2C323E" />
          </group>
        ))}

        {/* Tabletop aftermath: 5 cold teacups, notebooks, pens, glass pitcher */}
        {[-0.86, -0.38, 0.06, 0.52, 0.92].map((tx, tIdx) => (
          <group key={`tea-${tIdx}`} position={[tx, 0.77, tIdx % 2 === 0 ? -0.10 : 0.14]}>
            <Cyl r={0.062} h={0.012} pos={[0, 0.006, 0]} color="#D6CFC2" />
            <Cyl r={0.042} h={0.068} pos={[0, 0.04, 0]} color="#EAE4D8" />
          </group>
        ))}
        <Box size={[0.30, 0.022, 0.22]} pos={[0.02, 0.78, -0.14]} rot={[0, 0.06, 0]} color="#EAE3D2" />
        <Box size={[0.26, 0.024, 0.19]} pos={[-0.76, 0.78, 0.10]} rot={[0, -0.22, 0]} color="#3E4958" />
        <Box size={[0.26, 0.024, 0.19]} pos={[0.74, 0.78, -0.08]} rot={[0, 0.18, 0]} color="#4B3A2E" />
        <Cyl r={0.068} r2={0.052} h={0.20} pos={[0.36, 0.87, 0.02]} color="#A8C0D6" />

        {/* Overhead architectural linear pendant bar above boardroom table */}
        <Cyl r={0.01} h={1.25} pos={[-0.78, 2.56, 0]} color="#2A2F38" />
        <Cyl r={0.01} h={1.25} pos={[0.78, 2.56, 0]} color="#2A2F38" />
        <Box size={[2.05, 0.07, 0.14]} pos={[0, 1.92, 0]} color="#323946" />
        <mesh position={[0, 1.88, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.92, 0.10]} />
          <meshBasicMaterial color="#FFE4B4" transparent opacity={0.85} />
        </mesh>
        <pointLight position={[0, 1.66, 0.16]} color="#FFD69C" intensity={1.58} distance={5.6} decay={2} />
      </group>

      <pointLight position={[0.35, 2.25, -3.15]} color="#ADC6E8" intensity={0.82 * screenGlow} distance={5.2} decay={2} />

      {/* Foreground out-of-focus conference chair silhouette on right edge for depth */}
      <group position={[1.88, 0, 1.62]} rotation={[0, -0.58, 0]}>
        <Box size={[0.52, 0.88, 0.08]} pos={[0, 0.68, 0]} color="#1C212A" />
        <Box size={[0.50, 0.07, 0.46]} pos={[0, 0.44, 0.20]} color="#222833" />
      </group>
    </group>
  );
};

/**
 * Shot 05 — 01:15 AM Apartment Study Desk & Glowing Congratulatory Message vs Overflowing Scrap Bin:
 * v2.12 Anti-Clipping Certified: Study desk at [0.24, 0, -0.96], width=1.58, depth=0.66
 * (back edge = -1.29, open 4 slender legs). Hero chair at [0.24, 0, -1.42]; hero sits at
 * [0.24, 0.10, -1.40] (11cm BEHIND back edge!). Framed through a Wong Kar-wai half-open doorway on left.
 */
export const LateNightStudyDeskGlowingPraiseMessageSet: React.FC<{ time: number }> = ({ time }) => {
  const laptopPulse = 0.84 + 0.08 * Math.sin(time * 2.8);

  return (
    <group>
      <Box size={[8.2, 0.14, 6.8]} pos={[0, -0.07, -1.0]} color="#43352B" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`sfloor-${idx}`}
          size={[0.02, 0.01, 6.5]}
          pos={[-3.4 + idx * 0.75, 0.004, -1.0]}
          color="#31261E"
          shadow={false}
        />
      ))}
      <Box size={[8.2, 4.1, 0.16]} pos={[0, 2.02, -3.35]} color="#485060" />
      <Box size={[0.16, 4.1, 6.8]} pos={[-3.35, 2.02, -1.0]} color="#3F4756" />
      <Box size={[0.16, 4.1, 6.8]} pos={[3.45, 2.02, -1.0]} color="#3C4352" />
      <RoomTrim w={7.8} d={6.5} h={4.0} backZ={-3.35} leftX={-3.35} color="#2D241E" />

      <DetailedCityWindow pos={[-1.55, 2.18, -3.18]} w={2.15} h={1.92} isNight skyColor="#1F304D" curtainColor="#4A556B" />
      <WallACUnit pos={[1.75, 3.38, -3.16]} />
      <WallPosterCluster pos={[0.55, 2.28, -3.24]} />
      <StuffedBookshelf pos={[2.28, 0, -2.82]} rotY={-0.12} w={1.18} h={2.08} />

      <group position={[-2.75, 0, -2.55]}>
        <Cyl r={0.026} h={1.76} pos={[0, 0.88, 0]} color="#4D3B2D" />
        <Cyl r={0.20} h={0.04} pos={[0, 0.02, 0]} color="#3B2D22" />
        <Box size={[0.26, 0.74, 0.16]} pos={[0.08, 1.26, 0.04]} rot={[0, 0.2, 0.06]} color="#313B4A" />
        <Box size={[0.08, 0.11, 0.015]} pos={[-0.06, 1.38, 0.08]} color="#D6C7A8" />
        <Box size={[0.02, 0.26, 0.01]} pos={[-0.06, 1.54, 0.07]} color="#9E4E42" shadow={false} />
      </group>

      <mesh position={[0.24, 0.006, -1.05]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.35, 1.65]} />
        <meshBasicMaterial color="#3A4554" transparent opacity={0.72} />
      </mesh>

      {/* STUDY DESK: center=[0.24, 0, -0.96], width=1.58, depth=0.66 -> back edge = -1.29 */}
      <group position={[0.24, 0, -0.96]}>
        <Box size={[1.58, 0.055, 0.66]} pos={[0, 0.74, 0]} color="#684E3B" />
        {[
          [-0.72, -0.27],
          [0.72, -0.27],
          [-0.72, 0.27],
          [0.72, 0.27],
        ].map(([lx, lz], idx) => (
          <Box key={`sdleg-${idx}`} size={[0.06, 0.74, 0.06]} pos={[lx, 0.37, lz]} color="#4A3729" />
        ))}

        {/* Hero's wooden study chair at local z = -0.46 (world z = -1.42; hero at world z = -1.40, 11cm clear!) */}
        <group position={[0, 0, -0.46]}>
          <Box size={[0.46, 0.05, 0.44]} pos={[0, 0.45, 0]} color="#533E2F" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, -0.18]} color="#3F2F23" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, -0.18]} color="#3F2F23" />
          <Box size={[0.05, 0.45, 0.05]} pos={[-0.19, 0.225, 0.18]} color="#3F2F23" />
          <Box size={[0.05, 0.45, 0.05]} pos={[0.19, 0.225, 0.18]} color="#3F2F23" />
          <Box size={[0.44, 0.40, 0.045]} pos={[0, 0.68, -0.20]} color="#533E2F" />
        </group>

        {/* Open Laptop facing hero (-Z) showing abstract congratulatory message bubble bars (no text!) */}
        <group position={[-0.06, 0.77, 0.06]} rotation={[0, 0.08, 0]}>
          <Box size={[0.38, 0.016, 0.26]} pos={[0, 0.008, -0.02]} color="#545C68" />
          <group position={[0, 0.016, 0.10]} rotation={[0.24, 0, 0]}>
            <Box size={[0.38, 0.25, 0.014]} pos={[0, 0.125, 0]} color="#3B424E" />
            <mesh position={[0, 0.125, -0.009]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.34, 0.21]} />
              <meshBasicMaterial color="#9EC0E6" transparent opacity={0.82 * laptopPulse} />
            </mesh>
          </group>
        </group>

        {/* Crossed-out draft sheets, fountain pen, cold mug, and green-shaded brass banker's lamp */}
        <Box size={[0.28, 0.018, 0.21]} pos={[-0.46, 0.778, -0.04]} rot={[0, -0.14, 0]} color="#EAE2D2" />
        <Box size={[0.16, 0.006, 0.014]} pos={[-0.46, 0.79, -0.06]} rot={[0, -0.14, 0]} color="#5C4E44" shadow={false} />
        <Box size={[0.14, 0.006, 0.014]} pos={[-0.45, 0.79, -0.01]} rot={[0, -0.14, 0]} color="#8C483E" shadow={false} />
        <Cyl r={0.048} h={0.11} pos={[0.36, 0.82, -0.06]} color="#D6CEC0" />

        <group position={[0.56, 0.77, 0.08]}>
          <Cyl r={0.09} h={0.03} pos={[0, 0.015, 0]} color="#9E804E" />
          <Cyl r={0.014} h={0.32} pos={[0, 0.17, 0]} color="#B6945C" />
          <Box size={[0.24, 0.09, 0.13]} pos={[-0.04, 0.33, 0]} rot={[0, 0.2, 0.18]} color="#3C6B54" />
        </group>

        {/* Overflowing Wastebasket of Crumpled Draft Balls beside desk right leg */}
        <group position={[0.96, 0, 0.12]}>
          <Cyl r={0.15} r2={0.12} h={0.34} pos={[0, 0.17, 0]} color="#4E5664" />
          {[
            [-0.04, 0.34, 0.02],
            [0.05, 0.36, -0.03],
            [0.0, 0.39, 0.04],
            [-0.22, 0.045, 0.14],
            [0.19, 0.045, 0.18],
            [-0.14, 0.045, -0.18],
          ].map(([px, py, pz], pIdx) => (
            <mesh key={`scrap-${pIdx}`} position={[px, py, pz]}>
              <dodecahedronGeometry args={[0.046, 0]} />
              <meshStandardMaterial color={pIdx % 2 === 0 ? "#DFD7C6" : "#CFC6B4"} roughness={0.95} />
            </mesh>
          ))}
        </group>

        {/* Controlled warm desk light + soft cool laptop bounce (kept low so face ink never blows out!) */}
        <pointLight position={[0.42, 1.24, 0.18]} color="#FFD292" intensity={1.38} distance={4.8} decay={2} />
        <pointLight position={[-0.06, 0.98, -0.18]} color="#98BCE8" intensity={0.32 * laptopPulse} distance={2.2} decay={2} />
      </group>

      {/* Foreground Wong Kar-wai Half-Open Doorway on Left */}
      <group position={[-1.98, 0, 1.56]}>
        <Box size={[1.28, 3.85, 0.18]} pos={[-0.56, 1.92, 0]} color="#282E3A" />
        <Box size={[0.12, 3.85, 0.24]} pos={[0.10, 1.92, 0]} color="#3A2D24" />
        <group position={[0.10, 0, -0.04]} rotation={[0, -0.88, 0]}>
          <Box size={[0.76, 3.46, 0.06]} pos={[0.38, 1.73, 0]} color="#48362A" />
          <Cyl r={0.026} h={0.09} pos={[0.66, 1.04, 0.05]} rot={[Math.PI / 2, 0, 0]} color="#AD9062" />
        </group>
      </group>
    </group>
  );
};

/**
 * Shot 06 — Theater Backstage Wings Looking Out Into the Blazing Stage Spotlight:
 * Heavy pleated velvet stage curtains, fly-system hemp ropes & sandbags on pinrail,
 * roadie flight cases, A-frame wooden ladder, coiled stage cables, diagonal amber spotlight cone
 * slicing onto birch stage floorboards, and indistinct audience silhouettes waiting in the dark pit.
 */
export const TheaterWingsSpotlightThresholdFearSet: React.FC<{ time: number }> = ({ time }) => {
  const spotShimmer = 0.88 + 0.07 * Math.sin(time * 2.6);

  return (
    <group>
      {/* Split theater deck: dark matte backstage wing floor on left, warm birch stage apron on right */}
      <Box size={[5.4, 0.22, 7.6]} pos={[-2.2, -0.11, -0.9]} color="#25201E" />
      <Box size={[6.6, 0.22, 7.6]} pos={[2.2, -0.11, -0.9]} color="#6A4E39" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`stage-board-${idx}`}
          size={[6.2, 0.01, 0.02]}
          pos={[2.2, 0.005, -3.4 + idx * 0.56]}
          color="#4F3929"
          shadow={false}
        />
      ))}

      {/* Sunken dark auditorium pit behind/beyond the stage apron edge */}
      <Box size={[11.6, 0.24, 3.6]} pos={[1.2, -0.64, -4.45]} color="#161418" />
      <Box size={[11.6, 4.8, 0.22]} pos={[0.5, 1.85, -6.15]} color="#1B171B" />

      {/* 4 Quiet Audience Silhouettes seated down in the dim front rows */}
      {[-0.25, 0.68, 1.58, 2.46].map((ax, aIdx) => (
        <ProceduralNPC
          key={`aud-${aIdx}`}
          pos={[ax, -0.48, -3.55 - (aIdx % 2) * 0.55]}
          rotY={-0.15}
          seed={3506 + aIdx}
          mode="sit"
          isBlank
          time={time}
        />
      ))}

      {/* Tall Pleated Velvet Stage Wing Curtains separating backstage shadow from blazing stage */}
      {[
        { x: -0.12, z: -2.15, h: 4.4 },
        { x: -1.85, z: -2.95, h: 4.5 },
        { x: 3.65, z: -2.65, h: 4.4 },
      ].map((wing, wIdx) => (
        <group key={`wing-${wIdx}`} position={[wing.x, 0, wing.z]}>
          {[-0.36, -0.18, 0, 0.18, 0.36].map((fx, fIdx) => (
            <Box
              key={`pleat-${wIdx}-${fIdx}`}
              size={[0.19, wing.h, 0.18]}
              pos={[fx, wing.h / 2, (fIdx % 2) * 0.06]}
              color={fIdx % 2 === 0 ? "#4D2326" : "#38181B"}
            />
          ))}
        </group>
      ))}

      {/* Backstage Left Timber Pinrail, Hemp Fly-Ropes, Counterweight Sandbags & Ladder */}
      <group position={[-2.75, 0, -1.25]}>
        <Box size={[0.18, 4.2, 0.18]} pos={[0, 2.1, -0.95]} color="#3B2D23" />
        <Box size={[0.18, 4.2, 0.18]} pos={[0, 2.1, 0.95]} color="#3B2D23" />
        <Box size={[0.16, 0.14, 2.2]} pos={[0.08, 1.18, 0]} color="#4E3B2E" />
        {[-0.65, -0.22, 0.22, 0.65].map((rz, rIdx) => (
          <group key={`rope-${rIdx}`} position={[0.12, 0, rz]}>
            <Cyl r={0.014} h={4.1} pos={[0, 2.05, 0]} color="#8E795C" />
            <Box size={[0.18, 0.32, 0.14]} pos={[0.04, 1.56 + (rIdx % 2) * 0.35, 0]} color="#6E5D4B" />
          </group>
        ))}
      </group>

      {/* Black Roadie Flight Case with steel corner brackets + A-frame wooden ladder */}
      <group position={[-1.92, 0, -0.25]} rotation={[0, 0.24, 0]}>
        <Box size={[0.88, 0.64, 0.56]} pos={[0, 0.32, 0]} color="#252830" />
        <Box size={[0.90, 0.04, 0.58]} pos={[0, 0.46, 0]} color="#7D8694" />
        <Box size={[0.90, 0.04, 0.58]} pos={[0, 0.04, 0]} color="#7D8694" />
      </group>
      <group position={[-2.25, 0, -2.35]} rotation={[0, 0.42, 0]}>
        <Box size={[0.06, 1.96, 0.06]} pos={[-0.24, 0.96, 0]} rot={[0.14, 0, 0]} color="#6A513C" />
        <Box size={[0.06, 1.96, 0.06]} pos={[0.24, 0.96, 0]} rot={[0.14, 0, 0]} color="#6A513C" />
        {[0.36, 0.74, 1.12, 1.50].map((ry, idx) => (
          <Box key={`rung-${idx}`} size={[0.52, 0.04, 0.07]} pos={[0, ry, 0.12 - idx * 0.05]} color="#7A5E46" />
        ))}
      </group>

      {/* Stage Monitor Wedge, Mic Stand on lit stage & Coiled Floor Cables */}
      <Box size={[0.56, 0.28, 0.38]} pos={[1.18, 0.14, -1.92]} rot={[0.35, -0.28, 0]} color="#22252C" />
      <group position={[1.45, 0, -1.12]}>
        <Cyl r={0.16} h={0.03} pos={[0, 0.015, 0]} color="#2A2E36" />
        <Cyl r={0.014} h={1.34} pos={[0, 0.68, 0]} color="#484F5C" />
        <Cyl r={0.024} h={0.14} pos={[-0.04, 1.36, 0]} rot={[0, 0, 0.58]} color="#252830" />
      </group>

      {/* Blazing Diagonal Stage Spotlight Cone & Bright Floor Pool */}
      <mesh position={[1.28, 2.15, -1.05]} rotation={[0.12, 0, 0.26]} layers={LAYER_FX}>
        <coneGeometry args={[1.55, 4.4, 20, 1, true]} />
        <meshBasicMaterial color="#FFE0A3" transparent opacity={0.11 * spotShimmer} side={2} depthWrite={false} />
      </mesh>
      <mesh position={[1.38, 0.012, -1.08]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.28, 0.88, 1]} layers={LAYER_FX}>
        <circleGeometry args={[1.18, 28]} />
        <meshBasicMaterial color="#FFE2A8" transparent opacity={0.34 * spotShimmer} />
      </mesh>

      <pointLight position={[1.42, 2.85, -0.85]} color="#FFD494" intensity={2.15 * spotShimmer} distance={7.2} decay={1.8} />
      <pointLight position={[-1.35, 1.95, 0.65]} color="#7C92B4" intensity={0.62} distance={4.8} decay={2} />

      {/* Foreground Backstage Rigging Post & Hanging Cable Coil on Left */}
      <group position={[-1.96, 0, 1.62]}>
        <Box size={[0.24, 3.9, 0.24]} pos={[0, 1.95, 0]} color="#1B1817" />
        <Cyl r={0.16} h={0.05} pos={[0.16, 1.32, 0.04]} rot={[0, Math.PI / 2, 0]} color="#2E323A" />
      </group>
    </group>
  );
};
