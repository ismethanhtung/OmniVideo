// EP24 ACT III — "Giải mã: Trì hoãn là van xả áp sinh tồn" (100% BRAND-NEW ORIGINAL 3D SETS — Engine v2.5)
// ZERO recycled rooms: CircuitBreakerFuseBoxSet, OldLibraryReadingNookSet, BotanicalGreenhouseSet,
// CrosswalkRedLightPauseSet, WoodenPierMistyLakeSet, OpenWindowBreezeCurtainSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
  melancholyAlleyLook,
  lonelyNightRoomLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  UrbanApartmentFacade,
  StuffedBookshelf,
  LushPottedPlant,
  DrinkMugProp,
} from "../engine/ling/decor3d";

export const fuseBoxLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#242A34",
  sun: { pos: [-2, 5, 4], color: "#F4D096", intensity: 1.5, shadow: 14 },
  hemi: { sky: "#74869E", ground: "#2A2E36", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.94,
  vignette: 0.56,
  bloom: 0.48,
  aperture: 0.30,
};

export const libraryNookLook: Look = {
  ...nostalgicDuskLook,
  fog: "#2E2620",
  sun: { pos: [3, 7, 4], color: "#FFD694", intensity: 1.55, shadow: 16 },
  hemi: { sky: "#948470", ground: "#30261E", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.94,
  vignette: 0.54,
  bloom: 0.48,
  aperture: 0.30,
};

export const greenhouseLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#283B38",
  sun: { pos: [2, 8, 3], color: "#D2ECE2", intensity: 1.55, shadow: 16 },
  hemi: { sky: "#82A89C", ground: "#2A3832", intensity: 0.54 },
  ambient: 0.15,
  exposure: 0.95,
  vignette: 0.50,
  bloom: 0.42,
  aperture: 0.32,
};

export const crosswalkLook: Look = {
  ...melancholyAlleyLook,
  fog: "#384256",
  sun: { pos: [-6, 6, -6], color: "#F2C48A", intensity: 1.45, shadow: 22 },
  hemi: { sky: "#7C90B2", ground: "#323844", intensity: 0.50 },
  ambient: 0.14,
  exposure: 0.92,
  vignette: 0.54,
  bloom: 0.52,
  aperture: 0.28,
};

export const mistyPierLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4B5E6C",
  fogNear: 6,
  fogFar: 28,
  sun: { pos: [-4, 6, -10], color: "#F2D2A4", intensity: 1.45, shadow: 22 },
  hemi: { sky: "#8EA4B4", ground: "#34424E", intensity: 0.54 },
  ambient: 0.15,
  exposure: 0.92,
  vignette: 0.52,
  bloom: 0.46,
  aperture: 0.26,
};

export const breezeWindowLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#5E5A58",
  sun: { pos: [4, 6, -6], color: "#FFE0A4", intensity: 1.75, shadow: 16 },
  hemi: { sky: "#C6B8A2", ground: "#46423E", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.96,
  vignette: 0.48,
  bloom: 0.48,
  aperture: 0.32,
};

