// EP26 ACT III — "Ba cách phá vỡ lời nguyền hoàn hảo" (Engine v2.7 — 100% NEW SETS)
// RainyWindowSketchbookCafeSet (crowd), KitchenTimerFiveMinDeskSet, SculptorRoughBlockStudioSet,
// SubwayPlatformSteppingTrainSet (crowd), SteppingStonesMistyRiverSet, DarkroomPhotoDevelopingSet.
// ZERO indoor potted plants, 100% distance-locked crowd lanes.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  nostalgicDuskLook,
  lonelyNightRoomLook,
  chiaroscuroWallLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  StuffedBookshelf,
  DrinkMugProp,
  UrbanApartmentFacade,
  PainterlyTree,
  ProceduralNPC,
} from "../engine/ling/decor3d";

export const rainyCafeLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2E2A32",
  fogNear: 7,
  fogFar: 30,
  sun: { pos: [-3, 6, 4], color: "#F4C88B", intensity: 1.30, shadow: 18 },
  hemi: { sky: "#7C7688", ground: "#2C2422", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.54,
  aperture: 0.30,
};

export const timerDeskLook: Look = {
  ...lonelyNightRoomLook,
  sun: { pos: [-2, 6, 3], color: "#F6CE92", intensity: 1.30, shadow: 14 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.32,
};

export const sculptorLoftLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4A443C",
  fogNear: 7,
  fogFar: 28,
  sun: { pos: [-4, 8, 2], color: "#F6D8A4", intensity: 1.50, shadow: 18 },
  hemi: { sky: "#9E9688", ground: "#3A332C", intensity: 0.54 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.28,
};

export const subwayPlatformLook: Look = {
  ...mutedOfficeLook,
  fog: "#2E3640",
  fogNear: 8,
  fogFar: 34,
  sun: { pos: [2, 8, 4], color: "#E8D8BE", intensity: 1.32, shadow: 20 },
  hemi: { sky: "#82909E", ground: "#2A2E34", intensity: 0.50 },
  ambient: 0.13,
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.26,
};

export const steppingStonesLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#5A626C",
  fogNear: 5,
  fogFar: 26,
  sun: { pos: [3, 6, -10], color: "#F2CE96", intensity: 1.52, shadow: 18 },
  hemi: { sky: "#8E98A4", ground: "#2C3238", intensity: 0.54 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.52,
  aperture: 0.26,
};

export const darkroomLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#261A1C",
  fogNear: 5,
  fogFar: 22,
  sun: { pos: [0, 5, 3], color: "#E89268", intensity: 1.15, shadow: 12 },
  hemi: { sky: "#6E423C", ground: "#1E1416", intensity: 0.42 },
  ambient: 0.12,
  exposure: 0.95,
  bloom: 0.56,
  aperture: 0.32,
};

