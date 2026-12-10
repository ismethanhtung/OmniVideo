// Reusable Rich Architectural & Lived-In Prop Kit (Engine v2.5)
// Eliminates empty/simplistic "minimalist toy block" rooms & plastic sphere trees by providing:
//  - PainterlyTree (5.mp4 layered watercolor/gouache overlapping brush canopy + slender Y-branches)
//  - UrbanApartmentFacade (5.mp4 hand-sketched iron grilles, AC units, laundry, rolling shutters)
//  - OverheadWires, ChainLinkFence, SpeechRibbon3D
//  - Seeded interiors: RoomTrim, DetailedCityWindow, StuffedBookshelf, DeskClutterPack, ProceduralNPC
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../kit";
import { LAYER_FX, V3 } from "../Stage";
import { OrganicStickman3D } from "./OrganicStickman3D";
import { FACES, type HairStyle } from "./faceRig";
import { POSES, walkPose, crowdLaneState, type RigPose } from "./poseRig";

/** Deterministic 0..1 hash from a seed so procedural assets stay 100% stable across Remotion frames */
const prand = (seed: number, ch = 0) => {
  const x = Math.sin(seed * 127.1 + ch * 311.7 + 19.3) * 43758.5453;
  return x - Math.floor(x);
};
const pick = <T,>(arr: readonly T[], seed: number, ch = 0): T => arr[Math.floor(prand(seed, ch) * arr.length) % arr.length];

/** Room baseboards + upper crown molding trim for architectural realism */
export const RoomTrim: React.FC<{ w: number; d: number; h: number; backZ: number; leftX?: number; color?: string }> = ({
  w, d, h, backZ, leftX, color = "#6C5B4E",
}) => (
  <group>
    <Box size={[w, 0.12, 0.05]} pos={[0, 0.06, backZ + 0.13]} color={color} shadow={false} />
    <Box size={[w, 0.09, 0.06]} pos={[0, h - 0.15, backZ + 0.13]} color={color} shadow={false} />
    {leftX !== undefined ? (
      <>
        <Box size={[0.05, 0.12, d]} pos={[leftX + 0.13, 0.06, 0]} color={color} shadow={false} />
        <Box size={[0.06, 0.09, d]} pos={[leftX + 0.13, h - 0.15, 0]} color={color} shadow={false} />
      </>
    ) : null}
  </group>
);

/** Detailed framed window with pleated curtains, curtain rod, sill, and multi-depth city skyline (LAYER_FX) */
export const DetailedCityWindow: React.FC<{
  pos: V3;
  w?: number;
  h?: number;
  skyColor?: string;
  curtainColor?: string;
  frameColor?: string;
  isNight?: boolean;
  sunMoonX?: number;
  sunMoonY?: number;
}> = ({
  pos, w = 2.8, h = 2.15, skyColor = "#5A7EBD", curtainColor = "#6A738D",
  frameColor = "#C6CCD6", isNight = true, sunMoonX = -0.75, sunMoonY = 0.62,
}) => {
  const towers = [
    { x: -1.05, tw: 0.42, th: 1.15, c: isNight ? "#3B4F72" : "#8FA2BC" },
    { x: -0.62, tw: 0.50, th: 1.55, c: isNight ? "#2F4162" : "#7E93B0" },
    { x: -0.05, tw: 0.56, th: 1.78, c: isNight ? "#293A58" : "#768AA6" },
    { x: 0.52, tw: 0.48, th: 1.38, c: isNight ? "#364A6C" : "#889BB6" },
    { x: 1.02, tw: 0.44, th: 1.08, c: isNight ? "#3D5275" : "#94A6BE" },
  ];
  return (
    <group position={pos}>
      {/* Sky backdrop + sun/moon + soft horizon haze (LAYER_FX) */}
      <mesh layers={LAYER_FX}><planeGeometry args={[w, h]} /><meshBasicMaterial color={skyColor} /></mesh>
      <mesh position={[0, -h * 0.25, 0.004]} layers={LAYER_FX}>
        <planeGeometry args={[w, h * 0.5]} />
        <meshBasicMaterial color={isNight ? "#7A9AD2" : "#FFE6BA"} transparent opacity={0.28} />
      </mesh>
      <mesh position={[sunMoonX, sunMoonY, 0.006]} layers={LAYER_FX}>
        <circleGeometry args={[0.18, 18]} /><meshBasicMaterial color={isNight ? "#EFF4FF" : "#FFF6CC"} />
      </mesh>
      {/* Multi-depth skyline towers + warm lit office windows + red aviation beacon */}
      {towers.map((t, i) => (
        <group key={i} position={[t.x * (w / 2.8), -h / 2 + (t.th * (h / 2.15)) / 2, 0.01 + i * 0.001]}>
          <mesh layers={LAYER_FX}><planeGeometry args={[t.tw, t.th * (h / 2.15)]} /><meshBasicMaterial color={t.c} /></mesh>
          {isNight ? (
            <>
              <mesh position={[-0.08, 0.16, 0.004]} layers={LAYER_FX}><planeGeometry args={[0.09, 0.12]} /><meshBasicMaterial color="#FFE286" /></mesh>
              <mesh position={[0.09, -0.08, 0.004]} layers={LAYER_FX}><planeGeometry args={[0.09, 0.12]} /><meshBasicMaterial color="#F8CC6C" /></mesh>
              {i === 2 ? (
                <mesh position={[0, (t.th * (h / 2.15)) / 2 + 0.05, 0.004]} layers={LAYER_FX}>
                  <circleGeometry args={[0.03, 8]} /><meshBasicMaterial color="#F05A4A" />
                </mesh>
              ) : null}
            </>
          ) : null}
        </group>
      ))}
      {/* Window outer frame, mullion bars & deep wooden sill */}
      <Box size={[w + 0.18, 0.10, 0.14]} pos={[0, h / 2 + 0.04, 0.05]} color={frameColor} />
      <Box size={[w + 0.26, 0.10, 0.24]} pos={[0, -h / 2 - 0.04, 0.10]} color="#B69F8A" />
      <Box size={[0.10, h + 0.10, 0.14]} pos={[-w / 2 - 0.04, 0, 0.05]} color={frameColor} />
      <Box size={[0.10, h + 0.10, 0.14]} pos={[w / 2 + 0.04, 0, 0.05]} color={frameColor} />
      <Box size={[0.07, h, 0.10]} pos={[-w * 0.08, 0, 0.05]} color={frameColor} />
      <Box size={[w, 0.06, 0.10]} pos={[0, -h * 0.08, 0.05]} color={frameColor} />
      {/* Curtain rod + finials + multi-pleat draped curtains on both sides */}
      <Cyl r={0.022} h={w + 1.4} pos={[0, h / 2 + 0.24, 0.16]} rot={[0, 0, Math.PI / 2]} color="#3A3532" />
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * (w / 2 + 0.28), -0.18, 0.16]}>
          {[0, 1, 2, 3].map((f) => (
            <Box key={f} size={[0.16, h + 0.85, 0.10 + (f % 2) * 0.04]}
              pos={[(f - 1.5) * 0.14, 0, (f % 2) * 0.03]}
              color={f % 2 === 0 ? curtainColor : "#5A627A"} />
          ))}
        </group>
      ))}
    </group>
  );
};

/** Tall wooden bookshelf densely packed with 28+ varied & leaning books, plant & decor box */
export const StuffedBookshelf: React.FC<{ pos: V3; rotY?: number; w?: number; h?: number }> = ({
  pos, rotY = 0, w = 1.15, h = 2.05,
}) => {
  const palette = ["#4E7498", "#C8624C", "#5E8C6A", "#D8A852", "#7E6A96", "#B65A6E", "#4F888E", "#D27E4A", "#EAE2D0"];
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[w, h, 0.38]} pos={[0, h / 2, -0.02]} color="#5C4534" />
      <Box size={[w - 0.10, h - 0.12, 0.34]} pos={[0, h / 2, 0.01]} color="#423124" />
      {/* 4 shelves packed tightly with varied books & leaning titles */}
      {[0.18, 0.62, 1.06, 1.50].map((sy, row) => (
        <group key={row}>
          <Box size={[w - 0.06, 0.045, 0.36]} pos={[0, sy, 0.02]} color="#6E533E" />
          {Array.from({ length: 8 }).map((_, i) => {
            const idx = row * 8 + i;
            const bh = 0.24 + ((idx * 17) % 5) * 0.03;
            const bw = 0.075 + ((idx * 7) % 3) * 0.018;
            const lean = i === 7 && row % 2 === 0 ? -0.24 : 0;
            return (
              <Box key={i} size={[bw, bh, 0.26]}
                pos={[-w / 2 + 0.14 + i * ((w - 0.26) / 7.5), sy + bh / 2 + 0.02, 0.05]}
                rot={[0, 0, lean]}
                color={palette[idx % palette.length]} />
            );
          })}
        </group>
      ))}
      {/* Top decor: small potted succulent + stacked storage box */}
      <Cyl r={0.09} r2={0.11} h={0.14} pos={[-0.28, h + 0.07, 0.02]} color="#C27452" />
      <mesh position={[-0.28, h + 0.20, 0.02]}><sphereGeometry args={[0.13, 10, 8]} /><meshStandardMaterial color="#5E8A5C" roughness={0.95} /></mesh>
      <Box size={[0.36, 0.22, 0.28]} pos={[0.24, h + 0.11, 0.02]} color="#C8B496" />
    </group>
  );
};

/** Wall-mounted air conditioner unit with horizontal vent louvers & tiny green LED */
export const WallACUnit: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[1.15, 0.34, 0.26]} pos={[0, 0, 0]} color="#ECEAE4" />
    <Box size={[1.02, 0.07, 0.04]} pos={[0, -0.09, 0.13]} color="#686E78" />
    <mesh position={[0.42, 0.04, 0.135]} layers={LAYER_FX}><circleGeometry args={[0.018, 8]} /><meshBasicMaterial color="#6CE08A" /></mesh>
  </group>
);

/** Corkboard / Wall Art Cluster with framed prints & colorful sticky notes (all flat art on LAYER_FX!) */
export const WallPosterCluster: React.FC<{ pos: V3; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    {/* Corkboard backing */}
    <Box size={[1.18, 0.82, 0.04]} pos={[0, 0, 0]} color="#8C6B4A" />
    <mesh position={[0, 0, 0.024]} layers={LAYER_FX}><planeGeometry args={[1.08, 0.72]} /><meshBasicMaterial color="#C69D6E" /></mesh>
    {/* 6 colorful sticky notes + 2 mini Polaroids pinned cleanly on LAYER_FX */}
    {[
      { x: -0.34, y: 0.16, w: 0.18, h: 0.18, c: "#F8E078", r: 0.06 },
      { x: -0.10, y: 0.14, w: 0.20, h: 0.24, c: "#F8F6F0", r: -0.08 },
      { x: 0.20, y: 0.15, w: 0.17, h: 0.17, c: "#F4A498", r: 0.05 },
      { x: -0.30, y: -0.14, w: 0.18, h: 0.16, c: "#A4D4E8", r: -0.05 },
      { x: 0.04, y: -0.16, w: 0.22, h: 0.24, c: "#F8F6F0", r: 0.07 },
      { x: 0.34, y: -0.10, w: 0.16, h: 0.16, c: "#B6DEB2", r: -0.06 },
    ].map((n, i) => (
      <mesh key={i} position={[n.x, n.y, 0.028 + i * 0.001]} rotation={[0, 0, n.r]} layers={LAYER_FX}>
        <planeGeometry args={[n.w, n.h]} /><meshBasicMaterial color={n.c} />
      </mesh>
    ))}
  </group>
);

/** Lived-in Desk Clutter Pack: open notebook, pen cup, steaming mug, stacked books, smartphone charger */
export const DeskClutterPack: React.FC<{ pos: V3; time?: number }> = ({ pos, time = 0 }) => (
  <group position={pos}>
    {/* Open spiral notebook */}
    <Box size={[0.38, 0.02, 0.28]} pos={[-0.22, 0.01, 0.06]} rot={[0, 0.08, 0]} color="#F5F0E4" />
    {/* Pen holder cup + 3 colored pencils */}
    <Cyl r={0.045} r2={0.05} h={0.12} pos={[0.38, 0.06, -0.14]} color="#5A7898" />
    <Cyl r={0.008} h={0.18} pos={[0.37, 0.11, -0.14]} rot={[0.1, 0, 0.18]} color="#D85B46" />
    <Cyl r={0.008} h={0.17} pos={[0.40, 0.10, -0.13]} rot={[-0.1, 0, -0.14]} color="#E6B84C" />
    {/* Coffee mug + gentle steam */}
    <Cyl r={0.055} r2={0.06} h={0.12} pos={[0.24, 0.06, 0.12]} color="#EAE4D8" />
    {[0, 1].map((k) => {
      const p = (time * 0.45 + k * 0.5) % 1;
      return (
        <mesh key={k} position={[0.24 + Math.sin(p * 4) * 0.03, 0.16 + p * 0.28, 0.12]} layers={LAYER_FX}>
          <sphereGeometry args={[0.025 + p * 0.025, 8, 8]} />
          <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.28} />
        </mesh>
      );
    })}
    {/* Stack of 2 reference books on left corner */}
    <Box size={[0.26, 0.055, 0.34]} pos={[-0.78, 0.028, -0.08]} rot={[0, -0.12, 0]} color="#4E7498" />
    <Box size={[0.24, 0.05, 0.30]} pos={[-0.76, 0.08, -0.06]} rot={[0, 0.08, 0]} color="#C86A54" />
  </group>
);

/** Multi-cluster lush indoor potted plant (looks organic, never a single sphere on a pot) */
export const LushPottedPlant: React.FC<{ pos: V3; scale?: number; time?: number }> = ({ pos, scale = 1, time = 0 }) => {
  const sw = Math.sin(time * 1.6 + pos[0]) * 0.04;
  return (
    <group position={pos} scale={[scale, scale, scale]}>
      <Cyl r={0.16} r2={0.21} h={0.38} pos={[0, 0.19, 0]} color="#C27452" />
      <Cyl r={0.18} r2={0.18} h={0.04} pos={[0, 0.37, 0]} color="#523E30" />
      <group position={[0, 0.40, 0]} rotation={[0, 0, sw]}>
        <Cyl r={0.025} h={0.55} pos={[0, 0.26, 0]} color="#4A5D3E" />
        <mesh position={[0, 0.55, 0]} castShadow><sphereGeometry args={[0.26, 12, 10]} /><meshStandardMaterial color="#588256" roughness={0.95} /></mesh>
        <mesh position={[-0.22, 0.42, 0.10]} castShadow><sphereGeometry args={[0.19, 10, 8]} /><meshStandardMaterial color="#679462" roughness={0.95} /></mesh>
        <mesh position={[0.22, 0.44, -0.08]} castShadow><sphereGeometry args={[0.20, 10, 8]} /><meshStandardMaterial color="#4D744C" roughness={0.95} /></mesh>
        <mesh position={[0.04, 0.36, 0.20]} castShadow><sphereGeometry args={[0.16, 10, 8]} /><meshStandardMaterial color="#6D9C66" roughness={0.95} /></mesh>
      </group>
    </group>
  );
};