/** Shot 13 — Industrial Hallway Electrical Circuit Breaker Panel ("TỰ NGẮT BẢO VỆ") */
export const CircuitBreakerFuseBoxSet: React.FC<{ time: number }> = ({ time }) => {
  const labelTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 160;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#2A3038";
      ctx.fillRect(0, 0, 512, 160);
      ctx.fillStyle = "#E8B65A";
      ctx.fillRect(0, 0, 512, 34);
      ctx.fillStyle = "#181A1E";
      ctx.font = "bold 20px 'Helvetica Neue', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("CẦU DAO TỰ NGẮT BẢO VỆ", 256, 24);
      ctx.fillStyle = "#E86452";
      ctx.font = "bold 40px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("QUÁ TẢI → OFF", 256, 114);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => labelTex.dispose(), [labelTex]);

  return (
    <group>
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#3E4248" />
      <Box size={[10, 5.2, 0.2]} pos={[0, 2.5, -1.6]} color="#686E74" />
      {/* Steel electrical conduit pipes running up the plaster wall */}
      {[-0.45, -0.15, 0.15, 0.45].map((px, i) => (
        <Cyl key={i} r={0.032} r2={0.032} h={2.6} pos={[px, 3.8, -1.44]} color="#424852" />
      ))}
      {/* Open heavy metal Breaker Box mounted high on back wall */}
      <group position={[0, 2.05, -1.35]}>
        <Box size={[1.75, 1.85, 0.26]} pos={[0, 0, 0]} color="#464E58" />
        {/* Hinged steel door swung open to left */}
        <Box size={[1.65, 1.82, 0.06]} pos={[-1.55, 0, 0.42]} rot={[0, 0.55, 0]} color="#525B66" />
        {/* Inner dark panel + warning header */}
        <Box size={[1.48, 1.56, 0.06]} pos={[0, 0, 0.12]} color="#232830" />
        <mesh position={[0, 0.56, 0.17]} layers={LAYER_FX}>
          <planeGeometry args={[1.38, 0.42]} />
          <meshBasicMaterial map={labelTex} />
        </mesh>
        {/* 2 rows of breaker switches — center RED master switch flipped DOWN (OFF)! */}
        {[-0.45, -0.15, 0.15, 0.45].map((sx, i) => (
          <group key={i} position={[sx, -0.12, 0.18]}>
            <Box size={[0.20, 0.42, 0.08]} pos={[0, 0, 0]} color="#343A44" />
            <Box
              size={[0.14, 0.12, 0.14]}
              pos={[0, i === 1 ? -0.10 : 0.08, 0.06]}
              rot={[i === 1 ? 0.55 : -0.45, 0, 0]}
              color={i === 1 ? "#D64E42" : "#1C2026"}
            />
          </group>
        ))}
        {/* Soft pulsing amber safety LED */}
        <mesh position={[0.55, -0.58, 0.18]} layers={LAYER_FX}>
          <circleGeometry args={[0.05, 12]} />
          <meshBasicMaterial color={Math.sin(time * 4) > 0 ? "#F2A84B" : "#7A5226"} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};

/** Shot 14 — Hushed Wooden Mezzanine Library with Green Banker's Lamps & Open Psychology Book */
export const OldLibraryReadingNookSet: React.FC<{ time: number }> = ({ time }) => {
  const bookTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 320;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#EAE2D0";
      ctx.fillRect(0, 0, 512, 320);
      ctx.strokeStyle = "#8C7D68"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(256, 12); ctx.lineTo(256, 308); ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = "#2A2622";
      ctx.font = "bold 24px Georgia, serif";
      ctx.fillText("LƯỜI BIẾNG", 128, 66);
      ctx.fillStyle = "#8B4E44";
      ctx.fillText("KIỆT SỨC", 384, 66);
      ctx.fillStyle = "#3E3832";
      ctx.font = "18px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("Vui vẻ khi không làm", 128, 138);
      ctx.fillText("Thảnh thơi, nhẹ nhõm", 128, 174);
      ctx.fillText("Muốn làm nhưng đơ cứng", 384, 138);
      ctx.fillText("Cắn rứt từng giây phút", 384, 174);
      ctx.fillStyle = "#486452";
      ctx.font = "bold 19px Georgia, serif";
      ctx.fillText("→ Cần được thở, không phải bị mắng", 256, 268);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => bookTex.dispose(), [bookTex]);

  return (
    <group>
      <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#4B382A" />
      <Box size={[12, 5.4, 0.2]} pos={[0, 2.6, -3.2]} color="#5C4434" />
      {/* Towering flanking library bookshelves */}
      <StuffedBookshelf pos={[-2.6, 0, -2.8]} />
      <StuffedBookshelf pos={[0.0, 0, -2.8]} />
      <StuffedBookshelf pos={[2.6, 0, -2.8]} />
      {/* Long oak library reading table */}
      <Box size={[3.8, 0.10, 1.35]} pos={[0, 0.78, -0.5]} color="#684A34" />
      {[[-1.7, -1.0], [1.7, -1.0], [-1.7, 0.0], [1.7, 0.0]].map(([lx, lz], i) => (
        <Box key={i} size={[0.09, 0.78, 0.09]} pos={[lx, 0.39, lz]} color="#463224" />
      ))}
      {/* Signature Emerald-Green Banker's Desk Lamps (left & right!) */}
      {[-1.35, 1.35].map((lx, i) => (
        <group key={i} position={[lx, 0.84, -0.68]}>
          <Cyl r={0.14} r2={0.16} h={0.05} pos={[0, 0.025, 0]} color="#A88A4E" />
          <Cyl r={0.025} r2={0.025} h={0.46} pos={[0, 0.25, 0]} color="#A88A4E" />
          <Box size={[0.42, 0.16, 0.24]} pos={[0, 0.48, 0.04]} color="#2E684E" />
          <mesh position={[0, 0.40, 0.04]} layers={LAYER_FX}>
            <sphereGeometry args={[0.07, 10, 8]} />
            <meshBasicMaterial color="#FFE6A4" toneMapped={false} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.0, -0.2]} color="#FFD692" intensity={4.0} distance={7.5} decay={1.6} />
      {/* Oversized Open Book tilted cleanly toward camera on wooden lectern */}
      <group position={[0, 1.15, -0.35]} rotation={[-0.45, 0, 0]}>
        <Box size={[1.55, 0.96, 0.06]} pos={[0, 0, -0.04]} color="#4A3222" />
        <mesh position={[0, 0, 0.01]} layers={LAYER_FX}>
          <planeGeometry args={[1.45, 0.88]} />
          <meshBasicMaterial map={bookTex} />
        </mesh>
      </group>
      {/* Floating sunlit library dust motes */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[-2.2 + i * 0.4, 1.5 + Math.sin(time + i * 1.7) * 0.45, -1.2 + (i % 3) * 0.5]} layers={LAYER_FX}>
          <sphereGeometry args={[0.022, 6, 6]} />
          <meshBasicMaterial color="#F6DFA8" transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
};

/** Shot 15 — Quiet Rain-Misted Botanical Glass Greenhouse (for PiP Editorial Frame!) */
export const BotanicalGreenhouseSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 10]} pos={[0, -0.1, 0]} color="#484E48" />
    {/* Frosted glass walls + dark iron greenhouse mullions */}
    <mesh position={[0, 2.2, -2.5]} layers={LAYER_FX}>
      <planeGeometry args={[9.5, 4.6]} />
      <meshBasicMaterial color="#38504C" />
    </mesh>
    {[-3.2, -1.6, 0, 1.6, 3.2].map((gx, i) => (
      <Box key={i} size={[0.08, 4.6, 0.12]} pos={[gx, 2.2, -2.42]} color="#2A3634" />
    ))}
    <Box size={[9.6, 0.08, 0.12]} pos={[0, 1.65, -2.42]} color="#2A3634" />
    <Box size={[9.6, 0.08, 0.12]} pos={[0, 3.15, -2.42]} color="#2A3634" />
    {/* Wooden potting benches packed with terracotta clay pots & lush foliage */}
    <Box size={[5.4, 0.08, 0.95]} pos={[0, 0.82, -1.75]} color="#6E523C" />
    {[-2.2, -1.1, 1.2, 2.1].map((px, i) => (
      <LushPottedPlant key={i} pos={[px, 0.86, -1.75]} scale={0.62 + (i % 2) * 0.14} time={time} />
    ))}
    <LushPottedPlant pos={[-2.1, 0, -0.4]} scale={1.08} time={time} />
    <LushPottedPlant pos={[2.2, 0, -0.5]} scale={1.12} time={time} />
    <PainterlyTree pos={[0.2, 0, -3.5]} seed={1501} mood="rainy" scale={1.25} time={time} />
  </group>
);

