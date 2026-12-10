// EP26 ACT I — "Bức tranh đẹp nhất là bức tranh chưa từng chạm bút" (Engine v2.7 — 100% NEW SETS)
// DraftingTableCrumpledSeaSet, ArtAcademyStudioClassSet (crowd + S20 callback),
// BookstoreSelfHelpAisleSet (crowd), ClockmakerPencilPrepBenchSet, MuseumMasterpieceGallerySet (crowd).
// ZERO indoor potted plants, authentic 灵魂手术刀Ling gouache palette, 100% distance-locked crowd lanes!
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  lonelyNightRoomLook,
  chiaroscuroWallLook,
  nostalgicDuskLook,
  mutedOfficeLook,
} from "../engine/ling/moods";
import {
  RoomTrim,
  DetailedCityWindow,
  StuffedBookshelf,
  DrinkMugProp,
  ProceduralNPC,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, addTalkGesture } from "../engine/ling/poseRig";

export const draftingNightLook: Look = {
  ...lonelyNightRoomLook,
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.30,
  vignette: 0.56,
};

export const atelierLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4E4840",
  fogNear: 8,
  fogFar: 32,
  sun: { pos: [-4, 8, 3], color: "#F4D8A8", intensity: 1.45, shadow: 20 },
  hemi: { sky: "#9E988C", ground: "#3A342E", intensity: 0.54 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.46,
  aperture: 0.28,
};

export const bookstoreLook: Look = {
  ...nostalgicDuskLook,
  fog: "#382E2A",
  fogNear: 7,
  fogFar: 30,
  sun: { pos: [2, 7, 4], color: "#F6CE92", intensity: 1.35, shadow: 18 },
  hemi: { sky: "#8C7A6E", ground: "#2E2622", intensity: 0.50 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.52,
  aperture: 0.28,
};

export const prepBenchLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#242A36",
  sun: { pos: [-3, 6, 3], color: "#F2CA8E", intensity: 1.25, shadow: 14 },
  ambient: 0.13,
  exposure: 0.95,
  bloom: 0.46,
  aperture: 0.32,
};

export const museumGalleryLook: Look = {
  ...mutedOfficeLook,
  fog: "#343A3C",
  fogNear: 9,
  fogFar: 34,
  sun: { pos: [0, 8, 4], color: "#F2D8AC", intensity: 1.35, shadow: 20 },
  hemi: { sky: "#7E868A", ground: "#2C2A28", intensity: 0.48 },
  ambient: 0.12,
  exposure: 0.94,
  bloom: 0.48,
  aperture: 0.26,
};

