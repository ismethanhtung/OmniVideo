// EP23 ACT III — "Giải phẫu tâm lý: Vì sao người ta không tôn trọng sự dễ dãi?" (Engine v2.5)
// Bespoke museum-grade sets: ScarcityShopfrontSet, BoundaryChalkboardSet, HallwayMirrorTruthSet,
// CrowdDodgingPlazaSet, RooftopChainLinkSunsetSet, RainyWindowCafeOtsSet.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  melancholyAlleyLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  UrbanApartmentFacade,
  ChainLinkFence,
  DrinkMugProp,
  ProceduralNPC,
  LushPottedPlant,
} from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";

export const scarcityLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#36302B",
  sun: { pos: [3, 8, 4], color: "#F6D6A4", intensity: 1.55, shadow: 18 },
  hemi: { sky: "#968A78", ground: "#342E28", intensity: 0.50 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.54,
  bloom: 0.46,
  aperture: 0.28,
};

export const boundaryClassLook: Look = {
  ...nostalgicDuskLook,
  fog: "#6C645A",
  sun: { pos: [-6, 6, 4], color: "#F8D8A6", intensity: 1.65, shadow: 18 },
  hemi: { sky: "#B8AE9E", ground: "#463E36", intensity: 0.52 },
  ambient: 0.14,
  exposure: 0.95,
  vignette: 0.50,
  bloom: 0.38,
  aperture: 0.26,
};

export const mirrorTruthLook: Look = {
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

export const plazaCrowdLook: Look = {
  ...mutedOfficeLook,
  fog: "#7C828C",
  sun: { pos: [5, 10, 4], color: "#EDE4D4", intensity: 1.48, shadow: 24 },
  hemi: { sky: "#A2AAB6", ground: "#464C54", intensity: 0.56 },
  ambient: 0.15,
  exposure: 0.94,
  vignette: 0.50,
  bloom: 0.38,
  aperture: 0.24,
};

export const rooftopSunsetLook: Look = {
  ...melancholyAlleyLook,
  fog: "#4B4850",
  sun: { pos: [-5, 6, -6], color: "#F2BC7C", intensity: 1.45, shadow: 22 },
  hemi: { sky: "#8E8494", ground: "#363840", intensity: 0.48 },
  ambient: 0.13,
  exposure: 0.90,
  vignette: 0.56,
  bloom: 0.48,
  aperture: 0.26,
};

export const rainyCafeLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#263040",
  sun: { pos: [2.5, 4.5, 3.0], color: "#F6D096", intensity: 1.5, shadow: 14 },
  hemi: { sky: "#7C92B0", ground: "#342C28", intensity: 0.48 },
  ambient: 0.14,
  exposure: 0.94,
  vignette: 0.54,
  bloom: 0.44,
  aperture: 0.44,
};

