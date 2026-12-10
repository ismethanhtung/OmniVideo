// ep18 Act 1 Sets — 5 distinct 3D Mini-Dioramas for "Tại sao càng lớn, nỗi buồn của đàn ông lại không thể kể cho bạn thân nghe?"
// Shot 1: RainyBeerStallSet | Shot 2: DarkPhoneChatSet | Shot 4: HalfLitCourtSet | Shot 5: ElevatorCloseSet | Shot 6: UndergroundCarSet
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const LING_POST = { boil: 1.7, boilFps: 10, paper: 1, grain: 0.045, saturation: 0.84, ink: 0.95 } as const;

// ---------------------------------------------------------------------------
// SHOT 1: RAINY SIDEWALK BEER STALL (Quán nhậu vỉa hè đêm mưa)
// ---------------------------------------------------------------------------
export const rainyBeerLook: Look = {
  ...LING_POST,
  fog: "#1B2538", fogNear: 6, fogFar: 26,
  sun: { pos: [-3.5, 5.5, 3.2], color: "#F8C27A", intensity: 1.45, shadow: 14 },
  hemi: { sky: "#42587A", ground: "#1A202C", intensity: 0.72 },
  ambient: 0.14, exposure: 1.06, focus: 3.6, aperture: 0.24,
  warm: "#FFB86B", cool: "#2F4368", vignette: 0.52,
};

const Bottle: React.FC<{ pos: [number, number, number]; color?: string }> = ({ pos, color = "#3D7247" }) => (
  <group position={pos}>
    <Cyl r={0.036} r2={0.036} h={0.16} pos={[0, 0.08, 0]} color={color} />
    <Cyl r={0.034} r2={0.015} h={0.08} pos={[0, 0.20, 0]} color={color} />
    <Box size={[0.074, 0.055, 0.074]} pos={[0, 0.085, 0]} color="#EFE6D0" shadow={false} />
  </group>
);