/** 2:15 AM Architect's Drafting Studio: slanted drafting board, pristine blank sheet, 38 crumpled paper balls on floor */
export const DraftingTableCrumpledSeaSet: React.FC<{ time: number }> = ({ time }) => {
  const crumpledBalls = useMemo(
    () =>
      Array.from({ length: 38 }).map((_, i) => {
        const ring = 0.35 + (i % 7) * 0.24 + ((i * 17) % 5) * 0.06;
        const ang = i * 1.93 + 0.4;
        return {
          x: 0.55 + Math.cos(ang) * ring * 1.25,
          z: -0.15 + Math.sin(ang) * ring * 0.85,
          r: 0.055 + (i % 3) * 0.014,
          rot: [i * 0.7, i * 1.1, i * 0.4] as [number, number, number],
          c: i % 3 === 0 ? "#E6DFCF" : i % 3 === 1 ? "#D8D0BE" : "#CFC6B4",
        };
      }),
    [],
  );

  return (
    <group>
      {/* Floor & night studio walls */}
      <Box size={[10, 0.2, 9]} pos={[0, -0.1, 0]} color="#3A312A" />
      <Box size={[10, 4.8, 0.2]} pos={[0, 2.3, -2.5]} color="#404858" />
      <Box size={[0.2, 4.8, 9]} pos={[-3.8, 2.3, 0]} color="#394150" />
      <RoomTrim w={9.8} d={8.8} h={4.5} backZ={-2.5} leftX={-3.8} color="#28231F" />

      {/* Night city window on left wall + bookshelf & blueprint tube bin on right (zero plants!) */}
      <group position={[-3.66, 2.25, -0.5]} rotation={[0, Math.PI / 2, 0]}>
        <DetailedCityWindow pos={[0, 0, 0]} isNight />
      </group>
      <StuffedBookshelf pos={[-2.35, 0, -2.15]} />

      {/* Blueprint roll bin + stacked archival boxes in right corner */}
      <Cyl r={0.24} r2={0.20} h={0.78} pos={[2.35, 0.39, -1.85]} color="#5C4A3C" />
      {[-0.08, 0.05, 0.02, -0.04].map((dx, i) => (
        <Cyl key={i} r={0.045} r2={0.045} h={1.08 + (i % 2) * 0.12} pos={[2.35 + dx, 0.62, -1.85 + (i - 1.5) * 0.06]} rot={[0.08 * (i - 1), 0, -0.06 * i]} color="#E6DEC8" />
      ))}
      <Box size={[0.76, 0.42, 0.54]} pos={[1.55, 0.21, -1.95]} color="#6C5846" />
      <Box size={[0.66, 0.34, 0.48]} pos={[1.58, 0.59, -1.95]} rot={[0, 0.12, 0]} color="#7C6652" />

      {/* Wall clock showing 02:15 + pinned geometry reference sheets */}
      <Cyl r={0.28} r2={0.28} h={0.05} pos={[0.2, 2.95, -2.38]} rot={[Math.PI / 2, 0, 0]} color="#E5DEC9" />
      <Box size={[0.025, 0.15, 0.02]} pos={[0.24, 3.0, -2.34]} rot={[0, 0, -0.55]} color="#1E1E22" />
      <Box size={[0.18, 0.022, 0.02]} pos={[0.29, 2.95, -2.34]} color="#1E1E22" />
      {[-0.75, 1.05, 1.68].map((x, i) => (
        <mesh key={i} position={[x, 2.45 + (i % 2) * 0.22, -2.37]} rotation={[0, 0, (i - 1) * 0.04]} layers={LAYER_FX}>
          <planeGeometry args={[0.48, 0.62]} />
          <meshBasicMaterial color={i === 1 ? "#C8BFA8" : "#B8B2A2"} />
        </mesh>
      ))}

      {/* Slanted wooden drafting table (compact d=0.72 at z=-0.66 -> minZ=-1.02; hero at z=-1.20 = 18cm clear!) */}
      <group position={[0, 0, -0.66]}>
        <Box size={[2.20, 0.08, 0.72]} pos={[0, 0.78, 0]} rot={[0.12, 0, 0]} color="#684E3A" />
        {[[-0.95, -0.30], [0.95, -0.30], [-0.95, 0.30], [0.95, 0.30]].map(([lx, lz], i) => (
          <Box key={i} size={[0.08, 0.78, 0.08]} pos={[lx, 0.39, lz]} color="#3A2C22" />
        ))}
        {/* Untouched blank white paper */}
        <mesh position={[-0.08, 0.835, 0.02]} rotation={[-Math.PI / 2 + 0.12, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.14, 0.56]} />
          <meshBasicMaterial color="#F4EFE2" />
        </mesh>
        {/* T-square ruler + 4 obsessively parallel sharpened pencils */}
        <Box size={[1.20, 0.018, 0.05]} pos={[-0.08, 0.86, -0.16]} rot={[0.12, 0, 0]} color="#B8945A" />
        {[0, 1, 2, 3].map((p) => (
          <Cyl key={p} r={0.008} r2={0.008} h={0.22} pos={[0.72 + p * 0.045, 0.83, 0.04]} rot={[Math.PI / 2 + 0.12, 0, 0]} color="#D4A44E" />
        ))}
        <DrinkMugProp pos={[-0.86, 0.84, -0.12]} seed={2601} steam time={time} />
        {/* Articulated brass architect lamp positioned far left so hero head never blows out */}
        <Cyl r={0.018} r2={0.018} h={0.62} pos={[-1.02, 1.12, -0.22]} rot={[0, 0, -0.28]} color="#9E7E4A" />
        <Cyl r={0.016} r2={0.016} h={0.52} pos={[-0.76, 1.46, -0.18]} rot={[0, 0, 0.65]} color="#9E7E4A" />
        <mesh position={[-0.52, 1.54, -0.14]} rotation={[0.2, 0, 0.35]}>
          <coneGeometry args={[0.14, 0.20, 14, 1, true]} />
          <meshStandardMaterial color="#8C6E3E" side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[-0.45, 1.40, -0.12]} color="#FFD89A" intensity={1.55} distance={3.8} decay={2} />
      </group>

      {/* Low backless wooden stool behind drafting table at z=-1.22, y=0.45 so hero at z=-1.20 faces camera across desk */}
      <Cyl r={0.23} r2={0.23} h={0.06} pos={[-0.12, 0.45, -1.22]} color="#5C4434" />
      {[[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]].map(([lx, lz], i) => (
        <Cyl key={i} r={0.022} r2={0.018} h={0.45} pos={[-0.12 + lx, 0.225, -1.22 + lz]} color="#382A20" />
      ))}

      {/* Overflowing dark mesh wastebasket + sea of 38 crumpled paper balls */}
      <Cyl r={0.22} r2={0.16} h={0.38} pos={[0.82, 0.19, 0.05]} color="#2E323A" />
      {crumpledBalls.map((b, i) => (
        <mesh key={i} position={[b.x, b.r * 0.9, b.z]} rotation={b.rot} castShadow>
          <dodecahedronGeometry args={[b.r, 0]} />
          <meshStandardMaterial color={b.c} flatShading roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Evening Figure-Drawing Atelier (CROWD #1 — 12 fellow students painting at easels + central plaster bust).
 * When `messyCanvas` is true (S20 callback!), hero's blank canvas transforms into a raw, expressive charcoal/ochre portrait!
 */
export const ArtAcademyStudioClassSet: React.FC<{ time: number; messyCanvas?: boolean }> = ({ time, messyCanvas = false }) => {
  const peerTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 320;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#EAE1CE";
      ctx.fillRect(0, 0, 256, 320);
      ctx.fillStyle = "rgba(122, 138, 152, 0.45)";
      ctx.beginPath();
      ctx.arc(128, 120, 56, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(184, 132, 86, 0.45)";
      ctx.fillRect(72, 175, 112, 95);
      ctx.strokeStyle = "#26221F";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(128, 118, 48, 0.2, Math.PI * 1.9);
      ctx.moveTo(86, 265);
      ctx.quadraticCurveTo(128, 165, 172, 265);
      ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  const heroMessyTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 480;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#EFE6D4";
      ctx.fillRect(0, 0, 384, 480);
      // Warm gouache washes — imperfect, alive, expressive!
      ctx.fillStyle = "rgba(198, 146, 88, 0.52)";
      ctx.beginPath();
      ctx.ellipse(196, 195, 92, 110, -0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(98, 122, 144, 0.42)";
      ctx.beginPath();
      ctx.ellipse(185, 355, 118, 84, 0.08, 0, Math.PI * 2);
      ctx.fill();
      // Loose charcoal construction lines (bold & slightly crooked, full of life)
      ctx.strokeStyle = "#1E1B18";
      ctx.lineWidth = 5.5;
      ctx.lineCap = "round";
      for (let k = 0; k < 5; k++) {
        ctx.beginPath();
        ctx.ellipse(192 + (k - 2) * 3, 188 + (k % 2) * 4, 72 + k * 2, 88 - k * 2, (k - 2) * 0.05, 0.1, Math.PI * 1.85);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(110, 415);
      ctx.quadraticCurveTo(190, 270, 278, 415);
      ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => { peerTex.dispose(); heroMessyTex.dispose(); }, [peerTex, heroMessyTex]);

  const students = useMemo(
    () => [
      { x: -3.2, z: -1.4, rot: 0.45, blank: false },
      { x: -2.1, z: -3.2, rot: 0.25, blank: true },
      { x: -0.6, z: -4.1, rot: 0.05, blank: false },
      { x: 1.1, z: -4.0, rot: -0.12, blank: true },
      { x: 2.6, z: -3.0, rot: -0.35, blank: false },
      { x: 3.4, z: -1.2, rot: -0.55, blank: true },
      { x: -3.8, z: 0.5, rot: 0.72, blank: true },
      { x: 3.6, z: 0.6, rot: -0.75, blank: false },
      { x: -2.5, z: -5.4, rot: 0.18, blank: true },
      { x: 0.2, z: -5.7, rot: 0.0, blank: true },
      { x: 2.3, z: -5.2, rot: -0.22, blank: true },
      { x: -1.3, z: -2.2, rot: 0.32, blank: false },
    ],
    [],
  );

  return (
    <group>
      <Box size={[14, 0.2, 14]} pos={[0, -0.1, -2]} color="#42382F" />
      <Box size={[14, 6.2, 0.25]} pos={[0, 3.0, -7.2]} color="#686156" />
      <Box size={[0.25, 6.2, 14]} pos={[-5.8, 3.0, -2]} color="#5E574D" />
      <Box size={[0.25, 6.2, 14]} pos={[5.8, 3.0, -2]} color="#5E574D" />

      {/* Tall studio north windows along back wall */}
      {[-3.6, 0, 3.6].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 3.6, -7.04]} layers={LAYER_FX}>
            <planeGeometry args={[2.1, 3.6]} />
            <meshBasicMaterial color="#CFC6B2" toneMapped={false} />
          </mesh>
          <Box size={[0.07, 3.6, 0.08]} pos={[x, 3.6, -7.0]} color="#36322E" />
          <Box size={[2.1, 0.07, 0.08]} pos={[x, 3.6, -7.0]} color="#36322E" />
        </group>
      ))}

      {/* Central wooden model podium + classical plaster bust */}
      <Box size={[1.5, 0.36, 1.5]} pos={[0, 0.18, -2.5]} color="#5A4636" />
      <Box size={[0.52, 0.85, 0.52]} pos={[0, 0.78, -2.5]} color="#D6CFC0" />
      <Cyl r={0.14} r2={0.22} h={0.24} pos={[0, 1.32, -2.5]} color="#EAE4D6" />
      <mesh position={[0, 1.58, -2.5]} castShadow>
        <sphereGeometry args={[0.21, 16, 14]} />
        <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
      </mesh>
      <pointLight position={[0, 3.6, -2.3]} color="#FFE0AE" intensity={2.4} distance={7} decay={1.7} />

      {/* 12 fellow students actively sketching at A-frame easels */}
      {students.map((s, i) => {
        const ezX = s.x + Math.sin(s.rot) * 0.58;
        const ezZ = s.z + Math.cos(s.rot) * 0.58;
        return (
          <group key={i}>
            <group position={[ezX, 0, ezZ]} rotation={[0, s.rot + Math.PI, 0]}>
              <Box size={[0.05, 1.65, 0.05]} pos={[-0.22, 0.82, 0]} rot={[0.08, 0, -0.06]} color="#6E533C" />
              <Box size={[0.05, 1.65, 0.05]} pos={[0.22, 0.82, 0]} rot={[0.08, 0, 0.06]} color="#6E533C" />
              <Box size={[0.05, 1.60, 0.05]} pos={[0, 0.78, -0.32]} rot={[-0.22, 0, 0]} color="#5C4430" />
              <Box size={[0.58, 0.72, 0.04]} pos={[0, 1.16, 0.05]} rot={[-0.08, 0, 0]} color="#EAE1CE" />
              <mesh position={[0, 1.16, 0.075]} rotation={[-0.08, 0, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.52, 0.66]} />
                <meshBasicMaterial map={peerTex} />
              </mesh>
            </group>
            <OrganicStickman3D
              pos={[s.x, 0, s.z]}
              rotY={s.rot}
              isBlank={s.blank}
              headColor={s.blank ? "#969CA6" : "#EAE2D4"}
              face={i === 0 && messyCanvas ? FACES.warmSmile : FACES.calm}
              pose={addTalkGesture(POSES.paintStroke, time + i * 0.8, 0.85)}
              time={time + i * 0.37}
              blinkSeed={2610 + i}
            />
          </group>
        );
      })}

      {/* Hero's foreground easel on right-center: blindingly blank in S02, raw expressive sketch in S20! */}
      <group position={[0.92, 0, 0.42]} rotation={[0, -0.38, 0]}>
        <Box size={[0.06, 1.82, 0.06]} pos={[-0.28, 0.90, 0]} rot={[0.08, 0, -0.06]} color="#684C36" />
        <Box size={[0.06, 1.82, 0.06]} pos={[0.28, 0.90, 0]} rot={[0.08, 0, 0.06]} color="#684C36" />
        <Box size={[0.06, 1.75, 0.06]} pos={[0, 0.86, -0.38]} rot={[-0.22, 0, 0]} color="#543C2A" />
        <Box size={[0.76, 0.06, 0.12]} pos={[0, 0.76, 0.08]} color="#543C2A" />
        <Box size={[0.72, 0.90, 0.04]} pos={[0, 1.24, 0.05]} rot={[-0.08, 0, 0]} color="#F5F0E4" />
        <mesh position={[0, 1.24, 0.078]} rotation={[-0.08, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.66, 0.84]} />
          {messyCanvas ? (
            <meshBasicMaterial map={heroMessyTex} />
          ) : (
            <meshBasicMaterial color="#F7F3EA" />
          )}
        </mesh>
      </group>
      {/* Wooden taboret stool with jar of brushes beside hero */}
      <Box size={[0.46, 0.56, 0.42]} pos={[1.55, 0.28, 0.65]} color="#5C4636" />
      <Cyl r={0.06} r2={0.05} h={0.16} pos={[1.52, 0.64, 0.62]} color="#7C8C98" />
    </group>
  );
};

/** Evening Bookstore Self-Help Aisle (CROWD #2 — ~14 shoppers walking on 28m lanes & browsing tall shelves) */
export const BookstoreSelfHelpAisleSet: React.FC<{ time: number }> = ({ time }) => {
  const signTex = useMemo(() => {
    const make = (label: string) => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 128;
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#2C2622";
        ctx.fillRect(0, 0, 512, 128);
        ctx.strokeStyle = "#C8A46A";
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, 492, 108);
        ctx.fillStyle = "#EAE0CC";
        ctx.font = "bold 40px 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, 256, 66);
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
      return t;
    };
    return [make("PHƯƠNG PHÁP"), make("CHUẨN BỊ"), make("TỐI ƯU HÓA")];
  }, []);
  useEffect(() => () => signTex.forEach((t) => t.dispose()), [signTex]);

  return (
    <group>
      <Box size={[14, 0.2, 32]} pos={[0, -0.1, -6]} color="#46362B" />
      {/* Tall dark walnut bookcases lining both sides of the central aisle */}
      {[-3.4, 3.4].map((x, side) =>
        Array.from({ length: 7 }).map((_, k) => (
          <group key={`${side}-${k}`} position={[x, 0, 2 - k * 2.8]}>
            <Box size={[0.65, 3.8, 2.6]} pos={[0, 1.9, 0]} color="#4E3A2C" />
            {[0.55, 1.25, 1.95, 2.65, 3.35].map((sy, s) => (
              <group key={s}>
                <Box size={[0.68, 0.05, 2.58]} pos={[0, sy, 0]} color="#3A2A1F" />
                {Array.from({ length: 9 }).map((__, b) => (
                  <Box
                    key={b}
                    size={[0.42, 0.44 + ((b + s) % 3) * 0.05, 0.20]}
                    pos={[side === 0 ? 0.10 : -0.10, sy + 0.25, -1.05 + b * 0.26]}
                    color={[GOUACHE.slateBlue, GOUACHE.fadedBrick, GOUACHE.mutedOchre, GOUACHE.dustySage, GOUACHE.agedCream][(b + s + k) % 5]}
                  />
                ))}
              </group>
            ))}
          </group>
        )),
      )}

      {/* Hanging category signs overhead (lowered to y=2.92 so top sign is 100% framed) */}
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, 2.92, -1.4 - i * 4.2]}>
          <Cyl r={0.012} r2={0.012} h={1.2} pos={[-0.75, 0.65, 0]} color="#22201E" />
          <Cyl r={0.012} r2={0.012} h={1.2} pos={[0.75, 0.65, 0]} color="#22201E" />
          <Box size={[1.85, 0.46, 0.06]} pos={[0, 0, 0]} color="#2C2622" />
          <mesh position={[0, 0, 0.036]} layers={LAYER_FX}>
            <planeGeometry args={[1.76, 0.42]} />
            <meshBasicMaterial map={signTex[i]} toneMapped={false} />
          </mesh>
          <mesh position={[0, -0.32, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.07, 8, 6]} />
            <meshBasicMaterial color="#FFE0A6" toneMapped={false} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.85, -1.0]} color="#FFD696" intensity={2.4} distance={8} decay={1.7} />

      {/* 8 shoppers walking smoothly on 28m outer-aisle lanes (x=±1.72 so center foreground stays clear) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const goForward = i % 2 === 0;
        const laneX = goForward ? -1.68 - (i % 2) * 0.32 : 1.68 + (i % 2) * 0.32;
        const lane: [[number, number, number], [number, number, number]] = goForward
          ? [[laneX, 0, -21], [laneX, 0, 7]]
          : [[laneX, 0, 7], [laneX, 0, -21]];
        return (
          <ProceduralNPC
            key={`w-${i}`}
            lane={lane}
            speed={0.68}
            seed={2630 + i}
            isBlank={i % 3 !== 0}
            time={time}
          />
        );
      })}

      {/* 6 stationary browsers reading by the shelves */}
      {[
        [-2.55, -2.4, -Math.PI / 2],
        [-2.5, -6.8, -Math.PI / 2],
        [-2.6, -11.0, -Math.PI / 2],
        [2.55, -3.6, Math.PI / 2],
        [2.5, -8.2, Math.PI / 2],
        [2.6, -12.4, Math.PI / 2],
      ].map(([x, z, r], i) => (
        <ProceduralNPC key={`s-${i}`} pos={[x, 0, z]} rotY={r} seed={2645 + i} mode="stand" isBlank={i % 2 === 1} time={time + i * 0.4} />
      ))}
    </group>
  );
};

