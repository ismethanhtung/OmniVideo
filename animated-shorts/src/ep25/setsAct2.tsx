// EP25 ACT II — "Vì sao im lặng lại làm ta gục ngã" (Engine v2.6 — 100% NEW SETS)
// StonecutterQuarrySet (+cracked callback), UndergroundRootsCrossSectionSet,
// AwardCeremonyAudienceSet (crowd), GiantFeedWallSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import { GOUACHE, chiaroscuroWallLook, melancholyAlleyLook, nostalgicDuskLook, lonelyNightRoomLook } from "../engine/ling/moods";
import { PainterlyTree, ProceduralNPC } from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const quarryLook: Look = {
  ...melancholyAlleyLook,
  fog: "#8E7E6C",
  fogNear: 8,
  fogFar: 34,
  sun: { pos: [-6, 7, 3], color: "#F2CE96", intensity: 1.75, shadow: 18 },
  hemi: { sky: "#B8A68E", ground: "#4A423A", intensity: 0.58 },
  exposure: 0.95,
  aperture: 0.28,
};
export const rootsLook: Look = { ...chiaroscuroWallLook, sun: { pos: [0, 8, 4], color: "#F6D8A4", intensity: 1.4, shadow: 14 }, ambient: 0.13, exposure: 0.95, aperture: 0.22 };
export const ceremonyLook: Look = { ...nostalgicDuskLook, fog: "#241E22", ambient: 0.12, exposure: 0.94, aperture: 0.3, bloom: 0.56 };
export const feedWallLook: Look = { ...lonelyNightRoomLook, fog: "#141824", ambient: 0.12, exposure: 0.95, bloom: 0.56, aperture: 0.26 };

/** Sun-baked stone quarry: huge boulder, 100 chalk tally marks on the cliff, scattered chips */
export const StonecutterQuarrySet: React.FC<{ time: number; cracked?: boolean; crackU?: number }> = ({ time, cracked = false, crackU = 1 }) => {
  const tally = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 1024, 512);
      ctx.strokeStyle = "rgba(240,236,226,0.85)";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      for (let g = 0; g < 20; g++) {
        const gx = 40 + (g % 10) * 98;
        const gy = 70 + Math.floor(g / 10) * 200;
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.moveTo(gx + k * 16, gy);
          ctx.lineTo(gx + k * 16 + 3, gy + 110);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(gx - 8, gy + 90);
        ctx.lineTo(gx + 64, gy + 20);
        ctx.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => tally.dispose(), [tally]);
  const split = cracked ? Math.min(1, Math.max(0, crackU)) * 0.38 : 0;
  return (
    <group>
      <Box size={[22, 0.2, 18]} pos={[0, -0.1, -2]} color="#8A7A66" />
      {/* Terraced quarry cliff walls */}
      <Box size={[22, 4.5, 1]} pos={[0, 2.25, -6]} color="#A08C72" />
      <Box size={[22, 3, 1]} pos={[0, 6, -7.4]} color="#94806A" />
      <Box size={[22, 2.5, 1]} pos={[0, 8.6, -8.8]} color="#887460" />
      <mesh position={[0, 2.3, -5.48]} layers={LAYER_FX}>
        <planeGeometry args={[8, 4]} />
        <meshBasicMaterial map={tally} transparent />
      </mesh>
      {/* Huge boulder (splits apart when cracked) */}
      <group position={[0.4, 0, -2.2]}>
        <mesh position={[-split, 1.05, 0]} rotation={[0, 0, cracked ? split * 0.5 : 0]} castShadow receiveShadow>
          <dodecahedronGeometry args={[1.25, 0]} />
          <meshStandardMaterial color="#8C8478" roughness={0.95} flatShading />
        </mesh>
        {cracked ? (
          <mesh position={[split + 0.2, 1.0, 0.1]} rotation={[0.4, 0.8, -split * 0.5]} castShadow receiveShadow>
            <dodecahedronGeometry args={[1.0, 0]} />
            <meshStandardMaterial color="#847C70" roughness={0.95} flatShading />
          </mesh>
        ) : null}
        {/* Bright golden light bursting through the crack */}
        {cracked && split > 0.05 ? (
          <mesh position={[0.1, 1.05, 0.9]} layers={LAYER_FX}>
            <planeGeometry args={[0.18 + split, 2.2]} />
            <meshBasicMaterial color="#FFE4A0" transparent opacity={Math.min(0.9, split * 2.4)} toneMapped={false} />
          </mesh>
        ) : null}
      </group>
      {/* Scattered rock chips & a wooden tool crate */}
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} position={[-2 + (i % 7) * 0.65, 0.06, -0.6 + Math.floor(i / 7) * 0.7]} rotation={[i, i * 2, 0]}>
          <dodecahedronGeometry args={[0.08 + (i % 3) * 0.04, 0]} />
          <meshStandardMaterial color="#7C7468" flatShading />
        </mesh>
      ))}
      <Box size={[0.9, 0.5, 0.6]} pos={[-3.2, 0.25, -1.4]} color="#6A5038" />
      <Cyl r={0.04} r2={0.04} h={1.1} pos={[-3.0, 0.75, -1.4]} rot={[0, 0, 0.5]} color="#4A3A2C" />
      <PainterlyTree pos={[5.5, 3.8, -8]} seed={2601} mood="dusk" scale={0.9} time={time} />
    </group>
  );
};