/** Shot 16 — Urban Twilight Pedestrian Crosswalk ("Ngã tư đèn đỏ") with Glowing Red Signal & Zebra Stripes */
export const CrosswalkRedLightPauseSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Wet asphalt street & sidewalk curb */}
    <Box size={[22, 0.2, 22]} pos={[0, -0.1, -4]} color="#343A44" />
    <Box size={[22, 0.16, 4.5]} pos={[0, 0.06, 2.2]} color="#5C5A56" />
    {/* Crisp white zebra crosswalk stripes across wet street (LAYER_FX) */}
    {[-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2].map((zx, i) => (
      <mesh key={i} position={[zx, 0.02, -2.8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.68, 3.6]} />
        <meshBasicMaterial color="#D8D4CC" transparent opacity={0.78} />
      </mesh>
    ))}
    {/* Tall Pedestrian Traffic Light Pole glowing steady RED across the crosswalk */}
    <group position={[2.25, 0, -5.8]}>
      <Cyl r={0.07} r2={0.055} h={4.0} pos={[0, 2.0, 0]} color="#2A3038" />
      <Box size={[0.52, 1.05, 0.36]} pos={[0, 3.35, 0.12]} color="#22272E" />
      <mesh position={[0, 3.58, 0.32]} layers={LAYER_FX}>
        <circleGeometry args={[0.16, 16]} />
        <meshBasicMaterial color="#F25244" toneMapped={false} />
      </mesh>
      <mesh position={[0, 3.10, 0.32]} layers={LAYER_FX}>
        <circleGeometry args={[0.14, 16]} />
        <meshBasicMaterial color="#2C3E38" />
      </mesh>
    </group>
    {/* Soft gleaming headlights of waiting cars at left edge of intersection */}
    <mesh position={[-5.2, 0.65, -2.4]} layers={LAYER_FX}>
      <circleGeometry args={[0.24, 14]} />
      <meshBasicMaterial color="#FFE6AA" toneMapped={false} />
    </mesh>
    <mesh position={[-5.2, 0.65, -3.5]} layers={LAYER_FX}>
      <circleGeometry args={[0.24, 14]} />
      <meshBasicMaterial color="#FFE6AA" toneMapped={false} />
    </mesh>
    {/* Neighborhood apartments & painterly trees across the avenue */}
    <UrbanApartmentFacade pos={[0, 3.6, -10.2]} width={18} height={7.6} seed={1601} isNight floors={3} cols={5} />
    <PainterlyTree pos={[-4.8, 0, -7.0]} seed={1602} mood="dusk" scale={1.15} time={time} />
    <PainterlyTree pos={[5.2, 0, -7.2]} seed={1603} mood="dusk" scale={1.12} time={time} />
  </group>
);