/** Shot 13 — Surreal Scarcity Exhibition: Overflowing Cheap "YES" Bin vs Single Glowing Rare Pedestal */
export const ScarcityShopfrontSet: React.FC<{ time: number }> = ({ time }) => {
  const checkerTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      const n = 8, sz = 64;
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? "#CFC5B4" : "#28282C";
          ctx.fillRect(x * sz, y * sz, sz, sz);
        }
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => checkerTex.dispose(), [checkerTex]);

  return (
    <group>
      <mesh position={[0, 0.01, -1.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[10, 12]} />
        <meshStandardMaterial map={checkerTex} roughness={0.86} />
      </mesh>
      <Box size={[11, 0.2, 13]} pos={[0, -0.1, -1.5]} color="#342E28" />
      <Box size={[11, 5.4, 0.2]} pos={[0, 2.6, -4.6]} color="#8C765E" />
      <Box size={[0.2, 5.4, 13]} pos={[-4.8, 2.6, -1.5]} color="#7D6852" />
      <Box size={[0.2, 5.4, 13]} pos={[4.8, 2.6, -1.5]} color="#7D6852" />

      {/* LEFT SIDE: Dusty Bargain Bin overflowing with 16 cheap grey "YES" blocks */}
      <group position={[-1.65, 0, -1.8]}>
        <Box size={[1.55, 0.85, 1.15]} pos={[0, 0.425, 0]} color="#4B4846" />
        {Array.from({ length: 14 }).map((_, i) => (
          <Box
            key={i}
            size={[0.32, 0.14, 0.28]}
            pos={[((i % 4) - 1.5) * 0.34, 0.94 + Math.floor(i / 4) * 0.14, ((i % 3) - 1) * 0.26]}
            rot={[0.1 * (i % 3), i * 0.45, 0.08 * (i % 2)]}
            color={i % 2 === 0 ? "#8B8E92" : "#767A80"}
          />
        ))}
      </group>

      {/* RIGHT SIDE: Spotlight Pedestal holding ONE radiant rare golden emblem */}
      <group position={[1.65, 0, -1.8]}>
        <Box size={[1.05, 1.12, 1.05]} pos={[0, 0.56, 0]} color="#3A322C" />
        <Box size={[1.12, 0.08, 1.12]} pos={[0, 1.14, 0]} color="#5C4C3E" />
        <mesh position={[0, 1.68, 0]} layers={LAYER_FX}>
          <boxGeometry args={[0.88, 0.96, 0.88]} />
          <meshBasicMaterial color="#EBF2FA" transparent opacity={0.14} depthWrite={false} />
        </mesh>
        {/* Floating radiant golden octahedron crystal */}
        <mesh position={[0, 1.64 + Math.sin(time * 2.2) * 0.05, 0]} rotation={[0.3, time * 0.9, 0.2]} layers={LAYER_FX}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshBasicMaterial color="#FFE29A" toneMapped={false} />
        </mesh>
        {/* Soft volumetric spotlight cone */}
        <mesh position={[0, 2.7, 0]} layers={LAYER_FX}>
          <coneGeometry args={[1.1, 3.2, 18, 1, true]} />
          <meshBasicMaterial color="#FFE4A6" transparent opacity={0.07} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 2.6, 0.4]} color="#FFD68A" intensity={4.2} distance={6.5} decay={1.6} />
      </group>
    </group>
  );
};

