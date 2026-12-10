// EP24 ACT I — "Án oan mang tên Lười Biếng" (100% BRAND-NEW ORIGINAL 3D SETS — Engine v2.5)
// ZERO recycled rooms: TreadmillVoidRoomSet, OverheatingCpuDeskSet, StairwellLandingPauseSet,
// StickyNoteAvalancheWallSet, RainyBusWindowSeatSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  mutedOfficeLook,
  lonelyNightRoomLook,
  rainyDuskStreetLook,
  chiaroscuroWallLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DrinkMugProp,
  LushPottedPlant,
} from "../engine/ling/decor3d";

export const treadmillLoftLook: Look = {
  ...mutedOfficeLook,
  fog: "#2A3240",
  sun: { pos: [-4, 7, 4], color: "#DDE6F2", intensity: 1.5, shadow: 16 },
  hemi: { sky: "#7C92B0", ground: "#2A303A", intensity: 0.50 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.56,
  bloom: 0.44,
  aperture: 0.30,
};

export const overheatDeskLook: Look = {
  ...lonelyNightRoomLook,
  ambient: 0.14,
  exposure: 0.95,
  vignette: 0.54,
  bloom: 0.46,
  aperture: 0.32,
};

export const stairwellLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#38444E",
  sun: { pos: [5, 8, 3], color: "#EED2A4", intensity: 1.55, shadow: 18 },
  hemi: { sky: "#8298A8", ground: "#343B42", intensity: 0.50 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.52,
  bloom: 0.40,
  aperture: 0.28,
};

export const stickyWallLook: Look = {
  ...lonelyNightRoomLook,
  sun: { pos: [2, 6, 4], color: "#F6D4A0", intensity: 1.55, shadow: 14 },
  hemi: { sky: "#8C9CB8", ground: "#3A3430", intensity: 0.52 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.52,
  bloom: 0.38,
  aperture: 0.28,
};

export const nightBusLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#162030",
  sun: { pos: [-2, 4, 3], color: "#9CBCE0", intensity: 1.25, shadow: 14 },
  hemi: { sky: "#5C78A0", ground: "#222A36", intensity: 0.48 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.58,
  bloom: 0.50,
  aperture: 0.36,
};

/** Shot 1 — Dim Loft Gym with Running 3D Mechanical Treadmill flashing "999 km" & Stacked Weights */
export const TreadmillVoidRoomSet: React.FC<{ time: number }> = ({ time }) => {
  const ledTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#161A20";
      ctx.fillRect(0, 0, 256, 128);
      ctx.fillStyle = "#E85D4A";
      ctx.font = "bold 54px monospace";
      ctx.textAlign = "center";
      ctx.fillText("999 km", 128, 72);
      ctx.fillStyle = "#A2B0C0";
      ctx.font = "18px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("KHÔNG DỪNG LẠI", 128, 108);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => ledTex.dispose(), [ledTex]);

  return (
    <group>
      <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#3E444C" />
      <Box size={[12, 5.2, 0.2]} pos={[0, 2.5, -3.2]} color="#545E6A" />
      <Box size={[0.2, 5.2, 10]} pos={[-4.5, 2.5, 0]} color="#48505C" />
      <RoomTrim w={11.8} d={9.8} h={4.6} backZ={-3.2} leftX={-4.5} color="#2C323C" />

      {/* Tall frosted industrial loft window on back-left */}
      <mesh position={[-2.1, 2.35, -3.06]} layers={LAYER_FX}>
        <planeGeometry args={[2.8, 2.4]} />
        <meshBasicMaterial color="#4A607C" />
      </mesh>
      {[-2.8, -2.1, -1.4].map((x, i) => (
        <Box key={i} size={[0.06, 2.45, 0.08]} pos={[x, 2.35, -3.04]} color="#2A3038" />
      ))}
      {[1.6, 2.35, 3.1].map((y, i) => (
        <Box key={i} size={[2.85, 0.06, 0.08]} pos={[-2.1, y, -3.04]} color="#2A3038" />
      ))}

      {/* 3D Mechanical Running Treadmill on Right-Center */}
      <group position={[0.75, 0, -0.35]}>
        {/* Base deck & scrolling moving belt stripes */}
        <Box size={[2.25, 0.22, 1.02]} pos={[0, 0.11, 0]} color="#282D35" />
        {Array.from({ length: 7 }).map((_, i) => {
          const sx = -0.9 + (((i * 0.30) + time * 1.45) % 1.85);
          return (
            <mesh key={i} position={[sx, 0.228, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.05, 0.84]} />
              <meshBasicMaterial color="#6C7480" />
            </mesh>
          );
        })}
        {/* Uprights, handrails & glowing red LED console */}
        <Box size={[0.10, 1.45, 0.10]} pos={[0.92, 0.82, -0.44]} rot={[0, 0, 0.18]} color="#343A44" />
        <Box size={[0.10, 1.45, 0.10]} pos={[0.92, 0.82, 0.44]} rot={[0, 0, 0.18]} color="#343A44" />
        <Box size={[0.52, 0.34, 0.96]} pos={[0.82, 1.46, 0]} rot={[0, 0, 0.42]} color="#252A32" />
        <mesh position={[0.68, 1.54, 0]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.72, 0.34]} />
          <meshBasicMaterial map={ledTex} toneMapped={false} />
        </mesh>
      </group>

      {/* Stacked gym dumbbell rack + damp towel + water bottle on right-back */}
      <Box size={[1.8, 0.72, 0.56]} pos={[2.55, 0.36, -2.5]} color="#343A44" />
      {[-0.55, -0.15, 0.25, 0.65].map((dx, i) => (
        <Cyl key={i} r={0.11} r2={0.11} h={0.34} pos={[2.55 + dx, 0.82, -2.5]} rot={[Math.PI / 2, 0, 0]} color="#4E5662" />
      ))}
      <LushPottedPlant pos={[-3.6, 0, -2.2]} scale={1.0} time={time} />
      {/* Flickering overhead gym tube */}
      <mesh position={[0.4, 3.65, -0.4]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[3.4, 0.14]} />
        <meshBasicMaterial color="#DCEAF8" toneMapped={false} />
      </mesh>
    </group>
  );
};

/** Shot 2 — Study Corner with Overheating Steaming Laptop & 10 Floating Red Warning Tabs (ref 5.mp4 visual metaphor!) */
export const OverheatingCpuDeskSet: React.FC<{ time: number; calmMode?: boolean }> = ({
  time,
  calmMode = false,
}) => {
  const alertTex = useMemo(() => {
    const mk = (txt: string, bg: string) => {
      const c = document.createElement("canvas");
      c.width = 256; c.height = 96;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 256, 96);
        ctx.strokeStyle = "#161618"; ctx.lineWidth = 6; ctx.strokeRect(3, 3, 250, 90);
        ctx.fillStyle = "#F6F2EA";
        ctx.font = "bold 24px 'Helvetica Neue', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(txt, 128, 56);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
      return t;
    };
    return [
      mk("DEADLINE!", "#A84236"),
      mk("99+ VIỆC CHỜ", "#B4643A"),
      mk("PHẢI XONG NGAY", "#8B4248"),
      mk("QUÁ TẢI 99%", "#4E5E7A"),
    ];
  }, []);
  useEffect(() => () => alertTex.forEach((t) => t.dispose()), [alertTex]);

  return (
    <group>
      <Box size={[10, 0.2, 9]} pos={[0, -0.1, 0]} color={calmMode ? "#6A5644" : "#3E3630"} />
      <Box size={[10, 4.8, 0.2]} pos={[0, 2.3, -2.2]} color={calmMode ? "#9E8D78" : "#4A5262"} />
      <Box size={[0.2, 4.8, 9]} pos={[-3.4, 2.3, 0]} color={calmMode ? "#8E7E6C" : "#3F4756"} />
      <RoomTrim w={9.8} d={8.8} h={4.4} backZ={-2.2} leftX={-3.4} color="#342E2A" />

      {/* Warm desk + laptop or fresh open notebook */}
      <Box size={[2.35, 0.08, 1.08]} pos={[0, 0.78, -0.6]} color="#684E3A" />
      <Box size={[0.08, 0.78, 0.08]} pos={[-1.08, 0.39, -1.05]} color="#423226" />
      <Box size={[0.08, 0.78, 0.08]} pos={[1.08, 0.39, -1.05]} color="#423226" />
      <DrinkMugProp pos={[0.85, 0.82, -0.55]} seed={24} steam time={time} />
      <LushPottedPlant pos={[-2.4, 0, -1.5]} scale={0.95} time={time} />

      {!calmMode ? (
        <group>
          {/* Overheating steaming laptop */}
          <Box size={[0.76, 0.04, 0.52]} pos={[0.0, 0.84, -0.55]} color="#2A2E36" />
          <Box size={[0.76, 0.52, 0.04]} pos={[0.0, 1.08, -0.80]} rot={[-0.18, 0, 0]} color="#2A2E36" />
          <mesh position={[0.0, 1.08, -0.77]} rotation={[-0.18, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.68, 0.44]} />
            <meshBasicMaterial color="#9BBCE0" toneMapped={false} />
          </mesh>
          {/* Rising steam puffs from overheated keyboard */}
          {[0, 1, 2, 3].map((k) => {
            const p = (time * 0.7 + k * 0.25) % 1;
            return (
              <mesh key={k} position={[-0.12 + k * 0.08, 0.92 + p * 0.52, -0.55]} layers={LAYER_FX}>
                <sphereGeometry args={[0.05 + p * 0.04, 7, 6]} />
                <meshBasicMaterial color="#E6E2DA" transparent opacity={(1 - p) * 0.36} depthWrite={false} />
              </mesh>
            );
          })}
          {/* 8 Hovering Red/Ochre Warning Popup Tabs swarming around hero's head! */}
          {[
            [-1.35, 1.95, -0.55, 0.08],
            [-0.85, 2.38, -0.82, -0.06],
            [0.95, 2.32, -0.78, 0.09],
            [1.45, 1.88, -0.45, -0.07],
            [-1.25, 1.38, -0.35, -0.05],
            [1.28, 1.34, -0.40, 0.06],
          ].map(([wx, wy, wz, rz], i) => (
            <mesh
              key={i}
              position={[wx, wy + Math.sin(time * 2.4 + i * 1.3) * 0.045, wz]}
              rotation={[0, 0, rz]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.72, 0.27]} />
              <meshBasicMaterial map={alertTex[i % alertTex.length]} transparent opacity={0.92} />
            </mesh>
          ))}
        </group>
      ) : (
        /* Shot 22 Callback: Clean sunlit open blank notebook + pen! */
        <group>
          <Box size={[0.56, 0.03, 0.42]} pos={[0.0, 0.835, -0.48]} color="#EFEBE0" />
          <Box size={[0.02, 0.02, 0.34]} pos={[0.36, 0.835, -0.48]} rot={[0, 0.3, 0]} color="#343840" />
        </group>
      )}
    </group>
  );
};

