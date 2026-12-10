// EP24 ACT II — "Bên trong lồng ngực của người đang trì hoãn" (100% BRAND-NEW ORIGINAL 3D SETS — Engine v2.5)
// ZERO recycled sets: BoilingKettleStoveSet, UnderwaterFloatingBedroomSet, GiantBatteryDrainRoomSet, HeavyBackpackHillSlopeSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  GOUACHE,
  lonelyNightRoomLook,
  chiaroscuroWallLook,
  rainyDuskStreetLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  UrbanApartmentFacade,
  OverheadWires,
  DrinkMugProp,
} from "../engine/ling/decor3d";

export const kettleStoveLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#2B2624",
  sun: { pos: [-3, 5, 4], color: "#F6CE94", intensity: 1.55, shadow: 14 },
  hemi: { sky: "#8E8478", ground: "#302824", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.94,
  vignette: 0.56,
  bloom: 0.48,
  aperture: 0.30,
};

export const underwaterLook: Look = {
  ...rainyDuskStreetLook,
  ...LING_CINEMA,
  fog: "#163846",
  fogNear: 4,
  fogFar: 22,
  sun: { pos: [0, 9, 1], color: "#8EE2EC", intensity: 1.8, shadow: 16 },
  hemi: { sky: "#56B0C4", ground: "#102834", intensity: 0.62 },
  ambient: 0.16,
  exposure: 0.96,
  vignette: 0.56,
  bloom: 0.54,
  aperture: 0.32,
  warm: "#94E2E8",
  cool: "#1A3D52",
};

export const batteryMonolithLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1B1E28",
  sun: { pos: [2, 7, 4], color: "#D6DCE8", intensity: 1.4, shadow: 18 },
  hemi: { sky: "#6E7890", ground: "#22242C", intensity: 0.46 },
  ambient: 0.13,
  exposure: 0.94,
  vignette: 0.60,
  bloom: 0.54,
  aperture: 0.26,
};

export const uphillSlopeLook: Look = {
  ...melancholyAlleyLook,
  exposure: 0.96,
  vignette: 0.50,
  bloom: 0.48,
  aperture: 0.28,
};

/** Shot 7 — Vintage Tiled Kitchen Stove with Whistling Copper Kettle Venting Thick Steam */
export const BoilingKettleStoveSet: React.FC<{ time: number }> = ({ time }) => {
  const tileTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#8C887D";
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = "#48453E"; ctx.lineWidth = 3;
      for (let i = 0; i <= 512; i += 64) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => tileTex.dispose(), [tileTex]);

  return (
    <group>
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#423A34" />
      <mesh position={[0, 2.2, -1.6]} layers={LAYER_FX}>
        <planeGeometry args={[9, 4.6]} />
        <meshStandardMaterial map={tileTex} roughness={0.85} />
      </mesh>
      {/* Kitchen counter & two-burner gas stovetop */}
      <Box size={[5.8, 0.92, 1.15]} pos={[0, 0.46, -0.95]} color="#4A443E" />
      <Box size={[5.9, 0.08, 1.24]} pos={[0, 0.94, -0.95]} color="#6E6A62" />
      <Box size={[1.65, 0.10, 0.92]} pos={[-0.35, 1.03, -0.92]} color="#282B30" />
      {/* Subtle blue gas flame ring under kettle */}
      <mesh position={[-0.55, 1.10, -0.92]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.16, 0.22, 20]} />
        <meshBasicMaterial color="#6AB8FF" toneMapped={false} />
      </mesh>
      {/* Copper whistling kettle */}
      <group position={[-0.55, 1.26, -0.92]}>
        <Cyl r={0.18} r2={0.26} h={0.30} pos={[0, 0, 0]} color="#B66A46" />
        <Cyl r={0.12} r2={0.12} h={0.05} pos={[0, 0.17, 0]} color="#342E2A" />
        <Cyl r={0.035} r2={0.055} h={0.26} pos={[0.22, 0.08, 0]} rot={[0, 0, -0.75]} color="#B66A46" />
        {/* Thick rising whistle steam clouds! */}
        {Array.from({ length: 7 }).map((_, k) => {
          const p = (time * 0.95 + k / 7) % 1;
          return (
            <mesh key={k} position={[0.32 + p * 0.28 + Math.sin(time * 3 + k) * 0.04, 0.24 + p * 1.15, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.07 + p * 0.16, 10, 8]} />
              <meshBasicMaterial color="#F2EFE8" transparent opacity={(1 - p) * 0.50} depthWrite={false} />
            </mesh>
          );
        })}
      </group>
      {/* Hanging kitchen shelf & ceramic mugs */}
      <Box size={[3.6, 0.08, 0.36]} pos={[0.2, 2.38, -1.42]} color="#5A4434" />
      <DrinkMugProp pos={[-0.9, 2.42, -1.4]} seed={71} time={time} />
      <DrinkMugProp pos={[-0.3, 2.42, -1.4]} seed={72} time={time} />
      <Cyl r={0.08} r2={0.06} h={0.34} pos={[0.65, 2.58, -1.4]} color={GOUACHE.dustySage} />
      <Cyl r={0.07} r2={0.07} h={0.28} pos={[1.15, 2.55, -1.4]} color={GOUACHE.fadedBrick} />
    </group>
  );
};

