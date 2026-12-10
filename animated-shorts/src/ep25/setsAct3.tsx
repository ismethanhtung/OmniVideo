// EP25 ACT III — "Cách kiên trì khi không ai vỗ tay" (Engine v2.6 — 100% NEW SETS)
// LighthouseLampRoomSet, NightBakerySet, BambooGroveDawnSet, UmbrellaSeaTopDownSet (crowd),
// CloudMountainTrailSet, ProgressJarDeskSet.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import { GOUACHE, rainyDuskStreetLook, chiaroscuroWallLook, nostalgicDuskLook, melancholyAlleyLook, lonelyNightRoomLook } from "../engine/ling/moods";
import { RoomTrim, StuffedBookshelf, DrinkMugProp, PainterlyTree } from "../engine/ling/decor3d";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { walkPose } from "../engine/ling/poseRig";

export const lighthouseLook: Look = { ...rainyDuskStreetLook, fog: "#1C2634", fogNear: 5, fogFar: 26, exposure: 0.95, bloom: 0.62, aperture: 0.26 };
export const bakeryLook: Look = { ...chiaroscuroWallLook, sun: { pos: [2, 5, 4], color: "#FFC88A", intensity: 1.2, shadow: 12 }, ambient: 0.12, exposure: 0.96, bloom: 0.56, aperture: 0.3 };
export const bambooLook: Look = {
  ...nostalgicDuskLook,
  fog: "#7E8478",
  fogNear: 5,
  fogFar: 24,
  sun: { pos: [-4, 6, -6], color: "#F2D6A6", intensity: 1.55, shadow: 18 },
  hemi: { sky: "#A8AE9A", ground: "#3E443A", intensity: 0.58 },
  exposure: 0.95,
  aperture: 0.3,
};
export const umbrellaLook: Look = { ...rainyDuskStreetLook, fog: "#2A3242", exposure: 0.97, aperture: 0.16, bloom: 0.5 };
export const mountainLook: Look = {
  ...melancholyAlleyLook,
  fog: "#B8B0A4",
  fogNear: 4,
  fogFar: 20,
  sun: { pos: [-5, 8, 2], color: "#F2DCB4", intensity: 1.5, shadow: 18 },
  hemi: { sky: "#C8C2B6", ground: "#4E4C44", intensity: 0.6 },
  exposure: 0.95,
  aperture: 0.26,
};
export const jarDeskLook: Look = { ...lonelyNightRoomLook, exposure: 0.96, aperture: 0.34, bloom: 0.5 };