export const RainyBeerStallSet: React.FC<{ time: number }> = ({ time }) => {
  const steamOffset = (k: number) => ((time * 0.45 + k * 0.33) % 1);
  return (
    <group>
      {/* Wet sidewalk + street asphalt */}
      <Box size={[18, 0.2, 16]} pos={[0, -0.1, -2]} color="#2B3342" shadow={false} />
      <Box size={[18, 0.06, 5.5]} pos={[0, 0.03, 1.5]} color="#3F4756" shadow={false} />
      {/* Wet warm puddle shimmer on street (LAYER_FX) */}
      {[[-2.4, -3.5], [1.8, -4.2], [3.6, -2.5], [-0.4, -5.0]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.6, 0.55]} />
          <meshBasicMaterial color="#F2B86B" transparent opacity={0.18 + Math.sin(time * 2 + i) * 0.04} />
        </mesh>
      ))}

      {/* Back shophouse wall + corrugated tin awning */}
      <Box size={[16, 6, 0.4]} pos={[0, 3, -5.5]} color="#374152" />
      <Box size={[10, 0.08, 4.4]} pos={[0, 3.15, -1.0]} rot={[0.14, 0, 0]} color="#4E5B6E" />
      {/* Awning support poles */}
      {[-4.4, 4.4].map((x) => <Cyl key={x} r={0.04} h={3.2} pos={[x, 1.6, 0.9]} color="#2B313C" />)}

      {/* Glowing warm lightbox sign on shophouse (LAYER_FX) */}
      <group position={[-1.4, 3.8, -5.24]}>
        <Box size={[3.2, 0.9, 0.16]} pos={[0, 0, -0.06]} color="#2A2622" />
        <mesh position={[0, 0, 0.04]} layers={LAYER_FX}>
          <planeGeometry args={[3.0, 0.76]} />
          <meshBasicMaterial color="#F7C97E" />
        </mesh>
        <pointLight position={[0, -0.2, 0.6]} color="#FFBE6B" intensity={3.2} distance={7} decay={2} />
      </group>

      {/* Tall warm streetlamp on left */}
      <Cyl r={0.06} r2={0.045} h={5.2} pos={[-3.6, 2.6, -2.2]} color="#252B36" />
      <Box size={[1.1, 0.08, 0.12]} pos={[-3.1, 5.1, -2.2]} color="#252B36" />
      <mesh position={[-2.6, 4.98, -2.2]} layers={LAYER_FX}>
        <sphereGeometry args={[0.18, 12, 10]} />
        <meshBasicMaterial color="#FFE4AE" />
      </mesh>
      <pointLight position={[-2.4, 4.6, -1.8]} color="#FFBE6A" intensity={9.5} distance={11} decay={1.6} />

      {/* Hero blue plastic folding table + 2 stools */}
      <group position={[0, 0, 0]}>
        <Box size={[1.15, 0.06, 0.85]} pos={[0, 0.72, 0]} color="#49759E" />
        {[[-0.48, -0.34], [0.48, -0.34], [-0.48, 0.34], [0.48, 0.34]].map(([x, z], i) => (
          <Cyl key={i} r={0.022} h={0.72} pos={[x, 0.36, z]} color="#365A7D" />
        ))}
        {/* 2 plastic stools */}
        <Box size={[0.38, 0.05, 0.38]} pos={[-0.96, 0.44, 0]} color="#8C4842" />
        <Box size={[0.34, 0.42, 0.34]} pos={[-0.96, 0.21, 0]} color="#763A35" />
        <Box size={[0.38, 0.05, 0.38]} pos={[0.96, 0.44, 0]} color="#8C4842" />
        <Box size={[0.34, 0.42, 0.34]} pos={[0.96, 0.21, 0]} color="#763A35" />

        {/* 6 empty beer bottles on table */}
        <Bottle pos={[-0.38, 0.75, -0.26]} />
        <Bottle pos={[-0.28, 0.75, -0.31]} color="#7C5428" />
        <Bottle pos={[-0.42, 0.75, 0.18]} />
        <Bottle pos={[0.36, 0.75, -0.25]} />
        <Bottle pos={[0.42, 0.75, -0.14]} color="#7C5428" />
        <Bottle pos={[0.34, 0.75, 0.24]} />

        {/* Hotpot / sizzling plate + rising steam puffs */}
        <Cyl r={0.22} r2={0.24} h={0.09} pos={[0, 0.79, 0.02]} color="#52565E" />
        <Cyl r={0.20} r2={0.20} h={0.02} pos={[0, 0.84, 0.02]} color="#C86A42" />
        {[0, 1, 2, 3].map((k) => {
          const p = steamOffset(k);
          return (
            <mesh key={k} position={[Math.sin(p * 4 + k) * 0.08, 0.92 + p * 0.75, 0.02]} layers={LAYER_FX}>
              <sphereGeometry args={[0.06 + p * 0.08, 8, 8]} />
              <meshBasicMaterial color="#F2EFE8" transparent opacity={(1 - p) * 0.26} />
            </mesh>
          );
        })}

        {/* Warm hanging bulb right over the hero table */}
        <Cyl r={0.01} h={1.2} pos={[0, 2.55, 0]} color="#1D1B1A" />
        <mesh position={[0, 1.94, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.08, 10, 10]} />
          <meshBasicMaterial color="#FFF0C8" />
        </mesh>
        <pointLight position={[0, 1.85, 0.1]} color="#FFD194" intensity={4.5} distance={6} decay={2} />
      </group>

      {/* Background table #2 with blurred DOF patrons clinking glasses */}
      <group position={[2.8, 0, -2.8]}>
        <Box size={[1.1, 0.06, 0.8]} pos={[0, 0.72, 0]} color="#42678C" />
        <Box size={[0.36, 0.44, 0.36]} pos={[-0.85, 0.22, 0]} color="#733B36" />
        <Box size={[0.36, 0.44, 0.36]} pos={[0.85, 0.22, 0]} color="#733B36" />
        <OrganicStickman3D pos={[-0.85, 0.10, 0]} rotY={Math.PI * 0.45} face={FACES.bigLaugh} pose={POSES.raiseGlass} time={time + 0.5} scale={0.94} headColor="#E5DDD2" />
        <OrganicStickman3D pos={[0.85, 0.10, 0]} rotY={-Math.PI * 0.45} face={FACES.warmSmile} pose={POSES.sitTable} time={time + 1.1} scale={0.94} hair="tuft" headColor="#DFD8CE" />
      </group>
      {/* Background table #3 on far left */}
      <group position={[-3.2, 0, -3.2]}>
        <Box size={[1.0, 0.06, 0.75]} pos={[0, 0.72, 0]} color="#42678C" />
        <OrganicStickman3D pos={[0, 0.10, -0.6]} rotY={0.2} face={FACES.calm} pose={POSES.sitTable} time={time + 2.0} scale={0.92} hasGlasses headColor="#DDD8D0" />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 2: POV 1:47 AM PHONE CHAT (Live typing -> deleting -> "Cuối tuần làm kèo?")
