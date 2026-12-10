// EP26 ACT II — "Giải phẫu nỗi sợ đằng sau sự cầu toàn" (Engine v2.7 — 100% NEW SETS)
// SplitBrainPalaceVsClayHutSet, GlassArmorVaultSet, PotteryClassExperimentSet (crowd),
// DominoFirstTileAlleySet. ZERO indoor potted plants, authentic gouache palette.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  nostalgicDuskLook,
  melancholyAlleyLook,
} from "../engine/ling/moods";
import {
  UrbanApartmentFacade,
  OverheadWires,
  PainterlyTree,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";

export const palaceSplitLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#2E313A",
  fogNear: 7,
  fogFar: 28,
  sun: { pos: [-3, 7, 4], color: "#F6D49B", intensity: 1.45, shadow: 18 },
  hemi: { sky: "#8C92A0", ground: "#2E2A26", intensity: 0.48 },
  ambient: 0.12,
  exposure: 0.94,
  bloom: 0.54,
  aperture: 0.26,
};

export const glassArmorLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#1A202C",
  fogNear: 6,
  fogFar: 26,
  sun: { pos: [0, 8, 3], color: "#C8D8EC", intensity: 1.15, shadow: 16 },
  hemi: { sky: "#5C6E88", ground: "#181C24", intensity: 0.42 },
  ambient: 0.11,
  exposure: 0.94,
  bloom: 0.52,
  aperture: 0.28,
};