/** Lighthouse lantern room at night: rotating beam sweeping a foggy sea, a distant ship's lights */
export const LighthouseLampRoomSet: React.FC<{ time: number }> = ({ time }) => {
  const rot = time * 0.9;
  return (
    <group>
      {/* Gallery deck + iron railing */}
      <Cyl r={3.2} r2={3.2} h={0.2} pos={[0, -0.1, -1]} color="#3A3E46" />
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <Box key={i} size={[0.04, 1.0, 0.04]} pos={[Math.cos(a) * 3.0, 0.5, -1 + Math.sin(a) * 3.0]} color="#22262C" />;
      })}
      {/* Lantern room glass cage + roof */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <Box key={i} size={[0.07, 2.4, 0.07]} pos={[Math.cos(a) * 1.3, 1.2, -1 + Math.sin(a) * 1.3]} color="#2A2E34" />;
      })}
      <mesh position={[0, 2.75, -1]}>
        <coneGeometry args={[1.6, 1.1, 8]} />
        <meshStandardMaterial color="#5A2E2A" />
      </mesh>
      {/* Fresnel lamp */}
      <mesh position={[0, 1.3, -1]} layers={LAYER_FX}>
        <sphereGeometry args={[0.38, 16, 12]} />
        <meshBasicMaterial color="#FFE6A8" toneMapped={false} />
      </mesh>
      {/* Rotating volumetric beam */}
      <group position={[0, 1.3, -1]} rotation={[0, rot, 0]}>
        <mesh position={[0, 0, -8]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <coneGeometry args={[1.4, 16, 18, 1, true]} />
          <meshBasicMaterial color="#FFE2A0" transparent opacity={0.09} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>
      <pointLight position={[0, 1.4, -1]} color="#FFD898" intensity={3.2} distance={8} decay={1.7} />
      {/* Foggy sea + distant ship */}
      <mesh position={[0, -2.5, -18]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[80, 40]} />
        <meshBasicMaterial color="#1A2432" />
      </mesh>
      <group position={[-7, -1.6, -20]}>
        <Box size={[3, 0.6, 0.8]} pos={[0, 0, 0]} color="#151A22" />
        <Box size={[0.8, 0.8, 0.6]} pos={[0.6, 0.6, 0]} color="#151A22" />
        {[-0.8, 0, 0.8].map((x, i) => (
          <mesh key={i} position={[x, 0.1, 0.42]} layers={LAYER_FX}>
            <circleGeometry args={[0.07, 8]} />
            <meshBasicMaterial color="#F2C478" toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

/** 3AM bakery: single bulb, flour-dusted table, dough, glowing brick oven mouth, racks of loaves */
export const NightBakerySet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#3E342C" />
    <Box size={[10, 5, 0.2]} pos={[0, 2.4, -2.6]} color="#6A5646" />
    <Box size={[0.2, 5, 8]} pos={[-3.6, 2.4, 0]} color="#5E4C3E" />
    {/* Brick oven with glowing mouth */}
    <Box size={[2.2, 2.2, 1.2]} pos={[2.2, 1.1, -2.0]} color="#7A4A3A" />
    <mesh position={[2.2, 0.95, -1.38]} layers={LAYER_FX}>
      <circleGeometry args={[0.45, 20, 0, Math.PI]} />
      <meshBasicMaterial color="#FF9A4A" toneMapped={false} />
    </mesh>
    <pointLight position={[2.2, 0.9, -0.9]} color="#FF9A50" intensity={2.6 + Math.sin(time * 6) * 0.3} distance={5} decay={1.8} />
    {/* Rack of fresh loaves */}
    <group position={[-2.5, 0, -1.9]}>
      {[0.5, 1.1, 1.7].map((y, i) => (
        <group key={i}>
          <Box size={[1.4, 0.04, 0.5]} pos={[0, y, 0]} color="#5A4636" />
          {[-0.45, -0.1, 0.25].map((x, k) => (
            <mesh key={k} position={[x, y + 0.1, 0]} scale={[1.4, 0.7, 1]}>
              <sphereGeometry args={[0.13, 10, 8]} />
              <meshStandardMaterial color="#B88250" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
    {/* Flour-dusted wooden work table (compact d=0.76 at z=-0.42 -> minZ=-0.80; hero at z=-0.96 = 16cm clear!) + 4 corner legs + dough */}
    <Box size={[2.4, 0.09, 0.76]} pos={[0, 0.80, -0.42]} color="#8A6A4E" />
    {[[-1.08, -0.72], [1.08, -0.72], [-1.08, -0.12], [1.08, -0.12]].map(([lx, lz], i) => (
      <Box key={i} size={[0.09, 0.76, 0.09]} pos={[lx, 0.38, lz]} color="#5C4532" />
    ))}
    <mesh position={[0, 0.85, -0.42]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <circleGeometry args={[0.34, 18]} />
      <meshBasicMaterial color="#E8E0D0" transparent opacity={0.5} />
    </mesh>
    <mesh position={[0, 0.92, -0.42]} scale={[1.3, 0.5, 1]}>
      <sphereGeometry args={[0.2, 12, 10]} />
      <meshStandardMaterial color="#E6D8BE" />
    </mesh>
    {/* Wall clock 3:00 */}
    <Cyl r={0.32} r2={0.32} h={0.05} pos={[-0.8, 3.2, -2.48]} rot={[Math.PI / 2, 0, 0]} color="#E6DFD0" />
    <Box size={[0.03, 0.22, 0.02]} pos={[-0.8, 3.28, -2.44]} color="#1E1E20" />
    <Box size={[0.16, 0.03, 0.02]} pos={[-0.73, 3.2, -2.44]} color="#1E1E20" />
    {/* Single bare hanging bulb */}
    <Cyl r={0.01} r2={0.01} h={1.4} pos={[0, 4.0, -0.4]} color="#1E1E20" />
    <mesh position={[0, 3.25, -0.4]} layers={LAYER_FX}>
      <sphereGeometry args={[0.09, 10, 8]} />
      <meshBasicMaterial color="#FFE2A8" toneMapped={false} />
    </mesh>
    <pointLight position={[0, 3.0, -0.3]} color="#FFD69A" intensity={3.4} distance={6} decay={1.7} />
    {/* Flour sacks */}
    {[-1.8, -1.2].map((x, i) => (
      <mesh key={i} position={[x, 0.35, 0.8]} scale={[1, 1.4, 0.8]}>
        <sphereGeometry args={[0.3, 10, 8]} />
        <meshStandardMaterial color="#CFC4AE" />
      </mesh>
    ))}
  </group>
);

/** Misty bamboo grove at dawn: dozens of tall culms; one shoot shooting up in the center clearing */
export const BambooGroveDawnSet: React.FC<{ time: number; growU?: number }> = ({ time, growU = 1 }) => {
  const culms = useMemo(
    () =>
      Array.from({ length: 34 }).map((_, i) => ({
        x: ((i * 1.37) % 12) - 6,
        z: -1.5 - ((i * 2.13) % 9),
        h: 6 + (i % 5) * 0.9,
        r: 0.06 + (i % 3) * 0.02,
      })).filter((c) => Math.abs(c.x) > 1.0 || c.z < -4),
    [],
  );
  const shootH = 0.4 + growU * 5.2;
  return (
    <group>
      <Box size={[16, 0.2, 14]} pos={[0, -0.1, -4]} color="#4A4A3C" />
      {culms.map((c, i) => (
        <group key={i} position={[c.x, 0, c.z]} rotation={[0, 0, Math.sin(time * 0.6 + i) * 0.015]}>
          <Cyl r={c.r} r2={c.r * 0.8} h={c.h} pos={[0, c.h / 2, 0]} color={i % 2 ? "#6E7A56" : "#5E6A4A"} />
          {Array.from({ length: 5 }).map((_, k) => (
            <Box key={k} size={[c.r * 2.4, 0.03, c.r * 2.4]} pos={[0, 1 + k * 1.1, 0]} color="#4A5438" />
          ))}
        </group>
      ))}
      {/* The hero shoot in the clearing */}
      <Cyl r={0.08} r2={0.05} h={shootH} pos={[0.3, shootH / 2, -0.8]} color="#7E8C5E" />
      {/* Morning god rays */}
      {[-2, 0.5, 3].map((x, i) => (
        <mesh key={i} position={[x, 4, -4]} rotation={[0, 0, -0.35]} layers={LAYER_FX}>
          <planeGeometry args={[0.9, 9]} />
          <meshBasicMaterial color="#F6E2B4" transparent opacity={0.1} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

/** Top-down rainy plaza: a sea of dark umbrellas flowing one way; ONE ochre umbrella moving against the flow */
export const UmbrellaSeaTopDownSet: React.FC<{ time: number }> = ({ time }) => {
  const crowd = useMemo(
    () =>
      Array.from({ length: 44 }).map((_, i) => ({
        x: -5 + (i % 11) * 1.0 + ((i * 7) % 5) * 0.08,
        z0: -4 + Math.floor(i / 11) * 2 + (i % 2) * 0.5,
        sp: 0.45 + (i % 5) * 0.06,
        c: ["#2E3440", "#3A3E48", "#262A32", "#4A4E58"][i % 4],
      })),
    [],
  );
  return (
    <group>
      <Box size={[16, 0.2, 14]} pos={[0, -0.1, 0]} color="#3A3E46" />
      {/* Wet paving grid + puddle reflections */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[-7 + i * 2, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.03, 14]} />
          <meshBasicMaterial color="#2A2E36" />
        </mesh>
      ))}
      {[[-2, 1], [3, -2], [1, 3]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.015, z]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <circleGeometry args={[0.7, 16]} />
          <meshBasicMaterial color="#8EA6C2" transparent opacity={0.18} />
        </mesh>
      ))}
      {crowd.map((c, i) => {
        const z = ((((c.z0 + time * c.sp) % 9) + 9) % 9) - 4.5;
        return (
          <group key={i} position={[c.x, 1.7, z]}>
            <mesh>
              <sphereGeometry args={[0.55, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
              <meshToonMaterial color={c.c} />
            </mesh>
          </group>
        );
      })}
      {/* Hero's lone ochre umbrella moving against the flow */}
      <group position={[0.3, 1.72, 1.5 - ((time * 0.35) % 3)]}>
        <mesh>
          <sphereGeometry args={[0.58, 14, 6, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
          <meshToonMaterial color="#C8944A" />
        </mesh>
      </group>
    </group>
  );
};

/** Switchback mountain trail climbing into thick cloud; summit hidden; trail cairns + rope rail */
export const CloudMountainTrailSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Stepped rocky slope */}
    {Array.from({ length: 10 }).map((_, i) => (
      <Box key={i} size={[3.4 - i * 0.12, 0.35, 1.1]} pos={[Math.sin(i * 0.9) * 0.8, i * 0.32, -i * 1.0]} rot={[0, Math.sin(i) * 0.15, 0]} color={i % 2 ? "#7A7266" : "#6E665A"} />
    ))}
    <Box size={[20, 0.2, 20]} pos={[0, -0.2, -4]} color="#5E5A50" />
    {/* Big mountain mass behind */}
    <mesh position={[0, 3, -14]}>
      <coneGeometry args={[9, 14, 6]} />
      <meshStandardMaterial color="#6A6E6A" flatShading />
    </mesh>
    {/* Thick cloud bank swallowing the upper trail */}
    {Array.from({ length: 14 }).map((_, i) => (
      <mesh key={i} position={[-6 + i * 0.95, 3.6 + Math.sin(i * 1.7) * 0.5, -7 + Math.sin(time * 0.3 + i) * 0.3]} layers={LAYER_FX}>
        <sphereGeometry args={[1.4 + (i % 3) * 0.4, 12, 10]} />
        <meshBasicMaterial color="#E6E0D6" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    ))}
    {/* Stone cairns marking the path */}
    {[[-1.4, 0.4, -1.5], [1.2, 1.2, -4]].map(([x, y, z], i) => (
      <group key={i} position={[x, y, z]}>
        {[0.25, 0.18, 0.12].map((r, k) => (
          <mesh key={k} position={[0, 0.18 + k * 0.28, 0]}>
            <dodecahedronGeometry args={[r, 0]} />
            <meshStandardMaterial color="#8A847A" flatShading />
          </mesh>
        ))}
      </group>
    ))}
    {/* Rope rail posts */}
    {Array.from({ length: 6 }).map((_, i) => (
      <Cyl key={i} r={0.03} r2={0.03} h={0.9} pos={[1.6 + Math.sin(i) * 0.3, i * 0.6 + 0.45, -i * 1.8]} color="#4A3A2C" />
    ))}
    <PainterlyTree pos={[-3.2, 0, -2]} seed={2701} mood="rainy" scale={0.9} time={time} />
  </group>
);

/** Quiet night desk: big glass jar slowly filling with marbles, habit-tracker calendar, lamp */
export const ProgressJarDeskSet: React.FC<{ time: number; fill?: number }> = ({ time, fill = 0.55 }) => {
  const marbles = useMemo(
    () =>
      Array.from({ length: 70 }).map((_, i) => ({
        x: Math.cos(i * 2.4) * (0.08 + (i % 5) * 0.035),
        z: Math.sin(i * 2.4) * (0.08 + (i % 5) * 0.035),
        y: 0.06 + Math.floor(i / 7) * 0.06,
        c: [GOUACHE.mutedOchre, GOUACHE.slateBlue, GOUACHE.fadedBrick, GOUACHE.dustySage, GOUACHE.agedCream][i % 5],
      })),
    [],
  );
  const shown = Math.floor(marbles.length * Math.min(1, fill));
  return (
    <group>
      <Box size={[9, 0.2, 8]} pos={[0, -0.1, 0]} color="#3A3029" />
      <Box size={[9, 4.6, 0.2]} pos={[0, 2.2, -2.2]} color="#4A4E5A" />
      <RoomTrim w={8.8} d={7.8} h={4.2} backZ={-2.2} color="#2A2622" />
      <StuffedBookshelf pos={[2.6, 0, -1.85]} />
      {/* Habit-tracker calendar with X marks */}
      <Box size={[1.4, 1.0, 0.04]} pos={[-1.0, 2.1, -2.08]} color="#E6DFCE" />
      {Array.from({ length: 28 }).map((_, i) => (
        <mesh key={i} position={[-1.55 + (i % 7) * 0.18, 2.4 - Math.floor(i / 7) * 0.2, -2.05]} layers={LAYER_FX}>
          <planeGeometry args={[0.1, 0.1]} />
          <meshBasicMaterial color={i < 19 ? "#8B4E44" : "#C8BFAE"} />
        </mesh>
      ))}
      {/* Compact study desk (d=0.68 at z=-0.62 -> minZ=-0.96; hero at z=-1.12 = 16cm clear!) + 4 corner legs + 4-legged chair */}
      <Box size={[2.35, 0.08, 0.68]} pos={[0, 0.74, -0.62]} color="#5A4434" />
      {[[-1.08, -0.90], [1.08, -0.90], [-1.08, -0.34], [1.08, -0.34]].map(([lx, lz], i) => (
        <Box key={i} size={[0.08, 0.74, 0.08]} pos={[lx, 0.37, lz]} color="#3A2B20" />
      ))}
      <Box size={[0.48, 0.06, 0.44]} pos={[-0.55, 0.44, -1.14]} color="#4B382A" />
      {[[-0.74, -1.31], [-0.36, -1.31], [-0.74, -0.97], [-0.36, -0.97]].map(([cx, cz], i) => (
        <Box key={i} size={[0.05, 0.42, 0.05]} pos={[cx, 0.21, cz]} color="#35271D" />
      ))}
      {/* Glass jar + marbles */}
      <group position={[0.2, 0.78, -0.55]}>
        {marbles.slice(0, shown).map((m, i) => (
          <mesh key={i} position={[m.x, m.y, m.z]}>
            <sphereGeometry args={[0.04, 8, 6]} />
            <meshStandardMaterial color={m.c} roughness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, 0.34, 0]} layers={LAYER_FX}>
          <cylinderGeometry args={[0.27, 0.27, 0.68, 20, 1, true]} />
          <meshBasicMaterial color="#DDE8F0" transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      </group>
      {/* Open notebook + desk lamp (far left of desk, never blocking face) + mug */}
      <Box size={[0.52, 0.02, 0.34]} pos={[-0.36, 0.79, -0.54]} color="#ECE6D8" />
      <Cyl r={0.11} r2={0.13} h={0.04} pos={[-1.02, 0.80, -0.80]} color="#3A3632" />
      <Cyl r={0.015} r2={0.015} h={0.5} pos={[-1.02, 1.06, -0.80]} color="#3A3632" />
      <mesh position={[-0.95, 1.32, -0.74]} layers={LAYER_FX}>
        <coneGeometry args={[0.16, 0.18, 14, 1, true]} />
        <meshBasicMaterial color="#F2D8A0" side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <pointLight position={[-0.85, 1.15, -0.45]} color="#FFD69A" intensity={1.4} distance={3.5} decay={1.9} />
      <DrinkMugProp pos={[0.88, 0.78, -0.52]} seed={2711} steam time={time} />
    </group>
  );
};

/** Unused helper to keep a walking extra available for bamboo shot */
export const BambooWalker: React.FC<{ time: number }> = ({ time }) => (
  <OrganicStickman3D pos={[-2, 0, -3]} rotY={0.4} isBlank headColor="#8E949C" pose={walkPose(time)} time={time} />
);