/** Cross-section diorama: thin surface strip with one bare sprout; deep soil layers with a huge glowing root network */
export const UndergroundRootsCrossSectionSet: React.FC<{ time: number }> = ({ time }) => {
  const roots = useMemo(() => {
    const segs: Array<{ a: THREE.Vector3; b: THREE.Vector3; r: number }> = [];
    const grow = (p: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, depth: number, seed: number) => {
      if (depth > 5 || len < 0.12) return;
      const end = p.clone().add(dir.clone().multiplyScalar(len));
      segs.push({ a: p, b: end, r });
      const n = depth < 2 ? 3 : 2;
      for (let k = 0; k < n; k++) {
        const s = Math.sin(seed * 13.7 + k * 5.1);
        const nd = new THREE.Vector3(dir.x + s * 0.8, dir.y - 0.25, dir.z + Math.cos(seed + k) * 0.15).normalize();
        grow(end, nd, len * 0.72, r * 0.68, depth + 1, seed * 1.7 + k);
      }
    };
    grow(new THREE.Vector3(0, 2.0, 0), new THREE.Vector3(0, -1, 0), 0.9, 0.06, 0, 1.3);
    return segs;
  }, []);
  const glow = 0.55 + Math.sin(time * 1.6) * 0.15;
  return (
    <group>
      {/* Soil layers (front-facing slab) */}
      {[
        { y: 1.55, h: 0.9, c: "#5A4636" },
        { y: 0.6, h: 1.0, c: "#4C3C30" },
        { y: -0.45, h: 1.1, c: "#3E3228" },
        { y: -1.45, h: 0.9, c: "#33291F" },
      ].map((l, i) => (
        <Box key={i} size={[9, l.h, 1.2]} pos={[0, l.y, -0.8]} color={l.c} />
      ))}
      {/* Pebbles embedded in soil */}
      {Array.from({ length: 22 }).map((_, i) => (
        <mesh key={i} position={[-4 + (i * 0.37) % 8, -1.6 + ((i * 0.53) % 3.2), -0.18]} layers={LAYER_FX}>
          <circleGeometry args={[0.05 + (i % 3) * 0.03, 8]} />
          <meshBasicMaterial color="#6E6052" />
        </mesh>
      ))}
      {/* Grass surface strip on top */}
      <Box size={[9, 0.12, 1.4]} pos={[0, 2.06, -0.8]} color="#4E5E44" />
      {/* Single tiny sprout above ground */}
      <Cyl r={0.012} r2={0.016} h={0.28} pos={[0, 2.26, -0.4]} color="#5E7A4E" />
      <mesh position={[0.06, 2.4, -0.4]} rotation={[0, 0, -0.6]}>
        <sphereGeometry args={[0.05, 8, 6]} />
        <meshStandardMaterial color="#6C8A56" />
      </mesh>
      {/* Glowing root network (on FX layer so it reads as luminous, painterly) */}
      {roots.map((s, i) => {
        const mid = s.a.clone().add(s.b).multiplyScalar(0.5);
        const len = s.a.distanceTo(s.b);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), s.b.clone().sub(s.a).normalize());
        return (
          <mesh key={i} position={[mid.x, mid.y, -0.15]} quaternion={q} layers={LAYER_FX}>
            <cylinderGeometry args={[s.r * 0.7, s.r, len, 5]} />
            <meshBasicMaterial color="#F2CC86" transparent opacity={glow} toneMapped={false} />
          </mesh>
        );
      })}
      {/* Dusk sky backdrop above ground */}
      <mesh position={[0, 4.6, -2]} layers={LAYER_FX}>
        <planeGeometry args={[14, 5]} />
        <meshBasicMaterial color="#8E8496" />
      </mesh>
    </group>
  );
};