/** Shot 17 — Weathered Wooden Fishing Pier Jutting Into a Calm Misty Lake (for GhostWatermarkTitle!) */
export const WoodenPierMistyLakeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Wide misty lake surface */}
    <mesh position={[0, -0.05, -8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[48, 36]} />
      <meshBasicMaterial color="#384C5A" />
    </mesh>
    {/* Gentle animated water shimmer rings */}
    {[-3.2, 0.4, 3.6].map((rx, i) => (
      <mesh key={i} position={[rx, -0.02, -4.5 - i * 1.6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.6 + (Math.sin(time * 1.1 + i) * 0.15), 0.68 + (Math.sin(time * 1.1 + i) * 0.15), 24]} />
        <meshBasicMaterial color="#A8C4D4" transparent opacity={0.22} depthWrite={false} />
      </mesh>
    ))}
    {/* Long weathered wooden pier planks extending straight toward horizon */}
    <Box size={[2.3, 0.14, 9.5]} pos={[0, 0.25, 0.2]} color="#68503E" />
    {[-4.2, -2.4, -0.6, 1.2, 3.0].map((pz, i) => (
      <React.Fragment key={i}>
        <Cyl r={0.09} r2={0.09} h={0.95} pos={[-1.08, 0.2, pz]} color="#423226" />
        <Cyl r={0.09} r2={0.09} h={0.95} pos={[1.08, 0.2, pz]} color="#423226" />
      </React.Fragment>
    ))}
    {/* Moored wooden rowboat bobbing softly beside the pier */}
    <group position={[2.25, 0.08 + Math.sin(time * 1.6) * 0.04, -2.4]} rotation={[0.03, 0.25, Math.sin(time * 1.3) * 0.04]}>
      <Box size={[1.15, 0.34, 2.25]} pos={[0, 0, 0]} color="#7D5A40" />
      <Box size={[1.02, 0.06, 0.34]} pos={[0, 0.14, 0]} color="#5C402C" />
    </group>
    {/* Distant hazy mountain silhouette across the misty lake */}
    <mesh position={[-5, 2.2, -22]} layers={LAYER_FX}>
      <coneGeometry args={[12, 6, 4]} />
      <meshBasicMaterial color="#465A68" />
    </mesh>
    <mesh position={[7, 2.6, -24]} layers={LAYER_FX}>
      <coneGeometry args={[14, 7.5, 4]} />
      <meshBasicMaterial color="#3F5260" />
    </mesh>
  </group>
);

