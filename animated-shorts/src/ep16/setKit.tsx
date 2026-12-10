import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { Look, V3 } from "../engine/Stage";

// ============================================================================
// EP16 — "TẠI SAO TA LUÔN CHUẨN BỊ CHO ĐIỀU TỒI TỆ NHẤT?"
// Ten brand-new mini-dioramas. Nothing here is reused from ep11/ep12/ep15:
// the old sets were only used as a style reference (chunky low-poly boxes,
// one real key light, ink edges, DOF).
// This file holds the shared helpers + the ten lighting presets.
// ============================================================================

export function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const c = cv.getContext("2d")!;
  draw(c);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Small paper note pinned to a wall. Lives on LAYER_FX by default. */
export const Note: React.FC<{
  pos: V3;
  rotY?: number;
  w?: number;
  h?: number;
  lines: string[];
  bg?: string;
  fg?: string;
  rotZ?: number;
  layer?: number;
}> = ({ pos, rotY = 0, w = 0.24, h = 0.3, lines, bg = "#efe3c4", fg = "#45403a", rotZ = 0, layer }) => {
  const tex = useMemo(
    () =>
      canvasTex(128, 160, (c) => {
        c.fillStyle = bg;
        c.fillRect(0, 0, 128, 160);
        c.strokeStyle = "rgba(0,0,0,0.14)";
        c.lineWidth = 2;
        c.strokeRect(7, 7, 114, 146);
        c.fillStyle = fg;
        c.font = "bold 22px Arial";
        c.textAlign = "center";
        lines.forEach((ln, i) => c.fillText(ln, 64, 56 + i * 30));
        c.strokeStyle = "rgba(120,90,60,0.35)";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(20, 124);
        c.lineTo(108, 124);
        c.stroke();
      }),
    [bg, fg, lines]
  );
  return (
    <mesh position={pos} rotation={[0, rotY, rotZ]} layers={layer}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent />
    </mesh>
  );
};

/** Glowing paper-thin plane (windows, screens, neon, light shafts). */
export const GlowPlane: React.FC<{
  pos: V3;
  rot?: V3;
  size: [number, number];
  color: string;
  opacity?: number;
  layer?: number;
  tex?: THREE.Texture;
}> = ({ pos, rot = [0, 0, 0], size, color, opacity = 1, layer, tex }) => (
  <mesh position={pos} rotation={rot as V3} layers={layer}>
    <planeGeometry args={size} />
    <meshBasicMaterial map={tex} color={tex ? "#ffffff" : color} transparent opacity={opacity} />
  </mesh>
);