/** Shot 14 — Afternoon Classroom Chalkboard: "LÒNG TỐT (Có quyền chọn) ≠ LẤY LÒNG (Sợ bị ghét)" */
export const BoundaryChalkboardSet: React.FC<{ time: number }> = ({ time }) => {
  const chalkTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#2E4039";
      ctx.fillRect(0, 0, 1024, 512);
      ctx.strokeStyle = "rgba(238,236,226,0.9)";
      ctx.fillStyle = "rgba(238,236,226,0.92)";
      ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.textAlign = "center";

      // Center vertical "≠" divider
      ctx.font = "bold 72px Georgia, serif";
      ctx.fillStyle = "#E89B7C";
      ctx.fillText("≠", 512, 278);

      // Left column: LẤY LÒNG
      ctx.fillStyle = "rgba(238,236,226,0.92)";
      ctx.font = "bold 32px Georgia, serif";
      ctx.fillText("LẤY LÒNG", 250, 88);
      // Bent bowing stick figure carrying heavy box
      ctx.beginPath(); ctx.arc(250, 200, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(250, 224); ctx.lineTo(230, 305); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(230, 305); ctx.lineTo(205, 355); ctx.moveTo(230, 305); ctx.lineTo(255, 355); ctx.stroke();
      ctx.strokeRect(262, 168, 72, 62);
      ctx.font = "22px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("Gật đầu vì sợ bị ghét", 250, 428);

      // Right column: LÒNG TỐT CÓ RANH GIỚI
      ctx.fillStyle = "#F4DC9A";
      ctx.font = "bold 32px Georgia, serif";
      ctx.fillText("LÒNG TỐT", 772, 88);
      ctx.strokeStyle = "#F4DC9A";
      ctx.lineWidth = 5;
      // Upright figure inside a clear solid boundary circle
      ctx.beginPath(); ctx.arc(772, 255, 92, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(772, 210, 22, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(772, 232); ctx.lineTo(772, 298); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(772, 298); ctx.lineTo(754, 336); ctx.moveTo(772, 298); ctx.lineTo(790, 336); ctx.stroke();
      ctx.font = "bold 22px 'Helvetica Neue', Arial, sans-serif";
      ctx.fillText("Có quyền chọn · Có ranh giới", 772, 428);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    return t;
  }, []);
  useEffect(() => () => chalkTex.dispose(), [chalkTex]);

  return (
    <group>
      <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#6E5A46" />
      <Box size={[12, 5.2, 0.2]} pos={[0, 2.5, -3.2]} color="#9E927E" />
      <Box size={[0.2, 5.2, 10]} pos={[-5.4, 2.5, 0]} color="#8C806E" />
      <Box size={[0.2, 5.2, 10]} pos={[5.4, 2.5, 0]} color="#8C806E" />
      <Box size={[7.6, 0.22, 2.0]} pos={[0, 0.11, -2.2]} color="#5C4736" />
      <Box size={[1.1, 0.92, 0.65]} pos={[-2.2, 0.68, -1.7]} color="#7D5E44" />
      <Box size={[5.4, 2.65, 0.12]} pos={[0.2, 2.35, -3.05]} color="#4B382A" />
      <mesh position={[0.2, 2.35, -2.97]} layers={LAYER_FX}>
        <planeGeometry args={[5.15, 2.42]} />
        <meshBasicMaterial map={chalkTex} />
      </mesh>
      <Box size={[5.4, 0.08, 0.2]} pos={[0.2, 1.0, -2.98]} color="#5A4332" />
      {[-2.4, -1.2, 0.0, 1.3, 2.5].map((sx, i) => (
        <group key={i} position={[sx, 0, 1.55 + (i % 2) * 0.25]}>
          <Box size={[0.92, 0.72, 0.52]} pos={[0, 0.36, -0.22]} color="#7D5E44" />
          <OrganicStickman3D pos={[0, 0.04, 0.12]} rotY={Math.PI} isBlank headColor="#828890" pose={POSES.sitStudyDesk} time={time} />
        </group>
      ))}
    </group>
  );
};

/** Shot 15 — Illuminated Hallway Mirror Reflection (for PiP Editorial Frame!) */
export const HallwayMirrorTruthSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[5.0, 0.2, 20]} pos={[0, -0.1, -7]} color="#483B30" />
    <Box size={[5.0, 0.2, 20]} pos={[0, 3.8, -7]} color="#3A312A" />
    <Box size={[0.2, 4.0, 20]} pos={[-2.35, 1.85, -7]} color="#6E5A48" />
    <Box size={[0.2, 4.0, 20]} pos={[2.35, 1.85, -7]} color="#6E5A48" />
    <Box size={[5.0, 4.0, 0.2]} pos={[0, 1.85, -16.5]} color="#2A2420" />
    {[-3.0, -6.2, -9.4, -12.6].map((z, i) => (
      <mesh key={i} position={[0, 3.55, z]} layers={LAYER_FX}>
        <sphereGeometry args={[0.09, 10, 8]} />
        <meshBasicMaterial color="#FFE2A4" toneMapped={false} />
      </mesh>
    ))}
    <group position={[0.2, 1.48, -1.65]}>
      <Box size={[1.48, 2.02, 0.12]} pos={[0, 0, -0.05]} color="#4A3628" />
      <mesh position={[0, 0, 0.02]} layers={LAYER_FX}>
        <planeGeometry args={[1.28, 1.82]} />
        <meshBasicMaterial color="#6A645B" transparent opacity={0.45} />
      </mesh>
      <mesh position={[-0.22, 0.25, 0.03]} rotation={[0, 0, -0.5]} layers={LAYER_FX}>
        <planeGeometry args={[0.22, 1.9]} />
        <meshBasicMaterial color="#EFECE6" transparent opacity={0.14} depthWrite={false} />
      </mesh>
    </group>
    <pointLight position={[0.35, 2.05, -0.95]} color="#FFD698" intensity={4.0} distance={6.5} decay={1.6} />
    <OrganicStickman3D
      pos={[0.42, 0.05, -1.95]}
      rotY={-0.06}
      face={{ ...FACES.awkwardSweat, mouthSmile: 0.35, mouthWave: 0.65 }}
      pose={POSES.slumpTired}
      hat="fedora"
      time={time}
      headColor="#EFE9DE"
      blinkSeed={150}
    />
  </group>
);

/** Shot 16 — Busy Urban Crossing Plaza: 16 Grey Commuters Rushing Straight Past Shrinking Hero */
export const CrowdDodgingPlazaSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[18, 0.2, 26]} pos={[0, -0.1, -6]} color="#8A8E94" />
    <mesh position={[0, 0.015, -6]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[0.42, 24]} />
      <meshBasicMaterial color="#C8AC4E" />
    </mesh>
    <Box size={[0.3, 4.6, 26]} pos={[-6.2, 2.2, -6]} color="#767C86" />
    <Box size={[0.3, 4.6, 26]} pos={[6.2, 2.2, -6]} color="#767C86" />
    {[
      [-2.5, -1.0], [-1.7, -3.2], [-3.2, -4.6], [-1.5, -6.4], [-2.2, 1.0],
      [1.8, -0.8], [2.8, -2.6], [1.4, -4.5], [3.0, -6.0], [2.1, 1.2],
      [-0.9, -8.2], [1.1, -8.5], [-3.5, -2.2], [3.5, -3.7], [-0.8, -4.0], [0.9, -2.1],
    ].map(([nx, nz], i) => {
      const dz = ((time * (1.35 + (i % 3) * 0.25) + i * 1.1) % 8) - 4;
      return (
        <ProceduralNPC
          key={i}
          pos={[nx, 0, nz - dz * 0.35]}
          rotY={Math.PI}
          seed={360 + i}
          mode="walk"
          isBlank
          time={time}
        />
      );
    })}
  </group>
);