/** Shot 18 — Open Casement Bedroom Window with Gently Billowing Sheer Linen Curtains */
export const OpenWindowBreezeCurtainSet: React.FC<{ time: number }> = ({ time }) => {
  const sway = Math.sin(time * 1.8) * 0.14;
  return (
    <group>
      <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#5C4A3B" />
      {/* Back wall split around wide open sunny casement window [x:-1.5..1.5, y:0.95..3.1] */}
      <Box size={[10, 1.0, 0.2]} pos={[0, 0.45, -1.8]} color="#9E8E7A" />
      <Box size={[10, 1.8, 0.2]} pos={[0, 3.95, -1.8]} color="#9E8E7A" />
      <Box size={[3.6, 2.2, 0.2]} pos={[-3.3, 2.0, -1.8]} color="#9E8E7A" />
      <Box size={[3.6, 2.2, 0.2]} pos={[3.3, 2.0, -1.8]} color="#9E8E7A" />
      {/* Wide warm golden sky & sunlit painterly tree visible outside open window */}
      <mesh position={[0, 2.2, -5.8]} layers={LAYER_FX}>
        <planeGeometry args={[12, 7]} />
        <meshBasicMaterial color="#E6C896" toneMapped={false} />
      </mesh>
      <PainterlyTree pos={[-1.4, -0.4, -4.0]} seed={1801} mood="sunny" scale={1.15} time={time} />
      <PainterlyTree pos={[1.8, -0.4, -4.4]} seed={1802} mood="dusk" scale={1.08} time={time} />
      {/* Deep wooden window sill + closed calm laptop */}
      <Box size={[3.35, 0.10, 0.56]} pos={[0, 0.96, -1.65]} color="#684E3A" />
      <Box size={[0.68, 0.05, 0.44]} pos={[-0.95, 1.04, -1.58]} rot={[0, 0.14, 0]} color="#343A42" />
      <DrinkMugProp pos={[0.98, 1.02, -1.58]} seed={1803} steam time={time} />
      {/* Gently billowing sheer cream linen curtains (animated inward breeze!) */}
      <mesh position={[-1.35, 2.02, -1.52 + sway * 0.35]} rotation={[sway * 0.6, 0.18, sway * 0.25]} layers={LAYER_FX}>
        <planeGeometry args={[0.92, 2.35]} />
        <meshBasicMaterial color="#F2EDE2" transparent opacity={0.74} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[1.35, 2.02, -1.52 - sway * 0.35]} rotation={[-sway * 0.5, -0.18, -sway * 0.22]} layers={LAYER_FX}>
        <planeGeometry args={[0.92, 2.35]} />
        <meshBasicMaterial color="#F2EDE2" transparent opacity={0.74} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};