/** Cozy Dusk Co-Working Café (CROWD #5 — patrons inside + pedestrians outside rainy glass; hero scribbles page 1) */
export const RainyWindowSketchbookCafeSet: React.FC<{ time: number; scribbleU?: number }> = ({ time, scribbleU = 1 }) => {
  const pageTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 280;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#F3ECDC";
      ctx.fillRect(0, 0, 384, 280);
      ctx.strokeStyle = "#B8AF9E";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(192, 12);
      ctx.lineTo(192, 268);
      ctx.stroke();
      // Deliberate messy freeing scribble on page 1!
      ctx.strokeStyle = "#221E1B";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      const steps = Math.max(2, Math.floor(28 * Math.min(1, Math.max(0.15, scribbleU))));
      for (let i = 0; i < steps; i++) {
        const px = 215 + (i % 6) * 24 + Math.sin(i * 1.9) * 14;
        const py = 48 + Math.floor(i / 6) * 42 + Math.cos(i * 2.3) * 16;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [scribbleU]);
  useEffect(() => () => pageTex.dispose(), [pageTex]);

  return (
    <group>
      {/* Café floor + wet outside street */}
      <Box size={[14, 0.2, 8]} pos={[0, -0.1, 1.5]} color="#3E3028" />
      <Box size={[28, 0.2, 14]} pos={[0, -0.14, -7.5]} color="#343840" />
      <UrbanApartmentFacade pos={[0, 3.8, -11.5]} rotY={0} width={26} height={7.8} seed={2701} isNight floors={4} cols={8} />

      {/* Café front window wall framing the rainy street */}
      <Box size={[14, 0.85, 0.22]} pos={[0, 0.42, -1.9]} color="#4A382C" />
      <Box size={[14, 0.9, 0.22]} pos={[0, 4.15, -1.9]} color="#4A382C" />
      {[-5.2, -1.8, 1.8, 5.2].map((x, i) => (
        <Box key={i} size={[0.16, 3.2, 0.24]} pos={[x, 2.3, -1.9]} color="#36281F" />
      ))}
      <mesh position={[0, 2.3, -1.9]} layers={LAYER_FX}>
        <planeGeometry args={[13.2, 2.9]} />
        <meshBasicMaterial color="#8BA2BC" transparent opacity={0.14} depthWrite={false} />
      </mesh>

      {/* Warm pendant café bulbs */}
      {[-3.2, -0.4, 2.6].map((x, i) => (
        <group key={i} position={[x, 3.25, -0.4]}>
          <Cyl r={0.01} r2={0.01} h={1.2} pos={[0, 0.65, 0]} color="#1E1C1A" />
          <mesh layers={LAYER_FX}>
            <sphereGeometry args={[0.08, 10, 8]} />
            <meshBasicMaterial color="#FFE0A6" toneMapped={false} />
          </mesh>
        </group>
      ))}
      <pointLight position={[-0.3, 2.8, -0.2]} color="#FFD898" intensity={2.5} distance={7} decay={1.7} />

      {/* Hero's window table (w=1.18 at x=0.10 -> minX=-0.49; hero at x=-0.66 = 17cm clear + 4 corner legs!) */}
      <Box size={[1.18, 0.07, 0.72]} pos={[0.10, 0.75, -0.95]} color="#644A36" />
      {[[-0.42, -1.25], [0.62, -1.25], [-0.42, -0.65], [0.62, -0.65]].map(([lx, lz], i) => (
        <Box key={i} size={[0.07, 0.75, 0.07]} pos={[lx, 0.375, lz]} color="#382A20" />
      ))}
      <mesh position={[-0.08, 0.795, -0.88]} rotation={[-Math.PI / 2, 0, 0.06]} layers={LAYER_FX}>
        <planeGeometry args={[0.56, 0.40]} />
        <meshBasicMaterial map={pageTex} />
      </mesh>
      <DrinkMugProp pos={[0.36, 0.79, -1.04]} seed={2705} steam time={time} />
      {/* Stool at left side of window table (x=-0.66, z=-0.95) so hero sits 3/4 facing sketchbook & window */}
      <Cyl r={0.22} r2={0.22} h={0.06} pos={[-0.66, 0.45, -0.95]} color="#523C2C" />
      <Cyl r={0.04} r2={0.05} h={0.45} pos={[-0.66, 0.225, -0.95]} color="#2A221E" />

      {/* Neighbor café tables (r=0.38, patrons at ±0.54 = 16cm clear!) */}
      {[[-3.1, -0.7], [3.0, -0.8], [-2.6, 1.3], [2.8, 1.2]].map(([tx, tz], i) => (
        <group key={i} position={[tx, 0, tz]}>
          <Cyl r={0.38} r2={0.38} h={0.05} pos={[0, 0.74, 0]} color="#5C4432" />
          <Cyl r={0.04} r2={0.05} h={0.74} pos={[0, 0.37, 0]} color="#2A2420" />
          <DrinkMugProp pos={[0.12, 0.77, 0.05]} seed={2710 + i} time={time} />
          <Cyl r={0.19} r2={0.19} h={0.05} pos={[i % 2 === 0 ? -0.54 : 0.54, 0.45, 0]} color="#4A3628" />
          <ProceduralNPC pos={[i % 2 === 0 ? -0.54 : 0.54, 0.11, 0]} rotY={i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2} seed={2715 + i} mode="sit" isBlank={i % 2 === 1} time={time + i * 0.4} />
        </group>
      ))}

      {/* 8 pedestrians walking outside the rainy glass on 30m lanes (zero pop, exact stride!) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const right = i % 2 === 0;
        const z = -3.4 - (i % 3) * 0.65;
        const lane: [[number, number, number], [number, number, number]] = right
          ? [[-15, -0.04, z], [15, -0.04, z]]
          : [[15, -0.04, z], [-15, -0.04, z]];
        return <ProceduralNPC key={`cw-${i}`} lane={lane} speed={0.72} seed={2725 + i} isBlank time={time} />;
      })}
    </group>
  );
};

/** Evening Study Nook with Prominent Mechanical Red Kitchen Timer ("Chỉ 5 phút tệ nhất") */
export const KitchenTimerFiveMinDeskSet: React.FC<{ time: number; tickU?: number }> = ({ time, tickU = 0.5 }) => {
  const dialTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#F0E8D6";
      ctx.beginPath();
      ctx.arc(128, 128, 118, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#2A2420";
      ctx.lineWidth = 6;
      ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92);
        ctx.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108);
        ctx.stroke();
      }
      ctx.fillStyle = "#9E3E34";
      ctx.font = "bold 36px 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("05:00", 128, 182);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => dialTex.dispose(), [dialTex]);

  const handAngle = -0.55 + tickU * 0.45;

  return (
    <group>
      <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#362E28" />
      <Box size={[9, 4.6, 0.2]} pos={[0, 2.2, -2.2]} color="#464D5B" />
      <Box size={[0.2, 4.6, 8]} pos={[-3.5, 2.2, 0]} color="#3E4552" />
      <RoomTrim w={8.8} d={7.8} h={4.3} backZ={-2.2} leftX={-3.5} color="#28231E" />
      <StuffedBookshelf pos={[-2.35, 0, -1.85]} />

      {/* Coat rack + hanging trench coat & storage boxes on right (no indoor plants!) */}
      <Cyl r={0.18} r2={0.22} h={0.04} pos={[2.25, 0.02, -1.65]} color="#4A382A" />
      <Cyl r={0.025} r2={0.025} h={1.82} pos={[2.25, 0.92, -1.65]} color="#4A382A" />
      <Box size={[0.38, 0.88, 0.18]} pos={[2.25, 1.18, -1.58]} rot={[0, 0, 0.05]} color={GOUACHE.slateBlue} />
      <Box size={[0.68, 0.42, 0.48]} pos={[1.45, 0.21, -1.78]} color="#6E5844" />

      {/* Framed motivational sticky note on wall */}
      <Box size={[0.92, 0.62, 0.03]} pos={[0.45, 2.15, -2.08]} color="#DFD6C2" />
      <mesh position={[0.45, 2.15, -2.05]} layers={LAYER_FX}>
        <planeGeometry args={[0.82, 0.52]} />
        <meshBasicMaterial color="#EAE1CE" />
      </mesh>

      {/* Study desk (compact d=0.68 at z=-0.74 -> minZ=-1.08; hero at z=-1.24 = 16cm clear!) + 4 corner legs */}
      <Box size={[2.25, 0.08, 0.68]} pos={[0, 0.75, -0.74]} color="#624A36" />
      {[[-1.04, -1.02], [1.04, -1.02], [-1.04, -0.46], [1.04, -0.46]].map(([lx, lz], i) => (
        <Box key={i} size={[0.08, 0.75, 0.08]} pos={[lx, 0.375, lz]} color="#382A20" />
      ))}

      {/* Mechanical Red Kitchen Timer */}
      <group position={[0.42, 0.79, -0.68]} rotation={[0, -0.28, 0]}>
        <Cyl r={0.19} r2={0.22} h={0.26} pos={[0, 0.13, 0]} color="#9E4238" />
        <mesh position={[0, 0.15, 0.205]} layers={LAYER_FX}>
          <circleGeometry args={[0.16, 24]} />
          <meshBasicMaterial map={dialTex} />
        </mesh>
        <Box size={[0.02, 0.11, 0.02]} pos={[0, 0.17, 0.215]} rot={[0, 0, handAngle]} color="#1E1C1A" />
        <Cyl r={0.04} r2={0.04} h={0.05} pos={[0, 0.28, 0]} color="#C8C0B0" />
      </group>

      {/* Notepad & mug + far-left desk lamp */}
      <mesh position={[-0.18, 0.798, -0.66]} rotation={[-Math.PI / 2, 0, 0.04]} layers={LAYER_FX}>
        <planeGeometry args={[0.50, 0.36]} />
        <meshBasicMaterial color="#F2EBDC" />
      </mesh>
      <DrinkMugProp pos={[0.85, 0.79, -0.80]} seed={2731} steam time={time} />
      <Cyl r={0.11} r2={0.13} h={0.04} pos={[-0.96, 0.81, -0.88]} color="#3A3E46" />
      <Cyl r={0.016} r2={0.016} h={0.52} pos={[-0.92, 1.07, -0.88]} rot={[0, 0, -0.22]} color="#8C744A" />
      <pointLight position={[-0.75, 1.35, -0.68]} color="#FFD89A" intensity={1.12} distance={3.8} decay={2} />

      {/* Backless stool behind desk at z=-1.26, y=0.45 so hero at z=-1.24 faces across timer & notepad */}
      <Cyl r={0.22} r2={0.22} h={0.06} pos={[-0.22, 0.45, -1.26]} color="#523C2C" />
      <Cyl r={0.04} r2={0.05} h={0.45} pos={[-0.22, 0.225, -1.26]} color="#2A221E" />
    </group>
  );
};

/** Sculptor's Loft: 3 Progressive Stone Blocks (Rough Block → Stepped Form → Carved Bust) */
export const SculptorRoughBlockStudioSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[12, 0.2, 12]} pos={[0, -0.1, -2]} color="#3E3832" />
    <Box size={[12, 5.8, 0.24]} pos={[0, 2.8, -5.2]} color="#5C554C" />
    <Box size={[0.24, 5.8, 12]} pos={[-4.8, 2.8, -2]} color="#524C44" />

    {/* Tool rack of chisels & wooden mallets on back wall */}
    <Box size={[2.8, 0.12, 0.08]} pos={[0, 2.65, -5.02]} color="#4A3828" />
    {Array.from({ length: 9 }).map((_, i) => (
      <Cyl key={i} r={0.016} r2={0.012} h={0.42 + (i % 3) * 0.08} pos={[-1.1 + i * 0.28, 2.42, -4.98]} color={i % 2 === 0 ? "#7E8690" : "#8A6848"} />
    ))}

    {/* Soft skylight god-rays */}
    {[-1.4, 1.2].map((x, i) => (
      <mesh key={i} position={[x, 3.2, -2.6]} rotation={[0, 0, -0.32]} layers={LAYER_FX}>
        <planeGeometry args={[1.1, 6.8]} />
        <meshBasicMaterial color="#F6E0B0" transparent opacity={0.09} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}

    {/* Pedestal 1 (foreground center-right): Raw jagged stone block hero is actively chiseling + stone chips */}
    <group position={[0.25, 0, -1.15]}>
      <Box size={[0.78, 0.78, 0.78]} pos={[0, 0.39, 0]} color="#5A4636" />
      <mesh position={[0, 1.26, 0]} rotation={[0.08, 0.35, -0.05]} scale={[0.95, 1.28, 0.88]} castShadow>
        <dodecahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial color="#C8C0B0" flatShading roughness={0.92} />
      </mesh>
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} position={[Math.cos(i * 1.7) * 0.72, 0.04, Math.sin(i * 1.7) * 0.65]} rotation={[i, i * 0.5, 0]}>
          <dodecahedronGeometry args={[0.045, 0]} />
          <meshStandardMaterial color="#D4CCB8" flatShading />
        </mesh>
      ))}
    </group>

    {/* Pedestal 2 (mid-left): Half-carved stepped torso */}
    <group position={[-1.95, 0, -2.85]}>
      <Box size={[0.72, 0.78, 0.72]} pos={[0, 0.39, 0]} color="#524030" />
      <Box size={[0.56, 0.52, 0.46]} pos={[0, 1.04, 0]} color="#CFC7B6" />
      <Box size={[0.38, 0.38, 0.36]} pos={[0, 1.48, 0]} rot={[0, 0.18, 0]} color="#DBD3C2" />
    </group>

    {/* Pedestal 3 (mid-right): Refined carved classical bust */}
    <group position={[2.15, 0, -2.95]}>
      <Box size={[0.72, 0.78, 0.72]} pos={[0, 0.39, 0]} color="#524030" />
      <Cyl r={0.16} r2={0.24} h={0.34} pos={[0, 0.95, 0]} color="#DFD8C8" />
      <mesh position={[0, 1.34, 0]} castShadow>
        <sphereGeometry args={[0.24, 18, 14]} />
        <meshStandardMaterial color="#EAE3D4" roughness={0.82} />
      </mesh>
    </group>
    <pointLight position={[0.2, 3.6, -0.8 + Math.sin(time) * 0.05]} color="#FFE0AA" intensity={2.4} distance={7} decay={1.7} />
  </group>
);

