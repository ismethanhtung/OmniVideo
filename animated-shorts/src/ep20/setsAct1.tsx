// ep20 Act 1 Sets (Rich Adult Production Design — v2.3)
// Packed with lived-in architectural details: pleated curtains, stuffed bookshelves, AC units,
// wall corkboards, baseboards, floor rugs, slippers, bathroom vanity bottles/towels/tile grids,
// realistic multi-card phone feed, and warm-to-cobalt lighting depth!
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import {
  RoomTrim, DetailedCityWindow, StuffedBookshelf, WallACUnit,
  WallPosterCluster, DeskClutterPack, LushPottedPlant,
} from "../engine/ling/decor3d";
import { LING_BRIGHT } from "../shared/ep19Sets";

// ---------------------------------------------------------------------------
// SHOT 1: RICH LIVED-IN COBALT NIGHT BEDROOM + LIVE DIGITAL CLOCK (01:58 -> 02:00)
// ---------------------------------------------------------------------------
export const cobaltBedLook: Look = {
  ...LING_BRIGHT,
  fog: "#334364", fogNear: 7, fogFar: 26,
  sun: { pos: [-3.2, 4.4, 3.0], color: "#C6DCFF", intensity: 1.38, shadow: 10 },
  hemi: { sky: "#80A2DC", ground: "#5C546A", intensity: 0.92 },
  ambient: 0.24, exposure: 1.13, focus: 3.1, aperture: 0.20,
  warm: "#D6E6FF", cool: "#5476B8", vignette: 0.28,
};

function drawLedClock(c: HTMLCanvasElement, text: string) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#161920";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = "#F45C4B";
  ctx.font = "800 72px 'Courier New', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, c.width / 2, c.height / 2 + 4);
}