/** Clockmaker's / Perfectionist's Calibration Bench: endless checklists, calipers, row of 8 identical pencils */
export const ClockmakerPencilPrepBenchSet: React.FC<{ time: number }> = ({ time }) => {
  const checklistTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 640;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#E8DFCB";
      ctx.fillRect(0, 0, 512, 640);
      ctx.fillStyle = "#2A2520";
      ctx.font = "bold 32px 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("KẾ HOẠCH CHUẨN BỊ", 38, 62);
      ctx.font = "24px 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif";
      const items = [
        "✓ Mua sổ giấy định lượng cao",
        "✓ Phân loại 12 cây bút chì",
        "✓ Đọc 7 cuốn sách phương pháp",
        "✓ Xem 24 video chia sẻ kinh nghiệm",
        "✓ Dọn lại mặt bàn thẳng góc",
        "□ Viết dòng đầu tiên...",
      ];
      items.forEach((line, idx) => {
        ctx.fillStyle = idx === 5 ? "#9E3E34" : "#3A3630";
        ctx.fillText(line, 38, 138 + idx * 74);
      });
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => checklistTex.dispose(), [checklistTex]);

  return (
    <group>
      <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#352D27" />
      <Box size={[9, 4.6, 0.2]} pos={[0, 2.2, -2.2]} color="#434A58" />
      <RoomTrim w={8.8} d={7.8} h={4.3} backZ={-2.2} color="#28231E" />
      <StuffedBookshelf pos={[2.55, 0, -1.85]} />

      {/* Giant pinned preparation checklist on back wall */}
      <Box size={[1.38, 1.68, 0.04]} pos={[0.68, 2.15, -2.08]} color="#5C4838" />
      <mesh position={[0.68, 2.15, -2.04]} layers={LAYER_FX}>
        <planeGeometry args={[1.28, 1.58]} />
        <meshBasicMaterial map={checklistTex} />
      </mesh>

      {/* Tool shelf on left wall with brass protractor & rulers */}
      <Box size={[1.6, 0.06, 0.28]} pos={[-1.45, 2.15, -1.96]} color="#5A4434" />
      {[-1.95, -1.6, -1.25, -0.95].map((x, i) => (
        <Box key={i} size={[0.18, 0.24 + (i % 2) * 0.08, 0.16]} pos={[x, 2.30, -1.96]} color={[GOUACHE.slateBlue, GOUACHE.mutedOchre, GOUACHE.fadedBrick, GOUACHE.dustySage][i]} />
      ))}

      {/* Precision workbench (compact d=0.68 at z=-0.74 -> minZ=-1.08; hero at z=-1.24 = 16cm clear!) + 4 corner legs */}
      <Box size={[2.45, 0.08, 0.68]} pos={[0, 0.75, -0.74]} color="#624A38" />
      {[[-1.12, -1.02], [1.12, -1.02], [-1.12, -0.46], [1.12, -0.46]].map(([lx, lz], i) => (
        <Box key={i} size={[0.08, 0.75, 0.08]} pos={[lx, 0.375, lz]} color="#382A20" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <Cyl key={i} r={0.009} r2={0.009} h={0.26} pos={[-0.45 + i * 0.075, 0.80, -0.66]} rot={[Math.PI / 2, 0, 0]} color="#D6A64C" />
      ))}
      {/* Crank pencil sharpener + pile of shavings */}
      <Box size={[0.16, 0.20, 0.14]} pos={[0.42, 0.89, -0.68]} color="#4A5666" />
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[0.42 + Math.cos(i * 1.7) * 0.16, 0.80, -0.68 + Math.sin(i * 1.7) * 0.12]} rotation={[0, i, 0]}>
          <torusGeometry args={[0.025, 0.006, 4, 7, Math.PI * 1.2]} />
          <meshStandardMaterial color="#D8B67C" />
        </mesh>
      ))}
      <DrinkMugProp pos={[0.88, 0.79, -0.80]} seed={2652} time={time} />

      {/* Desk lamp far left so hero face stays crisp */}
      <Cyl r={0.11} r2={0.13} h={0.04} pos={[-1.02, 0.81, -0.88]} color="#3A3E46" />
      <Cyl r={0.016} r2={0.016} h={0.54} pos={[-0.98, 1.08, -0.88]} rot={[0, 0, -0.22]} color="#8C744A" />
      <pointLight position={[-0.82, 1.34, -0.68]} color="#FFD89A" intensity={1.45} distance={3.8} decay={2} />

      {/* Stool behind bench at z=-1.26, y=0.45 for grounded seated hero at z=-1.24 */}
      <Cyl r={0.22} r2={0.22} h={0.06} pos={[-0.18, 0.45, -1.26]} color="#543E2E" />
      <Cyl r={0.04} r2={0.05} h={0.45} pos={[-0.18, 0.225, -1.26]} color="#2E2622" />
    </group>
  );
};