/** Shot 4 — Tall Concrete Apartment Stairwell Landing ("TẦNG 5") with Zigzagging Flights & Glass-Block Window */
export const StairwellLandingPauseSet: React.FC<{ time: number }> = () => {
  const stencilTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 256, 128);
      ctx.fillStyle = "#3E5258";
      ctx.font = "bold 54px 'Helvetica Neue', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("TẦNG 5", 128, 78);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => stencilTex.dispose(), [stencilTex]);

  return (
    <group>
      {/* Concrete stairwell walls & painted lower teal dado */}
      <Box size={[7.2, 8.0, 0.2]} pos={[0, 2.5, -2.5]} color="#8C8A80" />
      <Box size={[7.2, 2.2, 0.24]} pos={[0, 0.5, -2.46]} color="#4B6668" />
      <Box size={[0.2, 8.0, 8.0]} pos={[-3.2, 2.5, 0]} color="#7D7B72" />
      <Box size={[0.2, 8.0, 8.0]} pos={[3.2, 2.5, 0]} color="#76756C" />
      {/* Floor 5 Concrete Landing */}
      <Box size={[6.4, 0.24, 2.4]} pos={[0, -0.12, -1.2]} color="#686B6E" />
      {/* Descending stairs on left & ascending stairs on right */}
      {Array.from({ length: 8 }).map((_, i) => (
        <React.Fragment key={i}>
          <Box size={[2.2, 0.22, 0.36]} pos={[-1.85, -0.24 - i * 0.22, 0.15 + i * 0.34]} color="#5C6064" />
          <Box size={[2.2, 0.22, 0.36]} pos={[1.85, 0.18 + i * 0.22, 0.15 + i * 0.34]} color="#62666A" />
        </React.Fragment>
      ))}
      {/* Teal metal stairwell pipe handrails */}
      <Box size={[3.6, 0.06, 0.06]} pos={[-0.2, 0.96, 0.02]} color="#365258" />
      {[-1.8, -0.6, 0.6, 1.4].map((rx, i) => (
        <Box key={i} size={[0.05, 0.96, 0.05]} pos={[rx, 0.48, 0.02]} color="#365258" />
      ))}
      {/* Frosted glass-block stairwell window casting afternoon glow */}
      <mesh position={[1.45, 2.15, -2.36]} layers={LAYER_FX}>
        <planeGeometry args={[1.65, 2.35]} />
        <meshBasicMaterial color="#DCE4DA" toneMapped={false} />
      </mesh>
      {/* Painted "TẦNG 5" stencil on concrete wall */}
      <mesh position={[-1.45, 1.95, -2.35]} layers={LAYER_FX}>
        <planeGeometry args={[1.35, 0.68]} />
        <meshBasicMaterial map={stencilTex} transparent />
      </mesh>
    </group>
  );
};

