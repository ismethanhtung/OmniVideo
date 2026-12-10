// EP22 ACT III — "Giải phẫu tâm lý: Vì sao phải mất mới tỉnh?" (Engine v2.5)
// Bespoke museum-grade 3D mini-dioramas: TakenForGrantedMuseumSet, LongMirrorHallwaySet,
// GiantHourglassSquareSet, ChalkboardClassroomSet, DuskBasketballCourtSet, SunsetAwakeningMacroSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  LING_CINEMA,
  GOUACHE,
  chiaroscuroWallLook,
  mutedOfficeLook,
  melancholyAlleyLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  UrbanApartmentFacade,
  ChainLinkFence,
  ParkBenchProp,
  DrinkMugProp,
  ProceduralNPC,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const museumGalleryLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#383028",
  sun: { pos: [3, 8, 4], color: "#F6D4A0", intensity: 1.5, shadow: 18 },
  hemi: { sky: "#988872", ground: "#382E26", intensity: 0.48 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.54,
  bloom: 0.44,
  aperture: 0.30,
};

export const mirrorHallwayLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#2E2722",
  sun: { pos: [1.5, 5.2, 3.2], color: "#F6D49C", intensity: 1.75, shadow: 16 },
  hemi: { sky: "#948472", ground: "#382E26", intensity: 0.54 },
  ambient: 0.16,
  exposure: 0.98,
  vignette: 0.54,
  bloom: 0.44,
  aperture: 0.28,
};

export const hourglassSquareLook: Look = {
  ...mutedOfficeLook,
  fog: "#7E848E",
  sun: { pos: [5, 10, 4], color: "#EDE4D4", intensity: 1.45, shadow: 24 },
  hemi: { sky: "#A2AAB6", ground: "#464C54", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.94,
  vignette: 0.50,
  bloom: 0.40,
  aperture: 0.24,
};

export const classroomLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6E655A",
  sun: { pos: [-6, 6, 4], color: "#F8D8A6", intensity: 1.65, shadow: 18 },
  hemi: { sky: "#B8AE9E", ground: "#463E36", intensity: 0.52 },
  ambient: 0.14,
  exposure: 0.95,
  vignette: 0.50,
  bloom: 0.38,
  aperture: 0.26,
};

export const duskCourtLook: Look = {
  ...melancholyAlleyLook,
  fog: "#3C4048",
  sun: { pos: [-5, 7, -4], color: "#E8BA84", intensity: 1.25, shadow: 24 },
  hemi: { sky: "#767E8A", ground: "#34383E", intensity: 0.46 },
  ambient: 0.13,
  exposure: 0.88,
  vignette: 0.56,
  bloom: 0.44,
  aperture: 0.22,
};