// ---------------------------------------------------------------------------
export const darkPhoneLook: Look = {
  ...LING_POST,
  fog: "#0E131D", fogNear: 4, fogFar: 14,
  sun: { pos: [0, 4, 2], color: "#6E88B8", intensity: 0.32, shadow: 6 },
  hemi: { sky: "#23314B", ground: "#0E121A", intensity: 0.42 },
  ambient: 0.09, exposure: 1.05, focus: 1.28, aperture: 0.34,
  warm: "#C4DCFF", cool: "#1D2C4D", vignette: 0.62,
};

function drawChatCanvas(c: HTMLCanvasElement, u: number) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const W = c.width, H = c.height;
  ctx.fillStyle = "#E9F0F8";
  ctx.fillRect(0, 0, W, H);

  // Top status bar + contact header
  ctx.fillStyle = "#CFDCEE";
  ctx.fillRect(0, 0, W, 86);
  ctx.fillStyle = "#1D2532";
  ctx.font = "700 22px 'Helvetica Neue', Arial, sans-serif";
  ctx.fillText("01:47", 24, 30);
  ctx.font = "800 26px 'Helvetica Neue', Arial, sans-serif";
  ctx.fillText("Thằng Bạn Thân", 24, 68);
  ctx.strokeStyle = "#9FB0C6"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 86); ctx.lineTo(W, 86); ctx.stroke();

  // Earlier banter bubbles
  const drawBubble = (x: number, y: number, w: number, h: number, bg: string, lines: string[]) => {
    ctx.fillStyle = "#22262E";
    ctx.beginPath(); ctx.roundRect(x - 2, y - 2, w + 4, h + 4, 16); ctx.fill();
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 14); ctx.fill();
    ctx.fillStyle = "#1B1E24";
    ctx.font = "600 21px 'Helvetica Neue', Arial, sans-serif";
    lines.forEach((ln, idx) => ctx.fillText(ln, x + 16, y + 32 + idx * 26));
  };
  drawBubble(22, 112, 275, 52, "#FFFFFF", ["Hôm qua trận bóng đỉnh vl"]);
  drawBubble(130, 182, 240, 52, "#B3E0AC", ["Ừ haha đỉnh thật 😂"]);
  drawBubble(22, 252, 245, 52, "#FFFFFF", ["Mày ngủ chưa đấy?"]);

  // Sent final short message after u >= 0.84
  if (u >= 0.84) {
    drawBubble(136, 326, 234, 54, "#B3E0AC", ["Cuối tuần làm kèo?"]);
  }

  // Composer box at bottom
  const fullDraft = "Dạo này tao mệt quá, công việc bế tắc mà chẳng biết nói cùng ai...";
  const finalMsg = "Cuối tuần làm kèo?";
  let typed = "";
  if (u < 0.42) {
    const k = Math.floor((u / 0.42) * fullDraft.length);
    typed = fullDraft.slice(0, k);
  } else if (u < 0.54) {
    typed = fullDraft; // painful hesitation pause
  } else if (u < 0.70) {
    const p = (u - 0.54) / 0.16;
    typed = fullDraft.slice(0, Math.max(0, Math.floor((1 - p) * fullDraft.length)));
  } else if (u < 0.84) {
    const p = (u - 0.70) / 0.14;
    typed = finalMsg.slice(0, Math.floor(p * finalMsg.length));
  } else {
    typed = "";
  }

  ctx.fillStyle = "#D8E2EE";
  ctx.fillRect(0, H - 156, W, 156);
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#242A34"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(16, H - 140, W - 112, 120, 14); ctx.fill(); ctx.stroke();

  // Wrap typed lines inside input box
  ctx.fillStyle = "#191D24";
  ctx.font = "600 21px 'Helvetica Neue', Arial, sans-serif";
  const words = (typed + (Math.floor(u * 28) % 2 === 0 && u < 0.84 ? "|" : "")).split(" ");
  let line = "", ly = H - 106;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > W - 140 && line) {
      ctx.fillText(line, 30, ly);
      line = w; ly += 26;
    } else line = test;
  }
  if (line) ctx.fillText(line, 30, ly);

  // Send button
  const sending = u >= 0.82 && u < 0.89;
  ctx.fillStyle = sending ? "#4F9A58" : "#6792C4";
  ctx.beginPath(); ctx.roundRect(W - 84, H - 104, 68, 52, 12); ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "700 20px 'Helvetica Neue', Arial, sans-serif";
  ctx.fillText("Gửi", W - 66, H - 71);
}

