import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";

// Re-export all 6 visually verified Mini-Diorama sets from ep11
export {
  SubwayPlatformSet,
  CozyBedroomSet,
  CinemaHallSet,
  BalanceScaleSet,
  RiversideBenchSet,
  BathroomMirrorSet,
  subwayLook,
  bedroomWarmLook,
  bedroomColdPhoneLook,
  cinemaHallLook,
  warehouseScaleLook,
  riversideBenchLook,
  bathroomMirrorLook,
} from "./ep11Sets";

// ============================================================================
// 7. STUDY DESK & CORKBOARD MINI-DIORAMA (Shots 5 & 14 — Procrastination vs Dawn Action!)
// ============================================================================

export const studyDeskNightLook: Look = {
  fog: "#17161a",
  fogNear: 9,
  fogFar: 24,
  sun: { pos: [2.2, 3.8, 2.0], color: "#ffd296", intensity: 0.95, shadow: 10 },
  hemi: { sky: "#596073", ground: "#28231e", intensity: 0.42 },
  ambient: 0.12,
  exposure: 1.06,
  focus: 2.9,
  aperture: 0.24,
  ink: 0.94,
  warm: "#ffbd6b",
  cool: "#384673",
  vignette: 0.54,
  saturation: 0.92,
};

export const studyDeskDawnLook: Look = {
  fog: "#2d2520",
  fogNear: 10,
  fogFar: 26,
  sun: { pos: [-3.2, 4.2, 2.4], color: "#ffda9e", intensity: 1.85, shadow: 10 },
  hemi: { sky: "#d4b592", ground: "#4a3e33", intensity: 0.72 },
  ambient: 0.22,
  exposure: 1.1,
  focus: 2.85,
  aperture: 0.22,
  ink: 0.94,
  warm: "#ffc77d",
  cool: "#4b5a7a",
  vignette: 0.42,
  saturation: 0.98,
};