// ===========================================================================
// SEEDED PROCEDURAL ASSET LIBRARY (Engine v2.3 — ZERO identical copy-paste!)
// Pass a unique `seed` to generate distinct trees, NPCs, beds, cabinets, mugs!
// ===========================================================================

/**
 * Procedural 3D Tree with seeded trunk lean, height, multi-cluster canopy & foliage palette.
 * 10 trees with seeds 1..10 will ALL look organically unique (never copy-pasted!).
 */
export const ProceduralTree: React.FC<{
  pos: V3;
  seed: number;
  variant?: "auto" | "oak" | "autumn" | "pine" | "birch";
  scale?: number;
  time?: number;
}> = ({ pos, seed, variant = "auto", scale = 1, time = 0 }) => {
  const kind = variant === "auto" ? pick(["oak", "autumn", "pine", "oak", "birch"] as const, seed, 1) : variant;
  const trunkH = 1.65 + prand(seed, 2) * 1.05;
  const trunkR = 0.11 + prand(seed, 3) * 0.06;
  const leanX = (prand(seed, 4) - 0.5) * 0.14;
  const leanZ = (prand(seed, 5) - 0.5) * 0.10;
  const sway = Math.sin(time * (1.2 + prand(seed, 6) * 0.6) + seed * 1.9) * 0.032;

  const palettes = {
    oak: ["#4E6F49", "#5C7F54", "#6B8E5E", "#466442"],
    autumn: ["#C27E42", "#D49552", "#B56A3A", "#C88B4A"],
    pine: ["#3C5C48", "#486B54", "#355240"],
    birch: ["#7B995C", "#8EA866", "#A4B26C"],
  };
  const cols = palettes[kind];
  const trunkCol = kind === "birch" ? "#D6CFC2" : "#6B503B";

  return (
    <group position={pos} scale={[scale, scale, scale]}>
      <Cyl r={trunkR * 1.2} r2={trunkR * 0.72} h={trunkH} pos={[leanX * 0.5, trunkH / 2, leanZ * 0.5]} rot={[leanZ, 0, -leanX]} color={trunkCol} />
      {kind === "pine" ? (
        <group position={[leanX, trunkH * 0.72, leanZ]} rotation={[0, prand(seed, 7) * 3, sway]}>
          {[0, 1, 2].map((tier) => {
            const r = (1.12 - tier * 0.28) * (0.9 + prand(seed, 10 + tier) * 0.25);
            const h = 1.05 - tier * 0.14;
            return (
              <mesh key={tier} position={[0, tier * 0.68, 0]} castShadow>
                <coneGeometry args={[r, h, 9]} />
                <meshStandardMaterial color={cols[tier % cols.length]} roughness={0.96} />
              </mesh>
            );
          })}
        </group>
      ) : (
        <group position={[leanX, trunkH + 0.18, leanZ]} rotation={[0, prand(seed, 8) * Math.PI * 2, sway]}>
          {/* 4-5 organically offset foliage lobes driven by seed */}
          {Array.from({ length: 4 + (seed % 2) }).map((_, i) => {
            const ang = (i / 4) * Math.PI * 2 + prand(seed, 20 + i) * 0.9;
            const dist = i === 0 ? 0 : 0.45 + prand(seed, 30 + i) * 0.42;
            const rad = (i === 0 ? 0.92 : 0.56) + prand(seed, 40 + i) * 0.26;
            const dy = i === 0 ? 0.22 : -0.18 + prand(seed, 50 + i) * 0.45;
            return (
              <mesh key={i} position={[Math.cos(ang) * dist, dy, Math.sin(ang) * dist]} castShadow>
                <sphereGeometry args={[rad, 12, 10]} />
                <meshStandardMaterial color={cols[i % cols.length]} roughness={0.96} />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
};

/**
 * Procedural Background NPC with seeded height, hair, glasses, head tone, pose & stride phase.
 * Use `isBlank` for matte grey faceless crowds (4.mp4 @85s) or `isBlank={false}` for lively street/park extras!
 */
export const ProceduralNPC: React.FC<{
  pos?: V3;
  rotY?: number;
  seed: number;
  mode?: "walk" | "sit" | "stand";
  /** Optional continuous lane endpoints [laneStart, laneEnd] — locks stride & rotY to exact ground speed! */
  lane?: [V3, V3];
  speed?: number;
  poseOverride?: RigPose;
  isBlank?: boolean;
  time?: number;
}> = ({ pos = [0, 0, 0], rotY = 0, seed, mode = "stand", lane, speed = 0.72, poseOverride, isBlank = false, time = 0 }) => {
  const scale = 0.90 + prand(seed, 1) * 0.16;
  const hair: HairStyle = pick(["none", "stubble", "tuft", "none"] as const, seed, 2);
  const hasGlasses = prand(seed, 3) > 0.68;
  const headColor = isBlank
    ? pick(["#9499A2", "#9BA0A8", "#8D929C"] as const, seed, 4)
    : pick(["#EFE8DC", "#E8DFD2", "#F2ECE0", "#E4DDD0"] as const, seed, 4);
  const face = pick([FACES.calm, FACES.deadpan, FACES.warmSmile, FACES.peaceful] as const, seed, 5);
  const phase = prand(seed, 6);

  const laneLoc = lane ? crowdLaneState(lane[0], lane[1], speed * (0.88 + prand(seed, 7) * 0.26), time, seed, scale) : null;
  const finalPos = laneLoc ? laneLoc.pos : pos;
  const finalRotY = laneLoc ? laneLoc.rotY : rotY;
  const pose = poseOverride
    ? poseOverride
    : laneLoc
      ? laneLoc.pose
      : mode === "walk"
        ? walkPose(time * (1.1 + prand(seed, 7) * 0.35) + phase)
        : mode === "sit"
          ? (prand(seed, 8) > 0.5 ? POSES.sitHoldPhone : POSES.sitBench)
          : POSES.idle;

  return (
    <OrganicStickman3D
      pos={finalPos}
      rotY={finalRotY}
      scale={scale}
      isBlank={isBlank}
      hair={isBlank ? "none" : hair}
      hasGlasses={isBlank ? false : hasGlasses}
      headColor={headColor}
      face={face}
      pose={pose}
      time={time + phase}
    />
  );
};

/** Seeded Lived-In Bed with varied duvet, folded throw blanket, 2 pillows, headboard fairy lights & slippers */
export const LivedInBed: React.FC<{ pos: V3; rotY?: number; seed?: number }> = ({ pos, rotY = 0, seed = 1 }) => {
  const duvet = pick(["#53688A", "#5C786E", "#7A6478", "#687A8E"] as const, seed, 1);
  const throwCol = pick(["#C0966C", "#B86E5C", "#8CA078", "#D4B684"] as const, seed, 2);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[2.65, 0.42, 1.62]} pos={[0, 0.21, 0]} color="#6E5848" />
      <Box size={[2.52, 0.24, 1.50]} pos={[0, 0.52, 0]} color={duvet} />
      <Box size={[0.82, 0.27, 1.56]} pos={[0.84, 0.53, 0]} color={throwCol} />
      <Box size={[0.68, 0.22, 0.96]} pos={[-0.86, 0.68, -0.05]} rot={[0, 0, 0.10]} color="#F4F1EA" />
      <Box size={[0.50, 0.18, 0.56]} pos={[-0.96, 0.72, -0.46]} rot={[0.15, 0.2, 0.25]} color="#DCE3EE" />
      <Box size={[0.14, 1.22, 1.64]} pos={[-1.34, 0.64, 0]} color="#624D3E" />
      {/* Bedside slippers */}
      <Box size={[0.14, 0.06, 0.26]} pos={[-0.35, 0.04, 1.05]} rot={[0, 0.18, 0]} color={throwCol} />
      <Box size={[0.14, 0.06, 0.26]} pos={[-0.15, 0.04, 1.10]} rot={[0, -0.10, 0]} color={throwCol} />
    </group>
  );
};

/** Tall wooden wardrobe closet with split doors, brass handles & top storage boxes */
export const WardrobeCabinet: React.FC<{ pos: V3; rotY?: number; seed?: number }> = ({ pos, rotY = 0, seed = 1 }) => {
  const wood = pick(["#745A46", "#6A5342", "#826650"] as const, seed, 1);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[1.32, 2.22, 0.64]} pos={[0, 1.11, 0]} color={wood} />
      <Box size={[0.60, 2.08, 0.04]} pos={[-0.32, 1.11, 0.32]} color="#624B3A" />
      <Box size={[0.60, 2.08, 0.04]} pos={[0.32, 1.11, 0.32]} color="#624B3A" />
      <Cyl r={0.015} h={0.22} pos={[-0.06, 1.15, 0.36]} color="#DFC27E" />
      <Cyl r={0.015} h={0.22} pos={[0.06, 1.15, 0.36]} color="#DFC27E" />
      {/* Cardboard & fabric storage boxes on top */}
      <Box size={[0.48, 0.28, 0.42]} pos={[-0.32, 2.36, 0]} color="#C8B294" />
      <Box size={[0.42, 0.22, 0.38]} pos={[0.28, 2.33, 0.04]} rot={[0, 0.12, 0]} color="#6E849C" />
    </group>
  );
};

/** Complete seeded Drink Mug / Coffee Cup with optional animated rising steam */
export const DrinkMugProp: React.FC<{ pos: V3; seed?: number; steam?: boolean; time?: number }> = ({
  pos, seed = 1, steam = true, time = 0,
}) => {
  const col = pick(["#EAE4D8", "#C86B54", "#6B8CA8", "#749678", "#E6C67A"] as const, seed, 1);
  return (
    <group position={pos}>
      <Cyl r={0.055} r2={0.062} h={0.13} pos={[0, 0.065, 0]} color={col} />
      {steam ? [0, 1].map((k) => {
        const p = (time * 0.45 + k * 0.5 + seed * 0.13) % 1;
        return (
          <mesh key={k} position={[Math.sin(p * 4 + seed) * 0.03, 0.16 + p * 0.32, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.025 + p * 0.028, 8, 8]} />
            <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.30} />
          </mesh>
        );
      }) : null}
    </group>
  );
};

/** Seeded Park Bench (wood or painted forest green slats with iron legs) */
export const ParkBenchProp: React.FC<{ pos: V3; rotY?: number; seed?: number }> = ({ pos, rotY = 0, seed = 1 }) => {
  const col = pick(["#4B6E57", "#7D5E46", "#587262", "#8C6B4E"] as const, seed, 1);
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <Box size={[1.72, 0.07, 0.48]} pos={[0, 0.46, 0]} color={col} />
      <Box size={[1.72, 0.38, 0.06]} pos={[0, 0.72, -0.22]} rot={[-0.14, 0, 0]} color={col} />
      <Box size={[0.08, 0.46, 0.42]} pos={[-0.72, 0.23, 0]} color="#2D3238" />
      <Box size={[0.08, 0.46, 0.42]} pos={[0.72, 0.23, 0]} color="#2D3238" />
    </group>
  );
};

/** Classic Streetlamp with soft warm bulb halo & natural pointLight pool (zero hard paper-triangle sky cones!) */
export const StreetLampProp: React.FC<{ pos: V3; rotY?: number; height?: number; lit?: boolean }> = ({
  pos, rotY = 0, height = 4.4, lit = true,
}) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Cyl r={0.06} r2={0.044} h={height} pos={[0, height / 2, 0]} color="#2E3642" />
    <Box size={[0.82, 0.08, 0.10]} pos={[0.36, height - 0.06, 0]} color="#2E3642" />
    <Cyl r={0.22} r2={0.12} h={0.08} pos={[0.72, height - 0.10, 0]} color="#38414F" />
    <mesh position={[0.72, height - 0.17, 0]} layers={LAYER_FX}>
      <sphereGeometry args={[0.14, 14, 12]} /><meshBasicMaterial color={lit ? "#FFF0C4" : "#6C7480"} />
    </mesh>
    {lit ? (
      <>
        <pointLight position={[0.72, height - 0.45, 0.3]} color="#FFC87A" intensity={7.2} distance={10.5} decay={1.6} />
        <mesh position={[0.72, height - 0.20, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.42, 16, 12]} />
          <meshBasicMaterial color="#FFE2A8" transparent opacity={0.14} depthWrite={false} />
        </mesh>
        <mesh position={[0.72, height - 0.24, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.86, 16, 12]} />
          <meshBasicMaterial color="#FFD694" transparent opacity={0.045} depthWrite={false} />
        </mesh>
      </>
    ) : null}
  </group>
);

// =============================================================================================
// ENGINE v2.5 MASTERPIECE ASSETS (Measured directly from public/video/5.mp4!)
// =============================================================================================

type TreeMood = "dusk" | "night" | "sunny" | "autumn" | "rainy";