/** Underground Subway Platform (CROWD #6 — illuminated open-door train + 14 commuters on 30m lanes) */
export const SubwayPlatformSteppingTrainSet: React.FC<{ time: number }> = ({ time }) => {
  const signTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#1E2630";
      ctx.fillRect(0, 0, 512, 128);
      ctx.fillStyle = "#D8B068";
      ctx.fillRect(0, 0, 512, 16);
      ctx.fillStyle = "#ECE6D8";
      ctx.font = "bold 36px 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("TUYẾN SỐ 1 — ĐANG MỞ CỬA", 256, 78);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => signTex.dispose(), [signTex]);

  return (
    <group>
      {/* Concrete platform + yellow safety tactile strip */}
      <Box size={[30, 0.3, 10]} pos={[0, -0.15, 2.2]} color="#585B60" />
      <mesh position={[0, 0.012, -1.85]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[30, 0.22]} />
        <meshBasicMaterial color="#C89E4C" />
      </mesh>

      {/* Halted subway train car along track at z=-3.2 with warm glowing OPEN doors at x=0.4 */}
      <group position={[0, 0, -3.25]}>
        <Box size={[26, 2.95, 2.2]} pos={[0, 1.35, 0]} color="#3C4856" />
        {/* Warm interior cavity visible behind open doors + stainless grab pole & sliding door leaves */}
        <Box size={[1.55, 2.15, 1.6]} pos={[0.4, 1.12, 0.25]} color="#C8AC7A" shadow={false} />
        <mesh position={[0.4, 1.12, 0.92]} layers={LAYER_FX}>
          <planeGeometry args={[1.38, 2.02]} />
          <meshBasicMaterial color="#EED098" toneMapped={false} />
        </mesh>
        <Cyl r={0.022} r2={0.022} h={2.02} pos={[0.4, 1.12, 0.98]} color="#5C646E" />
        <Box size={[0.14, 2.08, 0.08]} pos={[-0.32, 1.12, 1.10]} color="#262E38" />
        <Box size={[0.14, 2.08, 0.08]} pos={[1.12, 1.12, 1.10]} color="#262E38" />
        {/* Train windows left & right of doorway */}
        {[-6.8, -4.6, -2.4, 3.2, 5.4, 7.6].map((wx, i) => (
          <mesh key={i} position={[wx, 1.48, 1.12]} layers={LAYER_FX}>
            <planeGeometry args={[1.45, 0.92]} />
            <meshBasicMaterial color="#DFC48E" toneMapped={false} />
          </mesh>
        ))}
        {/* Horizontal ochre stripe along train body */}
        <mesh position={[0, 0.72, 1.11]} layers={LAYER_FX}>
          <planeGeometry args={[26, 0.14]} />
          <meshBasicMaterial color="#B87A4B" />
        </mesh>
      </group>

      {/* Steel station columns + hanging platform sign (framed cleanly at y=2.62) */}
      {[-5.5, 5.5].map((px, i) => (
        <Box key={i} size={[0.38, 4.8, 0.38]} pos={[px, 2.4, 0.2]} color="#343A42" />
      ))}
      <Cyl r={0.015} r2={0.015} h={1.2} pos={[-0.65, 3.25, -0.9]} color="#1E242C" />
      <Cyl r={0.015} r2={0.015} h={1.2} pos={[1.45, 3.25, -0.9]} color="#1E242C" />
      <Box size={[2.7, 0.52, 0.12]} pos={[0.4, 2.62, -0.9]} color="#1E2630" />
      <mesh position={[0.4, 2.62, -0.83]} layers={LAYER_FX}>
        <planeGeometry args={[2.58, 0.44]} />
        <meshBasicMaterial map={signTex} toneMapped={false} />
      </mesh>
      <pointLight position={[0.4, 2.6, -1.6]} color="#FFE0AA" intensity={2.8} distance={7} decay={1.7} />

      {/* 12 commuters walking naturally along 30m platform lanes (off-screen wrap, zero teleport!) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const right = i % 2 === 0;
        const z = i < 6 ? -0.55 - (i % 3) * 0.28 : 1.45 + (i % 3) * 0.38;
        const lane: [[number, number, number], [number, number, number]] = right
          ? [[-15, 0, z], [15, 0, z]]
          : [[15, 0, z], [-15, 0, z]];
        return <ProceduralNPC key={`sw-${i}`} lane={lane} speed={0.74} seed={2740 + i} isBlank={i % 3 !== 0} time={time} />;
      })}
    </group>
  );
};

/** Misty Dusk River with 9 Flat Slate Stepping Stones & Painterly Trees on Both Banks */
export const SteppingStonesMistyRiverSet: React.FC<{ time: number; heroPos?: [number, number, number] }> = ({ time, heroPos = [0, 0, 0] }) => {
  const stones = useMemo(
    () =>
      Array.from({ length: 9 }).map((_, i) => {
        const f = i / 8;
        return {
          x: -2.6 + f * 5.2,
          z: -1.9 + f * 3.0 + Math.sin(i * 1.1) * 0.10,
          r: 0.34 + (i % 3) * 0.04,
        };
      }),
    [],
  );

  return (
    <group>
      {/* Calm dark twilight river plane */}
      <mesh position={[0, 0.02, -3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[36, 26]} />
        <meshStandardMaterial color="#25303C" roughness={0.35} />
      </mesh>
      {/* Far-left & foreground-right mossy riverbanks + painterly watercolor trees */}
      <Box size={[6.5, 0.34, 8]} pos={[-5.4, 0.12, -3.4]} rot={[0, -0.25, 0]} color="#42483E" />
      <Box size={[8.5, 0.42, 9]} pos={[5.6, 0.16, 2.8]} rot={[0, 0.22, 0]} color="#3E443B" />
      <PainterlyTree pos={[-3.8, 0.2, -3.2]} seed={2761} mood="dusk" scale={1.10} time={time} />
      <PainterlyTree pos={[3.9, 0.2, -4.4]} seed={2762} mood="rainy" scale={1.15} time={time} />
      <PainterlyTree pos={[-1.4, 0.2, -6.8]} seed={2763} mood="dusk" scale={1.25} time={time} />

      {/* Subtle water-skimming horizontal mist wisps (no spherical bubble edges!) */}
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} position={[-4.5 + i * 1.5, 0.045 + (i % 2) * 0.01, -1.8 - (i % 3) * 1.3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[1.45, 20]} />
          <meshBasicMaterial color="#C8C6BC" transparent opacity={0.08} depthWrite={false} />
        </mesh>
      ))}

      {/* 9 Flat Slate Stepping Stones (top surface at y=0.16) + gentle water ripples */}
      {stones.map((s, i) => (
        <group key={i} position={[s.x, 0.08, s.z]}>
          <Cyl r={s.r} r2={s.r * 1.08} h={0.16} pos={[0, 0, 0]} color={i % 2 === 0 ? "#7C7870" : "#6E6A62"} />
          <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[s.r * 1.12, s.r * 1.22, 20]} />
            <meshBasicMaterial color="#9EB2C6" transparent opacity={0.24} />
          </mesh>
        </group>
      ))}

      {/* Active expanding footstep ripple around hero's current position */}
      {[0, 1].map((k) => {
        const p = (time * 0.8 + k * 0.5) % 1;
        return (
          <mesh key={k} position={[heroPos[0], 0.032, heroPos[2]]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[0.25 + p * 0.55, 0.29 + p * 0.55, 24]} />
            <meshBasicMaterial color="#B8CCE0" transparent opacity={(1 - p) * 0.35} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Analog Film Darkroom: Warm Amber-Red Safelight, Hanging B&W Prints, Developing Tray Emerging into Clarity */
export const DarkroomPhotoDevelopingSet: React.FC<{ time: number; developU?: number }> = ({ time, developU = 0.7 }) => {
  const printTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 280;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#E6DFD0";
      ctx.fillRect(0, 0, 384, 280);
      const alpha = Math.max(0.08, Math.min(1, developU));
      ctx.fillStyle = `rgba(38, 36, 34, ${0.75 * alpha})`;
      ctx.beginPath();
      ctx.moveTo(20, 220);
      ctx.quadraticCurveTo(130, 85, 225, 175);
      ctx.quadraticCurveTo(300, 110, 364, 210);
      ctx.lineTo(364, 255);
      ctx.lineTo(20, 255);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(280, 82, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [developU]);
  useEffect(() => () => printTex.dispose(), [printTex]);

  return (
    <group>
      <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#261C1C" />
      <Box size={[9, 4.6, 0.2]} pos={[0, 2.2, -2.2]} color="#382628" />
      <RoomTrim w={8.8} d={7.8} h={4.3} backZ={-2.2} color="#1E1416" />

      {/* Overhead clothesline with 6 hanging black-and-white prints */}
      <Box size={[4.6, 0.015, 0.015]} pos={[0, 2.38, -1.25]} color="#8C7E6E" />
      {[-1.75, -1.05, -0.35, 0.35, 1.05, 1.75].map((x, i) => (
        <group key={i} position={[x, 2.12, -1.25]} rotation={[0, 0, Math.sin(time * 0.9 + i) * 0.03]}>
          <Box size={[0.03, 0.08, 0.03]} pos={[0, 0.24, 0]} color="#8E6C48" />
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[0.44, 0.34]} />
            <meshBasicMaterial color={i % 2 === 0 ? "#D8D0C0" : "#C4BCAC"} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}

      {/* Darkroom counter (compact d=0.74 at z=-0.70 -> minZ=-1.07; standing hero at z=-1.23 = 16cm clear!) */}
      <Box size={[2.8, 0.09, 0.74]} pos={[0, 0.82, -0.70]} color="#42302A" />
      <Box size={[2.7, 0.80, 0.66]} pos={[0, 0.40, -0.70]} color="#322420" />
      {/* Enlarger column */}
      <Cyl r={0.025} r2={0.025} h={0.85} pos={[-1.08, 1.28, -0.82]} color="#5C626A" />
      <Box size={[0.26, 0.22, 0.26]} pos={[-1.08, 1.48, -0.72]} color="#2A2E34" />
      {/* Brown glass chemical bottles */}
      {[0.88, 1.06, 1.22].map((bx, i) => (
        <Cyl key={i} r={0.055} r2={0.055} h={0.22 + (i % 2) * 0.05} pos={[bx, 0.98, -0.86]} color="#5C3A28" />
      ))}

      {/* 3 White Developing Trays; center tray holds the emerging photograph */}
      {[-0.56, 0.12, 0.72].map((tx, i) => (
        <group key={i} position={[tx, 0.89, -0.60]}>
          <Box size={[0.56, 0.06, 0.44]} pos={[0, 0, 0]} color="#DCD4C4" />
          {i === 1 ? (
            <mesh position={[0, 0.036, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.46, 0.34]} />
              <meshBasicMaterial map={printTex} />
            </mesh>
          ) : (
            <mesh position={[0, 0.034, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.48, 0.36]} />
              <meshBasicMaterial color="#9E7E74" transparent opacity={0.45} />
            </mesh>
          )}
        </group>
      ))}

      {/* Warm amber-red darkroom safelight */}
      <Cyl r={0.012} r2={0.012} h={1.1} pos={[0.55, 3.2, -0.65]} color="#1A1616" />
      <mesh position={[0.55, 2.62, -0.65]} layers={LAYER_FX}>
        <sphereGeometry args={[0.10, 12, 10]} />
        <meshBasicMaterial color="#FF9E68" toneMapped={false} />
      </mesh>
      <pointLight position={[0.55, 2.45, -0.55]} color="#FF9B64" intensity={2.2} distance={5.5} decay={1.8} />
    </group>
  );
};