export const DarkPhoneChatSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 400; c.height = 760;
    canvasRef.current = c;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);

  const stepU = Math.floor(u * 60) / 60;
  useMemo(() => {
    if (!canvasRef.current) return;
    drawChatCanvas(canvasRef.current, stepU);
    tex.needsUpdate = true;
  }, [stepU, tex]);

  const tremble = u > 0.42 && u < 0.56 ? Math.sin(time * 18) * 0.006 : Math.sin(time * 2.2) * 0.002;
  return (
    <group>
      {/* Dim bedroom backdrop (bedsheet + distant window glow) */}
      <Box size={[8, 0.1, 8]} pos={[0, -0.68, 0]} color="#1D222D" shadow={false} />
      <Box size={[2.2, 1.4, 0.1]} pos={[-2.2, -0.5, -2.5]} color="#283144" shadow={false} />
      <mesh position={[1.8, -0.55, -2.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.6, 1.1]} />
        <meshBasicMaterial color="#273957" transparent opacity={0.45} />
      </mesh>

      {/* Phone */}
      <group position={[0, 0, 0]} rotation={[-Math.PI / 2 + 0.12, 0, 0.02 + tremble]}>
        <Box size={[0.64, 1.24, 0.045]} pos={[0, 0, 0]} color="#1A1D24" />
        <mesh position={[0, 0, 0.025]} layers={LAYER_FX}>
          <planeGeometry args={[0.58, 1.14]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 0, 0.52]} color="#C0D8F8" intensity={2.7} distance={3.2} decay={2} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 4: HALF-LIT NIGHT BASKETBALL COURT (Sân bóng rổ đêm tắt một nửa đèn pha)
// ---------------------------------------------------------------------------
export const halfLitCourtLook: Look = {
  ...LING_POST,
  fog: "#161E2E", fogNear: 7, fogFar: 28,
  sun: { pos: [-5.5, 6.2, 2.5], color: "#EBF4FF", intensity: 1.85, shadow: 14 },
  hemi: { sky: "#334768", ground: "#181F2C", intensity: 0.55 },
  ambient: 0.08, exposure: 1.05, focus: 3.4, aperture: 0.22,
  warm: "#DCEAFF", cool: "#1B2844", vignette: 0.54,
};