function paintWatercolorTreeCanvas(seed: number, mood: TreeMood): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  ctx.clearRect(0, 0, 512, 512);

  const palettes: Record<TreeMood, { shadow: string; mid: string; lit: string; mist: string; ink: string }> = {
    dusk:   { shadow: "#2D3428", mid: "#5D6644", lit: "#C4A86B", mist: "rgba(214,186,126,0.34)", ink: "rgba(20,18,16,0.78)" },
    night:  { shadow: "#192226", mid: "#36504A", lit: "#96A87E", mist: "rgba(182,196,154,0.28)", ink: "rgba(14,16,18,0.82)" },
    sunny:  { shadow: "#3B4F38", mid: "#6F8856", lit: "#C8CE82", mist: "rgba(232,226,162,0.34)", ink: "rgba(24,22,18,0.72)" },
    autumn: { shadow: "#543228", mid: "#9C613B", lit: "#DFB268", mist: "rgba(236,196,128,0.35)", ink: "rgba(28,20,16,0.74)" },
    rainy:  { shadow: "#1E2A30", mid: "#3B4F52", lit: "#6A7E7B", mist: "rgba(130,152,158,0.26)", ink: "rgba(16,20,24,0.78)" },
  };
  const pal = palettes[mood];

  // Generate 7–9 organic overlapping scalloped canopy cloud lobes (NEVER a geometric circle!)
  const lobes: Array<{ x: number; y: number; rx: number; ry: number; a: number }> = [];
  const count = 8 + Math.floor(prand(seed, 1) * 4);
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + prand(seed, 10 + i) * 0.45;
    const dist = 54 + prand(seed, 30 + i) * 62;
    lobes.push({
      x: 256 + Math.cos(ang) * dist * 1.15,
      y: 236 + Math.sin(ang) * dist * 0.85,
      rx: 62 + prand(seed, 50 + i) * 52,
      ry: 52 + prand(seed, 70 + i) * 44,
      a: (prand(seed, 90 + i) - 0.5) * 0.6,
    });
  }
  // Core center puff
  lobes.push({ x: 256, y: 224, rx: 112, ry: 92, a: 0 });

  // Layer 1: Soft atmospheric watercolor halo bleed (the dreamy blurred artistic edge from 5.mp4 @0:33!)
  ctx.save();
  ctx.filter = "blur(10px)";
  for (const lb of lobes) {
    ctx.beginPath();
    ctx.ellipse(lb.x, lb.y, lb.rx * 1.07, lb.ry * 1.07, lb.a, 0, Math.PI * 2);
    ctx.fillStyle = pal.mist;
    ctx.fill();
  }
  ctx.restore();

  // Layer 2: Deep shadow under-canopy wash
  for (const lb of lobes) {
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.ellipse(lb.x - 6, lb.y + 14, lb.rx * 0.96, lb.ry * 0.94, lb.a, 0, Math.PI * 2);
    ctx.fillStyle = pal.shadow;
    ctx.fill();
    ctx.restore();
  }

  // Layer 3: Midtone painterly gouache brush blobs
  for (let i = 0; i < lobes.length; i++) {
    const lb = lobes[i];
    ctx.save();
    ctx.globalAlpha = 0.68 + prand(seed, 120 + i) * 0.2;
    ctx.beginPath();
    ctx.ellipse(lb.x, lb.y, lb.rx * 0.92, lb.ry * 0.90, lb.a, 0, Math.PI * 2);
    ctx.fillStyle = pal.mid;
    ctx.fill();
    ctx.restore();
  }

  // Layer 4: Soft backlit golden/sage sunlit crown dapple (upper-left/top warmth!)
  ctx.save();
  ctx.filter = "blur(6px)";
  for (let i = 0; i < 6; i++) {
    const lb = lobes[i % lobes.length];
    ctx.globalAlpha = 0.52;
    ctx.beginPath();
    ctx.ellipse(lb.x + 12, lb.y - 26, lb.rx * 0.66, lb.ry * 0.54, lb.a, 0, Math.PI * 2);
    ctx.fillStyle = pal.lit;
    ctx.fill();
  }
  ctx.restore();

  // Layer 5: Loose overlapping hand-inked broken contour arcs (sketchy Grease-Pencil feel!)
  ctx.save();
  ctx.strokeStyle = pal.ink;
  ctx.lineCap = "round";
  for (let i = 0; i < lobes.length - 1; i++) {
    const lb = lobes[i];
    const a0 = Math.atan2(lb.y - 236, lb.x - 256) - 1.15;
    const a1 = a0 + 1.85 + prand(seed, 150 + i) * 0.75;
    // Double slightly-offset sketchy stroke
    for (let pass = 0; pass < 2; pass++) {
      ctx.lineWidth = pass === 0 ? 3.2 : 1.5;
      ctx.globalAlpha = pass === 0 ? 0.82 : 0.44;
      const off = pass * 4;
      ctx.beginPath();
      ctx.ellipse(lb.x + off, lb.y + off * 0.6, lb.rx * 0.96, lb.ry * 0.94, lb.a, a0, a1);
      ctx.stroke();
    }
  }
  // Subtle internal sketchy foliage hatch accents
  ctx.lineWidth = 1.8;
  ctx.globalAlpha = 0.34;
  for (let k = 0; k < 14; k++) {
    const hx = 155 + prand(seed, 200 + k) * 200;
    const hy = 155 + prand(seed, 230 + k) * 165;
    const hr = 18 + prand(seed, 260 + k) * 26;
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0.2, 2.2);
    ctx.stroke();
  }
  ctx.restore();

  return c;
}

/**
 * Artistic Painterly Watercolor/Grease-Pencil Tree (measured directly from 5.mp4 @0:33, @2:36, @3:57).
 * Uses layered translucent painted watercolor canopy cards + slender hand-inked Y-branch trunk (ZERO plastic spheres!).
 */
export const PainterlyTree: React.FC<{
  pos: V3;
  seed?: number;
  mood?: TreeMood;
  scale?: number;
  rotY?: number;
  time?: number;
}> = ({ pos, seed = 1, mood = "dusk", scale = 1, rotY = 0, time = 0 }) => {
  const tex = useMemo(() => {
    const c = paintWatercolorTreeCanvas(seed, mood);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [seed, mood]);
  useEffect(() => () => tex.dispose(), [tex]);

  const h = (2.45 + prand(seed, 2) * 0.95) * scale;
  const canopySize = (2.25 + prand(seed, 3) * 0.72) * scale;
  const lean = (prand(seed, 4) - 0.5) * 0.08;
  const sway = Math.sin(time * 1.15 + seed * 2.1) * 0.022;
  const trunkCol = mood === "night" ? "#262320" : "#3E3228";

  return (
    <group position={pos} rotation={[0, rotY, lean + sway]}>
      {/* Slender tapered trunk + Y-fork branches visible organically beneath/through the painted canopy */}
      <Cyl r={0.075 * scale} r2={0.045 * scale} h={h * 0.78} pos={[0, h * 0.39, 0]} color={trunkCol} />
      <Cyl r={0.036 * scale} r2={0.018 * scale} h={h * 0.42} pos={[-0.22 * scale, h * 0.80, 0.02]} rot={[0, 0, 0.46]} color={trunkCol} />
      <Cyl r={0.036 * scale} r2={0.018 * scale} h={h * 0.40} pos={[0.24 * scale, h * 0.78, -0.02]} rot={[0, 0, -0.48]} color={trunkCol} />
      <Cyl r={0.026 * scale} r2={0.014 * scale} h={h * 0.34} pos={[0.04 * scale, h * 0.88, 0.04]} rot={[0.14, 0, -0.12]} color={trunkCol} />
      {/* 3 depth-staggered painterly watercolor foliage planes on LAYER_FX (soft artistic overlap, zero sphere ink rings!) */}
      <mesh position={[0, h * 0.95, 0.06]} layers={LAYER_FX}>
        <planeGeometry args={[canopySize, canopySize * 0.92]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.12 * scale, h * 0.98, -0.14]} rotation={[0, 0.35, 0.06]} layers={LAYER_FX}>
        <planeGeometry args={[canopySize * 0.94, canopySize * 0.88]} />
        <meshBasicMaterial map={tex} transparent opacity={0.86} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.10 * scale, h * 0.92, -0.28]} rotation={[0, -0.35, -0.05]} layers={LAYER_FX}>
        <planeGeometry args={[canopySize * 0.88, canopySize * 0.84]} />
        <meshBasicMaterial map={tex} transparent opacity={0.72} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

function paintUrbanFacadeCanvas(seed: number, isNight: boolean, floors: number, cols: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d");
  if (!ctx) return c;

  // Base plaster wash (warm cream-ochre day / muted dusty slate night)
  const wallBg = isNight ? "#242C3A" : pick(["#CBB99B", "#C8B392", "#BEB39E", "#D1BE9E"] as const, seed, 1);
  ctx.fillStyle = wallBg;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle vertical watercolor weathering streaks
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = isNight ? "rgba(10,14,22,0.16)" : "rgba(90,72,54,0.08)";
    ctx.fillRect(prand(seed, 5 + i) * 1024, 0, 18 + prand(seed, 55 + i) * 44, 1024);
  }

  const ink = isNight ? "#0B0D12" : "#181512";
  // Architectural overshoot line helper (signature Blender Grease-Pencil sketch look from 5.mp4!)
  const sketchLine = (x1: number, y1: number, x2: number, y2: number, lw = 2.4, over = 6) => {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const ux = (dx / len) * over, uy = (dy / len) * over;
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1 - ux, y1 - uy);
    ctx.lineTo(x2 + ux, y2 + uy);
    ctx.stroke();
  };
  const sketchRect = (x: number, y: number, w: number, h: number, lw = 2.4, over = 5) => {
    sketchLine(x, y, x + w, y, lw, over);
    sketchLine(x + w, y, x + w, y + h, lw, over);
    sketchLine(x + w, y + h, x, y + h, lw, over);
    sketchLine(x, y + h, x, y, lw, over);
  };

  // Ground floor height (bottom 26%) — rolling shop shutters + convenience storefront
  const groundTop = 760;
  sketchLine(0, groundTop, 1024, groundTop, 4.0, 0);
  const bayW = 1024 / cols;

  for (let b = 0; b < cols; b++) {
    const bx = b * bayW + 14;
    const bw = bayW - 28;
    const isOpenShop = prand(seed, 100 + b) > 0.72;
    if (isOpenShop) {
      // Glowing open corner stall with tiny shelves
      ctx.fillStyle = isNight ? "#D6A868" : "#DFCFAF";
      ctx.fillRect(bx, groundTop + 26, bw, 224);
      for (let sh = 0; sh < 3; sh++) {
        const sy = groundTop + 82 + sh * 48;
        sketchLine(bx + 12, sy, bx + bw - 12, sy, 2, 2);
        for (let p = 0; p < 5; p++) {
          ctx.fillStyle = pick(["#8B4E44", "#485E78", "#C89B54", "#4E6658"] as const, seed + b, 300 + sh * 9 + p);
          ctx.fillRect(bx + 18 + p * (bw - 44) / 5, sy - 22, 16, 22);
        }
      }
      sketchRect(bx, groundTop + 26, bw, 224, 3, 5);
    } else {
      // Ribbed rolling metal shutter (cửa cuốn — exact 5.mp4 @3:39!)
      ctx.fillStyle = isNight ? "#1E2530" : pick(["#8D988E", "#B6A68E", "#A79A86"] as const, seed, 120 + b);
      ctx.fillRect(bx, groundTop + 28, bw, 224);
      for (let y = groundTop + 44; y < 1008; y += 16) {
        sketchLine(bx + 2, y, bx + bw - 2, y, 1.3, 1);
      }
      sketchRect(bx, groundTop + 28, bw, 224, 3, 5);
    }
  }

  // Upper residential floors: windows + iron security grilles (song sắt) + AC units + hanging laundry!
  const floorH = groundTop / floors;
  const laundryCols = ["#526C8B", "#C05646", "#D8B458", "#CFC8BC", "#6A7C64"] as const;

  for (let fl = 0; fl < floors; fl++) {
    const fy = fl * floorH;
    sketchLine(0, fy, 1024, fy, 2.8, 0);
    for (let col = 0; col < cols; col++) {
      const wx = col * bayW + bayW * 0.16;
      const wy = fy + floorH * 0.20;
      const ww = bayW * 0.64;
      const wh = floorH * 0.62;
      const lit = isNight && prand(seed, 400 + fl * 17 + col) > 0.56;

      // Window glass
      ctx.fillStyle = lit ? (prand(seed, 450 + fl * 13 + col) > 0.25 ? "#E6B46C" : "#9BBAD8") : (isNight ? "#151B26" : "#444A52");
      ctx.fillRect(wx, wy, ww, wh);
      sketchRect(wx, wy, ww, wh, 2.8, 5);

      // Iron security grille cage (song sắt cửa sổ — signature 5.mp4 detail!)
      const bars = 6;
      for (let i = 1; i < bars; i++) {
        const gx = wx + (ww / bars) * i;
        sketchLine(gx, wy, gx, wy + wh, 1.5, 3);
      }
      sketchLine(wx, wy + wh * 0.5, wx + ww, wy + wh * 0.5, 1.8, 4);
      // Deep sill ledge
      ctx.fillStyle = isNight ? "#1A202B" : "#8E7E6C";
      ctx.fillRect(wx - 8, wy + wh, ww + 16, 10);
      sketchRect(wx - 8, wy + wh, ww + 16, 10, 2.2, 4);

      // Tiny potted plant inside some grilles
      if (prand(seed, 500 + fl * 11 + col) > 0.52) {
        ctx.fillStyle = isNight ? "#22342C" : "#4D694D";
        ctx.beginPath(); ctx.arc(wx + 22, wy + wh - 10, 10, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(wx + 34, wy + wh - 12, 8, 0, Math.PI * 2); ctx.fill();
      }

      // Colorful gouache hanging laundry towels right over upper balcony bar (exact 5.mp4 @3:39!)
      if (prand(seed, 600 + fl * 19 + col) > 0.48) {
        for (let t = 0; t < 3; t++) {
          const tx = wx + 8 + t * (ww * 0.30);
          const th = 26 + prand(seed, 650 + fl * 7 + t + col) * 20;
          ctx.fillStyle = pick(laundryCols, seed + fl * 5 + col, 700 + t);
          ctx.fillRect(tx, wy + 2, ww * 0.24, th);
          sketchRect(tx, wy + 2, ww * 0.24, th, 1.8, 2);
        }
      }

      // Outdoor AC condenser unit + fan circle + drain pipe beside window!
      if (prand(seed, 800 + fl * 23 + col) > 0.42) {
        const ax = wx + ww + 8;
        const ay = wy + wh * 0.46;
        const aw = Math.min(48, bayW * 0.24);
        const ah = 34;
        ctx.fillStyle = isNight ? "#2C3442" : "#CFC6B8";
        ctx.fillRect(ax, ay, aw, ah);
        sketchRect(ax, ay, aw, ah, 2.0, 3);
        ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(ax + aw * 0.42, ay + ah * 0.5, ah * 0.34, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }
  return c;
}

/**
 * Hand-sketched Ultra-Detailed Urban Apartment Facade (measured directly from 5.mp4 @0:33, @1:54, @3:39).
 * Includes balcony iron security grilles (song sắt), AC units, colorful hanging laundry, rolling shutters & overshoot ink lines!
 */
export const UrbanApartmentFacade: React.FC<{
  pos: V3;
  rotY?: number;
  width?: number;
  height?: number;
  seed?: number;
  isNight?: boolean;
  floors?: number;
  cols?: number;
}> = ({ pos, rotY = 0, width = 9.5, height = 7.6, seed = 1, isNight = false, floors = 3, cols = 4 }) => {
  const tex = useMemo(() => {
    const c = paintUrbanFacadeCanvas(seed, isNight, floors, cols);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  }, [seed, isNight, floors, cols]);
  useEffect(() => () => tex.dispose(), [tex]);

  return (
    <mesh position={pos} rotation={[0, rotY, 0]} layers={LAYER_FX}>
      <planeGeometry args={[width, height]} />
      <meshStandardMaterial map={tex} roughness={0.94} metalness={0} />
    </mesh>
  );
};

/** Catenary crisscrossing overhead alley utility cables (ref 5.mp4 @0:33, @1:57) */
export const OverheadWires: React.FC<{
  y?: number;
  spanX?: number;
  zPositions?: number[];
  sag?: number;
}> = ({ y = 4.6, spanX = 9.0, zPositions = [-2.5, -5.5, -8.5], sag = 0.42 }) => {
  const geos = useMemo(() => {
    return zPositions.map((z, idx) => {
      const pts: THREE.Vector3[] = [];
      const tilt = (idx % 2 === 0 ? 1 : -1) * 0.35;
      for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const x = -spanX / 2 + u * spanX;
        const droop = Math.sin(u * Math.PI) * (sag + (idx % 3) * 0.14);
        pts.push(new THREE.Vector3(x, y + (u - 0.5) * tilt - droop, z + Math.sin(u * Math.PI) * 0.15));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      return new THREE.TubeGeometry(curve, 18, 0.012, 4, false);
    });
  }, [y, spanX, zPositions.join(","), sag]);
  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);

  return (
    <group>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g} layers={LAYER_FX}>
          <meshBasicMaterial color="#141418" transparent opacity={0.78} />
        </mesh>
      ))}
    </group>
  );
};