export const potteryStudioLook: Look = {
  ...nostalgicDuskLook,
  fog: "#3E342E",
  fogNear: 8,
  fogFar: 30,
  sun: { pos: [-4, 8, 3], color: "#F4CE92", intensity: 1.42, shadow: 20 },
  hemi: { sky: "#9A8B7C", ground: "#342A24", intensity: 0.52 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.48,
  aperture: 0.26,
};

export const dominoAlleyLook: Look = {
  ...melancholyAlleyLook,
  fog: "#7C6E60",
  fogNear: 6,
  fogFar: 30,
  sun: { pos: [0, 6, -14], color: "#F4CE90", intensity: 1.65, shadow: 22 },
  hemi: { sky: "#A89A88", ground: "#3C3630", intensity: 0.54 },
  ambient: 0.12,
  exposure: 0.94,
  bloom: 0.54,
  aperture: 0.26,
};

/** Surreal Split Stage: Left = glowing architectural palace in hero's imagination; Right = 5 crooked bricks of Day 1 */
export const SplitBrainPalaceVsClayHutSet: React.FC<{ time: number }> = ({ time }) => {
  const bob = Math.sin(time * 1.4) * 0.06;
  return (
    <group>
      {/* Split floor & backdrop: cool slate-indigo dream side (left) vs dusty studio plaster (right) */}
      <Box size={[8, 0.2, 12]} pos={[-4, -0.1, -1]} color="#2A3242" />
      <Box size={[8, 0.2, 12]} pos={[4, -0.1, -1]} color="#423830" />
      <Box size={[8, 6.4, 0.2]} pos={[-4, 3.1, -4.4]} color="#2E384A" />
      <Box size={[8, 6.4, 0.2]} pos={[4, 3.1, -4.4]} color="#564C42" />
      {/* Crisp center dividing seam */}
      <mesh position={[0, 0.015, -1]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.05, 12]} />
        <meshBasicMaterial color="#D8C8A8" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, 3.1, -4.28]} layers={LAYER_FX}>
        <planeGeometry args={[0.04, 6.4]} />
        <meshBasicMaterial color="#D8C8A8" transparent opacity={0.45} />
      </mesh>

      {/* LEFT: Floating luminous architectural palace / cathedral model ("Trong đầu bạn") */}
      <group position={[-2.15, 1.35 + bob, -1.6]} rotation={[0, time * 0.18, 0]}>
        <Box size={[2.1, 0.14, 1.6]} pos={[0, 0, 0]} color="#EAE0CA" />
        <Box size={[1.7, 0.95, 1.2]} pos={[0, 0.54, 0]} color="#F2E8D4" />
        {/* Colonnade pillars */}
        {[-0.72, -0.36, 0, 0.36, 0.72].map((px, i) => (
          <Cyl key={i} r={0.045} r2={0.05} h={0.92} pos={[px, 0.54, 0.62]} color="#F7F1E3" />
        ))}
        {/* Central dome + 4 slender spires */}
        <mesh position={[0, 1.12, 0]}>
          <sphereGeometry args={[0.52, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#F6EBD4" emissive="#D8AE6A" emissiveIntensity={0.28} />
        </mesh>
        {[[-0.75, -0.5], [0.75, -0.5], [-0.75, 0.5], [0.75, 0.5]].map(([sx, sz], i) => (
          <group key={i} position={[sx, 1.02, sz]}>
            <Cyl r={0.08} r2={0.10} h={0.55} pos={[0, 0.25, 0]} color="#EFE5CE" />
            <mesh position={[0, 0.72, 0]}>
              <coneGeometry args={[0.11, 0.45, 8]} />
              <meshStandardMaterial color="#E2BC78" emissive="#D8A85C" emissiveIntensity={0.35} />
            </mesh>
          </group>
        ))}
        {/* Subtle multi-ring warm glow (no hard disc edge) */}
        {[0.85, 1.2, 1.55].map((r, k) => (
          <mesh key={k} position={[0, 0.62, -0.35 - k * 0.02]} layers={LAYER_FX}>
            <circleGeometry args={[r, 24]} />
            <meshBasicMaterial color="#FFE2A4" transparent opacity={0.045} depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <pointLight position={[-2.1, 2.2, -1.0]} color="#FFE0A2" intensity={2.6} distance={5.5} decay={1.8} />

      {/* RIGHT: Rough wooden worktable with 5 crooked, lopsided clay bricks ("Ngày đầu tiên đặt tay làm") */}
      <group position={[2.05, 0, -1.35]}>
        <Box size={[1.55, 0.08, 0.92]} pos={[0, 0.78, 0]} color="#5E4634" />
        {[[-0.65, -0.36], [0.65, -0.36], [-0.65, 0.36], [0.65, 0.36]].map(([lx, lz], i) => (
          <Box key={i} size={[0.07, 0.78, 0.07]} pos={[lx, 0.39, lz]} color="#3A2B20" />
        ))}
        {/* 5 crooked stacked bricks */}
        {[
          { p: [-0.14, 0.89, 0] as [number, number, number], r: [0, 0.08, 0.04] as [number, number, number], c: GOUACHE.fadedBrick },
          { p: [0.16, 0.89, 0.04] as [number, number, number], r: [0, -0.14, -0.05] as [number, number, number], c: "#9E5E4B" },
          { p: [0.02, 1.02, -0.02] as [number, number, number], r: [0.05, 0.19, 0.09] as [number, number, number], c: "#8C5242" },
          { p: [-0.05, 1.15, 0.03] as [number, number, number], r: [-0.06, -0.22, -0.12] as [number, number, number], c: GOUACHE.fadedBrick },
          { p: [0.38, 0.87, 0.22] as [number, number, number], r: [0.25, 0.5, 0.35] as [number, number, number], c: "#7E4A3C" },
        ].map((b, i) => (
          <Box key={i} size={[0.26, 0.12, 0.15]} pos={b.p} rot={b.r} color={b.c} />
        ))}
        {/* Trowel & dust */}
        <Box size={[0.22, 0.02, 0.10]} pos={[-0.48, 0.83, 0.18]} rot={[0, 0.4, 0]} color="#7C848E" />
      </group>
    </group>
  );
};

/** Glass Bell-Jar Vitrine surrounded by 6 Giant Floating Magnifying Glasses / Inspection Cones */
export const GlassArmorVaultSet: React.FC<{ time: number }> = ({ time }) => {
  const lenses = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => {
        const ang = -Math.PI * 0.82 + (i / 5) * Math.PI * 0.64 + (i % 2 === 0 ? 0 : Math.PI * 0.95);
        const rad = 2.65 + (i % 2) * 0.45;
        return {
          x: Math.sin(ang) * rad,
          z: -0.6 + Math.cos(ang) * rad * 0.72 - 1.1,
          y: 1.55 + (i % 3) * 0.48,
          yaw: Math.atan2(-Math.sin(ang), -Math.cos(ang)),
        };
      }),
    [],
  );

  return (
    <group>
      <Box size={[16, 0.2, 16]} pos={[0, -0.1, -2]} color="#1D2330" />
      {/* Subtle concentric floor rings around plinth */}
      {[1.15, 2.2, 3.4].map((r, i) => (
        <mesh key={i} position={[0, 0.014, -0.6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <ringGeometry args={[r - 0.025, r, 36]} />
          <meshBasicMaterial color="#4A5A72" transparent opacity={0.32} />
        </mesh>
      ))}

      {/* Circular wooden display plinth + tall translucent glass bell-jar armor */}
      <Cyl r={0.92} r2={1.02} h={0.22} pos={[0, 0.11, -0.6]} color="#4A3A2E" />
      <Cyl r={0.84} r2={0.86} h={0.05} pos={[0, 0.24, -0.6]} color="#8C7248" />
      {/* Glass cylinder walls + dome on LAYER_FX so face inside stays crisp with zero outline clutter */}
      <mesh position={[0, 1.32, -0.6]} layers={LAYER_FX}>
        <cylinderGeometry args={[0.80, 0.80, 2.12, 28, 1, true]} />
        <meshBasicMaterial color="#A8C4E0" transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 2.38, -0.6]} layers={LAYER_FX}>
        <sphereGeometry args={[0.80, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshBasicMaterial color="#B8D2EC" transparent opacity={0.18} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {/* Crisp vertical glass specular highlight */}
      <mesh position={[-0.56, 1.32, -0.04]} rotation={[0, -0.5, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.09, 1.95]} />
        <meshBasicMaterial color="#E6F0FA" transparent opacity={0.32} depthWrite={false} toneMapped={false} />
      </mesh>

      {/* 6 Giant Floating Brass Magnifying Glasses peering inward */}
      {lenses.map((l, i) => (
        <group
          key={i}
          position={[l.x, l.y + Math.sin(time * 0.9 + i * 1.3) * 0.08, l.z]}
          rotation={[0.12, l.yaw, 0.25]}
        >
          <mesh>
            <torusGeometry args={[0.42, 0.045, 10, 24]} />
            <meshStandardMaterial color="#8E7448" roughness={0.6} />
          </mesh>
          <mesh layers={LAYER_FX}>
            <circleGeometry args={[0.39, 22]} />
            <meshBasicMaterial color="#B8CEE6" transparent opacity={0.22} depthWrite={false} />
          </mesh>
          <Cyl r={0.04} r2={0.05} h={0.68} pos={[0, -0.72, 0]} color="#4A382A" />
        </group>
      ))}
      <pointLight position={[0, 3.6, -0.4]} color="#CFE0F6" intensity={2.4} distance={7.5} decay={1.7} />
    </group>
  );
};

/** Famous Pottery Class Experiment (CROWD #4 — 10 potters throwing dozens of imperfect bowls vs hero's 1 dry lump) */
export const PotteryClassExperimentSet: React.FC<{ time: number }> = ({ time }) => {
  const potters = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        x: -3.2 + (i % 2) * 1.35,
        z: 0.8 - Math.floor(i / 2) * 1.45,
        rot: i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2,
        blank: i % 3 !== 0,
      })),
    [],
  );

  return (
    <group>
      <Box size={[15, 0.2, 16]} pos={[0, -0.1, -2]} color="#3E332B" />
      <Box size={[15, 5.6, 0.25]} pos={[0, 2.7, -7.2]} color="#58493E" />
      <Box size={[0.25, 5.6, 16]} pos={[-6.2, 2.7, -2]} color="#4E4036" />

      {/* Tall wooden drying shelves along back wall packed with 36 handmade clay vessels */}
      {[-3.8, -0.8, 2.2].map((sx, col) => (
        <group key={col} position={[sx, 0, -6.65]}>
          <Box size={[2.4, 3.4, 0.45]} pos={[0, 1.7, 0]} color="#4C3A2C" />
          {[0.65, 1.35, 2.05, 2.75].map((sy, row) => (
            <group key={row}>
              <Box size={[2.44, 0.05, 0.48]} pos={[0, sy, 0]} color="#382A20" />
              {[-0.85, -0.28, 0.28, 0.85].map((px, p) => (
                <Cyl
                  key={p}
                  r={0.11 + ((p + row) % 3) * 0.025}
                  r2={0.08 + (p % 2) * 0.03}
                  h={0.26 + ((col + p) % 3) * 0.07}
                  pos={[px, sy + 0.16, 0]}
                  color={[GOUACHE.fadedBrick, GOUACHE.mutedOchre, "#A87458", "#C89E78"][(p + row + col) % 4]}
                />
              ))}
            </group>
          ))}
        </group>
      ))}

      {/* Brick ceramic kiln in right-rear corner with warm ember slit */}
      <Box size={[1.8, 2.4, 1.4]} pos={[4.6, 1.2, -5.8]} color="#6E4438" />
      <mesh position={[4.6, 1.05, -5.08]} layers={LAYER_FX}>
        <planeGeometry args={[0.72, 0.18]} />
        <meshBasicMaterial color="#FFA458" toneMapped={false} />
      </mesh>

      {/* LEFT GROUP ("Nhóm Số Lượng"): long clay-splattered worktable (w=0.92 -> x ∈ [-2.98, -2.06]; potters at -3.20 & -1.85 = 21cm clear!) */}
      <Box size={[0.92, 0.08, 6.8]} pos={[-2.52, 0.74, -2.1]} color="#68503C" />
      {[[-2.90, 1.15], [-2.14, 1.15], [-2.90, -5.35], [-2.14, -5.35]].map(([lx, lz], i) => (
        <Box key={i} size={[0.08, 0.74, 0.08]} pos={[lx, 0.37, lz]} color="#3A2B20" />
      ))}
      {potters.map((pt, i) => {
        const wheelX = pt.x + (i % 2 === 0 ? 0.48 : -0.48);
        return (
          <group key={i}>
            {/* Stool at y=0.45 + grounded seated potter at y=0.11 */}
            <Cyl r={0.19} r2={0.19} h={0.05} pos={[pt.x, 0.45, pt.z]} color="#4E3A2C" />
            <Cyl r={0.03} r2={0.04} h={0.45} pos={[pt.x, 0.225, pt.z]} color="#2C2420" />
            {/* Spinning potter's wheel + emerging clay pot */}
            <Cyl r={0.18} r2={0.18} h={0.04} pos={[wheelX, 0.80, pt.z]} rot={[0, time * 4 + i, 0]} color="#7C828A" />
            <Cyl r={0.10 + (i % 3) * 0.02} r2={0.07} h={0.20 + (i % 2) * 0.06} pos={[wheelX, 0.92, pt.z]} color="#B67658" />
            <OrganicStickman3D
              pos={[pt.x, 0.11, pt.z]}
              rotY={pt.rot}
              isBlank={pt.blank}
              headColor={pt.blank ? "#969CA6" : "#ECE4D6"}
              face={FACES.calm}
              pose={addTalkGesture(POSES.sitTable, time * 1.4 + i * 0.7, 0.95)}
              time={time + i * 0.31}
              blinkSeed={2680 + i}
            />
          </group>
        );
      })}

      {/* RIGHT SOLITARY TABLE ("Nhóm Hoàn Hảo"): compact d=0.68 at z=-0.88 -> minZ=-1.22; hero at z=-1.38 = 16cm clear! */}
      <group position={[2.05, 0, -0.88]}>
        <Box size={[1.55, 0.08, 0.68]} pos={[0, 0.75, 0]} color="#68503C" />
        {[[-0.68, -0.28], [0.68, -0.28], [-0.68, 0.28], [0.68, 0.28]].map(([lx, lz], i) => (
          <Box key={i} size={[0.07, 0.75, 0.07]} pos={[lx, 0.375, lz]} color="#3A2B20" />
        ))}
        {/* Untouched dry grey-ochre lump of clay + brass calipers + diagram */}
        <mesh position={[-0.08, 0.89, -0.02]} scale={[1.1, 0.85, 1.0]} castShadow>
          <dodecahedronGeometry args={[0.14, 1]} />
          <meshStandardMaterial color="#8E867C" roughness={0.96} />
        </mesh>
        <mesh position={[0.38, 0.798, 0.04]} rotation={[-Math.PI / 2, 0, 0.08]} layers={LAYER_FX}>
          <planeGeometry args={[0.44, 0.30]} />
          <meshBasicMaterial color="#EAE1CE" />
        </mesh>
        <Box size={[0.34, 0.015, 0.04]} pos={[-0.45, 0.80, 0.12]} rot={[0, 0.25, 0]} color="#A88A52" />
      </group>
      {/* Hero's stool behind solitary table at z=-1.40, y=0.45 facing across clay lump toward camera */}
      <Cyl r={0.22} r2={0.22} h={0.06} pos={[2.05, 0.45, -1.40]} color="#4E3A2C" />
      <Cyl r={0.04} r2={0.05} h={0.45} pos={[2.05, 0.225, -1.40]} color="#2C2420" />
      <pointLight position={[0.4, 3.8, -1.5]} color="#FFE0AA" intensity={2.8} distance={9} decay={1.6} />
    </group>
  );
};

