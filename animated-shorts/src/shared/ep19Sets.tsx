// ep19 sets — Rebuilt directly from public/video/4.mp4 (brighter vibrant lighting, wider breathing framing,
// dusk amusement carousel + giraffe chart, subway grey crowd tunnel, bright cobalt-blue night study desk).
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { walkPose } from "../engine/ling/poseRig";

/** Upgraded v2.2 Bright Ling Post Look tuned from 4.mp4: cleaner, brighter, lighter vignette, fresher colors */
export const LING_BRIGHT = {
  boil: 1.65, boilFps: 10, paper: 1, grain: 0.04, saturation: 0.92, ink: 0.94,
} as const;

// ---------------------------------------------------------------------------
// 1. DUSK AMUSEMENT PARK CAROUSEL + GIRAFFE HEIGHT CHART (ref 4.mp4 @1s)
// ---------------------------------------------------------------------------
export const carouselDuskLook: Look = {
  ...LING_BRIGHT,
  fog: "#7C6D7A", fogNear: 9, fogFar: 32,
  sun: { pos: [-1.5, 5.5, 4.0], color: "#FFE6BE", intensity: 1.85, shadow: 14 },
  hemi: { sky: "#D8BECC", ground: "#5C6C86", intensity: 0.95 },
  ambient: 0.26, exposure: 1.14, focus: 4.6, aperture: 0.26,
  warm: "#FFD092", cool: "#6D82A4", vignette: 0.32,
};

export const AmusementCarouselSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Warm tiled amusement plaza floor */}
    <Box size={[22, 0.2, 18]} pos={[0, -0.1, -3]} color="#7D7274" shadow={false} />
    {Array.from({ length: 10 }).map((_, i) => (
      <mesh key={i} position={[-4.5 + i * 1.0, 0.012, 0.8 + (i % 3) * 0.45]} layers={LAYER_FX}>
        <circleGeometry args={[0.028, 8]} /><meshBasicMaterial color="#E6C98C" />
      </mesh>
    ))}

    {/* Glowing warm carousel pavilion on left background */}
    <group position={[-3.2, 0, -4.4]}>
      <Cyl r={0.55} r2={0.55} h={2.6} pos={[0, 1.3, 0]} color="#FFF2D6" emissive="#FFCE82" emissiveIntensity={1.1} />
      <Cyl r={2.8} r2={2.6} h={0.42} pos={[0, 2.75, 0]} color="#B86B46" />
      <Cyl r={2.7} r2={2.7} h={0.08} pos={[0, 2.52, 0]} color="#FFE2A4" emissive="#FFC46C" emissiveIntensity={1.4} />
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2 + time * 0.45;
        return (
          <group key={i}>
            <Cyl r={0.025} h={2.5} pos={[Math.cos(a) * 2.1, 1.25, Math.sin(a) * 2.1]} color="#D6A86E" />
            <mesh position={[Math.cos(a) * 2.6, 2.72, Math.sin(a) * 2.6]} layers={LAYER_FX}>
              <sphereGeometry args={[0.09, 10, 8]} /><meshBasicMaterial color="#FFF6DC" />
            </mesh>
          </group>
        );
      })}
      <pointLight position={[0, 2.2, 0.8]} color="#FFBE72" intensity={8.5} distance={10} decay={1.6} />
    </group>

    {/* Illuminated park ticket booth behind right */}
    <group position={[1.1, 0, -4.2]}>
      <Box size={[1.55, 2.4, 1.2]} pos={[0, 1.2, 0]} color="#8C999E" />
      <mesh position={[0, 1.35, 0.62]} layers={LAYER_FX}>
        <planeGeometry args={[1.05, 0.92]} /><meshBasicMaterial color="#FFF4CC" />
      </mesh>
      <pointLight position={[0, 1.4, 1.1]} color="#FFE29A" intensity={4.0} distance={6} decay={2} />
    </group>

    {/* Distant carousel tent cables + warm bokeh fairy light strings across dusk sky (LAYER_FX) */}
    {[-2.2, -0.6, 0.9, 2.4, 3.8].map((x, idx) => (
      <group key={x}>
        <Cyl r={0.012} h={5.5} pos={[x, 3.2, -5.8]} rot={[0, 0, (idx - 2) * 0.22]} color="#524A56" />
        {Array.from({ length: 6 }).map((__, j) => (
          <mesh key={j} position={[x + (j - 2.5) * 0.22, 2.4 + j * 0.42, -5.6]} layers={LAYER_FX}>
            <circleGeometry args={[0.065, 10]} /><meshBasicMaterial color="#FFEAB8" transparent opacity={0.85} />
          </mesh>
        ))}
      </group>
    ))}

    {/* Park bench + iron railing on right */}
    <Box size={[1.6, 0.08, 0.45]} pos={[-1.4, 0.46, -2.5]} color="#4B4850" />
    <Box size={[3.6, 0.06, 0.06]} pos={[4.4, 1.15, -2.2]} color="#2A2C34" />
    {Array.from({ length: 8 }).map((_, i) => (
      <Cyl key={i} r={0.02} h={1.15} pos={[2.8 + i * 0.44, 0.58, -2.2]} color="#2A2C34" />
    ))}

    {/* Center iconic wooden Giraffe Height Chart (exact 4.mp4 @1s prop!) */}
    <group position={[0.05, 0, 0.05]}>
      <Box size={[0.72, 0.12, 0.44]} pos={[0, 0.06, 0]} color="#4A3A2C" />
      <Box size={[0.50, 1.85, 0.28]} pos={[0, 1.04, 0]} color="#A87A46" />
      {/* Giraffe snout + ears */}
      <Box size={[0.42, 0.30, 0.26]} pos={[0.28, 1.82, 0]} color="#A87A46" />
      <Box size={[0.07, 0.18, 0.07]} pos={[-0.14, 2.04, 0]} color="#8C6234" />
      <Box size={[0.07, 0.18, 0.07]} pos={[-0.02, 2.04, 0]} color="#8C6234" />
      {/* Giraffe eye + dark brown spots (LAYER_FX) */}
      <mesh position={[0.26, 1.86, 0.145]} layers={LAYER_FX}>
        <circleGeometry args={[0.036, 10]} /><meshBasicMaterial color="#1A1614" />
      </mesh>
      {[[-0.08, 1.42, 0.22], [0.06, 1.02, 0.24], [-0.06, 0.58, 0.22]].map(([sx, sy, sw], i) => (
        <mesh key={i} position={[sx, sy, 0.146]} layers={LAYER_FX}>
          <planeGeometry args={[sw, sw * 0.9]} /><meshBasicMaterial color="#6D4B28" />
        </mesh>
      ))}
    </group>
  </group>
);