/** Shot 14 — Surreal Checkerboard Museum of "Things We Took For Granted" (inspired by 5.mp4 @2:39) */
export const TakenForGrantedMuseumSet: React.FC<{ time: number }> = ({ time }) => {
  const checkerTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      const n = 8, sz = 512 / n;
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? "#D6CBB8" : "#28282C";
          ctx.fillRect(x * sz, y * sz, sz, sz);
        }
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 5);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => checkerTex.dispose(), [checkerTex]);

  const exhibits = [
    { x: -2.05, z: -0.8, label: "Cốc nước ấm", color: GOUACHE.fadedBrick },
    { x: 2.05, z: -0.8, label: "Chìa khóa nhà", color: GOUACHE.mutedOchre },
    { x: -2.05, z: -3.5, label: "Cuộc gọi nhỡ", color: GOUACHE.slateBlue },
    { x: 2.05, z: -3.5, label: "Chiếc ô mưa", color: GOUACHE.dustySage },
    { x: -2.05, z: -6.2, label: "Bữa cơm chiều", color: GOUACHE.agedCream },
    { x: 2.05, z: -6.2, label: "Tờ lịch cũ", color: "#B87868" },
  ];

  return (
    <group>
      {/* Checkerboard gallery floor */}
      <mesh position={[0, 0.01, -3.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.4, 15]} />
        <meshStandardMaterial map={checkerTex} roughness={0.85} />
      </mesh>
      <Box size={[9, 0.2, 16]} pos={[0, -0.1, -3.5]} color="#342E28" />
      {/* Warm ochre plaster walls & ceiling */}
      <Box size={[0.2, 5.2, 16]} pos={[-4.0, 2.5, -3.5]} color="#9E8464" />
      <Box size={[0.2, 5.2, 16]} pos={[4.0, 2.5, -3.5]} color="#9E8464" />
      <Box size={[8.2, 5.2, 0.2]} pos={[0, 2.5, -10.5]} color="#8A7254" />
      {/* Glowing grand doorway at far end (5.mp4 @2:39) */}
      <mesh position={[0, 1.6, -10.32]} layers={LAYER_FX}>
        <planeGeometry args={[1.8, 3.0]} />
        <meshBasicMaterial color="#F2DCAA" toneMapped={false} />
      </mesh>
      {/* Wooden wainscoting trim */}
      <Box size={[0.08, 1.1, 15.8]} pos={[-3.86, 0.55, -3.5]} color="#5C4432" />
      <Box size={[0.08, 1.1, 15.8]} pos={[3.86, 0.55, -3.5]} color="#5C4432" />

      {/* 6 Museum Display Pedestals with Glass Cases & Glowing Everyday Artifacts */}
      {exhibits.map((ex, i) => (
        <group key={i} position={[ex.x, 0, ex.z]}>
          <Box size={[0.88, 1.05, 0.88]} pos={[0, 0.525, 0]} color="#4B3E34" />
          <Box size={[0.94, 0.08, 0.94]} pos={[0, 1.06, 0]} color="#685648" />
          {/* Translucent glass display cube */}
          <mesh position={[0, 1.56, 0]} layers={LAYER_FX}>
            <boxGeometry args={[0.76, 0.88, 0.76]} />
            <meshBasicMaterial color="#E6F0FA" transparent opacity={0.14} depthWrite={false} />
          </mesh>
          {/* Floating everyday treasure inside */}
          {i === 0 ? (
            <DrinkMugProp pos={[0, 1.15, 0]} seed={i + 5} steam time={time} />
          ) : i === 2 ? (
            <Box size={[0.22, 0.38, 0.04]} pos={[0, 1.48, 0]} rot={[0, Math.sin(time + i) * 0.25, 0]} color="#88A8CC" emissive="#6E94BE" emissiveIntensity={0.75} />
          ) : (
            <Cyl r={0.16} r2={0.12} h={0.28} pos={[0, 1.42 + Math.sin(time * 2 + i) * 0.04, 0]} color={ex.color} />
          )}
          {/* Soft pedestal halo light */}
          <mesh position={[0, 1.12, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.32, 16]} />
            <meshBasicMaterial color="#FFE2A4" transparent opacity={0.34} depthWrite={false} toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Hanging warm art-deco gallery chandelier lamps */}
      {[-1.5, -5.2].map((z, i) => (
        <group key={i} position={[0, 3.65, z]}>
          <Cyl r={0.015} r2={0.015} h={1.5} pos={[0, 0.75, 0]} color="#222020" />
          <Cyl r={0.55} r2={0.18} h={0.22} pos={[0, 0, 0]} color="#3C322A" />
          <mesh position={[0, -0.14, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.14, 12, 10]} />
            <meshBasicMaterial color="#FFE4A8" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/** Shot 15 — Deep 1-Point Wooden Hallway with Tall Mirror Reflection (ref 5.mp4 @2:48 & @2:51) */
export const LongMirrorHallwaySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[5.0, 0.2, 20]} pos={[0, -0.1, -7]} color="#483B30" />
    <Box size={[5.0, 0.2, 20]} pos={[0, 3.8, -7]} color="#3A312A" />
    <Box size={[0.2, 4.0, 20]} pos={[-2.35, 1.85, -7]} color="#6E5A48" />
    <Box size={[0.2, 4.0, 20]} pos={[2.35, 1.85, -7]} color="#6E5A48" />
    <Box size={[5.0, 4.0, 0.2]} pos={[0, 1.85, -16.5]} color="#2A2420" />

    {/* Receding door frames & glowing warm ceiling bulbs */}
    {[-3.0, -6.2, -9.4, -12.6].map((z, i) => (
      <group key={i}>
        <Box size={[0.08, 2.35, 1.1]} pos={[-2.22, 1.18, z]} color="#544234" />
        <Box size={[0.08, 2.35, 1.1]} pos={[2.22, 1.18, z]} color="#544234" />
        <mesh position={[0, 3.55, z]} layers={LAYER_FX}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshBasicMaterial color="#FFE2A4" toneMapped={false} />
        </mesh>
      </group>
    ))}

    {/* Tall wooden wall mirror frame on back-left wall */}
    <group position={[0.15, 1.48, -1.65]}>
      <Box size={[1.48, 2.02, 0.12]} pos={[0, 0, -0.05]} color="#4A3628" />
      <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
        <planeGeometry args={[1.28, 1.82]} />
        <meshBasicMaterial color="#6A645B" transparent opacity={0.45} />
      </mesh>
      {/* Subtle diagonal glass sheen */}
      <mesh position={[-0.22, 0.25, 0.03]} rotation={[0, 0, -0.5]} layers={LAYER_FX}>
        <planeGeometry args={[0.22, 1.9]} />
        <meshBasicMaterial color="#EFECE6" transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>

    {/* Warm hallway sconce illuminating both mirror frame & reflected weary face */}
    <pointLight position={[0.35, 2.05, -0.95]} color="#FFD698" intensity={3.8} distance={6.0} decay={1.6} />

    {/* Reflected true weary self inside the mirror (facing camera with tilted fedora!) */}
    <OrganicStickman3D
      pos={[0.38, 0.05, -1.95]}
      rotY={-0.06}
      face={FACES.sad}
      pose={POSES.slumpTired}
      hat="fedora"
      time={time}
      headColor="#EFE9DE"
      blinkSeed={15}
    />
  </group>
);

/** Shot 16 — Wide Plaza with GIANT 3D Black-Ink Hourglass & Rushing Faceless Grey Crowd (ref 4.mp4 @85s) */
export const GiantHourglassSquareSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Wide stone plaza floor + yellow tactile guide strip */}
    <Box size={[18, 0.2, 26]} pos={[0, -0.1, -6]} color="#8C9096" />
    <mesh position={[-0.2, 0.015, -6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[0.42, 24]} />
      <meshBasicMaterial color="#C8AC4E" />
    </mesh>
    {/* Subtle plaza sidewalls */}
    <Box size={[0.3, 4.6, 26]} pos={[-6.2, 2.2, -6]} color="#787E88" />
    <Box size={[0.3, 4.6, 26]} pos={[6.2, 2.2, -6]} color="#787E88" />

    {/* GIANT 3D HOURGLASS IN CENTER-BACK */}
    <group position={[0.2, 0, -5.2]}>
      <Box size={[2.2, 0.16, 2.2]} pos={[0, 0.08, 0]} color="#2E3238" />
      <Box size={[2.2, 0.16, 2.2]} pos={[0, 4.25, 0]} color="#2E3238" />
      {[[-0.92, -0.92], [0.92, -0.92], [-0.92, 0.92], [0.92, 0.92]].map(([px, pz], i) => (
        <Cyl key={i} r={0.05} r2={0.05} h={4.1} pos={[px, 2.15, pz]} color="#262A30" />
      ))}
      {/* Upper & lower glass cones (LAYER_FX translucent) */}
      <mesh position={[0, 3.12, 0]} rotation={[Math.PI, 0, 0]} layers={LAYER_FX}>
        <coneGeometry args={[0.92, 1.9, 18, 1, true]} />
        <meshBasicMaterial color="#D8E4F0" transparent opacity={0.18} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.18, 0]} layers={LAYER_FX}>
        <coneGeometry args={[0.92, 1.9, 18, 1, true]} />
        <meshBasicMaterial color="#D8E4F0" transparent opacity={0.18} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {/* Golden sand remaining at top + growing pyramid at bottom + falling sand stream */}
      <mesh position={[0, 2.65, 0]} rotation={[Math.PI, 0, 0]} layers={LAYER_FX}>
        <coneGeometry args={[0.52, 0.85, 16]} />
        <meshBasicMaterial color="#E2BA6C" />
      </mesh>
      <mesh position={[0, 0.72, 0]} layers={LAYER_FX}>
        <coneGeometry args={[0.84, 1.15, 16]} />
        <meshBasicMaterial color="#D6AC5E" />
      </mesh>
      <mesh position={[0, 1.65, 0]} layers={LAYER_FX}>
        <cylinderGeometry args={[0.025, 0.025, 1.65, 8]} />
        <meshBasicMaterial color="#F4D896" toneMapped={false} />
      </mesh>
    </group>

    {/* 14 Rushing Matte-Grey Faceless Crowd NPCs walking past our lone stopped hero */}
    {[
      [-2.8, -1.2], [-2.1, -3.4], [-3.4, -4.8], [-1.8, -6.5], [-2.6, 0.8],
      [2.2, -0.9], [2.9, -2.8], [1.7, -4.6], [3.1, -6.2], [2.4, 1.1],
      [-1.2, -8.5], [1.4, -8.8], [-3.6, -2.0], [3.6, -3.9],
    ].map(([nx, nz], i) => {
      const dz = ((time * (1.2 + (i % 3) * 0.25) + i * 1.1) % 8) - 4;
      return (
        <ProceduralNPC
          key={i}
          pos={[nx, 0, nz - dz * 0.35]}
          rotY={Math.PI}
          seed={160 + i}
          mode="walk"
          isBlank
          time={time}
        />
      );
    })}
  </group>
);

/** Shot 17 — Afternoon Classroom with Hand-Drawn Chalkboard Diagram (ref 5.mp4 @1:03-1:09!) */
export const ChalkboardClassroomSet: React.FC<{ time: number }> = ({ time }) => {
  const chalkTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      // Dusty slate-green chalkboard wash
      ctx.fillStyle = "#2E4039";
      ctx.fillRect(0, 0, 1024, 512);
      // Subtle chalk dust smudge
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = "rgba(230,235,228,0.035)";
        ctx.beginPath();
        ctx.arc(80 + (i * 57) % 880, 90 + (i * 83) % 340, 65, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(238,236,226,0.88)";
      ctx.fillStyle = "rgba(238,236,226,0.90)";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";

      // Divider arrow in center
      ctx.beginPath(); ctx.moveTo(455, 256); ctx.lineTo(560, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(542, 240); ctx.lineTo(564, 256); ctx.lineTo(542, 272); ctx.stroke();

      // LEFT SIDE: chaotic tangle of everyday noise ("Trước khi mất")
      ctx.font = "bold 30px 'Noto Serif', Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("TRƯỚC KHI MẤT", 240, 82);
      ctx.beginPath();
      for (let a = 0; a < 28; a++) {
        const ang = a * 0.85;
        const r = 25 + (a * 4.5);
        const px = 240 + Math.cos(ang) * r * 1.15;
        const py = 258 + Math.sin(ang) * r * 0.78;
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.font = "22px 'Noto Sans', sans-serif";
      ctx.fillText("Deadline · So sánh · Thể diện · Để sau", 240, 428);

      // RIGHT SIDE: ONE calm glowing circle + 2 tiny stick figures facing it ("Sau cú sốc nhận thức")
      ctx.font = "bold 30px 'Noto Serif', Georgia, serif";
      ctx.fillText("SAU KHI TỈNH GIẤC", 775, 82);
      ctx.strokeStyle = "#F4DC9A";
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(775, 256, 78, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "rgba(238,236,226,0.9)";
      ctx.lineWidth = 4;
      // Tiny chalk stick figure on left & right of circle
      for (const sx of [655, 895]) {
        ctx.beginPath(); ctx.arc(sx, 214, 20, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sx, 234); ctx.lineTo(sx, 298); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(sx, 298); ctx.lineTo(sx - 14, 336); ctx.moveTo(sx, 298); ctx.lineTo(sx + 14, 336); ctx.stroke();
      }
      ctx.fillStyle = "#F4DC9A";
      ctx.font = "bold 24px 'Noto Sans', sans-serif";
      ctx.fillText("Điều thật sự quan trọng", 775, 428);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => chalkTex.dispose(), [chalkTex]);

  return (
    <group>
      {/* Classroom floor & walls */}
      <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#6E5A46" />
      <Box size={[12, 5.2, 0.2]} pos={[0, 2.5, -3.2]} color="#9E927E" />
      <Box size={[0.2, 5.2, 10]} pos={[-5.4, 2.5, 0]} color="#8C806E" />
      <Box size={[0.2, 5.2, 10]} pos={[5.4, 2.5, 0]} color="#8C806E" />
      {/* Raised wooden teacher platform & podium */}
      <Box size={[7.6, 0.22, 2.0]} pos={[0, 0.11, -2.2]} color="#5C4736" />
      <Box size={[1.1, 0.92, 0.65]} pos={[-2.2, 0.68, -1.7]} color="#7D5E44" />
      {/* Large Chalkboard with wooden frame */}
      <Box size={[5.4, 2.65, 0.12]} pos={[0.2, 2.35, -3.05]} color="#4B382A" />
      <mesh position={[0.2, 2.35, -2.97]} layers={LAYER_FX}>
        <planeGeometry args={[5.15, 2.42]} />
        <meshBasicMaterial map={chalkTex} />
      </mesh>
      {/* Chalk tray */}
      <Box size={[5.4, 0.08, 0.2]} pos={[0.2, 1.0, -2.98]} color="#5A4332" />
      {/* Foreground seated faceless grey student heads (5.mp4 @1:03 classroom framing!) */}
      {[-2.4, -1.2, 0.0, 1.3, 2.5].map((sx, i) => (
        <group key={i} position={[sx, 0, 1.55 + (i % 2) * 0.25]}>
          <Box size={[0.92, 0.72, 0.52]} pos={[0, 0.36, -0.22]} color="#7D5E44" />
          <OrganicStickman3D pos={[0, 0.04, 0.12]} rotY={Math.PI} isBlank headColor="#828890" pose={POSES.sitStudyDesk} time={time} />
        </group>
      ))}
    </group>
  );
};

/** Shot 18 — Dusk Outdoor Basketball Court + ChainLinkFence + UrbanApartmentFacade (ref 5.mp4 @3:45!) */
export const DuskBasketballCourtSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Muted slate-green court surface + white painted lines (LAYER_FX) */}
    <Box size={[18, 0.2, 18]} pos={[0, -0.1, -2]} color="#3F4B4A" />
    <mesh position={[0, 0.015, 0.8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <ringGeometry args={[1.4, 1.48, 32]} />
      <meshBasicMaterial color="#CFD4CE" transparent opacity={0.52} />
    </mesh>
    <mesh position={[0, 0.015, -1.8]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[16, 0.08]} />
      <meshBasicMaterial color="#CFD4CE" transparent opacity={0.55} />
    </mesh>

    {/* Basketball hoop on right */}
    <group position={[4.2, 0, -0.5]}>
      <Cyl r={0.07} r2={0.06} h={3.6} pos={[0, 1.8, 0]} color="#2C323A" />
      <Box size={[0.08, 0.92, 1.28]} pos={[-0.35, 3.35, 0]} color="#C8C4BA" />
      <mesh position={[-0.56, 3.05, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <torusGeometry args={[0.24, 0.025, 8, 18]} />
        <meshBasicMaterial color="#B8563C" />
      </mesh>
    </group>

    {/* Chain-link fence separating court from neighborhood street */}
    <ChainLinkFence pos={[0, 1.6, -2.35]} width={16} height={3.2} opacity={0.42} />
    {/* Wooden court bench */}
    <ParkBenchProp pos={[0.2, 0, -1.55]} seed={18} />
    {/* Slowly rolling orange basketball on court */}
    <mesh position={[-1.4 + Math.sin(time * 0.45) * 0.45, 0.16, 0.65]} layers={LAYER_FX}>
      <sphereGeometry args={[0.16, 14, 12]} />
      <meshStandardMaterial color="#B8623A" roughness={0.75} />
    </mesh>

    {/* Street & detailed neighborhood buildings beyond the chain-link fence */}
    <Box size={[18, 0.16, 5]} pos={[0, -0.1, -4.8]} color="#484C52" />
    <UrbanApartmentFacade pos={[0, 3.5, -7.2]} width={15} height={7.2} seed={181} isNight={false} floors={3} cols={5} />
    <PainterlyTree pos={[-4.5, 0, -3.5]} seed={182} mood="dusk" scale={1.15} time={time} />
    <PainterlyTree pos={[4.8, 0, -3.5]} seed={183} mood="dusk" scale={1.08} time={time} />
  </group>
);

/** Shot 19 — Soft Sunset Bokeh Backdrop for Emotional Eye-Opening Macro Close-Up */
export const SunsetAwakeningMacroSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.2, 14]} pos={[0, -0.1, -2]} color="#5C4E42" />
    <UrbanApartmentFacade pos={[-3.2, 3.4, -5.8]} rotY={0.18} width={8.5} height={7.2} seed={191} floors={3} cols={3} />
    <UrbanApartmentFacade pos={[3.5, 3.4, -6.2]} rotY={-0.18} width={8.5} height={7.2} seed={192} floors={3} cols={3} />
    <PainterlyTree pos={[-2.2, 0, -3.6]} seed={193} mood="dusk" scale={1.05} time={time} />
    <PainterlyTree pos={[2.3, 0, -3.8]} seed={194} mood="autumn" scale={1.02} time={time} />
    {/* Warm bokeh light circles softly drifting behind macro subject */}
    {[
      [-1.5, 1.9, -3.2, 0.24],
      [1.4, 2.2, -3.5, 0.28],
      [0.3, 2.4, -4.0, 0.34],
      [-0.7, 1.3, -3.4, 0.18],
    ].map(([bx, by, bz, br], i) => (
      <mesh key={i} position={[bx, by + Math.sin(time * 0.9 + i) * 0.06, bz]} layers={LAYER_FX}>
        <circleGeometry args={[br, 18]} />
        <meshBasicMaterial color="#FFE0A4" transparent opacity={0.32} depthWrite={false} toneMapped={false} />
      </mesh>
    ))}
  </group>
);