/** Translucent diagonal diamond chain-link basketball court / street fence (ref 5.mp4 @3:39) */
export const ChainLinkFence: React.FC<{
  pos: V3;
  rotY?: number;
  width?: number;
  height?: number;
  opacity?: number;
}> = ({ pos, rotY = 0, width = 10, height = 3.2, opacity = 0.34 }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 256;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, 512, 256);
      ctx.strokeStyle = "#161618";
      ctx.lineWidth = 1.6;
      const step = 28;
      for (let x = -256; x < 768; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 256, 256); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 256, 0); ctx.lineTo(x, 256); ctx.stroke();
      }
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(512, 3); ctx.stroke();
      for (let px = 0; px <= 512; px += 128) {
        ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, 256); ctx.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(Math.max(1, Math.round(width / 3.5)), 1);
    t.needsUpdate = true;
    return t;
  }, [width]);
  useEffect(() => () => tex.dispose(), [tex]);

  return (
    <mesh position={pos} rotation={[0, rotY, 0]} layers={LAYER_FX}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  );
};

/** Hand-drawn wavy talking speech-wave ribbon flowing between two characters (ref 5.mp4 @0:00-0:06) */
export const SpeechRibbon3D: React.FC<{
  from: V3;
  to: V3;
  time?: number;
  amp?: number;
}> = ({ from, to, time = 0, amp = 0.08 }) => {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const x = from[0] + (to[0] - from[0]) * u;
      const y = from[1] + (to[1] - from[1]) * u + Math.sin(u * Math.PI * 5 - time * 8) * amp * Math.sin(u * Math.PI);
      const z = from[2] + (to[2] - from[2]) * u + Math.cos(u * Math.PI * 3 - time * 5) * amp * 0.35;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, 0.022, 6, false);
  }, [from[0], from[1], from[2], to[0], to[1], to[2], Math.floor(time * 10), amp]);
  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh geometry={geo} layers={LAYER_FX}>
      <meshBasicMaterial color="#EFECE4" transparent opacity={0.92} />
    </mesh>
  );
};


// =============================================================================================
// ENGINE v2.14 TRUE-TO-LIFE VEHICULAR & EVERYDAY PROPS (Zero Toy/Solid-Disc Shortcuts!)
// =============================================================================================