/** A rough human silhouette for background extras (never needs a face). */
export const Silhouette: React.FC<{
  pos: V3;
  rotY?: number;
  scale?: number;
  color?: string;
  seated?: boolean;
  lean?: number;
}> = ({ pos, rotY = 0, scale = 1, color = "#26262b", seated = false, lean = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]} scale={scale}>
    <mesh position={[0, seated ? 0.62 : 0.86, 0]} rotation={[0, 0, 0]} castShadow>
      <capsuleGeometry args={[0.15, seated ? 0.28 : 0.52, 4, 8]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
    <mesh position={[0, seated ? 1.06 : 1.42, lean]} castShadow>
      <sphereGeometry args={[0.155, 16, 12]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
    {seated ? (
      <>
        <mesh position={[-0.11, 0.42, 0.2]} rotation={[1.1, 0, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.065, 0.42, 8]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
        <mesh position={[0.11, 0.42, 0.2]} rotation={[1.1, 0, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.065, 0.42, 8]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
      </>
    ) : (
      <>
        <mesh position={[-0.095, 0.32, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.07, 0.66, 8]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
        <mesh position={[0.095, 0.32, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.07, 0.66, 8]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
      </>
    )}
  </group>
);

/** Animated rain curtain on LAYER_FX. */
export const Rain: React.FC<{ count?: number; area?: [number, number, number]; center?: V3; speed?: number; color?: string; opacity?: number }> = ({
  count = 80,
  area = [7, 4, 4],
  center = [0, 0, 0],
  speed = 7,
  color = "#bcd4e8",
  opacity = 0.45,
}) => {
  const frame = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const sx = ((i * 0.618) % 1) * area[0] - area[0] / 2 + center[0];
        const sz = ((i * 0.377) % 1) * area[2] - area[2] / 2 + center[2];
        const y = ((i * 0.221 * speed + frame * speed * 0.12) % area[1]) + center[1] - area[1] / 2;
        return (
          <mesh key={i} position={[sx, y, sz]} rotation={[0, 0, 0.12]} layers={2}>
            <planeGeometry args={[0.012, 0.28]} />
            <meshBasicMaterial color={color} transparent opacity={opacity} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Rows of tiny lit windows, used as a distant city. */
export const CityWindows: React.FC<{ pos: V3; rotY?: number; cols?: number; rows?: number; w?: number; h?: number; seed?: number }> = ({
  pos,
  rotY = 0,
  cols = 14,
  rows = 7,
  w = 9,
  h = 3,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const cells = useMemo(() => {
    const out: { x: number; y: number; c: string; ph: number }[] = [];
    let s = seed * 9301;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rnd() < 0.42) continue;
        const warm = rnd();
        out.push({
          x: -w / 2 + (c + 0.5) * (w / cols),
          y: -h / 2 + (r + 0.5) * (h / rows),
          c: warm > 0.55 ? "#ffd28a" : warm > 0.3 ? "#cfe5ff" : "#8fb8d6",
          ph: rnd() * 6.28,
        });
      }
    }
    return out;
  }, [cols, rows, w, h, seed]);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {cells.map((c, i) => {
        const flick = 0.55 + 0.45 * Math.abs(Math.sin(frame * 0.012 + c.ph));
        return (
          <mesh key={i} position={[c.x, c.y, 0]} layers={2}>
            <planeGeometry args={[w / cols * 0.52, h / rows * 0.5]} />
            <meshBasicMaterial color={c.c} transparent opacity={0.55 * flick} />
          </mesh>
        );
      })}
    </group>
  );
};

// ============================================================================
// LIGHTING PRESETS
// ============================================================================

/** Shot 1–2: 2 a.m. bedroom, sodium lamp + cold phone glow. */
export const bedroomNightLook: Look = {
  fog: "#10131c",
  fogNear: 7,
  fogFar: 22,
  sun: { pos: [-2.4, 3.6, 2.4], color: "#ffb877", intensity: 0.72, shadow: 10 },
  hemi: { sky: "#3a4a6b", ground: "#1a1714", intensity: 0.4 },
  ambient: 0.1,
  exposure: 1.04,
  focus: 3.4,
  aperture: 0.3,
  ink: 0.94,
  warm: "#ffbe82",
  cool: "#2c4270",
  vignette: 0.62,
  saturation: 0.9,
};

/** Shot 3: apartment lobby, hard morning sun through glass. */
export const lobbyMorningLook: Look = {
  fog: "#dfe3e6",
  fogNear: 8,
  fogFar: 26,
  sun: { pos: [3.6, 5.2, 3.2], color: "#fff0d2", intensity: 2.1, shadow: 14 },
  hemi: { sky: "#c9d6e2", ground: "#5d5b56", intensity: 0.62 },
  ambient: 0.26,
  exposure: 1.0,
  focus: 3.6,
  aperture: 0.28,
  ink: 0.9,
  warm: "#ffe4b8",
  cool: "#7d8fa6",
  vignette: 0.38,
  saturation: 0.9,
};

/** Shot 4–5: open office, cold fluorescents then warm sun. */
export const officeColdLook: Look = {
  fog: "#c9d2da",
  fogNear: 8,
  fogFar: 28,
  sun: { pos: [2.8, 6.0, 3.4], color: "#e8f0ff", intensity: 1.5, shadow: 16 },
  hemi: { sky: "#aebdcc", ground: "#4a4d52", intensity: 0.58 },
  ambient: 0.3,
  exposure: 1.02,
  focus: 4.6,
  aperture: 0.24,
  ink: 0.88,
  warm: "#ffe1b0",
  cool: "#7f93ad",
  vignette: 0.34,
  saturation: 0.86,
};

export const officeWarmLook: Look = {
  fog: "#d9d2c6",
  fogNear: 8,
  fogFar: 28,
  sun: { pos: [4.2, 4.6, 3.0], color: "#ffd9a2", intensity: 2.6, shadow: 16 },
  hemi: { sky: "#dfcfb6", ground: "#544b40", intensity: 0.6 },
  ambient: 0.3,
  exposure: 1.04,
  focus: 4.2,
  aperture: 0.24,
  ink: 0.9,
  warm: "#ffd39a",
  cool: "#71809a",
  vignette: 0.36,
  saturation: 0.94,
};

/** Shot 9: corner café, amber inside + blue rain outside. */
export const cafeLook: Look = {
  fog: "#1b1712",
  fogNear: 6,
  fogFar: 20,
  sun: { pos: [-2.4, 3.4, 2.4], color: "#ffc47c", intensity: 1.7, shadow: 9 },
  hemi: { sky: "#6b5a44", ground: "#221b15", intensity: 0.44 },
  ambient: 0.12,
  exposure: 1.06,
  focus: 2.9,
  aperture: 0.3,
  ink: 0.94,
  warm: "#ffc078",
  cool: "#3f5d7a",
  vignette: 0.58,
  saturation: 0.96,
};

/** Shot 10: underground car park, sickly green fluorescent flicker. */
export const basementLook: Look = {
  fog: "#0e1412",
  fogNear: 5,
  fogFar: 18,
  sun: { pos: [0.5, 3.4, 1.0], color: "#b9e8c8", intensity: 0.6, shadow: 8 },
  hemi: { sky: "#3b5a4b", ground: "#14181a", intensity: 0.36 },
  ambient: 0.08,
  exposure: 1.02,
  focus: 3.2,
  aperture: 0.32,
  ink: 0.95,
  warm: "#ffd9a0",
  cool: "#3f7f63",
  vignette: 0.68,
  saturation: 0.82,
};

/** Shot 11: clinic waiting room, white-green hospital light. */
export const clinicLook: Look = {
  fog: "#dfe8e6",
  fogNear: 8,
  fogFar: 26,
  sun: { pos: [-2.4, 5.4, 3.2], color: "#eef6f4", intensity: 1.7, shadow: 14 },
  hemi: { sky: "#c4d8d4", ground: "#57605e", intensity: 0.66 },
  ambient: 0.3,
  exposure: 1.0,
  focus: 4.2,
  aperture: 0.24,
  ink: 0.88,
  warm: "#ffe1bd",
  cool: "#6f9a96",
  vignette: 0.34,
  saturation: 0.82,
};

/** Shot 7: 9-year-old classroom, sepia memory. */
export const classroomLook: Look = {
  fog: "#6b5a41",
  fogNear: 7,
  fogFar: 24,
  sun: { pos: [-3.4, 4.4, 2.2], color: "#ffe0a8", intensity: 1.45, shadow: 12 },
  hemi: { sky: "#b09a72", ground: "#3a3026", intensity: 0.5 },
  ambient: 0.16,
  exposure: 1.05,
  focus: 3.2,
  aperture: 0.36,
  ink: 0.9,
  warm: "#ffcf8c",
  cool: "#5c6472",
  vignette: 0.56,
  saturation: 0.78,
};

/** Shot 8: grandmother's kitchen, dirty yellow fluorescent. */
export const kitchenLook: Look = {
  fog: "#1d1a13",
  fogNear: 5,
  fogFar: 16,
  sun: { pos: [0.8, 3.2, 1.2], color: "#ffd98a", intensity: 1.25, shadow: 8 },
  hemi: { sky: "#5f5842", ground: "#1c1812", intensity: 0.38 },
  ambient: 0.1,
  exposure: 1.04,
  focus: 2.8,
  aperture: 0.34,
  ink: 0.94,
  warm: "#ffc96e",
  cool: "#3c4a44",
  vignette: 0.66,
  saturation: 0.84,
};

/** Shot 12: rain street, cyan/pink neon on wet asphalt. */
export const rainStreetLook: Look = {
  fog: "#0d1119",
  fogNear: 6,
  fogFar: 20,
  sun: { pos: [1.4, 4.0, 3.0], color: "#9fc6e8", intensity: 0.5, shadow: 8 },
  hemi: { sky: "#2c3c55", ground: "#14161c", intensity: 0.34 },
  ambient: 0.1,
  exposure: 1.06,
  focus: 3.8,
  aperture: 0.34,
  ink: 0.95,
  warm: "#ffa66e",
  cool: "#4f7fa8",
  vignette: 0.6,
  saturation: 1.02,
};

/** Shot 13–14: rooftop at night, ink blue + warm city specks. */
export const rooftopLook: Look = {
  fog: "#0b1220",
  fogNear: 9,
  fogFar: 30,
  sun: { pos: [-2.6, 4.2, 2.0], color: "#9db8dc", intensity: 0.62, shadow: 10 },
  hemi: { sky: "#28405f", ground: "#12161d", intensity: 0.4 },
  ambient: 0.1,
  exposure: 1.05,
  focus: 4.4,
  aperture: 0.3,
  ink: 0.94,
  warm: "#ffc98c",
  cool: "#2f4f78",
  vignette: 0.62,
  saturation: 0.92,
};