/** Shot 17 — Sunset Rooftop Behind Tall ChainLinkFence overlooking UrbanApartmentFacade & PainterlyTrees */
export const RooftopChainLinkSunsetSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[16, 0.2, 10]} pos={[0, -0.1, 0]} color="#484E54" />
    <Box size={[16, 0.85, 0.25]} pos={[0, 0.42, -2.2]} color="#3E444C" />
    <ChainLinkFence pos={[0, 2.0, -2.15]} width={16} height={2.8} opacity={0.44} />
    {/* Rooftop vent unit & water tank for adult architectural realism */}
    <Box size={[1.15, 0.88, 0.95]} pos={[-3.4, 0.44, -1.2]} color="#5A616A" />
    <Cyl r={0.55} r2={0.55} h={1.45} pos={[3.8, 0.72, -1.1]} color="#525A64" />
    {/* Sunset city horizon beyond rooftop fence */}
    <UrbanApartmentFacade pos={[0, 1.8, -8.8]} width={16} height={8.5} seed={1701} floors={4} cols={5} />
    <PainterlyTree pos={[-4.6, -1.6, -5.2]} seed={1702} mood="dusk" scale={1.35} time={time} />
    <PainterlyTree pos={[4.8, -1.6, -5.4]} seed={1703} mood="autumn" scale={1.25} time={time} />
  </group>
);

/** Shot 18 — Intimate Dusk Rainy Cafe Table (OTS shallow DOF: hero pauses before first calm refusal!) */
export const RainyWindowCafeOtsSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#4B3B30" />
    <Box size={[10, 4.8, 0.2]} pos={[0, 2.3, -2.4]} color="#5E4D42" />
    {/* Tall cafe window with night-rain exterior & painterly tree outside */}
    <mesh position={[0.3, 2.0, -2.24]} layers={LAYER_FX}>
      <planeGeometry args={[5.4, 2.7]} />
      <meshBasicMaterial color="#2A3A54" />
    </mesh>
    <Box size={[5.6, 0.10, 0.14]} pos={[0.3, 0.65, -2.22]} color="#362A22" />
    <Box size={[5.6, 0.10, 0.14]} pos={[0.3, 3.35, -2.22]} color="#362A22" />
    <Box size={[0.10, 2.8, 0.14]} pos={[0.3, 2.0, -2.22]} color="#362A22" />
    {/* Distant glowing city bokeh through wet cafe glass */}
    {[-1.2, -0.2, 1.1, 2.1].map((bx, i) => (
      <mesh key={i} position={[bx, 1.55 + (i % 2) * 0.45, -2.20]} layers={LAYER_FX}>
        <circleGeometry args={[0.14 + (i % 2) * 0.06, 14]} />
        <meshBasicMaterial color={i % 2 === 0 ? "#F2BE72" : "#8BB0D8"} transparent opacity={0.45} toneMapped={false} />
      </mesh>
    ))}
    {/* Wooden cafe table + 2 steaming ceramic mugs + warm hanging bulb */}
    <Box size={[1.75, 0.08, 1.05]} pos={[0.05, 0.78, 0.05]} color="#6E4E38" />
    <Cyl r={0.07} r2={0.07} h={0.78} pos={[0.05, 0.39, 0.05]} color="#2A2624" />
    <DrinkMugProp pos={[-0.35, 0.82, 0.18]} seed={181} steam time={time} />
    <DrinkMugProp pos={[0.42, 0.82, -0.05]} seed={182} steam time={time} />
    <LushPottedPlant pos={[2.75, 0, -1.6]} scale={0.96} time={time} />
    <pointLight position={[0.1, 2.35, 0.15]} color="#FFCE86" intensity={3.8} distance={7.5} decay={1.6} />
  </group>
);