/** Grand ceremony hall: lit stage with a winner receiving flowers, rows of applauding audience; hero in back row */
export const AwardCeremonyAudienceSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.2, 18]} pos={[0, -0.1, -2]} color="#2C2224" />
    <Box size={[10, 0.8, 3.4]} pos={[0, 0.4, -7]} color="#4A3226" />
    <Box size={[18, 8, 0.3]} pos={[0, 4, -9]} color="#1C1618" />
    {[-4.8, 4.8].map((x, i) => (
      <Box key={i} size={[2.2, 6.6, 0.4]} pos={[x, 3.6, -8.4]} color="#5C2422" />
    ))}
    {/* Golden backdrop panel + spotlight */}
    <mesh position={[0, 3.2, -8.8]} layers={LAYER_FX}>
      <planeGeometry args={[6, 3.6]} />
      <meshBasicMaterial color="#8E6E42" />
    </mesh>
    <mesh position={[0, 4.6, -6.8]} layers={LAYER_FX}>
      <coneGeometry args={[1.3, 5.6, 20, 1, true]} />
      <meshBasicMaterial color="#FFE2A8" transparent opacity={0.1} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
    <pointLight position={[0, 4.4, -5.8]} color="#FFD898" intensity={5} distance={9} decay={1.6} />
    {/* Winner on stage with flower bouquet */}
    <OrganicStickman3D pos={[0, 0.8, -7]} rotY={0} face={FACES.bigLaugh} pose={POSES.jumpJoy} time={time} headColor="#E6E0D4" blinkSeed={2611} />
    <mesh position={[0.45, 2.0, -6.8]}>
      <sphereGeometry args={[0.2, 10, 8]} />
      <meshStandardMaterial color="#B85A4E" />
    </mesh>
    {/* Floating confetti */}
    {Array.from({ length: 30 }).map((_, i) => (
      <mesh key={i} position={[-3 + (i % 10) * 0.65, 5.2 - ((time * 0.5 + i * 0.13) % 4.4), -7 + (i % 3) * 0.5]} rotation={[0, 0, i]} layers={LAYER_FX}>
        <planeGeometry args={[0.08, 0.12]} />
        <meshBasicMaterial color={[GOUACHE.mutedOchre, GOUACHE.fadedBrick, GOUACHE.agedCream][i % 3]} />
      </mesh>
    ))}
    {/* Tiered auditorium risers + open-leg velvet benches under all 4 seated audience rows & hero! */}
    {Array.from({ length: 4 }).map((_, r) => {
      const rz = -3.2 + r * 1.35;
      const ry = r * 0.18;
      return (
        <group key={`row-${r}`}>
          {r > 0 ? <Box size={[12.4, ry, 1.28]} pos={[0, ry * 0.5 - 0.10, rz]} color="#261D20" /> : null}
          <Box size={[11.4, 0.08, 0.42]} pos={[0, ry + 0.31, rz + 0.02]} color="#5A2524" />
          {[-5.2, -2.6, 0, 2.6, 5.2].map((lx, k) => (
            <Box key={k} size={[0.10, 0.38, 0.38]} pos={[lx, ry + 0.10, rz + 0.02]} color="#322624" />
          ))}
        </group>
      );
    })}
    {/* Applauding audience rows (seated on benches) */}
    {Array.from({ length: 4 }).map((_, r) =>
      Array.from({ length: 8 }).map((_, s) => {
        if (r === 3 && s === 6) return null; // hero's seat
        return (
          <ProceduralNPC
            key={`${r}-${s}`}
            pos={[-4.9 + s * 1.4, r * 0.18, -3.2 + r * 1.35]}
            rotY={Math.PI}
            seed={2620 + r * 8 + s}
            mode="sit"
            isBlank={(r + s) % 3 !== 0}
            time={time + r + s * 0.3}
          />
        );
      }),
    )}
  </group>
);

/** Dark void with a towering curved wall of glowing phone screens: trophies, diplomas, beaches, likes */
export const GiantFeedWallSet: React.FC<{ time: number }> = ({ time }) => {
  const cards = useMemo(() => {
    const labels = ["🏆 Thăng chức!", "🎓 Tốt nghiệp loại giỏi", "✈️ Bali tuần này", "📈 +250% doanh thu", "🎤 Diễn giả TEDx", "🏠 Nhà mới!", "❤️ 12.400", "📚 Sách bán chạy"];
    return labels.map((txt, i) => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 448;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#1E2430";
        ctx.fillRect(0, 0, 256, 448);
        ctx.fillStyle = ["#B88A56", "#6C86A6", "#A86A58", "#7A9478"][i % 4];
        ctx.fillRect(16, 60, 224, 220);
        ctx.fillStyle = "#F2EDE2";
        ctx.font = "bold 22px 'Helvetica Neue', Arial, sans-serif";
        ctx.fillText(txt, 18, 320);
        ctx.fillStyle = "#E86A5A";
        ctx.font = "bold 26px 'Helvetica Neue', Arial, sans-serif";
        ctx.fillText(`♥ ${(i + 3) * 1270}`, 18, 380);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
      return t;
    });
  }, []);
  useEffect(() => () => cards.forEach((t) => t.dispose()), [cards]);
  return (
    <group>
      <Box size={[20, 0.2, 14]} pos={[0, -0.1, -2]} color="#1A1C22" />
      {Array.from({ length: 16 }).map((_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const ang = (col - 3.5) * 0.2;
        const x = Math.sin(ang) * 6;
        const z = -6 + (1 - Math.cos(ang)) * 6;
        const y = 1.5 + row * 2.4 + Math.sin(time * 0.8 + i) * 0.06;
        return (
          <group key={i} position={[x, y, z]} rotation={[0, -ang, 0]}>
            <Box size={[1.3, 2.25, 0.08]} pos={[0, 0, -0.05]} color="#0E1014" />
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[1.18, 2.08]} />
              <meshBasicMaterial map={cards[i % cards.length]} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
      <pointLight position={[0, 3, -3]} color="#9CB6DA" intensity={2.2} distance={10} decay={1.6} />
    </group>
  );
};