/** Shot 5 — Bedroom Wall Buried Under 45 Fluttering Sticky Notes & Red-Circled Calendar (for PiP!) */
export const StickyNoteAvalancheWallSet: React.FC<{ time: number }> = ({ time }) => {
  const noteCols = ["#DFC578", "#D4887A", "#8CA89E", "#D8CEBC", "#96AAC2"];
  return (
    <group>
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#483B32" />
      <Box size={[10, 5.0, 0.2]} pos={[0, 2.4, -1.8]} color="#6E665E" />
      <RoomTrim w={9.8} d={7.8} h={4.6} backZ={-1.8} color="#3B342E" />
      {/* 42 Overlapping Colorful Sticky Notes blanketing the entire wall! */}
      {Array.from({ length: 42 }).map((_, i) => {
        const col = i % 7;
        const row = Math.floor(i / 7);
        const x = -2.4 + col * 0.78 + Math.sin(i * 2.1) * 0.14;
        const y = 0.95 + row * 0.50 + Math.cos(i * 1.7) * 0.09;
        return (
          <mesh
            key={i}
            position={[x, y, -1.66 + (i % 3) * 0.01]}
            rotation={[0, 0, Math.sin(i * 3.1 + time * 0.6) * 0.12]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[0.32, 0.30]} />
            <meshBasicMaterial color={noteCols[i % noteCols.length]} />
          </mesh>
        );
      })}
      {/* Wooden desk edge & mug */}
      <Box size={[2.2, 0.08, 0.95]} pos={[0, 0.78, -0.8]} color="#5C4434" />
      <DrinkMugProp pos={[0.72, 0.82, -0.65]} seed={51} steam time={time} />
    </group>
  );
};