export const HalfLitCourtSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Court floor + painted white lines (LAYER_FX) */}
    <Box size={[18, 0.2, 16]} pos={[0, -0.1, -2]} color="#425062" shadow={false} />
    <mesh position={[0, 0.015, 0.2]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[8.5, 0.07]} /><meshBasicMaterial color="#DCE2EA" transparent opacity={0.75} />
    </mesh>
    <mesh position={[-2.2, 0.015, 2.4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[0.07, 4.5]} /><meshBasicMaterial color="#DCE2EA" transparent opacity={0.65} />
    </mesh>
    <mesh position={[2.2, 0.015, 2.4]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[0.07, 4.5]} /><meshBasicMaterial color="#DCE2EA" transparent opacity={0.65} />
    </mesh>

    {/* Basketball hoop pole + backboard + rim */}
    <group position={[0, 0, -0.7]}>
      <Cyl r={0.11} r2={0.09} h={3.6} pos={[0, 1.8, 0]} color="#3A424E" />
      <Box size={[0.55, 0.45, 0.55]} pos={[0, 0.22, 0]} color="#4F5764" />
      <Box size={[0.10, 0.10, 0.85]} pos={[0, 3.25, 0.42]} color="#3A424E" />
      <Box size={[1.65, 1.05, 0.06]} pos={[0, 3.35, 0.85]} color="#E6E4DC" />
      <mesh position={[0, 3.22, 0.89]} layers={LAYER_FX}>
        <planeGeometry args={[0.55, 0.42]} /><meshBasicMaterial color="#C8523A" wireframe />
      </mesh>
      {/* Orange rim + swaying net strings */}
      <Cyl r={0.26} r2={0.26} h={0.04} pos={[0, 2.95, 1.15]} color="#D65A34" />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <Cyl key={i} r={0.008} h={0.42}
            pos={[Math.cos(a) * 0.21 + Math.sin(time * 2.5) * 0.015, 2.74, 1.15 + Math.sin(a) * 0.21]}
            rot={[0.12, 0, Math.sin(time * 2.5) * 0.06]} color="#E8E4DC" />
        );
      })}
    </group>

    {/* Basketball + 2 water bottles on the floor */}
    <mesh position={[-1.55, 0.16, 0.35]} castShadow>
      <sphereGeometry args={[0.16, 16, 12]} />
      <meshStandardMaterial color="#C86332" roughness={0.85} />
    </mesh>
    <Cyl r={0.04} r2={0.03} h={0.22} pos={[-0.95, 0.11, 0.65]} color="#A8CBE8" />
    <Cyl r={0.04} r2={0.03} h={0.22} pos={[0.92, 0.11, 0.62]} color="#A8CBE8" />

    {/* Left floodlight ON vs Right floodlight OFF */}
    <Cyl r={0.07} r2={0.05} h={5.8} pos={[-4.8, 2.9, -2.5]} color="#2A3240" />
    <Box size={[0.7, 0.32, 0.25]} pos={[-4.5, 5.75, -2.4]} rot={[0.35, 0.4, 0]} color="#FFFFFF" emissive="#DCEBFF" emissiveIntensity={2.0} shadow={false} />
    <spotLight position={[-4.4, 5.5, -2.1]} target-position={[-0.4, 0.8, 0]} angle={0.62} penumbra={0.55} intensity={36} distance={15} decay={1.5} color="#E6F2FF" castShadow />

    <Cyl r={0.07} r2={0.05} h={5.8} pos={[4.8, 2.9, -2.5]} color="#1D2330" />
    <Box size={[0.7, 0.32, 0.25]} pos={[4.5, 5.75, -2.4]} rot={[0.35, -0.4, 0]} color="#2A3140" />

    {/* Chain-link fence posts + dark apartment blocks behind */}
    {[-6, -4, -2, 0, 2, 4, 6].map((x) => (
      <Cyl key={x} r={0.03} h={3.2} pos={[x, 1.6, -4.8]} color="#242C3A" />
    ))}
    <Box size={[14, 0.05, 0.05]} pos={[0, 3.15, -4.8]} color="#242C3A" />
    {[-5.5, -1.5, 3.2, 6.2].map((x, i) => (
      <Box key={x} size={[2.8, 6 + (i % 3) * 2.5, 2.4]} pos={[x, 3 + (i % 3), -9.5]} color="#1B2332" shadow={false} />
    ))}
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 5: ELEVATOR CAB MACRO CLOSE-UP (Cận cực sát gương mặt + cửa thang máy đóng)
// ---------------------------------------------------------------------------
export const elevatorLook: Look = {
  ...LING_POST,
  fog: "#252B36", fogNear: 4, fogFar: 16,
  sun: { pos: [0.4, 2.8, 2.2], color: "#E8EFF8", intensity: 1.55, shadow: 6 },
  hemi: { sky: "#6E7A8E", ground: "#2A303B", intensity: 0.72 },
  ambient: 0.14, exposure: 1.04, focus: 1.15, aperture: 0.28,
  warm: "#E2EBF8", cool: "#3D4B66", vignette: 0.56,
};