/** Authentic spoked vintage city bicycle (hollow torus tires, alloy rims, wire spokes, diamond frame, handlebars, saddle & rack) */
export const VintageBicycleProp: React.FC<{
  pos: V3;
  rotY?: number;
  tiltZ?: number;
  frameColor?: string;
  hasCrate?: boolean;
  hasFrontBasket?: boolean;
}> = ({
  pos,
  rotY = 0,
  tiltZ = 0.05,
  frameColor = "#5B7388",
  hasCrate = false,
  hasFrontBasket = false,
}) => {
  const wheelPositions = [-0.52, 0.52] as const;
  const spokeAngles = [0, 0.3927, 0.7854, 1.1781, 1.5708, 1.9635, 2.3562, 2.7489];
  return (
    <group position={pos} rotation={[0, rotY, tiltZ]}>
      {wheelPositions.map((wx, wIdx) => (
        <group key={`wheel-${wIdx}`} position={[wx, 0.33, 0]}>
          {/* Hollow rubber tire + alloy inner rim */}
          <mesh castShadow receiveShadow>
            <torusGeometry args={[0.305, 0.024, 10, 28]} />
            <meshStandardMaterial color="#2A2F38" roughness={0.9} />
          </mesh>
          <mesh>
            <torusGeometry args={[0.276, 0.008, 8, 28]} />
            <meshStandardMaterial color="#A8B0BC" roughness={0.55} />
          </mesh>
          {/* Fender mudguard over top arc */}
          <mesh rotation={[0, 0, Math.PI * 0.14]}>
            <torusGeometry args={[0.336, 0.013, 6, 18, Math.PI * 0.74]} />
            <meshStandardMaterial color={frameColor} roughness={0.8} />
          </mesh>
          {/* Axle hub */}
          <Cyl r={0.024} h={0.075} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#7D8694" />
          {/* Delicate wire spokes on LAYER_FX so normal-edge shader never blobs them */}
          {spokeAngles.map((ang, sIdx) => (
            <mesh key={`sp-${sIdx}`} rotation={[0, 0, ang]} layers={LAYER_FX}>
              <cylinderGeometry args={[0.0028, 0.0028, 0.54, 4]} />
              <meshBasicMaterial color="#363C46" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Diamond tubular frame: seat tube, top tube, down tube, head tube, stays & fork */}
      <Cyl r={0.015} h={0.48} pos={[-0.16, 0.52, 0]} rot={[0, 0, 0.28]} color={frameColor} />
      <Cyl r={0.014} h={0.58} pos={[0.08, 0.71, 0]} rot={[0, 0, -Math.PI / 2 + 0.03]} color={frameColor} />
      <Cyl r={0.016} h={0.58} pos={[0.14, 0.47, 0]} rot={[0, 0, -0.92]} color={frameColor} />
      <Cyl r={0.018} h={0.16} pos={[0.37, 0.69, 0]} rot={[0, 0, 0.30]} color={frameColor} />
      {/* Front fork blades */}
      <Cyl r={0.011} h={0.38} pos={[0.44, 0.49, 0.035]} rot={[0, 0, 0.34]} color={frameColor} />
      <Cyl r={0.011} h={0.38} pos={[0.44, 0.49, -0.035]} rot={[0, 0, 0.34]} color={frameColor} />
      {/* Chainstays & seatstays */}
      <Cyl r={0.010} h={0.44} pos={[-0.29, 0.31, 0.035]} rot={[0, 0, Math.PI / 2 - 0.08]} color={frameColor} />
      <Cyl r={0.010} h={0.44} pos={[-0.29, 0.31, -0.035]} rot={[0, 0, Math.PI / 2 - 0.08]} color={frameColor} />
      <Cyl r={0.010} h={0.46} pos={[-0.36, 0.51, 0.032]} rot={[0, 0, -0.78]} color={frameColor} />
      <Cyl r={0.010} h={0.46} pos={[-0.36, 0.51, -0.032]} rot={[0, 0, -0.78]} color={frameColor} />

      {/* Crankset, chainring & pedals */}
      <Cyl r={0.068} h={0.014} pos={[-0.08, 0.29, 0.025]} rot={[Math.PI / 2, 0, 0]} color="#7C8594" />
      <Cyl r={0.009} h={0.15} pos={[-0.08, 0.29, 0.04]} rot={[0, 0, 0.45]} color="#5C6470" />
      <Box size={[0.07, 0.02, 0.05]} pos={[-0.11, 0.22, 0.07]} color="#2A2F38" />
      <Box size={[0.07, 0.02, 0.05]} pos={[-0.05, 0.36, -0.07]} color="#2A2F38" />

      {/* Seat post & contoured leather saddle */}
      <Cyl r={0.011} h={0.11} pos={[-0.24, 0.77, 0]} rot={[0, 0, 0.24]} color="#A8B0BC" />
      <Box size={[0.21, 0.045, 0.13]} pos={[-0.26, 0.83, 0]} rot={[0, 0, -0.04]} color="#5C4232" />

      {/* Handlebar stem, crossbar & swept-back grips */}
      <Cyl r={0.011} h={0.15} pos={[0.34, 0.81, 0]} rot={[0, 0, 0.26]} color="#A8B0BC" />
      <Cyl r={0.010} h={0.40} pos={[0.31, 0.88, 0]} rot={[Math.PI / 2, 0, 0]} color="#A8B0BC" />
      <Cyl r={0.014} h={0.11} pos={[0.27, 0.87, 0.19]} rot={[0.2, 0.45, Math.PI / 2]} color="#4A382C" />
      <Cyl r={0.014} h={0.11} pos={[0.27, 0.87, -0.19]} rot={[-0.2, -0.45, Math.PI / 2]} color="#4A382C" />

      {/* Rear luggage rack + kickstand */}
      <Box size={[0.36, 0.018, 0.15]} pos={[-0.48, 0.69, 0]} color="#6E7786" />
      <Cyl r={0.007} h={0.36} pos={[-0.51, 0.51, 0.06]} rot={[0, 0, -0.10]} color="#6E7786" />
      <Cyl r={0.007} h={0.36} pos={[-0.51, 0.51, -0.06]} rot={[0, 0, -0.10]} color="#6E7786" />
      <Cyl r={0.008} h={0.32} pos={[-0.14, 0.15, 0.09]} rot={[0.42, 0, 0.18]} color="#454C58" />

      {hasCrate ? (
        <group position={[-0.49, 0.78, 0]}>
          <Box size={[0.28, 0.17, 0.22]} pos={[0, 0, 0]} color="#8C6D4E" />
          <Box size={[0.29, 0.025, 0.23]} pos={[0, 0.05, 0]} color="#72563C" />
        </group>
      ) : null}
      {hasFrontBasket ? (
        <Box size={[0.19, 0.18, 0.24]} pos={[0.45, 0.76, 0]} color="#9C7E5A" />
      ) : null}
    </group>
  );
};

/** Authentic hollow triangular transit hand-strap (measured directly from 2.mp4 @1:38 rainy bus cabin) */
export const TransitHandStrap: React.FC<{ pos: V3; sway?: number; strapLen?: number }> = ({
  pos,
  sway = 0,
  strapLen = 0.20,
}) => (
  <group position={pos} rotation={[0, 0, sway]}>
    <Cyl r={0.026} h={0.032} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#383F4B" />
    <Box size={[0.022, strapLen, 0.012]} pos={[0, -strapLen / 2, 0]} color="#2B313B" />
    {/* Open hollow triangle/trapezoid grip handle (ZERO solid orange lollipop disc!) */}
    <group position={[0, -strapLen, 0]}>
      <Cyl r={0.0075} h={0.125} pos={[-0.038, -0.055, 0]} rot={[0, 0, -0.58]} color="#3C4350" />
      <Cyl r={0.0075} h={0.125} pos={[0.038, -0.055, 0]} rot={[0, 0, 0.58]} color="#3C4350" />
      <Cyl r={0.009} h={0.145} pos={[0, -0.108, 0]} rot={[0, 0, Math.PI / 2]} color="#464F5E" />
    </group>
  </group>
);

/**
 * Hand-held curved ribbed dome rain umbrella — origin [0, 0, 0] is AT THE GRIP HANDLE
 * so placing pos={handWorldPos} locks the J-handle directly into a character's hand (never floating!).
 */
export const DomeUmbrellaProp: React.FC<{
  pos: V3;
  rot?: V3;
  radius?: number;
  shaftLen?: number;
  color?: string;
  inverted?: boolean;
  folded?: boolean;
}> = ({
  pos,
  rot = [0, 0, 0],
  radius = 0.74,
  shaftLen = 1.08,
  color = "#4B6884",
  inverted = false,
  folded = false,
}) => {
  // Classic shallow rain-canopy arc (54°) + head-clearance shaft floor so the umbrella rim ALWAYS
  // floats cleanly >= 8.5 cm above a stickman's head top (y = 1.675m), preventing head-through-canopy clipping!
  const theta = Math.PI * 0.30;
  const canopyDrop = radius * (1 - Math.cos(theta));
  const effectiveShaftLen = folded ? shaftLen : Math.max(shaftLen, 0.78 + canopyDrop);
  const domeCenterY = inverted
    ? effectiveShaftLen + radius * 0.82
    : effectiveShaftLen - radius * 0.98;
  return (
    <group position={pos} rotation={rot}>
      {/* Curved J-hook handle right at [0, 0, 0] */}
      <Cyl r={0.011} h={0.09} pos={[0, 0.03, 0]} color="#5C4332" />
      <mesh position={[0, -0.015, 0.034]} rotation={[0, Math.PI / 2, Math.PI]}>
        <torusGeometry args={[0.034, 0.010, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#5C4332" roughness={0.8} />
      </mesh>
      {/* Metal shaft + top finial tip */}
      <Cyl r={0.009} h={effectiveShaftLen} pos={[0, effectiveShaftLen / 2 + 0.04, 0]} color="#8E98A6" />
      <Cyl r={0.006} r2={0.014} h={0.07} pos={[0, effectiveShaftLen + 0.07, 0]} color="#7D8796" />

      {folded ? (
        /* Sleek tapered furled fabric wrap + Velcro tie strap when umbrella is closed */
        <group>
          <Cyl r={0.044} r2={0.013} h={effectiveShaftLen * 0.74} pos={[0, effectiveShaftLen * 0.56, 0]} color={color} />
          <Cyl r={0.033} h={0.028} pos={[0, effectiveShaftLen * 0.48, 0]} color="#262E3A" />
        </group>
      ) : (
        /* Solid opaque ribbed dome canopy + inner stretchers (ZERO head-through-canopy clipping!) */
        <group>
          <mesh position={[0, domeCenterY, 0]} rotation={[inverted ? Math.PI : 0, 0, 0]} castShadow receiveShadow>
            <sphereGeometry args={[radius, 18, 12, 0, Math.PI * 2, 0, theta]} />
            <meshStandardMaterial color={color} roughness={0.85} side={THREE.DoubleSide} />
          </mesh>
          {!inverted
            ? [0, 1, 2, 3, 4, 5].map((rIdx) => {
                const ang = (rIdx / 6) * Math.PI * 2;
                const ribLen = radius * Math.sin(theta) * 0.78;
                const ribY = effectiveShaftLen - canopyDrop * 0.80;
                return (
                  <group key={`rib-${rIdx}`} position={[0, ribY, 0]} rotation={[0, ang, 0]}>
                    <Cyl r={0.0038} h={ribLen} pos={[ribLen * 0.48, 0.02, 0]} rot={[0, 0, 1.44]} color="#2C333F" />
                  </group>
                );
              })
            : null}
        </group>
      )}
      {inverted && !folded
        ? [0, 1.25, 2.5, 4.1, 5.2].map((ang, rIdx) => (
            <group key={`bent-rib-${rIdx}`} position={[0, effectiveShaftLen - 0.02, 0]} rotation={[0, ang, 0]}>
              <Cyl r={0.005} h={radius * 0.92} pos={[radius * 0.38, 0.20, 0]} rot={[0, 0, -0.98]} color="#9BA5B4" />
            </group>
          ))
        : null}
    </group>
  );
};

// =================================================================================================
// ENGINE v3.0 — PHYSICAL HAND-PROP LOCKING, SURREAL MINDSCAPES, WORLD PHENOMENA & TRANSIT/STALL SETS
// =================================================================================================

/**
 * Engine v3.0 Hand-Locked Prop Wrapper (`<CarriedProp>`):
 * Parents any 3D prop directly to a character's locomotion state (`pos`, `rotY`, AND `pose.rootY` vertical bounce!)
 * so carried boxes, suitcases, trays, bowls, lanterns, and umbrellas NEVER float or detach while walking!
 * Pair with `upperBodyPose: CARRY_UPPER.xxx.arms` on `walkAlongPath` / `choreographPath`.
 */
export const CarriedProp: React.FC<{
  state: { pos: V3; rotY: number; pose?: { rootY?: number } };
  localPos: V3;
  localRot?: V3;
  children: React.ReactNode;
}> = ({ state, localPos, localRot = [0, 0, 0], children }) => {
  const rootBounce = state.pose?.rootY ?? 0;
  return (
    <group position={[state.pos[0], state.pos[1] + rootBounce, state.pos[2]]} rotation={[0, state.rotY, 0]}>
      <group position={localPos} rotation={localRot}>
        {children}
      </group>
    </group>
  );
};

/**
 * Engine v3.0 3D Natural & Surreal World Phenomena (`<AtmosphericParticles3D>`):
 * Renders drifting golden fireflies, falling snow/ash, swirling autumn ginkgo leaves, rising warm embers,
 * floating sunbeam dust motes, or drifting memory petals across true 3D depth on `LAYER_FX`.
 */
export const AtmosphericParticles3D: React.FC<{
  variant?: "fireflies" | "snow" | "autumn-leaves" | "embers" | "dust-motes" | "memory-petals";
  count?: number;
  span?: V3;
  center?: V3;
  time: number;
  seed?: number;
}> = ({
  variant = "fireflies",
  count = 28,
  span = [8.5, 3.8, 7.0],
  center = [0, 1.8, -2.0],
  time,
  seed = 101,
}) => {
  const items = Array.from({ length: count }).map((_, idx) => {
    const rx = prand(seed, idx * 3 + 1) - 0.5;
    const ry = prand(seed, idx * 3 + 2);
    const rz = prand(seed, idx * 3 + 3) - 0.5;
    const ph = prand(seed, idx * 7 + 5) * Math.PI * 2;
    const spd = 0.18 + prand(seed, idx * 11 + 9) * 0.28;

    let x = center[0] + rx * span[0] + Math.sin(time * 0.7 + ph) * 0.28;
    let y = center[1] + (ry - 0.5) * span[1];
    const z = center[2] + rz * span[2] + Math.cos(time * 0.55 + ph) * 0.22;

    if (variant === "snow" || variant === "autumn-leaves" || variant === "memory-petals") {
      const fall = ((ry - time * spd * 0.35) % 1 + 1) % 1;
      y = center[1] - span[1] * 0.5 + fall * span[1];
      x += Math.sin(time * 1.3 + ph) * (variant === "snow" ? 0.18 : 0.42);
    } else if (variant === "embers") {
      const rise = (ry + time * spd * 0.45) % 1;
      y = center[1] - span[1] * 0.5 + rise * span[1];
    } else {
      y += Math.sin(time * 1.1 + ph) * 0.24;
    }

    return { x, y, z, ph, idx };
  });

  const colMap = {
    fireflies: "#FFE596",
    snow: "#EEF4FC",
    "autumn-leaves": "#D99246",
    embers: "#FF9E58",
    "dust-motes": "#F5E4C4",
    "memory-petals": "#F2C6C2",
  };
  const col = colMap[variant];

  return (
    <group>
      {items.map((it) => {
        const pulse = variant === "fireflies" || variant === "embers"
          ? 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(time * 3.1 + it.ph))
          : 0.58;
        if (variant === "autumn-leaves" || variant === "memory-petals") {
          return (
            <mesh
              key={it.idx}
              position={[it.x, it.y, it.z]}
              rotation={[time * 1.4 + it.ph, time * 0.9 + it.ph, it.ph]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.075, 0.048]} />
              <meshBasicMaterial
                color={it.idx % 2 === 0 ? col : variant === "autumn-leaves" ? "#C46E3B" : "#E8D4B8"}
                transparent
                opacity={0.78}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        }
        const r = variant === "dust-motes" ? 0.018 : variant === "fireflies" ? 0.032 : 0.024;
        return (
          <mesh key={it.idx} position={[it.x, it.y, it.z]} layers={LAYER_FX}>
            <sphereGeometry args={[r, 8, 8]} />
            <meshBasicMaterial color={col} transparent opacity={pulse} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

/**
 * Engine v3.0 Surreal Psychological Clockwork Mindscape Prop (`<SurrealClockworkGears>`):
 * Slowly meshing giant brass & wrought-iron astronomical gear wheels + swinging pendulum for inner-psyche scenes.
 */
export const SurrealClockworkGears: React.FC<{
  pos?: V3;
  scale?: number;
  time: number;
  tint?: string;
}> = ({ pos = [0, 2.6, -4.8], scale = 1, time, tint = "#B59058" }) => {
  const gears = [
    { x: -1.45, y: 0.35, z: 0, r: 1.25, teeth: 14, dir: 1, col: tint },
    { x: 0.72, y: -0.25, z: -0.22, r: 0.98, teeth: 12, dir: -1.25, col: "#7A8494" },
    { x: 2.15, y: 0.75, z: -0.45, r: 0.74, teeth: 10, dir: 1.65, col: "#9E7C4E" },
  ];
  const pendAngle = Math.sin(time * 1.35) * 0.24;

  return (
    <group position={pos} scale={[scale, scale, scale]}>
      {/* Swinging brass pendulum behind gears */}
      <group position={[0.15, 1.85, -0.35]} rotation={[0, 0, pendAngle]}>
        <Cyl r={0.018} h={3.1} pos={[0, -1.55, 0]} color="#68707E" />
        <Cyl r={0.28} h={0.07} pos={[0, -3.12, 0]} rot={[Math.PI / 2, 0, 0]} color={tint} />
      </group>
      {gears.map((g, gIdx) => (
        <group key={gIdx} position={[g.x, g.y, g.z]} rotation={[0, 0, time * 0.24 * g.dir]}>
          <mesh castShadow>
            <torusGeometry args={[g.r, 0.065, 10, 32]} />
            <meshStandardMaterial color={g.col} roughness={0.62} metalness={0.25} />
          </mesh>
          <mesh>
            <torusGeometry args={[g.r * 0.44, 0.045, 8, 24]} />
            <meshStandardMaterial color={g.col} roughness={0.68} />
          </mesh>
          {[0, 1, 2, 3].map((spIdx) => (
            <Box
              key={spIdx}
              size={[g.r * 1.88, 0.055, 0.045]}
              pos={[0, 0, 0]}
              rot={[0, 0, (spIdx * Math.PI) / 4]}
              color={g.col}
            />
          ))}
          {Array.from({ length: g.teeth }).map((_, tIdx) => {
            const a = (tIdx / g.teeth) * Math.PI * 2;
            return (
              <Box
                key={tIdx}
                size={[0.13, 0.16, 0.07]}
                pos={[Math.cos(a) * (g.r + 0.09), Math.sin(a) * (g.r + 0.09), 0]}
                rot={[0, 0, a + Math.PI / 2]}
                color={g.col}
              />
            );
          })}
        </group>
      ))}
    </group>
  );
};

/**
 * Engine v3.0 Surreal Floating Memory Frames (`<SurrealFloatingFrames>`):
 * Suspended wooden window/picture frames glowing softly in twilight mindscapes.
 */
export const SurrealFloatingFrames: React.FC<{
  time: number;
  seed?: number;
  count?: number;
  warmColor?: string;
}> = ({ time, seed = 410, count = 6, warmColor = "#F6CF8E" }) => {
  return (
    <group>
      {Array.from({ length: count }).map((_, idx) => {
        const side = idx % 2 === 0 ? -1 : 1;
        const x = side * (1.55 + (idx % 3) * 1.15);
        const y = 1.35 + prand(seed, idx * 5 + 1) * 1.65 + Math.sin(time * 0.9 + idx * 1.3) * 0.12;
        const z = -2.2 - idx * 0.95;
        const ry = -side * (0.28 + prand(seed, idx * 5 + 2) * 0.22);
        const w = 0.68 + (idx % 2) * 0.18;
        const h = 0.88 + (idx % 3) * 0.14;
        return (
          <group key={idx} position={[x, y, z]} rotation={[0.04 * Math.sin(time + idx), ry, side * 0.05]}>
            <Box size={[w, 0.05, 0.05]} pos={[0, h / 2, 0]} color="#6A523E" />
            <Box size={[w, 0.05, 0.05]} pos={[0, -h / 2, 0]} color="#6A523E" />
            <Box size={[0.05, h, 0.05]} pos={[-w / 2, 0, 0]} color="#6A523E" />
            <Box size={[0.05, h, 0.05]} pos={[w / 2, 0, 0]} color="#6A523E" />
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[w - 0.08, h - 0.08]} />
              <meshBasicMaterial
                color={idx % 3 === 0 ? warmColor : "#8EAAC8"}
                transparent
                opacity={0.34 + 0.12 * Math.sin(time * 1.4 + idx)}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/**
 * Engine v3.0 Surreal Mirror-Water Abyss Floor (`<SurrealMirrorWaterFloor>`):
 * Dark reflective mirror-water ground plane with expanding concentric ripples & optional glowing paper boats.
 */
export const SurrealMirrorWaterFloor: React.FC<{
  time: number;
  color?: string;
  rippleCenters?: Array<[number, number]>;
  paperBoats?: Array<{ pos: V3; rotY?: number; glow?: string }>;
}> = ({
  time,
  color = "#2C3B50",
  rippleCenters = [[0, -0.8]],
  paperBoats = [],
}) => {
  return (
    <group>
      <Box size={[28, 0.16, 26]} pos={[0, -0.08, -4]} color={color} />
      {rippleCenters.map(([rx, rz], cIdx) =>
        [0, 1, 2].map((rIdx) => {
          const p = ((time * 0.34 + rIdx * 0.33 + cIdx * 0.21) % 1);
          const rad = 0.25 + p * 1.85;
          return (
            <mesh key={`rip-${cIdx}-${rIdx}`} position={[rx, 0.008, rz]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
              <ringGeometry args={[rad, rad + 0.026, 32]} />
              <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - p) * 0.34} />
            </mesh>
          );
        })
      )}
      {paperBoats.map((b, bIdx) => {
        const bob = Math.sin(time * 1.8 + bIdx * 1.7) * 0.025;
        return (
          <group key={`boat-${bIdx}`} position={[b.pos[0], b.pos[1] + 0.04 + bob, b.pos[2]]} rotation={[0, b.rotY ?? 0.3, bob * 1.5]}>
            <Box size={[0.32, 0.07, 0.13]} pos={[0, 0.02, 0]} color="#F2ECE0" />
            <Box size={[0.14, 0.13, 0.09]} pos={[0, 0.09, 0]} rot={[0, 0, 0.78]} color="#FAF5EA" />
            {b.glow ? (
              <mesh position={[0, 0.11, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.16, 12, 10]} />
                <meshBasicMaterial color={b.glow} transparent opacity={0.28} depthWrite={false} />
              </mesh>
            ) : null}
          </group>
        );
      })}
    </group>
  );
};

/**
 * Engine v3.0 Vintage Travel Suitcase Prop (`<SuitcaseProp>`):
 * Supports upright carried mode (`open={false}`) OR floor-packing open mode (`open={true}`).
 */
export const SuitcaseProp: React.FC<{
  pos?: V3;
  rot?: V3;
  color?: string;
  open?: boolean;
}> = ({ pos = [0, 0, 0], rot = [0, 0, 0], color = "#7E5B42", open = false }) => {
  if (open) {
    return (
      <group position={pos} rotation={rot}>
        <Box size={[0.58, 0.11, 0.40]} pos={[0, 0.055, 0]} color={color} />
        <Box size={[0.52, 0.06, 0.34]} pos={[0, 0.09, 0]} color="#D6CBB8" />
        {/* Folded clothes neatly packed inside */}
        <Box size={[0.22, 0.05, 0.28]} pos={[-0.12, 0.12, 0]} color="#5E768E" />
        <Box size={[0.22, 0.05, 0.28]} pos={[0.12, 0.12, 0]} color="#B87E5C" />
        {/* Hinged open lid leaning back */}
        <group position={[0, 0.11, -0.20]} rotation={[-1.18, 0, 0]}>
          <Box size={[0.58, 0.05, 0.40]} pos={[0, 0.025, -0.20]} color={color} />
          <Box size={[0.48, 0.02, 0.30]} pos={[0, 0.005, -0.20]} color="#C8BCA8" />
        </group>
      </group>
    );
  }
  return (
    <group position={pos} rotation={rot}>
      <Box size={[0.18, 0.38, 0.52]} pos={[0, 0, 0]} color={color} />
      {/* Leather straps & brass corner clasps */}
      <Box size={[0.19, 0.39, 0.04]} pos={[0, 0, -0.15]} color="#4E3828" />
      <Box size={[0.19, 0.39, 0.04]} pos={[0, 0, 0.15]} color="#4E3828" />
      {/* Top grip handle positioned right at y = +0.21 so CARRY_UPPER.rightHandSuitcase locks cleanly! */}
      <Box size={[0.03, 0.06, 0.03]} pos={[0, 0.21, -0.07]} color="#3D2D20" />
      <Box size={[0.03, 0.06, 0.03]} pos={[0, 0.21, 0.07]} color="#3D2D20" />
      <Cyl r={0.014} h={0.16} pos={[0, 0.24, 0]} rot={[Math.PI / 2, 0, 0]} color="#3D2D20" />
    </group>
  );
};

/**
 * Engine v3.0 Authentic Pierced-Window Commuter / Metro Train Car (`<CommuterTrainCar3D>`):
 * True pierced windows revealing warm interior lighting, blue transit seats, stanchion poles & hand-straps!
 */
export const CommuterTrainCar3D: React.FC<{
  pos: V3;
  rotY?: number;
  bodyColor?: string;
  stripeColor?: string;
  doorOpen?: number;
}> = ({
  pos,
  rotY = 0,
  bodyColor = "#5B728A",
  stripeColor = "#D8A85E",
  doorOpen = 0,
}) => {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Chassis, bogie wheels, roof & far interior wall */}
      <Box size={[9.4, 0.22, 2.46]} pos={[0, 0.52, 0]} color="#343D4B" />
      <Box size={[9.32, 0.24, 2.38]} pos={[0, 2.94, 0]} color="#AEB8C6" />
      <Box size={[9.36, 2.32, 0.10]} pos={[0, 1.74, -1.18]} color="#8C98A8" />
      <Box size={[0.14, 2.32, 2.42]} pos={[-4.64, 1.74, 0]} color={bodyColor} />
      <Box size={[0.14, 2.32, 2.42]} pos={[4.64, 1.74, 0]} color={bodyColor} />
      {/* Bogie wheel trucks */}
      {[-3.1, -2.2, 2.2, 3.1].map((wx, wIdx) => (
        <Cyl key={wIdx} r={0.34} h={0.22} pos={[wx, 0.34, 1.02]} rot={[Math.PI / 2, 0, 0]} color="#28303C" />
      ))}
      {/* Warm interior ceiling glow + interior blue bench & stanchions visible through pierced windows */}
      <mesh position={[0, 2.76, -0.15]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[8.4, 0.68]} />
        <meshBasicMaterial color="#FFE5B0" transparent opacity={0.9} />
      </mesh>
      <Box size={[8.2, 0.12, 0.46]} pos={[0, 0.96, -0.88]} color="#4A6380" />
      <Box size={[8.2, 0.52, 0.08]} pos={[0, 1.26, -1.08]} color="#536E8E" />
      {[-2.8, -0.9, 0.9, 2.8].map((px, pIdx) => (
        <Cyl key={pIdx} r={0.020} h={2.16} pos={[px, 1.72, -0.25]} color="#B8C2CE" />
      ))}
      <pointLight position={[-1.8, 2.2, -0.2]} color="#FAD292" intensity={2.6} distance={6.5} decay={1.8} />
      <pointLight position={[1.8, 2.2, -0.2]} color="#FAD292" intensity={2.6} distance={6.5} decay={1.8} />

      {/* Near-side lower waist wall (split around center sliding doorway x in [-0.68, +0.68]) */}
      <Box size={[3.94, 0.86, 0.10]} pos={[-2.66, 1.04, 1.18]} color={bodyColor} />
      <Box size={[3.94, 0.86, 0.10]} pos={[2.66, 1.04, 1.18]} color={bodyColor} />
      <Box size={[3.92, 0.13, 0.04]} pos={[-2.66, 1.34, 1.22]} color={stripeColor} />
      <Box size={[3.92, 0.13, 0.04]} pos={[2.66, 1.34, 1.22]} color={stripeColor} />
      {/* Upper cant rail & slim mullions framing TRUE PIERCED WINDOWS (y = 1.48..2.54) */}
      <Box size={[9.36, 0.32, 0.12]} pos={[0, 2.68, 1.18]} color="#6E8298" />
      {[-4.56, -3.22, -1.92, -0.70, 0.70, 1.92, 3.22, 4.56].map((mx, mIdx) => (
        <Box key={mIdx} size={[0.11, 1.10, 0.10]} pos={[mx, 2.00, 1.18]} color="#323C4A" />
      ))}
      {[-3.89, -2.57, -1.31, 1.31, 2.57, 3.89].map((gx, gIdx) => (
        <mesh key={gIdx} position={[gx, 2.00, 1.21]} layers={LAYER_FX}>
          <planeGeometry args={[1.16, 1.02]} />
          <meshBasicMaterial color="#FFE8BA" transparent opacity={0.18} />
        </mesh>
      ))}
      {/* Center glazed sliding double doors */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * (0.33 + doorOpen * 0.56), 1.66, 1.21]}>
          <Box size={[0.64, 2.10, 0.06]} pos={[0, 0, 0]} color="#46566A" />
          <mesh position={[0, 0.28, 0.036]} layers={LAYER_FX}>
            <planeGeometry args={[0.44, 1.12]} />
            <meshBasicMaterial color="#E4F0FC" transparent opacity={0.28} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Engine v3.0 Late-Night Street Noodle Cart & Rain Tarpaulin Stall (`<StreetNoodleCartProp>`):
 * Complete with spoked cart wheels, simmering broth cauldron + rising 3D steam, glowing warm bulb,
 * striped rain canopy on poles, stacked ceramic bowls, chopstick holder, and condiment jars!
 */
export const StreetNoodleCartProp: React.FC<{
  pos: V3;
  rotY?: number;
  time: number;
}> = ({ pos, rotY = 0, time }) => {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* Wooden & stainless cart body + spoked push-wheels */}
      <Box size={[1.92, 0.86, 0.78]} pos={[0, 0.62, 0]} color="#7A5A42" />
      <Box size={[2.02, 0.06, 0.86]} pos={[0, 1.06, 0]} color="#A8B2BE" />
      {([-0.68, 0.68] as const).map((wx, wIdx) => (
        <group key={wIdx} position={[wx, 0.28, 0.40]}>
          <mesh>
            <torusGeometry args={[0.26, 0.025, 8, 24]} />
            <meshStandardMaterial color="#2C323C" roughness={0.9} />
          </mesh>
          <Cyl r={0.03} h={0.08} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#7D8694" />
        </group>
      ))}
      {/* Simmering broth cauldron + rising warm 3D steam plumes */}
      <Cyl r={0.22} h={0.26} pos={[-0.48, 1.21, -0.06]} color="#8E98A6" />
      <Cyl r={0.23} h={0.025} pos={[-0.48, 1.34, -0.06]} color="#687280" />
      {[0, 1, 2, 3].map((sIdx) => {
        const p = (time * 0.45 + sIdx * 0.25) % 1;
        return (
          <mesh
            key={sIdx}
            position={[-0.48 + Math.sin(p * 5 + sIdx) * 0.06, 1.40 + p * 0.52, -0.06]}
            layers={LAYER_FX}
          >
            <sphereGeometry args={[0.045 + p * 0.075, 10, 8]} />
            <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - p) * 0.34} depthWrite={false} />
          </mesh>
        );
      })}
      {/* Stacked ceramic noodle bowls & condiment bottles */}
      {[0, 1, 2].map((bIdx) => (
        <Cyl key={bIdx} r={0.075} r2={0.105} h={0.06} pos={[0.22, 1.11 + bIdx * 0.045, 0.04]} color="#EFEAE0" />
      ))}
      <Cyl r={0.045} h={0.14} pos={[0.56, 1.15, -0.10]} color="#8C4E3A" />
      <Cyl r={0.038} h={0.16} pos={[0.68, 1.16, -0.08]} color="#4B6858" />

      {/* 4 corner poles + pitched rain-tarpaulin canopy + glowing warm Edison bulb */}
      {([-0.92, 0.92] as const).map((px) =>
        ([-0.38, 0.96] as const).map((pz, zIdx) => (
          <Cyl key={`${px}-${zIdx}`} r={0.022} h={2.38} pos={[px, 1.19, pz]} color="#53463A" />
        ))
      )}
      <group position={[0, 2.42, 0.28]} rotation={[0.14, 0, 0]}>
        {Array.from({ length: 7 }).map((_, stIdx) => (
          <Box
            key={stIdx}
            size={[0.31, 0.045, 1.76]}
            pos={[-0.93 + stIdx * 0.31, 0, 0]}
            color={stIdx % 2 === 0 ? "#8E4B42" : "#4A627A"}
          />
        ))}
      </group>
      {/* Hanging warm street-stall Edison bulb */}
      <Cyl r={0.008} h={0.28} pos={[0.08, 2.24, 0.24]} color="#2C3038" />
      <mesh position={[0.08, 2.08, 0.24]} layers={LAYER_FX}>
        <sphereGeometry args={[0.055, 12, 10]} />
        <meshBasicMaterial color="#FFF3C8" />
      </mesh>
      <mesh position={[0.08, 2.08, 0.24]} layers={LAYER_FX}>
        <sphereGeometry args={[0.26, 14, 10]} />
        <meshBasicMaterial color="#FFD892" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <pointLight position={[0.08, 2.02, 0.28]} color="#F8CA7E" intensity={3.2} distance={6.4} decay={1.8} />
    </group>
  );
};

// =================================================================================================
// ENGINE v3.1 — HIGH-CONCEPT PHILOSOPHICAL & ARCHITECTURAL 3D METAPHOR PROPS (ep46..ep52)
// =================================================================================================

/**
 * Engine v3.1 Armored Street / Hallway CCTV Surveillance Camera (`<SurveillanceCameraProp>`):
 * Wall/pole mounting plate, articulated swan-neck bracket, weatherproof sunshield housing,
 * multi-stepped glass telephoto lens barrel, IR ring, and blinking red status LED when `active`.
 */
export const SurveillanceCameraProp: React.FC<{
  pos?: V3;
  rotY?: number;
  tilt?: number;
  active?: boolean;
  time?: number;
  scale?: number;
}> = ({
  pos = [0, 0, 0],
  rotY = 0,
  tilt = -0.32,
  active = true,
  time = 0,
  scale = 1,
}) => {
  const panSweep = active ? Math.sin(time * 0.65) * 0.14 : 0;
  const effectiveTilt = active ? tilt : tilt - 0.10;
  const blinkOn = active && Math.sin(time * 4.4) > -0.25;

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      {/* Cast-iron wall/pole mounting plate + 4 corner bolts */}
      <Box size={[0.17, 0.23, 0.036]} pos={[0, 0, 0.018]} color="#353C48" />
      {([-0.055, 0.055] as const).map((bx) =>
        ([-0.08, 0.08] as const).map((by, bIdx) => (
          <Cyl
            key={`${bx}-${bIdx}`}
            r={0.011}
            h={0.022}
            pos={[bx, by, 0.04]}
            rot={[Math.PI / 2, 0, 0]}
            color="#6C7686"
          />
        ))
      )}
      {/* Articulated arm & swivel knuckle + armored cable loop */}
      <Box size={[0.055, 0.055, 0.22]} pos={[0, -0.02, 0.13]} rot={[-0.14, 0, 0]} color="#454E5C" />
      <Cyl r={0.038} h={0.075} pos={[0, 0.01, 0.23]} rot={[0, 0, Math.PI / 2]} color="#2D333E" />
      <Cyl r={0.026} h={0.09} pos={[0, 0.06, 0.23]} color="#535D6C" />
      <mesh position={[0.03, -0.06, 0.14]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.055, 0.008, 6, 14, Math.PI]} />
        <meshStandardMaterial color="#1D2026" roughness={0.9} />
      </mesh>

      {/* Pivoting armored CCTV housing, weather visor, telephoto barrel & status LED */}
      <group position={[0, 0.11, 0.24]} rotation={[-effectiveTilt, panSweep, 0]}>
        {/* Main camera body */}
        <Box size={[0.20, 0.17, 0.38]} pos={[0, 0, 0.06]} color="#CCC7BC" />
        <Box size={[0.17, 0.14, 0.36]} pos={[0, -0.005, 0.065]} color="#424B58" />
        {/* Overhanging armored sunshield hood */}
        <Box size={[0.23, 0.028, 0.44]} pos={[0, 0.095, 0.09]} color="#DDD8CE" />
        <Box size={[0.022, 0.09, 0.42]} pos={[-0.106, 0.055, 0.085]} color="#C2BDB2" />
        <Box size={[0.022, 0.09, 0.42]} pos={[0.106, 0.055, 0.085]} color="#C2BDB2" />

        {/* Stepped lens shroud + dark optical glass */}
        <Cyl r={0.066} r2={0.072} h={0.09} pos={[0, -0.005, 0.27]} rot={[Math.PI / 2, 0, 0]} color="#252A32" />
        <Cyl r={0.050} r2={0.054} h={0.04} pos={[0, -0.005, 0.315]} rot={[Math.PI / 2, 0, 0]} color="#171B22" />
        <mesh position={[0, -0.005, 0.337]} layers={LAYER_FX}>
          <circleGeometry args={[0.044, 18]} />
          <meshBasicMaterial color={active ? "#1D334A" : "#12151A"} />
        </mesh>
        <mesh position={[-0.012, 0.010, 0.339]} layers={LAYER_FX}>
          <circleGeometry args={[0.011, 10]} />
          <meshBasicMaterial color="#9CC4E4" transparent opacity={active ? 0.48 : 0.14} />
        </mesh>

        {/* Active red tally LED + soft spherical glow (zero cone triangles!) */}
        <mesh position={[0.062, 0.048, 0.258]} layers={LAYER_FX}>
          <sphereGeometry args={[0.014, 10, 8]} />
          <meshBasicMaterial color={active ? (blinkOn ? "#FF3B30" : "#9E241E") : "#343840"} />
        </mesh>
        {active && blinkOn ? (
          <mesh position={[0.062, 0.048, 0.262]} layers={LAYER_FX}>
            <sphereGeometry args={[0.048, 10, 8]} />
            <meshBasicMaterial color="#FF4D3D" transparent opacity={0.28} depthWrite={false} />
          </mesh>
        ) : null}
      </group>
    </group>
  );
};

/**
 * Engine v3.1 Monumental Brass & Wrought-Iron Theatrical Balance Scale (`<MonumentalBalanceScale3D>`):
 * Stepped stone/iron plinth, tall central brass/iron pillar, equilibrium dial, pivoting cross-beam,
 * gravity-vertical suspension chains & pans with optional stacked white masonry bricks, black pebble, or flickering warm candle.
 */
export const MonumentalBalanceScale3D: React.FC<{
  pos?: V3;
  rotY?: number;
  tiltAngle?: number;
  scale?: number;
  leftBricks?: number;
  rightPebble?: boolean;
  rightCandle?: boolean;
  time?: number;
}> = ({
  pos = [0, 0, 0],
  rotY = 0,
  tiltAngle = 0,
  scale = 1,
  leftBricks = 0,
  rightPebble = false,
  rightCandle = false,
  time = 0,
}) => {
  const pivotY = 3.12;
  const armHalf = 1.58;
  const chainDrop = 1.46;

  // Exact world-vertical suspension anchor points so pans always hang straight down under gravity!
  const cosT = Math.cos(tiltAngle);
  const sinT = Math.sin(tiltAngle);
  const leftTipX = -armHalf * cosT;
  const leftTipY = pivotY - armHalf * sinT;
  const rightTipX = armHalf * cosT;
  const rightTipY = pivotY + armHalf * sinT;

  const brickCount = Math.max(0, Math.min(36, Math.round(leftBricks)));
  const candleFlicker = 0.88 + 0.12 * Math.sin(time * 9.5);

  const renderSuspendedPan = (tipX: number, tipY: number, cargo: React.ReactNode) => {
    const panY = tipY - chainDrop;
    const lugAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
    const panR = 0.66;
    const chainLen = Math.hypot(panR * 0.88, chainDrop);
    const chainTilt = Math.atan2(panR * 0.88, chainDrop);

    return (
      <group position={[tipX, 0, 0]}>
        {/* Brass shackle ring at beam tip */}
        <mesh position={[0, tipY, 0]}>
          <torusGeometry args={[0.055, 0.014, 8, 18]} />
          <meshStandardMaterial color="#C8A25E" roughness={0.55} />
        </mesh>
        {/* 3 taut iron suspension chains */}
        {lugAngles.map((ang, cIdx) => (
          <group key={cIdx} position={[0, tipY, 0]} rotation={[0, ang, 0]}>
            <Cyl
              r={0.010}
              h={chainLen}
              pos={[(panR * 0.88) / 2, -chainDrop / 2, 0]}
              rot={[0, 0, chainTilt]}
              color="#525A68"
            />
          </group>
        ))}
        {/* Forged brass & iron weighing dish */}
        <group position={[0, panY, 0]}>
          <Cyl r={panR} r2={panR * 0.86} h={0.07} pos={[0, 0, 0]} color="#9E7D46" />
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.036, 0]}>
            <torusGeometry args={[panR * 0.96, 0.024, 8, 28]} />
            <meshStandardMaterial color="#C9A462" roughness={0.58} />
          </mesh>
          <Cyl r={panR * 0.90} h={0.02} pos={[0, 0.032, 0]} color="#39414E" />
          {cargo}
        </group>
      </group>
    );
  };

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      {/* Stepped monumental plinth base & central iron/brass column */}
      <Box size={[1.38, 0.16, 1.38]} pos={[0, 0.08, 0]} color="#3E4552" />
      <Box size={[1.04, 0.18, 1.04]} pos={[0, 0.25, 0]} color="#4B5362" />
      <Cyl r={0.34} r2={0.42} h={0.22} pos={[0, 0.45, 0]} color="#8C6E3E" />
      <Cyl r={0.11} r2={0.15} h={2.58} pos={[0, 1.84, 0]} color="#363E4A" />
      {/* Decorative brass collar rings along central pillar */}
      {[0.96, 1.78, 2.58].map((cy, rIdx) => (
        <Cyl key={rIdx} r={0.155} h={0.08} pos={[0, cy, 0]} color="#C49E5A" />
      ))}

      {/* Central equilibrium dial ring + finial spire + tilting needle */}
      <mesh position={[0, pivotY, 0]}>
        <torusGeometry args={[0.28, 0.032, 10, 28]} />
        <meshStandardMaterial color="#CFA964" roughness={0.52} />
      </mesh>
      <Cyl r={0.016} r2={0.052} h={0.38} pos={[0, pivotY + 0.46, 0]} color="#C49E5A" />
      <group position={[0, pivotY, 0.05]} rotation={[0, 0, tiltAngle * 1.35]}>
        <Cyl r={0.008} r2={0.024} h={0.44} pos={[0, 0.18, 0]} color="#E6C47E" />
      </group>

      {/* Pivoting forged cross-beam */}
      <group position={[0, pivotY, 0]} rotation={[0, 0, tiltAngle]}>
        <Box size={[armHalf * 2.04, 0.11, 0.10]} pos={[0, 0, 0]} color="#B89352" />
        <Box size={[0.52, 0.18, 0.14]} pos={[0, 0, 0]} color="#464F5E" />
        <Cyl r={0.055} h={0.18} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#DFBC76" />
        <Cyl r={0.048} h={0.13} pos={[-armHalf, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#DFBC76" />
        <Cyl r={0.048} h={0.13} pos={[armHalf, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#DFBC76" />
      </group>

      {/* Left Pan: optional stacked white masonry bricks */}
      {renderSuspendedPan(
        leftTipX,
        leftTipY,
        brickCount > 0 ? (
          <group position={[0, 0.045, 0]}>
            {Array.from({ length: brickCount }).map((_, bIdx) => {
              const layer = Math.floor(bIdx / 6);
              const slot = bIdx % 6;
              const col = (slot % 3) - 1;
              const row = Math.floor(slot / 3) - 0.5;
              const rotLayer = layer % 2 === 0 ? 0 : Math.PI / 2;
              const shrink = Math.max(0.72, 1 - layer * 0.04);
              return (
                <group key={bIdx} position={[0, layer * 0.095 + 0.045, 0]} rotation={[0, rotLayer + layer * 0.05, 0]}>
                  <Box
                    size={[0.25 * shrink, 0.086, 0.13 * shrink]}
                    pos={[col * 0.27 * shrink, 0, row * 0.16 * shrink]}
                    color={bIdx % 3 === 0 ? "#F4EFE4" : bIdx % 3 === 1 ? "#EAE3D5" : "#DFD7C7"}
                  />
                </group>
              );
            })}
          </group>
        ) : null
      )}

      {/* Right Pan: optional black pebble and/or flickering warm candle */}
      {renderSuspendedPan(
        rightTipX,
        rightTipY,
        <group position={[0, 0.045, 0]}>
          {rightPebble ? (
            <mesh position={[rightCandle ? -0.18 : 0, 0.055, 0]} scale={[1.18, 0.82, 0.96]} castShadow>
              <dodecahedronGeometry args={[0.075, 0]} />
              <meshStandardMaterial color="#17191E" roughness={0.88} />
            </mesh>
          ) : null}
          {rightCandle ? (
            <group position={[0, 0, 0]}>
              {/* Dark stone cluster base + small ivory wax candle & warm flickering flame */}
              {[
                [-0.14, 0.05, 0.08, 0.11],
                [0.15, 0.05, -0.06, 0.10],
                [0.02, 0.06, 0.14, 0.09],
                [-0.04, 0.06, -0.12, 0.10],
              ].map(([sx, sy, sz, sr], sIdx) => (
                <mesh key={sIdx} position={[sx, sy, sz]} castShadow>
                  <dodecahedronGeometry args={[sr, 0]} />
                  <meshStandardMaterial color="#272B33" roughness={0.92} />
                </mesh>
              ))}
              <Cyl r={0.075} r2={0.095} h={0.035} pos={[0, 0.10, 0]} color="#B89352" />
              <Cyl r={0.038} r2={0.042} h={0.22} pos={[0, 0.22, 0]} color="#F5EFE2" />
              <Cyl r={0.005} h={0.03} pos={[0, 0.34, 0]} color="#23201D" />
              <mesh position={[0, 0.375, 0]} scale={[0.7, 1.35 * candleFlicker, 0.7]} layers={LAYER_FX}>
                <sphereGeometry args={[0.028, 10, 8]} />
                <meshBasicMaterial color="#FFE59E" />
              </mesh>
              <mesh position={[0, 0.38, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.19 * candleFlicker, 14, 10]} />
                <meshBasicMaterial color="#FFC870" transparent opacity={0.24} depthWrite={false} />
              </mesh>
              <pointLight position={[0, 0.42, 0.08]} color="#FFCA7A" intensity={2.4 * candleFlicker} distance={4.8} decay={1.8} />
            </group>
          ) : null}
        </group>
      )}
    </group>
  );
};

/**
 * Engine v3.1 Panoramic Framed Glass Skyscraper Elevator (`<GlassElevatorCar3D>`):
 * Corner-mullioned panoramic glass cabin (ZERO center column blocking a character's face at x = 0!),
 * waist-height brass handrails, sliding double glass doors (`doorOpen` 0..1), semicircular floor dial (`floorProgress` 0..1),
 * and exterior steel shaft guide rails. Floor surface sits cleanly at local `y = 0`.
 */
export const GlassElevatorCar3D: React.FC<{
  pos?: V3;
  rotY?: number;
  doorOpen?: number;
  floorProgress?: number;
  scale?: number;
}> = ({
  pos = [0, 0, 0],
  rotY = 0,
  doorOpen = 0,
  floorProgress = 0,
  scale = 1,
}) => {
  const openAmt = Math.max(0, Math.min(1, doorOpen));
  const flProg = Math.max(0, Math.min(1, floorProgress));
  const w = 2.48;
  const d = 1.96;
  const h = 2.74;
  // Needle sweeps from -75 deg (floor 01) to +75 deg (penthouse)
  const dialAngle = (0.5 - flProg) * 2.55;

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      {/* Cabin base platform (top surface at y = 0 so character feet rest cleanly with zero clipping) */}
      <Box size={[w + 0.14, 0.16, d + 0.14]} pos={[0, -0.08, 0]} color="#2E3542" />
      <Box size={[w - 0.06, 0.02, d - 0.06]} pos={[0, -0.005, 0]} color="#473B32" />
      {/* Brass floor perimeter trim */}
      <Box size={[w - 0.16, 0.014, 0.035]} pos={[0, 0.004, d / 2 - 0.10]} color="#C8A25E" />
      <Box size={[w - 0.16, 0.014, 0.035]} pos={[0, 0.004, -d / 2 + 0.10]} color="#C8A25E" />

      {/* 4 corner structural columns ONLY (leaves center span x in [-1.14, +1.14] 100% unobstructed!) */}
      {([-w / 2 + 0.05, w / 2 - 0.05] as const).map((cx) =>
        ([-d / 2 + 0.05, d / 2 - 0.05] as const).map((cz, zIdx) => (
          <Box key={`${cx}-${zIdx}`} size={[0.095, h, 0.095]} pos={[cx, h / 2, cz]} color="#363F4D" />
        ))
      )}

      {/* Panoramic glass back & side panes on LAYER_FX */}
      <mesh position={[0, h / 2, -d / 2 + 0.04]} layers={LAYER_FX}>
        <planeGeometry args={[w - 0.18, h - 0.22]} />
        <meshBasicMaterial color="#BBD4EC" transparent opacity={0.16} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <mesh key={side} position={[side * (w / 2 - 0.04), h / 2, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[d - 0.18, h - 0.22]} />
          <meshBasicMaterial color="#BBD4EC" transparent opacity={0.15} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Waist-height polished brass handrails (y = 0.94 — well below character chest/head!) */}
      <Cyl r={0.020} h={w - 0.26} pos={[0, 0.94, -d / 2 + 0.11]} rot={[0, 0, Math.PI / 2]} color="#CFA864" />
      <Cyl r={0.020} h={d - 0.28} pos={[-w / 2 + 0.11, 0.94, 0]} rot={[Math.PI / 2, 0, 0]} color="#CFA864" />
      <Cyl r={0.020} h={d - 0.28} pos={[w / 2 - 0.11, 0.94, 0]} rot={[Math.PI / 2, 0, 0]} color="#CFA864" />

      {/* Sliding panoramic glass double doors at front (z = +d/2 - 0.03) */}
      {([-1, 1] as const).map((side) => {
        const doorW = (w - 0.22) / 2;
        const slideX = side * (doorW / 2 + openAmt * (doorW * 0.92));
        return (
          <group key={`door-${side}`} position={[slideX, 1.24, d / 2 - 0.03]}>
            {/* Top & bottom brass door shoes ONLY — frameless vertical glass meeting edge so face at x=0 is never blocked! */}
            <Box size={[doorW, 0.07, 0.045]} pos={[0, 1.18, 0]} color="#B69252" />
            <Box size={[doorW, 0.09, 0.045]} pos={[0, -1.19, 0]} color="#B69252" />
            <Box size={[0.045, 2.34, 0.045]} pos={[side * (doorW / 2 - 0.022), 0, 0]} color="#414B5A" />
            <mesh layers={LAYER_FX}>
              <planeGeometry args={[doorW - 0.04, 2.28]} />
              <meshBasicMaterial color="#CBE0F4" transparent opacity={0.17} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
            {/* Low waist-level brass pull handle (y = 0.94 world) */}
            <Cyl r={0.011} h={0.22} pos={[-side * (doorW / 2 - 0.09), -0.30, 0.035]} color="#DFBC76" />
          </group>
        );
      })}

      {/* Upper crown cornice, warm recessed ceiling diffuser & vintage semicircular brass floor indicator dial */}
      <Box size={[w + 0.10, 0.16, d + 0.10]} pos={[0, h + 0.04, 0]} color="#343D4B" />
      <Box size={[w + 0.04, 0.05, d + 0.04]} pos={[0, h - 0.05, 0]} color="#B69252" />
      <mesh position={[0, h - 0.08, 0]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[w - 0.56, d - 0.56]} />
        <meshBasicMaterial color="#FFE7B6" transparent opacity={0.86} />
      </mesh>
      <pointLight position={[0, h - 0.25, 0.1]} color="#FAD496" intensity={2.8} distance={5.6} decay={1.8} />

      {/* Semicircular brass floor dial above front transom */}
      <group position={[0, h - 0.14, d / 2 + 0.04]}>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[0.22, 0.018, 8, 22, Math.PI]} />
          <meshStandardMaterial color="#D4AE6A" roughness={0.52} />
        </mesh>
        <mesh position={[0, 0.01, -0.005]} layers={LAYER_FX}>
          <circleGeometry args={[0.21, 20, 0, Math.PI]} />
          <meshBasicMaterial color="#1F2530" />
        </mesh>
        {Array.from({ length: 7 }).map((_, tIdx) => {
          const ang = (tIdx / 6) * Math.PI;
          return (
            <Box
              key={tIdx}
              size={[0.014, 0.036, 0.012]}
              pos={[Math.cos(ang) * 0.17, Math.sin(ang) * 0.17, 0.006]}
              rot={[0, 0, ang - Math.PI / 2]}
              color="#EAD29E"
            />
          );
        })}
        <group position={[0, 0.02, 0.012]} rotation={[0, 0, dialAngle]}>
          <Box size={[0.016, 0.16, 0.012]} pos={[0, 0.07, 0]} color="#F2B85C" />
        </group>
      </group>

      {/* Exterior steel shaft guide rails & suspension hoist cables */}
      {([-w / 2 - 0.18, w / 2 + 0.18] as const).map((rx, rIdx) => (
        <group key={rIdx} position={[rx, h / 2, -0.35]}>
          <Box size={[0.07, h + 3.6, 0.09]} pos={[0, 0.4, 0]} color="#262D38" />
          <Box size={[0.14, 0.18, 0.16]} pos={[rIdx === 0 ? 0.08 : -0.08, -h / 2 + 0.22, 0]} color="#4D5768" />
          <Box size={[0.14, 0.18, 0.16]} pos={[rIdx === 0 ? 0.08 : -0.08, h / 2 - 0.12, 0]} color="#4D5768" />
        </group>
      ))}
      {([-0.22, 0, 0.22] as const).map((cx, cIdx) => (
        <Cyl key={cIdx} r={0.011} h={2.8} pos={[cx, h + 1.48, 0]} color="#4A5362" />
      ))}
    </group>
  );
};

/**
 * Engine v3.1 Theatrical Overhead Marionette Cross-Bar & Severable Puppet Strings (`<MarionetteStrings3D>`):
 * Wooden X-control bar rocking gently overhead + 6 taut ink/silver puppet strings descending to wrists, shoulders & crown
 * that part, slacken, and retract upward cleanly as `cutProgress` goes `0 -> 1`.
 */
export const MarionetteStrings3D: React.FC<{
  pos?: V3;
  rotY?: number;
  spread?: number;
  height?: number;
  cutProgress?: number;
  time?: number;
  scale?: number;
}> = ({
  pos = [0, 0, 0],
  rotY = 0,
  spread = 0.68,
  height = 2.48,
  cutProgress = 0,
  time = 0,
  scale = 1,
}) => {
  const cut = Math.max(0, Math.min(1, cutProgress));
  const quantTime = Math.floor(time * 12) / 12;
  const quantCut = Math.round(cut * 40) / 40;
  const barRockZ = Math.sin(quantTime * 2.1) * 0.09 * (1 - quantCut * 0.7);
  const barRockX = Math.cos(quantTime * 1.6) * 0.05 * (1 - quantCut * 0.7);

  const anchors = useMemo(
    () => [
      { top: [-spread * 0.68, 0, 0.28] as V3, bot: [-spread * 0.52, 0.92, 0.24] as V3 },
      { top: [spread * 0.68, 0, 0.28] as V3, bot: [spread * 0.52, 0.92, 0.24] as V3 },
      { top: [-spread * 0.44, 0, -0.26] as V3, bot: [-spread * 0.30, 1.36, 0.02] as V3 },
      { top: [spread * 0.44, 0, -0.26] as V3, bot: [spread * 0.30, 1.36, 0.02] as V3 },
      { top: [-spread * 0.16, 0, 0.08] as V3, bot: [-spread * 0.10, 1.70, 0.02] as V3 },
      { top: [spread * 0.16, 0, -0.08] as V3, bot: [spread * 0.10, 1.70, -0.02] as V3 },
    ],
    [spread]
  );

  const stringGeos = useMemo(() => {
    const upper: THREE.TubeGeometry[] = [];
    const lower: THREE.TubeGeometry[] = [];
    anchors.forEach((a, idx) => {
      const tx = a.top[0];
      const ty = height + a.top[1] + tx * Math.sin(barRockZ);
      const tz = a.top[2];
      const bx = a.bot[0];
      const by = a.bot[1] + Math.sin(quantTime * 3.4 + idx) * 0.03 * (1 - quantCut);
      const bz = a.bot[2];

      if (quantCut <= 0.01) {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 10; i++) {
          const u = i / 10;
          const bow = Math.sin(u * Math.PI) * 0.025 * Math.sin(quantTime * 2.5 + idx);
          pts.push(new THREE.Vector3(tx + (bx - tx) * u + bow, ty + (by - ty) * u, tz + (bz - tz) * u));
        }
        upper.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.0075, 5, false));
      } else {
        // Severed at mid-span ~46% down: upper half retracts & curls toward X-bar; lower half droops
        const splitY = by + (ty - by) * 0.52;
        const retractEndY = splitY + (ty - splitY) * Math.min(0.82, quantCut * 0.88);
        const upPts: THREE.Vector3[] = [];
        for (let i = 0; i <= 8; i++) {
          const u = i / 8;
          const curl = Math.pow(u, 1.8) * quantCut * 0.22 * (idx % 2 === 0 ? -1 : 1);
          upPts.push(
            new THREE.Vector3(
              tx + (bx - tx) * 0.45 * u * (1 - quantCut * 0.6) + curl,
              ty + (retractEndY - ty) * u,
              tz + Math.sin(u * Math.PI * 2 + idx) * quantCut * 0.12
            )
          );
        }
        upper.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(upPts), 10, 0.0075, 5, false));

        if (quantCut < 0.92) {
          const dropTopY = Math.max(by + 0.08, splitY - quantCut * 0.72);
          const lowPts = [
            new THREE.Vector3(bx + (idx % 2 === 0 ? -0.08 : 0.08) * quantCut, dropTopY, bz + 0.06 * quantCut),
            new THREE.Vector3(bx + (idx % 2 === 0 ? -0.05 : 0.05) * quantCut, (dropTopY + by) * 0.5 - 0.06 * quantCut, bz + 0.04 * quantCut),
            new THREE.Vector3(bx, by, bz),
          ];
          lower.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lowPts), 8, 0.0065, 5, false));
        }
      }
    });
    return { upper, lower };
  }, [anchors, height, barRockZ, quantTime, quantCut]);

  useEffect(
    () => () => {
      stringGeos.upper.forEach((g) => g.dispose());
      stringGeos.lower.forEach((g) => g.dispose());
    },
    [stringGeos]
  );

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      {/* Overhead wooden theatrical marionette X-control bar */}
      <group position={[0, height + quantCut * 0.28, 0]} rotation={[barRockX, 0, barRockZ]}>
        <Box size={[spread * 1.56, 0.06, 0.095]} pos={[0, 0, 0]} rot={[0, 0.36, 0]} color="#6E4E36" />
        <Box size={[spread * 1.56, 0.06, 0.095]} pos={[0, 0.02, 0]} rot={[0, -0.36, 0]} color="#5C402B" />
        <Cyl r={0.055} h={0.11} pos={[0, 0.02, 0]} color="#B89352" />
        <mesh position={[0, 0.11, 0]}>
          <torusGeometry args={[0.055, 0.013, 8, 16]} />
          <meshStandardMaterial color="#CFA864" roughness={0.55} />
        </mesh>
        <Cyl r={0.010} h={1.65} pos={[0, 0.94, 0]} color="#22252C" />
        {/* Brass string-pin pegs along cross-bar tips */}
        {anchors.map((a, pIdx) => (
          <Cyl key={pIdx} r={0.016} h={0.09} pos={[a.top[0], -0.02, a.top[2]]} color="#CFA864" />
        ))}
      </group>

      {/* Upper taut / retracting strings */}
      {stringGeos.upper.map((g, i) => (
        <mesh key={`up-${i}`} geometry={g} layers={LAYER_FX}>
          <meshBasicMaterial color="#DCD6C8" transparent opacity={0.82 - quantCut * 0.22} />
        </mesh>
      ))}
      {/* Lower severed falling thread remnants */}
      {stringGeos.lower.map((g, i) => (
        <mesh key={`lo-${i}`} geometry={g} layers={LAYER_FX}>
          <meshBasicMaterial color="#CFC8BA" transparent opacity={Math.max(0, 0.76 * (1 - quantCut))} />
        </mesh>
      ))}
      {/* Golden release spark at sever moment */}
      {quantCut > 0.04 && quantCut < 0.62
        ? anchors.slice(0, 4).map((a, sIdx) => (
            <mesh
              key={`sp-${sIdx}`}
              position={[a.bot[0] * 1.05, a.bot[1] + (height - a.bot[1]) * 0.50, a.bot[2]]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.036 * (1 - quantCut), 8, 8]} />
              <meshBasicMaterial color="#FFE39A" transparent opacity={0.85 - quantCut} depthWrite={false} />
            </mesh>
          ))
        : null}
    </group>
  );
};