// ---------------------------------------------------------------------------
// 2. SUBWAY TUNNEL GREY CROWD VS BRIGHT WHITE HERO (ref 4.mp4 @85s)
// ---------------------------------------------------------------------------
export const subwayCrowdLook: Look = {
  ...LING_BRIGHT,
  fog: "#A6ABB4", fogNear: 10, fogFar: 32,
  sun: { pos: [0, 6, 4], color: "#F8F6F0", intensity: 1.75, shadow: 18 },
  hemi: { sky: "#D8DCE4", ground: "#7A7E86", intensity: 0.96 },
  ambient: 0.28, exposure: 1.12, focus: 4.5, aperture: 0.18,
  warm: "#FFF2D8", cool: "#768296", vignette: 0.28,
};

const CROWD_SLOTS: Array<[number, number, number]> = [
  [-2.25, 2.4, 0.1], [1.95, 2.0, 0.6], [-1.35, 1.1, 0.3], [1.25, 1.2, 0.8],
  [0.12, 1.5, 0.45], [-2.1, -0.4, 0.2], [2.1, -0.2, 0.7], [-1.15, -1.5, 0.5],
  [1.15, -1.6, 0.15], [-2.0, -3.0, 0.85], [1.85, -3.2, 0.4], [-0.95, -4.4, 0.65],
  [0.95, -4.5, 0.25], [-1.9, -6.0, 0.1], [1.7, -6.2, 0.55], [-0.8, -7.8, 0.75],
  [0.85, -8.0, 0.35], [-1.6, -9.6, 0.9], [1.5, -9.8, 0.5], [-0.5, -11.4, 0.2],
  [0.65, -11.6, 0.8],
];

export const SubwayCrowdTunnelSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Clean tiled subway corridor floor + warm sunlit far exit */}
    <Box size={[6.8, 0.2, 34]} pos={[0, -0.1, -8]} color="#A8ACB2" shadow={false} />
    {/* Iconic yellow tactile guide line running down the tunnel (LAYER_FX) */}
    <mesh position={[-0.32, 0.012, -8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[0.38, 34]} /><meshBasicMaterial color="#DFC452" />
    </mesh>
    {/* Subtle floor tile grid lines */}
    {Array.from({ length: 16 }).map((_, i) => (
      <mesh key={i} position={[0, 0.01, 4 - i * 1.6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[6.6, 0.025]} /><meshBasicMaterial color="#7C8088" transparent opacity={0.45} />
      </mesh>
    ))}
    {/* Ribbed grey subway tunnel walls + warm poster panels */}
    <Box size={[0.3, 4.6, 34]} pos={[-3.4, 2.2, -8]} color="#9A9EA6" />
    <Box size={[0.3, 4.6, 34]} pos={[3.4, 2.2, -8]} color="#9A9EA6" />
    {[-1, -7, -13].map((z) => (
      <group key={z}>
        <mesh position={[-3.22, 2.35, z]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.2, 1.35]} /><meshBasicMaterial color="#D8C6A2" />
        </mesh>
        <mesh position={[3.22, 2.35, z]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[2.2, 1.35]} /><meshBasicMaterial color="#D8C6A2" />
        </mesh>
      </group>
    ))}
    {/* Warm bright tunnel exit */}
    <mesh position={[0, 2.4, -22]} layers={LAYER_FX}>
      <planeGeometry args={[7, 5]} /><meshBasicMaterial color="#F6DFB6" />
    </mesh>

    {/* 21 Matte Grey Faceless Crowd NPCs walking forward away from camera (exact 4.mp4 @85s!) */}
    {CROWD_SLOTS.map(([x, z0, ph], i) => {
      const z = z0 - time * 1.15;
      return (
        <OrganicStickman3D
          key={i}
          pos={[x, 0, z]}
          rotY={Math.PI}
          isBlank
          pose={walkPose(time * 1.25 + ph)}
          time={time}
          headColor="#9BA0A8"
          scale={0.98}
        />
      );
    })}
  </group>
);

// ---------------------------------------------------------------------------
// 3. BRIGHT COBALT-BLUE NIGHT STUDY DESK (ref 4.mp4 @9s — clean, luminous, NEVER murky!)
// ---------------------------------------------------------------------------
export const cobaltDeskLook: Look = {
  ...LING_BRIGHT,
  fog: "#384664", fogNear: 7, fogFar: 24,
  sun: { pos: [-3.5, 4.2, 2.8], color: "#FFE2B8", intensity: 1.55, shadow: 10 },
  hemi: { sky: "#82A2DC", ground: "#7A6252", intensity: 0.92 },
  ambient: 0.25, exposure: 1.14, focus: 2.35, aperture: 0.22,
  warm: "#FFD49C", cool: "#5A7EBE", vignette: 0.30,
};