export const CobaltBedroomClockSet: React.FC<{ clockText: string; phoneGlow?: number }> = ({ clockText, phoneGlow = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 256; c.height = 112;
    canvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  useMemo(() => {
    if (!canvasRef.current) return;
    drawLedClock(canvasRef.current, clockText);
    tex.needsUpdate = true;
  }, [clockText, tex]);

  return (
    <group>
      {/* Warm wood floor planks + woven bedside rug + baseboards & crown trim */}
      <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#8C735D" shadow={false} />
      <Box size={[2.8, 0.025, 1.8]} pos={[0.2, 0.012, 0.95]} color="#68788E" shadow={false} />
      <Box size={[2.6, 0.028, 1.6]} pos={[0.2, 0.015, 0.95]} color="#8696AC" shadow={false} />
      {/* Pair of house slippers resting neatly on rug */}
      <Box size={[0.14, 0.06, 0.26]} pos={[-0.45, 0.045, 0.72]} rot={[0, 0.18, 0]} color="#C88B68" />
      <Box size={[0.14, 0.06, 0.26]} pos={[-0.25, 0.045, 0.78]} rot={[0, -0.10, 0]} color="#C88B68" />

      <Box size={[12, 5.2, 0.24]} pos={[0, 2.5, -2.2]} color="#9B96A8" />
      <Box size={[0.24, 5.2, 10]} pos={[-3.3, 2.5, 0]} color="#A89FA6" />
      <RoomTrim w={12} d={10} h={5.2} backZ={-2.2} leftX={-3.3} color="#64564E" />

      {/* Detailed Cobalt-Blue Night Window with pleated curtains & multi-layer skyline */}
      <DetailedCityWindow pos={[0.35, 2.35, -2.04]} w={2.75} h={2.1} skyColor="#5A7EBD" curtainColor="#5E6988" isNight />

      {/* Wall AC unit upper left + pinned corkboard poster cluster on left wall */}
      <WallACUnit pos={[-2.15, 3.65, -1.96]} />
      <WallPosterCluster pos={[-3.14, 1.95, -0.45]} rotY={Math.PI / 2} />

      {/* Cozy layered bed: wooden frame, headboard fairy-light dots, duvet, folded throw blanket, 2 pillows */}
      <group position={[0.15, 0, -0.45]}>
        <Box size={[2.65, 0.42, 1.62]} pos={[0, 0.21, 0]} color="#6E5848" />
        <Box size={[2.52, 0.24, 1.50]} pos={[0, 0.52, 0]} color="#53688A" />
        {/* Folded warm ochre throw blanket draped over foot of bed */}
        <Box size={[0.85, 0.27, 1.56]} pos={[0.86, 0.53, 0]} color="#B88E68" />
        {/* Two plush pillows */}
        <Box size={[0.68, 0.22, 0.96]} pos={[-0.86, 0.68, -0.05]} rot={[0, 0, 0.10]} color="#F4F1EA" />
        <Box size={[0.52, 0.18, 0.58]} pos={[-0.98, 0.72, -0.48]} rot={[0.15, 0.2, 0.25]} color="#D6DFEC" />
        <Box size={[0.14, 1.24, 1.64]} pos={[-1.34, 0.65, 0]} color="#624D3E" />
        {/* Subtle dim warm fairy lights draped along headboard (LAYER_FX) */}
        {[-0.6, -0.3, 0, 0.3, 0.6].map((z, i) => (
          <mesh key={i} position={[-1.25, 1.18 - Math.abs(z) * 0.08, z]} layers={LAYER_FX}>
            <circleGeometry args={[0.032, 8]} /><meshBasicMaterial color="#FFE6A4" transparent opacity={0.75} />
          </mesh>
        ))}
      </group>

      {/* Detailed Nightstand: drawers with brass knobs, water glass, stacked paperback, live LED clock */}
      <group position={[-1.68, 0, -0.75]}>
        <Box size={[0.76, 0.68, 0.64]} pos={[0, 0.34, 0]} color="#7D624C" />
        <Box size={[0.64, 0.24, 0.04]} pos={[0, 0.48, 0.32]} color="#6E5440" />
        <Box size={[0.64, 0.24, 0.04]} pos={[0, 0.18, 0.32]} color="#6E5440" />
        <mesh position={[0, 0.48, 0.35]} layers={LAYER_FX}><circleGeometry args={[0.025, 8]} /><meshBasicMaterial color="#DFC07A" /></mesh>
        <mesh position={[0, 0.18, 0.35]} layers={LAYER_FX}><circleGeometry args={[0.025, 8]} /><meshBasicMaterial color="#DFC07A" /></mesh>
        {/* Live LED red clock */}
        <Box size={[0.42, 0.20, 0.16]} pos={[0.06, 0.78, 0.08]} rot={[0, 0.22, 0]} color="#1C2028" />
        <mesh position={[0.08, 0.78, 0.168]} rotation={[0, 0.22, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.36, 0.15]} /><meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        {/* Half-full water glass + paperback book */}
        <Cyl r={0.045} r2={0.052} h={0.13} pos={[-0.22, 0.74, 0.14]} color="#A8CBE8" />
        <Box size={[0.22, 0.045, 0.30]} pos={[-0.18, 0.70, -0.14]} rot={[0, 0.25, 0]} color="#C86B54" />
      </group>

      {/* Stuffed bookshelf on right + lush indoor plant + woven laundry basket */}
      <StuffedBookshelf pos={[2.45, 0, -1.78]} w={1.15} h={2.05} />
      <LushPottedPlant pos={[-2.65, 0, -1.55]} scale={0.95} />

      {phoneGlow > 0.05 ? (
        <pointLight position={[-0.35, 1.25, 0.22]} color="#CBE2FF" intensity={2.7 * phoneGlow} distance={4.2} decay={2} />
      ) : null}
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 2: POV DOOMSCROLLING PHONE (Rich App UI + Bedroom Floor/Duvet Context)
// ---------------------------------------------------------------------------
export const doomscrollLook: Look = {
  ...LING_BRIGHT,
  fog: "#1A2234", fogNear: 4, fogFar: 14,
  sun: { pos: [0, 4, 2], color: "#88A8E0", intensity: 0.60, shadow: 6 },
  hemi: { sky: "#3E5278", ground: "#161B26", intensity: 0.68 },
  ambient: 0.17, exposure: 1.09, focus: 1.44, aperture: 0.28,
  warm: "#D6E8FF", cool: "#2A3E68", vignette: 0.42,
};

function drawDoomscrollCanvas(c: HTMLCanvasElement, u: number) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const W = c.width, H = c.height;
  ctx.fillStyle = "#141822";
  ctx.fillRect(0, 0, W, H);

  const scroll = u * 920;
  const cards = [
    { bg: "#E6B478", accent: "#C85A3A", title: "Top 10 món ăn đêm siêu ngon", likes: "42.8K", tag: "VIDEO · 0:45" },
    { bg: "#89B6D8", accent: "#3C6E9C", title: "Mèo con tự mở cửa tủ lạnh", likes: "128K", tag: "TRENDING" },
    { bg: "#C892A4", accent: "#984662", title: "Flash Sale 00:00 — Giảm 70%", likes: "9.4K", tag: "MUA SẮM" },
    { bg: "#92BA98", accent: "#42784C", title: "Cách gấp áo phông trong 3 giây", likes: "65.1K", tag: "MẸO VẶT" },
    { bg: "#D6A876", accent: "#9E5E2E", title: "Review quán phở đêm 2 giờ sáng", likes: "31.2K", tag: "VIDEO · 1:12" },
  ];
  cards.forEach((card, i) => {
    const y = 94 + i * 290 - scroll;
    if (y < -280 || y > H) return;
    ctx.fillStyle = card.bg;
    ctx.beginPath(); ctx.roundRect(22, y, W - 44, 258, 18); ctx.fill();
    // Thumbnail play icon + inner frame detail
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.beginPath(); ctx.arc(W / 2, y + 115, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.moveTo(W / 2 - 10, y + 100); ctx.lineTo(W / 2 + 18, y + 115); ctx.lineTo(W / 2 - 10, y + 130); ctx.fill();
    // Tag pill & heart count
    ctx.fillStyle = "rgba(20,22,28,0.78)";
    ctx.beginPath(); ctx.roundRect(38, y + 18, 152, 32, 8); ctx.fill();
    ctx.fillStyle = "#FFF9EE";
    ctx.font = "700 18px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText(card.tag, 50, y + 40);
    ctx.fillStyle = card.accent;
    ctx.font = "800 18px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText(`♥ ${card.likes}`, W - 115, y + 40);
    // Title bar
    ctx.fillStyle = "rgba(255,252,246,0.88)";
    ctx.beginPath(); ctx.roundRect(32, y + 186, W - 64, 54, 12); ctx.fill();
    ctx.fillStyle = "#1B1E24";
    ctx.font = "800 22px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText(card.title, 44, y + 220);
  });

  // Top status bar with dropping red battery (14% -> 9%)
  ctx.fillStyle = "rgba(16,20,30,0.94)";
  ctx.fillRect(0, 0, W, 74);
  ctx.fillStyle = "#F6F8FC";
  ctx.font = "800 24px 'Helvetica Neue', Arial, sans-serif";
  ctx.fillText("02:12", 26, 46);
  const batt = Math.max(9, Math.round(14 - u * 5));
  ctx.fillStyle = "#E85242";
  ctx.font = "800 22px 'Helvetica Neue', Arial, sans-serif";
  ctx.fillText(`${batt}%`, W - 98, 46);
  ctx.strokeStyle = "#E85242"; ctx.lineWidth = 3;
  ctx.strokeRect(W - 46, 28, 28, 18);
  ctx.fillRect(W - 43, 31, Math.max(4, (batt / 25) * 22), 12);

  // Alarm warning banner slides down cleanly at u >= 0.54
  if (u >= 0.54) {
    const p = Math.min(1, (u - 0.54) / 0.10);
    const by = -95 + p * 185;
    ctx.fillStyle = "#FFF5EE";
    ctx.strokeStyle = "#D44838"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(18, by, W - 36, 108, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#C83A2B";
    ctx.font = "800 22px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("BÁO THỨC 07:00", 38, by + 40);
    ctx.fillStyle = "#22252C";
    ctx.font = "700 23px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("Còn 4 tiếng 48 phút nữa!", 38, by + 80);
  }
}

export const DoomscrollPhoneSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 400; c.height = 760;
    canvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  const stepU = Math.floor(u * 45) / 45;
  useMemo(() => {
    if (!canvasRef.current) return;
    drawDoomscrollCanvas(canvasRef.current, stepU);
    tex.needsUpdate = true;
  }, [stepU, tex]);

  return (
    <group>
      {/* Textured duvet folds, corner of pillow & charging cord visible softly below phone */}
      <Box size={[8, 0.1, 8]} pos={[0, -0.68, 0]} color="#28354C" shadow={false} />
      <Box size={[3.2, 0.18, 2.2]} pos={[-1.4, -0.58, -1.6]} rot={[0, 0.18, 0]} color="#364662" shadow={false} />
      <Box size={[1.8, 0.20, 1.4]} pos={[1.3, -0.56, -1.3]} rot={[0, -0.15, 0]} color="#4B5872" shadow={false} />
      {/* White charging cable trailing off phone bottom */}
      <Cyl r={0.012} h={1.2} pos={[0, -0.22, 0.95]} rot={[Math.PI * 0.45, 0, 0.12]} color="#D8DCE4" />
      <group position={[0, 0, 0]} rotation={[-Math.PI / 2 + 0.12, 0, Math.sin(time * 2) * 0.008]}>
        <Box size={[0.65, 1.26, 0.048]} pos={[0, 0, 0]} color="#1C2028" />
        <mesh position={[0, 0, 0.026]} layers={LAYER_FX}>
          <planeGeometry args={[0.58, 1.15]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 0, 0.52]} color="#D0E4FF" intensity={2.7} distance={3.4} decay={2} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 4: RICH 07:00 MORNING BATHROOM MIRROR (Tiled Walls, Vanity Bottles, Towel, Light Bar!)
// ---------------------------------------------------------------------------
export const morningBathLook: Look = {
  ...LING_BRIGHT,
  fog: "#EFE7DC", fogNear: 6, fogFar: 24,
  sun: { pos: [-3.5, 4.8, 3.2], color: "#FFF5E2", intensity: 1.95, shadow: 10 },
  hemi: { sky: "#F7F2E8", ground: "#A89C8C", intensity: 1.0 },
  ambient: 0.28, exposure: 1.14, focus: 2.55, aperture: 0.18,
  warm: "#FFE9C6", cool: "#8A9AB2", vignette: 0.22,
};

export const MorningMirrorBathSet: React.FC = () => (
  <group>
    <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#C8BEB0" shadow={false} />
    {/* Split back wall leaving a crisp recessed mirror portal */}
    <Box size={[3.6, 5.0, 0.24]} pos={[-2.95, 2.4, -1.25]} color="#EFE7DC" />
    <Box size={[3.6, 5.0, 0.24]} pos={[2.95, 2.4, -1.25]} color="#EFE7DC" />
    <Box size={[2.3, 1.05, 0.24]} pos={[0, 0.48, -1.25]} color="#EFE7DC" />
    <Box size={[2.3, 2.4, 0.24]} pos={[0, 3.85, -1.25]} color="#EFE7DC" />
    {/* Subtle horizontal tile grout lines across bathroom wall (LAYER_FX) */}
    {[0.6, 1.2, 1.8, 2.4, 3.0].map((y) => (
      <group key={y}>
        <mesh position={[-2.4, y, -1.12]} layers={LAYER_FX}><planeGeometry args={[2.5, 0.015]} /><meshBasicMaterial color="#C8BFB2" /></mesh>
        <mesh position={[2.4, y, -1.12]} layers={LAYER_FX}><planeGeometry args={[2.5, 0.015]} /><meshBasicMaterial color="#C8BFB2" /></mesh>
      </group>
    ))}

    {/* Wooden mirror frame + glowing chrome vanity sconce light bar above mirror */}
    <Box size={[2.38, 0.09, 0.12]} pos={[0, 2.68, -1.16]} color="#7D624C" />
    <Box size={[2.38, 0.09, 0.12]} pos={[0, 1.00, -1.16]} color="#7D624C" />
    <Box size={[0.09, 1.74, 0.12]} pos={[-1.16, 1.84, -1.16]} color="#7D624C" />
    <Box size={[0.09, 1.74, 0.12]} pos={[1.16, 1.84, -1.16]} color="#7D624C" />
    <Box size={[1.45, 0.08, 0.14]} pos={[0, 2.86, -1.10]} color="#FFFFFF" emissive="#FFF4DC" emissiveIntensity={1.5} shadow={false} />

    {/* Detailed mirrored background room behind reflection (tiled wall, hanging towel, shower glass frame!) */}
    <Box size={[5.0, 4.6, 0.2]} pos={[0, 2.1, -3.5]} color="#E2DBD0" shadow={false} />
    <Box size={[0.06, 2.8, 1.4]} pos={[-1.4, 1.4, -2.8]} color="#A8B8C8" shadow={false} />
    <Box size={[0.45, 0.72, 0.06]} pos={[0.85, 1.65, -3.35]} color="#6E92A8" shadow={false} />

    {/* Sink vanity + cabinet doors + chrome handles + faucet + soap dispenser + skincare bottles + toothbrushes */}
    <Box size={[2.35, 0.10, 0.76]} pos={[0, 0.86, -0.82]} color="#F6F3ED" />
    <Box size={[2.10, 0.82, 0.66]} pos={[0, 0.41, -0.86]} color="#B69E86" />
    <Box size={[0.92, 0.68, 0.04]} pos={[-0.50, 0.42, -0.52]} color="#A88F76" />
    <Box size={[0.92, 0.68, 0.04]} pos={[0.50, 0.42, -0.52]} color="#A88F76" />
    <Cyl r={0.024} h={0.24} pos={[0, 0.98, -1.04]} color="#9EA6B2" />
    <Box size={[0.04, 0.04, 0.16]} pos={[0, 1.08, -0.96]} color="#9EA6B2" />
    {/* Toothbrush mug + 2 toothbrushes + soap pump + facial wash tube */}
    <Cyl r={0.055} r2={0.06} h={0.14} pos={[0.68, 0.98, -0.88]} color="#6E9AC4" />
    <Cyl r={0.010} h={0.20} pos={[0.66, 1.04, -0.88]} rot={[0, 0, 0.18]} color="#E86E5A" />
    <Cyl r={0.010} h={0.19} pos={[0.71, 1.03, -0.88]} rot={[0, 0, -0.15]} color="#F2D468" />
    <Cyl r={0.05} r2={0.05} h={0.16} pos={[-0.68, 0.99, -0.86]} color="#E6E2D6" />
    <Box size={[0.08, 0.18, 0.05]} pos={[-0.84, 1.00, -0.90]} color="#6E9E88" />
    {/* Wall-mounted towel ring + hanging striped hand towel on left */}
    <Cyl r={0.08} h={0.02} pos={[-1.62, 1.48, -1.08]} rot={[Math.PI / 2, 0, 0]} color="#8C94A0" />
    <Box size={[0.28, 0.56, 0.05]} pos={[-1.62, 1.18, -1.06]} color="#7D98B2" />

    {/* Diagonal mirror glass glare (LAYER_FX) */}
    <mesh position={[-0.45, 2.1, -1.12]} rotation={[0, 0, -0.55]} layers={LAYER_FX}>
      <planeGeometry args={[0.14, 1.35]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.18} />
    </mesh>
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 5: DETAILED TIME-LAPSE DAY -> SUNSET -> COBALT NIGHT BEDROOM
// ---------------------------------------------------------------------------
export const timeLapseBedLook = (nightMix: number): Look => ({
  ...LING_BRIGHT,
  fog: nightMix < 0.5 ? "#E6D2B8" : "#344668", fogNear: 7, fogFar: 26,
  sun: {
    pos: [-3.5 + nightMix * 5.0, 4.8 - nightMix * 1.2, 2.8],
    color: nightMix < 0.4 ? "#FFF2D6" : nightMix < 0.75 ? "#FFBE82" : "#B8D2FA",
    intensity: 1.9 - nightMix * 0.65, shadow: 10,
  },
  hemi: {
    sky: nightMix < 0.5 ? "#F2E2CC" : "#7A9AD4",
    ground: nightMix < 0.5 ? "#9C846E" : "#4E4D64",
    intensity: 0.96 - nightMix * 0.10,
  },
  ambient: 0.28 - nightMix * 0.05,
  exposure: 1.15 - nightMix * 0.04,
  focus: 3.4, aperture: 0.20,
  warm: nightMix < 0.7 ? "#FFD292" : "#C6DEFF",
  cool: "#5274B6", vignette: 0.24 + nightMix * 0.08,
});

export const TimeLapseBedroomSet: React.FC<{ nightMix: number; phoneOn: boolean }> = ({ nightMix, phoneOn }) => {
  const skyCol = nightMix < 0.35 ? "#8CC0F2" : nightMix < 0.70 ? "#F0A872" : "#567AB8";
  return (
    <group>
      <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#9B8268" shadow={false} />
      <Box size={[12, 5.2, 0.24]} pos={[0, 2.5, -2.2]} color="#CFC0B2" />
      <RoomTrim w={12} d={10} h={5.2} backZ={-2.2} color="#6E5A4C" />
      <DetailedCityWindow
        pos={[0.15, 2.35, -2.04]} w={2.7} h={2.1}
        skyColor={skyCol} curtainColor="#767E96"
        isNight={nightMix > 0.65}
        sunMoonX={-0.7 + nightMix * 1.4}
        sunMoonY={0.55 - Math.abs(nightMix - 0.5) * 0.55}
      />
      <WallACUnit pos={[-2.2, 3.6, -1.96]} />
      <WallPosterCluster pos={[-2.35, 1.95, -2.02]} />

      {/* Layered bed + bedside desk clutter */}
      <Box size={[2.65, 0.42, 1.60]} pos={[-0.45, 0.21, -0.45]} color="#6E5A4B" />
      <Box size={[2.50, 0.24, 1.48]} pos={[-0.45, 0.52, -0.45]} color="#5A7090" />
      <Box size={[0.80, 0.26, 1.54]} pos={[0.28, 0.53, -0.45]} color="#C0966C" />
      <Box size={[0.68, 0.22, 0.96]} pos={[-1.30, 0.68, -0.50]} rot={[0, 0, 0.10]} color="#F2EFE8" />
      <Box size={[0.72, 0.66, 0.62]} pos={[-2.18, 0.33, -0.68]} color="#7D624C" />
      <DeskClutterPack pos={[-2.10, 0.66, -0.68]} />
      {phoneOn ? (
        <pointLight position={[-0.85, 1.25, 0.20]} color="#CBE2FF" intensity={2.8} distance={3.8} decay={2} />
      ) : null}
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 6: TOP-DOWN 90° CAMPFIRE PHONE GLOW ON DETAILED BEDROOM FLOOR & BED
// ---------------------------------------------------------------------------
export const topDownBedLook: Look = {
  ...LING_BRIGHT,
  fog: "#1A2234", fogNear: 4, fogFar: 14,
  sun: { pos: [0, 5, 0.5], color: "#88A6DC", intensity: 0.68, shadow: 8 },
  hemi: { sky: "#425884", ground: "#181E2C", intensity: 0.62 },
  ambient: 0.15, exposure: 1.09, focus: 3.0, aperture: 0.16,
  warm: "#D6ECFF", cool: "#24365C", vignette: 0.52,
};

export const TopDownBedGlowSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 10]} pos={[0, -0.1, 0]} color="#283042" shadow={false} />
    {/* Wood floor border + woven rug beside bed + nightstand seen from 90° top-down */}
    <Box size={[1.4, 0.03, 2.6]} pos={[-2.35, 0.02, 0.2]} color="#485670" shadow={false} />
    <Box size={[0.85, 0.66, 0.85]} pos={[-2.15, 0.33, -1.35]} color="#4C3E36" />
    <Cyl r={0.14} r2={0.14} h={0.08} pos={[-2.15, 0.70, -1.35]} color="#C8B698" />
    <Box size={[0.14, 0.06, 0.28]} pos={[1.95, 0.04, -0.4]} rot={[0, -0.2, 0]} color="#9E7058" />
    <Box size={[0.14, 0.06, 0.28]} pos={[2.16, 0.04, -0.32]} rot={[0, 0.15, 0]} color="#9E7058" />

    {/* Wide duvet + folded blanket band + crisp pillow + open notebook tossed on bed corner */}
    <Box size={[3.2, 0.24, 4.4]} pos={[0, 0.12, 0]} color="#4B5D7A" shadow={false} />
    <Box size={[3.22, 0.26, 0.95]} pos={[0, 0.13, 1.35]} color="#7D685E" shadow={false} />
    <Box size={[1.45, 0.16, 0.84]} pos={[0, 0.28, -1.25]} color="#ECEAE2" />
    <Box size={[0.42, 0.04, 0.32]} pos={[1.05, 0.26, -0.45]} rot={[0, 0.35, 0]} color="#DFD6C4" />
    {/* Soft campfire-like phone glow halo right in center of the bed */}
    <mesh position={[0, 0.26, -0.35]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <circleGeometry args={[1.05 + Math.sin(time * 3) * 0.04, 24]} />
      <meshBasicMaterial color="#B8DCFF" transparent opacity={0.20} />
    </mesh>
    <pointLight position={[0, 0.90, -0.35]} color="#C8E2FF" intensity={5.0 + Math.sin(time * 4) * 0.4} distance={4.8} decay={2} />
  </group>
);