/**
 * Engine v3.1 Hand-Crafted Gouache/Ink WWII Twin-Propeller Bomber (`<VintageBomberModel3D>`):
 * Fuselage along Z (nose +Z, tail -Z), wings along X, twin radial engine nacelles with spinning 3-blade propellers,
 * H-tail twin vertical stabilizers, optional Abraham Wald crimson bullet-hit discs on wings/fuselage (`showRedHits` —
 * leaving cockpit & engines conspicuously untouched!), and fractured starboard wing structure (`brokenWing`).
 */
export const VintageBomberModel3D: React.FC<{
  pos?: V3;
  rotY?: number;
  pitch?: number;
  roll?: number;
  scale?: number;
  showRedHits?: boolean;
  brokenWing?: boolean;
  time?: number;
}> = ({
  pos = [0, 0, 0],
  rotY = 0,
  pitch = 0,
  roll = 0,
  scale = 1,
  showRedHits = false,
  brokenWing = false,
  time = 0,
}) => {
  const hullUpper = brokenWing ? "#434B46" : "#566358";
  const hullBelly = brokenWing ? "#616A70" : "#7E8A90";
  const trimBand = "#C8A65E";
  const propSpin = brokenWing ? 0.42 : time * 13.5;

  // Abraham Wald survivorship hit pattern: dense red hits on outer wings, mid/rear fuselage & tail — ZERO on engines or cockpit!
  const redHitSpots: Array<{ p: V3; r: V3; rad?: number }> = [
    // Port wing (-X) hits
    { p: [-1.18, 0.055, 0.06], r: [-Math.PI / 2, 0, 0], rad: 0.052 },
    { p: [-1.36, 0.065, -0.08], r: [-Math.PI / 2, 0, 0], rad: 0.046 },
    { p: [-1.02, 0.048, -0.14], r: [-Math.PI / 2, 0, 0], rad: 0.048 },
    { p: [-1.52, 0.074, 0.02], r: [-Math.PI / 2, 0, 0], rad: 0.044 },
    { p: [-0.34, 0.036, -0.10], r: [-Math.PI / 2, 0, 0], rad: 0.045 },
    // Starboard wing (+X) hits
    { p: [1.14, 0.055, 0.08], r: [-Math.PI / 2, 0, 0], rad: 0.052 },
    { p: [1.34, 0.065, -0.06], r: [-Math.PI / 2, 0, 0], rad: 0.048 },
    { p: [1.48, 0.072, 0.04], r: [-Math.PI / 2, 0, 0], rad: 0.044 },
    { p: [1.04, 0.048, -0.15], r: [-Math.PI / 2, 0, 0], rad: 0.046 },
    { p: [0.36, 0.036, -0.08], r: [-Math.PI / 2, 0, 0], rad: 0.045 },
    // Mid & aft fuselage flank hits (both sides)
    { p: [-0.215, 0.05, -0.18], r: [0, -Math.PI / 2, 0], rad: 0.046 },
    { p: [-0.205, -0.04, -0.42], r: [0, -Math.PI / 2, 0], rad: 0.048 },
    { p: [-0.175, 0.06, -0.68], r: [0, -Math.PI / 2, 0], rad: 0.044 },
    { p: [0.215, 0.04, -0.22], r: [0, Math.PI / 2, 0], rad: 0.046 },
    { p: [0.205, -0.03, -0.48], r: [0, Math.PI / 2, 0], rad: 0.050 },
    { p: [0.175, 0.05, -0.72], r: [0, Math.PI / 2, 0], rad: 0.044 },
    // Tailplane stabilizer hits
    { p: [-0.38, 0.085, -1.08], r: [-Math.PI / 2, 0, 0], rad: 0.044 },
    { p: [0.36, 0.085, -1.10], r: [-Math.PI / 2, 0, 0], rad: 0.044 },
  ];

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      <group rotation={[pitch, 0, roll]}>
        {/* Multi-section tapered fuselage along Z */}
        <Cyl r={0.18} r2={0.22} h={0.62} pos={[0, 0.01, 0.56]} rot={[Math.PI / 2, 0, 0]} color={hullUpper} />
        <Cyl r={0.22} r2={0.21} h={0.82} pos={[0, 0.01, -0.12]} rot={[Math.PI / 2, 0, 0]} color={hullUpper} />
        <Cyl r={0.21} r2={0.11} h={0.78} pos={[0, 0.03, -0.88]} rot={[Math.PI / 2, 0, 0]} color={hullUpper} />
        {/* Lighter gouache belly strip + yellow-ochre squadron band */}
        <Box size={[0.32, 0.10, 1.32]} pos={[0, -0.14, 0.06]} color={hullBelly} />
        <Cyl r={0.195} r2={0.185} h={0.11} pos={[0, 0.02, -0.60]} rot={[Math.PI / 2, 0, 0]} color={trimBand} />
        {/* Glazed bombardier nose dome (+Z) */}
        <mesh position={[0, -0.01, 0.88]}>
          <sphereGeometry args={[0.175, 14, 12]} />
          <meshStandardMaterial color="#8EA8BE" roughness={0.55} />
        </mesh>
        <Cyl r={0.178} h={0.04} pos={[0, -0.01, 0.86]} rot={[Math.PI / 2, 0, 0]} color="#363E3A" />

        {/* Framed greenhouse cockpit canopy (untouched in Wald diagram!) */}
        <group position={[0, 0.22, 0.36]}>
          <Box size={[0.25, 0.16, 0.48]} pos={[0, 0, 0]} color="#353E3A" />
          <mesh position={[0, 0.01, 0.242]} rotation={[-0.35, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.21, 0.14]} />
            <meshBasicMaterial color="#B8D2E8" transparent opacity={0.55} />
          </mesh>
          {([-1, 1] as const).map((s) => (
            <mesh key={s} position={[s * 0.127, 0.01, 0]} rotation={[0, (s * Math.PI) / 2, 0]} layers={LAYER_FX}>
              <planeGeometry args={[0.40, 0.11]} />
              <meshBasicMaterial color="#B8D2E8" transparent opacity={0.48} />
            </mesh>
          ))}
        </group>

        {/* Port Wing (-X): full intact tapered wing with slight dihedral */}
        <group position={[0, 0, 0.04]} rotation={[0, 0, -0.045]}>
          <Box size={[0.92, 0.075, 0.56]} pos={[-0.62, 0.01, 0]} color={hullUpper} />
          <Box size={[0.78, 0.058, 0.42]} pos={[-1.42, 0.015, -0.03]} rot={[0, 0.08, 0]} color={hullUpper} />
          <Box size={[0.72, 0.025, 0.10]} pos={[-1.36, 0.01, -0.22]} color="#465248" />
        </group>

        {/* Starboard Wing (+X): either intact OR fractured midway when `brokenWing={true}` */}
        {brokenWing ? (
          <group position={[0, 0, 0.04]}>
            {/* Inner wing stub + jagged exposed aluminum structural wing-spars */}
            <Box size={[0.74, 0.075, 0.56]} pos={[0.52, 0.01, 0]} rot={[0, 0, 0.04]} color={hullUpper} />
            <Box size={[0.32, 0.028, 0.04]} pos={[0.96, 0.02, 0.11]} rot={[0, 0.12, -0.18]} color="#9BA4AE" />
            <Box size={[0.26, 0.026, 0.04]} pos={[0.93, -0.01, -0.09]} rot={[0, -0.18, -0.26]} color="#858E98" />
            {/* Severed outer wing panel drooping downward at fracture angle */}
            <group position={[1.02, -0.12, -0.04]} rotation={[0.16, -0.22, -0.52]}>
              <Box size={[0.76, 0.056, 0.40]} pos={[0.36, 0, 0]} color="#3B433E" />
            </group>
          </group>
        ) : (
          <group position={[0, 0, 0.04]} rotation={[0, 0, 0.045]}>
            <Box size={[0.92, 0.075, 0.56]} pos={[0.62, 0.01, 0]} color={hullUpper} />
            <Box size={[0.78, 0.058, 0.42]} pos={[1.42, 0.015, -0.03]} rot={[0, -0.08, 0]} color={hullUpper} />
            <Box size={[0.72, 0.025, 0.10]} pos={[1.36, 0.01, -0.22]} color="#465248" />
          </group>
        )}

        {/* Twin Radial Engine Nacelles & Spinning 3-Blade Propellers (untouched in Wald diagram!) */}
        {([-0.68, 0.68] as const).map((ex, eIdx) => (
          <group key={eIdx} position={[ex, -0.02, 0.34]}>
            <Cyl r={0.145} r2={0.125} h={0.54} pos={[0, 0, -0.08]} rot={[Math.PI / 2, 0, 0]} color="#465148" />
            <Cyl r={0.150} r2={0.142} h={0.10} pos={[0, 0, 0.18]} rot={[Math.PI / 2, 0, 0]} color="#2A302E" />
            {/* Tapered propeller spinner hub (Cyl r -> r2, zero coneGeometry!) */}
            <Cyl r={0.014} r2={0.056} h={0.11} pos={[0, 0, 0.27]} rot={[Math.PI / 2, 0, 0]} color="#C8A65E" />
            <group position={[0, 0, 0.25]} rotation={[0, 0, propSpin + eIdx * 1.1]}>
              {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((bAng, bIdx) => (
                <group key={bIdx} rotation={[0, 0, bAng]}>
                  <Box size={[0.038, 0.34, 0.012]} pos={[0, 0.19, 0]} rot={[0, 0.18, 0]} color="#202328" />
                  <Box size={[0.036, 0.045, 0.013]} pos={[0, 0.34, 0]} color={trimBand} />
                </group>
              ))}
            </group>
            {!brokenWing ? (
              <mesh position={[0, 0, 0.255]} layers={LAYER_FX}>
                <ringGeometry args={[0.07, 0.36, 24]} />
                <meshBasicMaterial color="#DCE4EC" transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} />
              </mesh>
            ) : null}
          </group>
        ))}

        {/* Twin-fin H-Tail horizontal & vertical stabilizers */}
        <Box size={[1.18, 0.048, 0.30]} pos={[0, 0.06, -1.10]} color={hullUpper} />
        {([-0.56, 0.56] as const).map((tx, tIdx) => (
          <group key={tIdx} position={[tx, 0.14, -1.10]}>
            <Box size={[0.048, 0.44, 0.32]} pos={[0, 0.06, 0]} color={hullUpper} />
            <Box size={[0.044, 0.40, 0.09]} pos={[0, 0.06, -0.17]} color={trimBand} />
          </group>
        ))}

        {/* Abraham Wald Crimson Bullet-Mark Clusters (wings, mid/rear fuselage & tail ONLY!) */}
        {showRedHits
          ? redHitSpots.map((h, hIdx) => {
              const rad = h.rad ?? 0.046;
              return (
                <group key={hIdx} position={h.p} rotation={h.r}>
                  <mesh layers={LAYER_FX}>
                    <circleGeometry args={[rad * 1.28, 12]} />
                    <meshBasicMaterial color="#F7EFE0" side={THREE.DoubleSide} />
                  </mesh>
                  <mesh position={[0, 0, 0.002]} layers={LAYER_FX}>
                    <circleGeometry args={[rad, 12]} />
                    <meshBasicMaterial color="#DC382C" side={THREE.DoubleSide} />
                  </mesh>
                </group>
              );
            })
          : null}
      </group>
    </group>
  );
};