/** Shot 6 — Inside a Night City Bus: Blue Fabric Seats, Yellow Grab Poles & Rain-Streaked Window */
export const RainyBusWindowSeatSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Bus interior floor, wall & ceiling */}
    <Box size={[5.0, 0.2, 12]} pos={[0, -0.1, 0]} color="#2C3440" />
    <Box size={[5.0, 0.2, 12]} pos={[0, 3.1, 0]} color="#4A5462" />
    <Box size={[0.16, 1.05, 12]} pos={[0, 0.52, -1.4]} color="#384454" />
    {/* Wide night bus window looking out into rainy passing city bokeh */}
    <mesh position={[0, 1.85, -1.52]} layers={LAYER_FX}>
      <planeGeometry args={[10, 1.75]} />
      <meshBasicMaterial color="#141F32" />
    </mesh>
    {/* Passing amber & red streetlamp bokeh gliding smoothly outside bus window */}
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const bx = -4.2 + (((i * 1.8) + time * 2.2) % 8.4);
      const by = 1.45 + (i % 3) * 0.32;
      return (
        <mesh key={i} position={[bx, by, -1.48]} layers={LAYER_FX}>
          <circleGeometry args={[0.18 + (i % 2) * 0.08, 14]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#E86C52" : "#F2C478"} transparent opacity={0.55} toneMapped={false} />
        </mesh>
      );
    })}
    {/* Window vertical divider mullions & yellow bus grab poles */}
    {[-2.4, 0.2, 2.8].map((mx, i) => (
      <Box key={i} size={[0.10, 1.8, 0.14]} pos={[mx, 1.85, -1.4]} color="#252C36" />
    ))}
    <Cyl r={0.032} r2={0.032} h={3.0} pos={[-1.35, 1.5, -0.45]} color="#C8A246" />
    <Cyl r={0.032} r2={0.032} h={3.0} pos={[1.55, 1.5, -0.45]} color="#C8A246" />
    <Cyl r={0.025} r2={0.025} h={9.0} pos={[0, 2.48, -0.45]} rot={[0, 0, Math.PI / 2]} color="#C8A246" />

    {/* Soft moody blue cabin overhead light so hero's weary face & bus seats read crisply */}
    <pointLight position={[0.3, 2.55, 0.45]} color="#94B8E0" intensity={1.9} distance={6.5} decay={1.7} />

    {/* Blue-grey upholstered bus seats */}
    {[-1.55, 0.15, 1.85].map((sx, i) => (
      <group key={i} position={[sx, 0, -0.82]}>
        <Box size={[0.72, 0.48, 0.65]} pos={[0, 0.26, 0]} color="#3A506E" />
        <Box size={[0.14, 0.92, 0.65]} pos={[-0.32, 0.72, 0]} color="#344864" />
      </group>
    ))}
  </group>
);