/** Monumental Curve of 16 Towering Stone Domino Slabs in Dusk Alley — Slab #1 waits right before hero */
export const DominoFirstTileAlleySet: React.FC<{ time: number }> = ({ time }) => {
  const slabs = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => {
        const z = -0.85 - i * 1.25;
        const x = Math.sin(i * 0.24) * 1.15;
        const yaw = Math.cos(i * 0.24) * 0.22;
        const h = 1.85 + i * 0.21;
        const w = 0.88 + i * 0.07;
        return { x, z, yaw, h, w };
      }),
    [],
  );

  return (
    <group>
      <Box size={[16, 0.2, 34]} pos={[0, -0.1, -10]} color="#48443E" />
      <UrbanApartmentFacade pos={[-6.4, 3.8, -10]} rotY={Math.PI / 2} width={30} height={7.8} seed={2691} floors={4} cols={9} />
      <UrbanApartmentFacade pos={[6.4, 3.8, -10]} rotY={-Math.PI / 2} width={30} height={7.8} seed={2692} floors={4} cols={9} />
      <OverheadWires y={4.8} spanX={11.5} zPositions={[-2, -7, -12, -17]} sag={0.32} />
      <PainterlyTree pos={[-4.6, 0, -5.5]} seed={2693} mood="dusk" scale={1.05} time={time} />
      <PainterlyTree pos={[4.8, 0, -11.0]} seed={2694} mood="autumn" scale={1.1} time={time} />

      {/* Warm amber sunset glow at far end of alley */}
      <mesh position={[0, 3.4, -25]} layers={LAYER_FX}>
        <planeGeometry args={[14, 9]} />
        <meshBasicMaterial color="#EAC68E" toneMapped={false} />
      </mesh>

      {/* 16 Towering Carved Stone Domino Slabs */}
      {slabs.map((s, i) => (
        <group key={i} position={[s.x, 0, s.z]} rotation={[0, s.yaw, 0]}>
          <Box
            size={[s.w, s.h, 0.22]}
            pos={[0, s.h / 2, 0]}
            color={i === 0 ? "#CFC6B4" : i % 2 === 0 ? "#8E887E" : "#7E7870"}
          />
          {i < 5 ? (
            <>
              <mesh position={[0, s.h * 0.5, 0.12]} layers={LAYER_FX}>
                <planeGeometry args={[s.w * 0.76, 0.03]} />
                <meshBasicMaterial color="#3A3632" />
              </mesh>
              <mesh position={[0, s.h * 0.72, 0.12]} layers={LAYER_FX}>
                <circleGeometry args={[0.075, 12]} />
                <meshBasicMaterial color="#3A3632" />
              </mesh>
              {i > 0 ? (
                <mesh position={[-0.18, s.h * 0.28, 0.12]} layers={LAYER_FX}>
                  <circleGeometry args={[0.075, 12]} />
                  <meshBasicMaterial color="#3A3632" />
                </mesh>
              ) : null}
            </>
          ) : null}
        </group>
      ))}
    </group>
  );
};