/** Fine Art Museum Gallery Hall (CROWD #3 — 3 monumental gold-framed gouache landscapes, velvet ropes, 14 visitors) */
export const MuseumMasterpieceGallerySet: React.FC<{ time: number }> = ({ time }) => {
  const artTex = useMemo(() => {
    const make = (seed: number) => {
      const c = document.createElement("canvas");
      c.width = 640;
      c.height = 440;
      const ctx = c.getContext("2d");
      if (ctx) {
        const g = ctx.createLinearGradient(0, 0, 0, 440);
        g.addColorStop(0, seed === 1 ? "#D8BA88" : "#8EA4B4");
        g.addColorStop(0.58, seed === 1 ? "#947E6E" : "#5E7282");
        g.addColorStop(1, "#2E363E");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 640, 440);
        // Layered misty mountain silhouettes
        ctx.fillStyle = "rgba(56, 66, 78, 0.65)";
        ctx.beginPath();
        ctx.moveTo(0, 310);
        ctx.quadraticCurveTo(180, 140, 360, 260);
        ctx.quadraticCurveTo(510, 160, 640, 270);
        ctx.lineTo(640, 440);
        ctx.lineTo(0, 440);
        ctx.fill();
        // Glowing sun disc
        ctx.fillStyle = "rgba(255, 234, 186, 0.85)";
        ctx.beginPath();
        ctx.arc(seed === 1 ? 330 : 210, 145, 42, 0, Math.PI * 2);
        ctx.fill();
        // Delicate ink boat / pine branch
        ctx.strokeStyle = "#1A1B1E";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(260, 365);
        ctx.quadraticCurveTo(320, 382, 380, 362);
        ctx.stroke();
      }
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
      return t;
    };
    return [make(0), make(1), make(2)];
  }, []);
  useEffect(() => () => artTex.forEach((t) => t.dispose()), [artTex]);

  return (
    <group>
      {/* Herringbone gallery floor + deep olive-slate museum wall */}
      <Box size={[28, 0.2, 16]} pos={[0, -0.1, -1]} color="#483A2E" />
      <Box size={[28, 6.8, 0.28]} pos={[0, 3.3, -4.2]} color="#384042" />
      <RoomTrim w={27.6} d={15.6} h={6.4} backZ={-4.2} color="#24282A" />

      {/* 3 Monumental Gold-Framed Masterpieces + Track Spotlights */}
      {[-5.2, 0, 5.2].map((x, i) => (
        <group key={i} position={[x, 2.75, -3.98]}>
          <Box size={[i === 1 ? 3.55 : 2.85, i === 1 ? 2.45 : 2.05, 0.12]} pos={[0, 0, 0]} color="#9E7E46" />
          <Box size={[i === 1 ? 3.25 : 2.58, i === 1 ? 2.15 : 1.78, 0.14]} pos={[0, 0, 0.01]} color="#EAE2CE" />
          <mesh position={[0, 0, 0.09]} layers={LAYER_FX}>
            <planeGeometry args={[i === 1 ? 2.98 : 2.34, i === 1 ? 1.92 : 1.56]} />
            <meshBasicMaterial map={artTex[i]} toneMapped={false} />
          </mesh>
          {/* Museum wall placard */}
          <Box size={[0.32, 0.18, 0.02]} pos={[i === 1 ? 2.05 : 1.65, -0.75, 0]} color="#DFD8C6" />
          {/* Spotlight cone */}
          <mesh position={[0, 1.55, 0.6]} layers={LAYER_FX}>
            <coneGeometry args={[1.65, 3.6, 18, 1, true]} />
            <meshBasicMaterial color="#FFE2AA" transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 4.6, -2.2]} color="#FFE0AA" intensity={3.0} distance={9} decay={1.6} />

      {/* Brass stanchions + crimson velvet barrier cord along gallery wall */}
      {[-6.8, -4.4, -2.0, 2.0, 4.4, 6.8].map((x, i) => (
        <group key={i} position={[x, 0, -2.65]}>
          <Cyl r={0.14} r2={0.16} h={0.04} pos={[0, 0.02, 0]} color="#8C7040" />
          <Cyl r={0.022} r2={0.022} h={0.88} pos={[0, 0.45, 0]} color="#9E804A" />
        </group>
      ))}
      <Box size={[13.6, 0.035, 0.035]} pos={[0, 0.78, -2.65]} color="#6E2E2C" />

      {/* Leather gallery bench in foreground-left */}
      <Box size={[2.2, 0.44, 0.68]} pos={[-4.2, 0.22, 1.4]} color="#3E322C" />

      {/* 10 visitors strolling smoothly across 30m gallery lanes (off-screen wraparound, exact stride!) */}
      {Array.from({ length: 10 }).map((_, i) => {
        const right = i % 2 === 0;
        const z = i < 6 ? -1.45 - (i % 3) * 0.25 : 2.55 + (i % 2) * 0.35;
        const lane: [[number, number, number], [number, number, number]] = right
          ? [[-15, 0, z], [15, 0, z]]
          : [[15, 0, z], [-15, 0, z]];
        return (
          <ProceduralNPC
            key={`mw-${i}`}
            lane={lane}
            speed={0.62}
            seed={2660 + i}
            isBlank={i % 3 !== 1}
            time={time}
          />
        );
      })}
      {/* 4 quiet patrons admiring side paintings */}
      {[
        [-5.4, -2.05, Math.PI],
        [-4.8, -2.15, Math.PI],
        [4.9, -2.05, Math.PI],
        [5.6, -2.18, Math.PI],
      ].map(([x, z, r], i) => (
        <ProceduralNPC key={`ms-${i}`} pos={[x, 0, z]} rotY={r} seed={2675 + i} mode="stand" isBlank={i % 2 === 0} time={time + i * 0.5} />
      ))}
    </group>
  );
};