/** Shot 8 — SURREAL Submerged Underwater Bedroom: Floating Chair, Books, Clock & Sunbeams! */
export const UnderwaterFloatingBedroomSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Deep underwater tiled floor & teal walls */}
    <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#1D3E4C" />
    <Box size={[12, 6.0, 0.2]} pos={[0, 2.8, -3.2]} color="#183644" />
    {/* Diagonal glowing underwater caustics / light shafts streaming down from surface! */}
    {[-1.8, -0.2, 1.5].map((rx, i) => (
      <mesh key={i} position={[rx + Math.sin(time * 0.7 + i) * 0.18, 2.8, -1.2 - i * 0.4]} rotation={[0, 0, -0.24]} layers={LAYER_FX}>
        <planeGeometry args={[1.15, 6.2]} />
        <meshBasicMaterial color="#9AEBF2" transparent opacity={0.11} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}
    {/* Floating zero-gravity wooden chair bobbing slowly on left */}
    <group position={[-1.95, 1.45 + Math.sin(time * 1.1) * 0.16, -0.9]} rotation={[0.18, 0.4, -0.25 + Math.sin(time * 0.8) * 0.08]}>
      <Box size={[0.56, 0.06, 0.56]} pos={[0, 0, 0]} color="#6E5848" />
      <Box size={[0.56, 0.54, 0.06]} pos={[0, 0.28, -0.25]} color="#5C483B" />
      {[[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].map(([lx, lz], i) => (
        <Box key={i} size={[0.05, 0.48, 0.05]} pos={[lx, -0.24, lz]} color="#4B3B30" />
      ))}
    </group>
    {/* Floating open books & glowing alarm clock on right */}
    {[
      { x: 1.65, y: 1.95, z: -0.6, c: GOUACHE.agedCream },
      { x: 2.15, y: 1.25, z: -1.1, c: GOUACHE.fadedBrick },
      { x: -1.35, y: 2.35, z: -1.3, c: GOUACHE.mutedOchre },
    ].map((bk, i) => (
      <Box
        key={i}
        size={[0.42, 0.06, 0.30]}
        pos={[bk.x, bk.y + Math.sin(time * 1.3 + i * 2) * 0.14, bk.z]}
        rot={[0.3 + Math.sin(time + i) * 0.1, 0.4 * i, -0.22]}
        color={bk.c}
      />
    ))}
    {/* Rising translucent air bubbles */}
    {Array.from({ length: 18 }).map((_, i) => {
      const p = (time * (0.28 + (i % 4) * 0.06) + i * 0.19) % 1;
      const bx = -2.6 + (i % 9) * 0.65 + Math.sin(time * 2 + i) * 0.12;
      return (
        <mesh key={i} position={[bx, 0.2 + p * 3.8, -1.6 + (i % 3) * 0.8]} layers={LAYER_FX}>
          <sphereGeometry args={[0.035 + (i % 3) * 0.025, 10, 8]} />
          <meshBasicMaterial color="#D2F6FA" transparent opacity={0.42} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);

/** Shot 10 — Architectural Concrete Hall with HUGE 3.8m Glowing Red 1% Battery Monolith */
export const GiantBatteryDrainRoomSet: React.FC<{ time: number }> = ({ time }) => {
  const pulse = 0.72 + Math.sin(time * 5.2) * 0.28;
  const pctTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256; c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 256, 128);
      ctx.fillStyle = "#F05B4B";
      ctx.font = "bold 84px 'Helvetica Neue', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("1%", 128, 92);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => pctTex.dispose(), [pctTex]);

  return (
    <group>
      <Box size={[14, 0.2, 12]} pos={[0, -0.1, 0]} color="#2A2E38" />
      <Box size={[14, 6.4, 0.2]} pos={[0, 3.1, -3.5]} color="#363C4A" />
      {/* MASSIVE 3.8m 3D Battery Monolith behind hero */}
      <group position={[0, 0, -2.0]}>
        {/* Outer dark steel battery casing & top terminal nub */}
        <Box size={[1.95, 3.45, 0.75]} pos={[0, 1.725, 0]} color="#242832" />
        <Box size={[0.78, 0.24, 0.45]} pos={[0, 3.55, 0]} color="#3A404E" />
        {/* Empty dark glass interior chamber */}
        <mesh position={[0, 1.75, 0.40]} layers={LAYER_FX}>
          <planeGeometry args={[1.58, 2.95]} />
          <meshBasicMaterial color="#12151C" />
        </mesh>
        {/* Single thin pulsing RED 1% bar at the very bottom! */}
        <mesh position={[0, 0.48, 0.42]} layers={LAYER_FX}>
          <planeGeometry args={[1.44, 0.24]} />
          <meshBasicMaterial color="#E64A3B" transparent opacity={pulse} toneMapped={false} />
        </mesh>
        {/* Glowing "1%" readout inside the dark battery chamber */}
        <mesh position={[0, 1.95, 0.42]} layers={LAYER_FX}>
          <planeGeometry args={[1.15, 0.58]} />
          <meshBasicMaterial map={pctTex} transparent opacity={pulse} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 0.65, 0.9]} color="#F25646" intensity={3.2 * pulse} distance={6} decay={1.7} />
      </group>
      {/* Loose unplugged black power cord lying coiled on floor to the right */}
      <Box size={[0.18, 0.12, 0.22]} pos={[1.55, 0.06, -0.4]} color="#202328" />
      <Cyl r={0.018} r2={0.018} h={1.25} pos={[1.25, 0.02, -0.95]} rot={[Math.PI / 2, 0, 0.42]} color="#181A1E" />
    </group>
  );
};

/** Shot 11 — Dramatic Steep 20° Uphill Neighborhood Street with Slanted Facades & Painterly Trees */
export const HeavyBackpackHillSlopeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Slanted uphill neighborhood street rotated 14 degrees */}
    <group rotation={[0, 0, 0.22]}>
      <Box size={[22, 0.24, 10]} pos={[0, -0.12, 0]} color="#5C5852" />
      <UrbanApartmentFacade pos={[0, 3.6, -3.5]} width={16} height={7.4} seed={1101} isNight={false} floors={3} cols={5} />
      <PainterlyTree pos={[-4.2, 0, -2.2]} seed={1102} mood="dusk" scale={1.08} time={time} />
      <PainterlyTree pos={[4.4, 0, -2.2]} seed={1103} mood="autumn" scale={1.12} time={time} />
      <OverheadWires y={4.8} spanX={16} zPositions={[-1.8, -0.4]} sag={0.38} />
    </group>
  </group>
);