export const CobaltNightDeskSet: React.FC = () => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#9E7E62" shadow={false} />
    {/* Warm cream-tan room wall with clean warm bounce light */}
    <Box size={[10, 5.2, 0.22]} pos={[0, 2.5, -2.0]} color="#C8AC92" />
    <Box size={[0.22, 5.2, 8]} pos={[-2.6, 2.5, 0]} color="#D4B89B" />

    {/* Luminous COBALT-BLUE night window (4.mp4 @9s secret: bright blue sky + dark towers + yellow lit dots!) */}
    <group position={[0.15, 2.15, -1.86]}>
      <mesh position={[0, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[2.5, 2.3]} /><meshBasicMaterial color="#5A7EBD" />
      </mesh>
      {/* Distant dark slate skyscrapers inside window */}
      <mesh position={[-0.65, -0.32, 0.008]} layers={LAYER_FX}>
        <planeGeometry args={[0.52, 1.55]} /><meshBasicMaterial color="#374966" />
      </mesh>
      <mesh position={[0.18, -0.12, 0.008]} layers={LAYER_FX}>
        <planeGeometry args={[0.56, 1.9]} /><meshBasicMaterial color="#2D3D58" />
      </mesh>
      <mesh position={[0.85, -0.45, 0.008]} layers={LAYER_FX}>
        <planeGeometry args={[0.48, 1.25]} /><meshBasicMaterial color="#354662" />
      </mesh>
      {/* Bright warm yellow lit office windows */}
      <mesh position={[0.04, -0.16, 0.015]} layers={LAYER_FX}>
        <planeGeometry args={[0.11, 0.14]} /><meshBasicMaterial color="#FFE286" />
      </mesh>
      <mesh position={[0.82, -0.42, 0.015]} layers={LAYER_FX}>
        <planeGeometry args={[0.11, 0.14]} /><meshBasicMaterial color="#FFE286" />
      </mesh>
      {/* Clean light-grey window frame */}
      <Box size={[2.6, 0.09, 0.10]} pos={[0, -1.16, 0.04]} color="#B8BEC8" />
      <Box size={[0.08, 2.35, 0.10]} pos={[-0.22, 0, 0.04]} color="#B8BEC8" />
    </group>

    {/* Vertical purple-grey curtains on right side of window */}
    <Box size={[0.72, 3.6, 0.14]} pos={[1.55, 2.1, -1.78]} color="#6E748C" />

    {/* Study desk, crisp white notepad, mug, dark monitor */}
    <Box size={[2.35, 0.08, 1.05]} pos={[0.05, 0.80, -0.78]} color="#8C6E52" />
    <Box size={[0.08, 0.80, 0.88]} pos={[-1.02, 0.40, -0.78]} color="#5E4A38" />
    <Box size={[0.08, 0.80, 0.88]} pos={[1.12, 0.40, -0.78]} color="#5E4A38" />
    {/* Crisp paper sheet on desk (LAYER_FX) */}
    <mesh position={[-0.32, 0.848, -0.70]} rotation={[-Math.PI / 2, 0, 0.08]} layers={LAYER_FX}>
      <planeGeometry args={[0.42, 0.30]} /><meshBasicMaterial color="#F6F2EA" />
    </mesh>
    {/* Mug + dark monitor */}
    <Cyl r={0.075} r2={0.082} h={0.16} pos={[0.44, 0.92, -0.66]} color="#5E5650" />
    <Box size={[0.86, 0.56, 0.06]} pos={[0.56, 1.24, -1.10]} rot={[0, -0.22, 0]} color="#1D2026" />
    <Cyl r={0.04} h={0.22} pos={[0.56, 0.92, -1.12]} color="#262A32" />

    {/* Study chair tucked cleanly to the left-back so hero's V-bent arms & face are 100% unobstructed */}
    <Box size={[0.50, 0.06, 0.46]} pos={[-0.48, 0.46, -0.18]} color="#3A383A" />
    <Box size={[0.50, 0.44, 0.05]} pos={[-0.56, 0.68, 0.10]} rot={[0, 0.25, 0]} color="#3A383A" />

    {/* Colorful bookshelf on far right */}
    <group position={[2.05, 0, -0.75]}>
      <Box size={[0.92, 1.45, 0.46]} pos={[0, 0.72, 0]} color="#5E4838" />
      {Array.from({ length: 10 }).map((_, i) => (
        <Box key={i} size={[0.10, 0.30 + (i % 3) * 0.04, 0.32]}
          pos={[-0.32 + (i % 5) * 0.15, i < 5 ? 0.45 : 1.05, 0.05]}
          color={["#4E7498", "#C8624C", "#5E8C6A", "#D8A852", "#7E6A96"][i % 5]} />
      ))}
    </group>
    <pointLight position={[-1.4, 2.2, 0.6]} color="#FFD6A0" intensity={4.8} distance={7} decay={2} />
  </group>
);

// ---------------------------------------------------------------------------
// 4. BRIGHT SUNSET ALLEY LOOK (Upgraded 4.mp4 @197s brightness + warm/blue balance)
// ---------------------------------------------------------------------------
export const brightAlleyLook: Look = {
  ...LING_BRIGHT,
  fog: "#F2D4AC", fogNear: 7, fogFar: 34,
  sun: { pos: [0, 8, -20], color: "#FFE2B6", intensity: 2.2, shadow: 16 },
  hemi: { sky: "#FAE2C2", ground: "#6E7E96", intensity: 1.05 },
  ambient: 0.24, exposure: 1.14, focus: 4.5, aperture: 0.18,
  warm: "#FFC682", cool: "#667C9E", vignette: 0.28,
};