export const StudyDeskSet: React.FC<{
  time: number;
  /** 0 = night study, 1 = golden morning dawn */
  dawnProgress?: number;
  /** Show glowing distracting smartphone on desk */
  phoneGlow?: number;
}> = ({ time, dawnProgress = 0, phoneGlow = 0 }) => {
  const minuteAngle = -(time * 0.45);
  const hourAngle = -(time * 0.08) - 0.8;

  return (
    <group>
      {/* Room Floor & Plaster Back Wall */}
      <Box size={[6.0, 0.15, 5.4]} pos={[0, -0.075, 0.2]} color="#6e5e4e" shadow={false} />
      <Box size={[6.0, 3.6, 0.2]} pos={[0, 1.8, -1.55]} color={dawnProgress > 0.5 ? "#c2b098" : "#9c8d7a"} shadow={false} />
      <Box size={[0.2, 3.6, 5.4]} pos={[-2.6, 1.8, 0.2]} color="#8c7d6b" shadow={false} />

      {/* Corkboard with Sticky Notes on LAYER_FX (zero dotted aliasing!) */}
      <group position={[-0.25, 1.82, -1.42]}>
        <Box size={[1.85, 0.98, 0.05]} pos={[0, 0, -0.02]} color="#5c4634" />
        <mesh position={[0, 0, 0.012]} layers={LAYER_FX}>
          <planeGeometry args={[1.72, 0.86]} />
          <meshStandardMaterial color="#a8845c" roughness={0.95} />
        </mesh>
        {/* Pinned Notes & To-Do Cards on LAYER_FX */}
        {[
          { x: -0.58, y: 0.18, c: "#efe4be", r: 0.04 },
          { x: -0.18, y: 0.12, c: "#e6d8cc", r: -0.05 },
          { x: 0.24, y: 0.20, c: "#d4e0d8", r: 0.03 },
          { x: 0.58, y: 0.04, c: "#ebd4c8", r: -0.04 },
          { x: -0.35, y: -0.18, c: "#f2ece1", r: 0.02 },
          { x: 0.18, y: -0.20, c: "#efe4be", r: -0.03 },
        ].map((n, i) => (
          <group key={`note-${i}`} position={[n.x, n.y, 0.018]} rotation={[0, 0, n.r]}>
            <mesh position={[0.008, -0.008, -0.002]} layers={LAYER_FX}>
              <planeGeometry args={[0.24, 0.24]} />
              <meshBasicMaterial color="#1a1715" transparent opacity={0.22} />
            </mesh>
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[0.23, 0.23]} />
              <meshStandardMaterial color={n.c} roughness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Round Wall Clock on Right Wall (LAYER_FX face & ticking hands!) */}
      <group position={[1.25, 2.08, -1.42]}>
        <Cyl r={0.28} r2={0.28} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#3a332e" />
        <mesh position={[0, 0, 0.032]} layers={LAYER_FX}>
          <circleGeometry args={[0.24, 24]} />
          <meshBasicMaterial color="#efe9dc" />
        </mesh>
        <group position={[0, 0, 0.038]} rotation={[0, 0, hourAngle]}>
          <mesh position={[0, 0.06, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.022, 0.13]} />
            <meshBasicMaterial color="#1b1918" />
          </mesh>
        </group>
        <group position={[0, 0, 0.042]} rotation={[0, 0, minuteAngle]}>
          <mesh position={[0, 0.085, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.014, 0.18]} />
            <meshBasicMaterial color="#9e4838" />
          </mesh>
        </group>
      </group>

      {/* Wooden Study Desk (Y = 0.76) */}
      <group position={[0, 0, -0.35]}>
        <Box size={[2.05, 0.07, 0.92]} pos={[0, 0.76, 0]} color="#876648" />
        {[-0.92, 0.92].map((lx) =>
          [-0.38, 0.38].map((lz) => (
            <Box key={`dl-${lx}-${lz}`} size={[0.07, 0.74, 0.07]} pos={[lx, 0.37, lz]} color="#543f2e" />
          )),
        )}

        {/* Stacked Books on Left Side */}
        <Box size={[0.34, 0.07, 0.25]} pos={[-0.72, 0.83, -0.14]} rot={[0, 0.08, 0]} color="#485c5e" />
        <Box size={[0.32, 0.07, 0.24]} pos={[-0.73, 0.90, -0.13]} rot={[0, -0.05, 0]} color="#8f4c3d" />
        <Box size={[0.30, 0.06, 0.22]} pos={[-0.71, 0.96, -0.15]} rot={[0, 0.12, 0]} color="#c9b48a" />

        {/* Open Notebook in Center of Desk (LAYER_FX pages) */}
        <group position={[-0.08, 0.802, 0.08]} rotation={[-Math.PI / 2, 0, 0.04]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[0.52, 0.34]} />
            <meshStandardMaterial color="#f2ece0" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0, 0.002]} layers={LAYER_FX}>
            <planeGeometry args={[0.012, 0.34]} />
            <meshBasicMaterial color="#6e6860" />
          </mesh>
        </group>

        {/* Warm Coffee Mug with Subtle Steam */}
        <group position={[-0.45, 0.80, 0.16]}>
          <Cyl r={0.055} r2={0.06} h={0.12} pos={[0, 0.06, 0]} color="#d4c7b4" />
          {[0, 1].map((si) => {
            const p = (time * 0.65 + si * 0.5) % 1;
            return (
              <mesh key={`ms-${si}`} position={[Math.sin(time * 2 + si) * 0.02, 0.16 + p * 0.32, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.018 + p * 0.02, 8, 8]} />
                <meshBasicMaterial color="#fff8eb" transparent opacity={Math.sin(p * Math.PI) * 0.22} depthWrite={false} />
              </mesh>
            );
          })}
        </group>

        {/* Distracting Glowing Smartphone on Desk Corner */}
        {phoneGlow > 0.02 && (
          <group position={[0.38, 0.81, 0.20]} rotation={[-Math.PI / 2, 0, -0.25]}>
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[0.12, 0.21]} />
              <meshBasicMaterial color="#a6d8ff" />
            </mesh>
            <pointLight position={[0, 0, 0.18]} color="#7ec6ff" intensity={phoneGlow * 2.2} distance={3.2} decay={2} />
          </group>
        )}

        {/* Articulated Warm Architect Desk Lamp on Right Side! */}
        <group position={[0.72, 0.80, -0.18]}>
          <Cyl r={0.12} r2={0.11} h={0.04} pos={[0, 0.02, 0]} color="#2f353b" />
          <Cyl r={0.018} h={0.45} pos={[0.04, 0.24, 0]} rot={[0, 0, -0.22]} color="#2f353b" />
          <Cyl r={0.016} h={0.42} pos={[-0.08, 0.54, 0.06]} rot={[0.15, 0, 0.68]} color="#2f353b" />
          <Cyl
            r={0.16}
            r2={0.06}
            h={0.18}
            pos={[-0.24, 0.60, 0.12]}
            rot={[0.18, 0, 0.28]}
            color="#364047"
            emissive="#ffca75"
            emissiveIntensity={0.4}
          />
          <pointLight
            position={[-0.28, 0.45, 0.18]}
            color="#ffc46b"
            intensity={8.5}
            distance={6.0}
            decay={2}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          {/* Translucent Warm Lamp Cone on LAYER_FX */}
          <mesh position={[-0.32, 0.28, 0.18]} rotation={[0, 0, 0.18]} layers={LAYER_FX}>
            <coneGeometry args={[0.52, 0.72, 20, 1, true]} />
            <meshBasicMaterial color="#ffd080" transparent opacity={0.10} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
};