export const ElevatorCloseSet: React.FC<{ u: number }> = ({ u }) => {
  // Doors slide shut across the foreground during u = 0..0.38, leaving a dramatic framing edge/shadow
  const close = Math.min(1, u / 0.36);
  const gap = (1 - close * 0.62) * 0.92;
  const flicker = (u > 0.48 && u < 0.54) ? 0.45 : 1.0;
  return (
    <group>
      {/* Brushed steel elevator walls */}
      <Box size={[4.5, 4.2, 0.2]} pos={[0, 2.0, -1.25]} color="#6A7382" />
      <Box size={[0.2, 4.2, 4.0]} pos={[-1.4, 2.0, 0]} color="#596270" />
      <Box size={[0.2, 4.2, 4.0]} pos={[1.4, 2.0, 0]} color="#596270" />
      {/* Handrail on back wall */}
      <Cyl r={0.028} h={2.6} pos={[0, 1.05, -1.08]} rot={[0, 0, Math.PI / 2]} color="#9EA7B6" />
      {/* Glowing red floor indicator panel behind right shoulder */}
      <Box size={[0.26, 0.72, 0.04]} pos={[0.88, 1.52, -1.12]} color="#2B303A" />
      <mesh position={[0.88, 1.72, -1.08]} layers={LAYER_FX}>
        <planeGeometry args={[0.18, 0.14]} />
        <meshBasicMaterial color="#E64A3B" />
      </mesh>
      {/* Overhead fluorescent bar (flickers once mid-shot!) */}
      <Box size={[1.8, 0.06, 0.25]} pos={[0, 2.6, -0.2]} color="#FFFFFF" emissive="#E4EEFF" emissiveIntensity={1.6 * flicker} shadow={false} />
      <pointLight position={[0, 2.4, 0.4]} color="#DCEAFF" intensity={3.2 * flicker} distance={5} decay={2} />

      {/* Sliding metallic foreground elevator doors casting vertical closing shadow */}
      <Box size={[1.4, 3.6, 0.08]} pos={[-0.72 - gap, 1.8, 0.68]} color="#323844" />
      <Box size={[1.4, 3.6, 0.08]} pos={[0.72 + gap, 1.8, 0.68]} color="#323844" />
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 6: UNDERGROUND GARAGE B2 — SITTING IN PARKED CAR (Ngồi trong xe tắt máy)
// ---------------------------------------------------------------------------
export const undergroundCarLook: Look = {
  ...LING_POST,
  fog: "#161B24", fogNear: 5, fogFar: 22,
  sun: { pos: [2.8, 3.2, 3.5], color: "#D6E3F4", intensity: 1.55, shadow: 10 },
  hemi: { sky: "#3E4B62", ground: "#141820", intensity: 0.56 },
  ambient: 0.09, exposure: 1.04, focus: 1.9, aperture: 0.26,
  warm: "#DCE8FA", cool: "#23304A", vignette: 0.58,
};

export const UndergroundCarSet: React.FC = () => (
  <group>
    {/* Concrete garage floor + back wall + pillars */}
    <Box size={[20, 0.2, 18]} pos={[0, -0.1, -3]} color="#2F3540" shadow={false} />
    <Box size={[20, 5.2, 0.3]} pos={[0, 2.5, -8.5]} color="#3B424E" />
    {[-4.2, -0.2, 3.8].map((x) => (
      <group key={x} position={[x, 0, -4.6]}>
        <Box size={[0.85, 4.8, 0.85]} pos={[0, 2.4, 0]} color="#4B5362" />
        {/* Yellow-black B2 hazard stripe on pillar (LAYER_FX) */}
        <mesh position={[0, 1.45, 0.44]} layers={LAYER_FX}>
          <planeGeometry args={[0.82, 0.38]} /><meshBasicMaterial color="#D9A842" />
        </mesh>
      </group>
    ))}
    {/* Overhead fluorescent garage strips */}
    {[-3.2, 0.2, 3.4].map((x) => (
      <group key={x} position={[x, 4.1, -2.5]}>
        <Box size={[1.8, 0.06, 0.16]} pos={[0, 0, 0]} color="#FFFFFF" emissive="#E0ECFF" emissiveIntensity={1.6} shadow={false} />
        <pointLight position={[0, -0.3, 0]} color="#D4E4FA" intensity={3.2} distance={8} decay={2} />
      </group>
    ))}

    {/* Car interior cabin framing A (seen from outside windshield looking in) */}
    <group position={[0, 0, 0]}>
      {/* Car roof + dark interior seats */}
      <Box size={[2.2, 0.14, 2.4]} pos={[0, 2.15, -0.4]} color="#262C36" />
      <Box size={[0.95, 1.35, 0.18]} pos={[0, 0.95, -0.78]} rot={[-0.08, 0, 0]} color="#2D3340" />
      <Box size={[0.92, 1.35, 0.18]} pos={[1.02, 0.95, -0.78]} rot={[-0.08, 0, 0]} color="#272D38" />
      {/* Car dashboard + dark powered-off gauge hood */}
      <Box size={[2.15, 0.44, 0.55]} pos={[0.25, 0.62, 0.58]} color="#1E232C" />
      <Box size={[0.58, 0.16, 0.24]} pos={[0, 0.88, 0.52]} color="#171B22" />
      {/* Steering wheel in front of A (low enough so A's face stays clearly visible above it) */}
      <group position={[0, 0.94, 0.36]} rotation={[0.46, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.24, 0.028, 10, 24]} />
          <meshStandardMaterial color="#181A1F" roughness={0.8} />
        </mesh>
        <Cyl r={0.03} h={0.46} pos={[0, 0, 0]} rot={[0, 0, Math.PI / 2]} color="#181A1F" />
        <Cyl r={0.03} h={0.22} pos={[0, -0.11, 0]} color="#181A1F" />
      </group>
      {/* Left & right A-pillars + diagonal shadow bar slicing across A's face */}
      <Box size={[0.14, 1.55, 0.14]} pos={[-1.02, 1.52, 0.62]} rot={[0.35, 0, -0.12]} color="#1F242E" />
      <Box size={[0.14, 1.55, 0.14]} pos={[1.08, 1.52, 0.62]} rot={[0.35, 0, 0.12]} color="#1F242E" />
      {/* Overhead sun-visor / windshield frame blocker casting diagonal light/shadow split */}
      <Box size={[2.2, 0.18, 0.26]} pos={[0.35, 1.98, 0.85]} rot={[0, 0, -0.22]} color="#1B2028" />
      {/* Subtle tilted glass glare streaks across windshield (LAYER_FX) */}
      <mesh position={[-0.35, 1.55, 0.96]} rotation={[0, 0, -0.35]} layers={LAYER_FX}>
        <planeGeometry args={[1.6, 0.08]} /><meshBasicMaterial color="#DCEBFF" transparent opacity={0.14} />
      </mesh>
      <mesh position={[0.42, 1.32, 0.96]} rotation={[0, 0, -0.35]} layers={LAYER_FX}>
        <planeGeometry args={[1.1, 0.05]} /><meshBasicMaterial color="#DCEBFF" transparent opacity={0.10} />
      </mesh>
    </group>
  </group>
);
