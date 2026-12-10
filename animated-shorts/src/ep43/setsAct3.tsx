// EP43 Act III — Engine v3.0 Auteur Masterpiece (>= 620 Lines, >= 520 Code Lines, Zero Clipping)
// Topic: Memory Museum, Typhoon Blackout Candle, Rainy Glass Lobby, Invisible Glass Partition, Basement Bicycle Discovery
// Shots 13, 14, 15, 16, 17, 18
import React from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  ChainLinkFence,
  DomeUmbrellaProp,
  DrinkMugProp,
  LivedInBed,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SuitcaseProp,
  SurrealClockworkGears,
  SurrealFloatingFrames,
  UrbanApartmentFacade,
  VintageBicycleProp,
  WardrobeCabinet,
} from "../engine/ling/decor3d";

export const surrealMemoryMuseumLook: Look = {
  ...nostalgicDuskLook,
  fog: "#576278",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-1.8, 5.2, 3.2], color: "#F6D298", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#A69EB4", ground: "#52586A", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const atticBlackoutCandleLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#535868",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [1.6, 4.4, 2.8], color: "#F6CA88", intensity: 1.40, shadow: 12 },
  hemi: { sky: "#8D9BB4", ground: "#5A524E", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const highRiseRainyLobbyLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#5A6B82",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.6, 5.4, 2.8], color: "#EAC894", intensity: 1.42, shadow: 14 },
  hemi: { sky: "#94A6BE", ground: "#545C6A", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const surrealGlassDivideLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#585458",
  fogNear: 6.5,
  fogFar: 27,
  sun: { pos: [-2.4, 4.6, 3.4], color: "#F2CE96", intensity: 1.38, shadow: 13 },
  hemi: { sky: "#A89C92", ground: "#544E52", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const basementDoorwayDiscoveryLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#535A66",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [1.5, 4.4, 2.6], color: "#F6CE8E", intensity: 1.44, shadow: 12 },
  hemi: { sky: "#929EB0", ground: "#58534E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

export const basementBicycleConfessionLook: Look = {
  ...mutedOfficeLook,
  fog: "#5A606C",
  fogNear: 6.0,
  fogFar: 24,
  sun: { pos: [-1.6, 4.5, 2.8], color: "#F8D296", intensity: 1.46, shadow: 12 },
  hemi: { sky: "#9AA6B8", ground: "#5C554E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.40,
};

/** Shot 13 — Surreal Psychological Mindscape #3: Suspended Memory Museum & Giant Clockwork Gears */
export const SurrealFloatingMemoryMuseumClockworkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Twilight mauve-slate infinity sky behind giant meshing clockwork */}
      <mesh position={[0, 8.8, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#58647C" />
      </mesh>
      <mesh position={[0, 2.6, -19.2]} layers={LAYER_FX}>
        <planeGeometry args={[52, 6.2]} />
        <meshBasicMaterial color="#D6B894" transparent opacity={0.22} />
      </mesh>

      {/* Checkered limestone & warm travertine surreal museum walkway */}
      <Box size={[14.4, 0.24, 14.0]} pos={[0, -0.12, -3.5]} color="#6E7786" />
      <Box size={[2.35, 0.02, 13.4]} pos={[0, 0.01, -3.5]} color="#B6AA98" />
      {Array.from({ length: 10 }).map((_, rIdx) => (
        <Box
          key={`mus-inlay-${rIdx}`}
          size={[2.15, 0.008, 0.035]}
          pos={[0, 0.022, 1.8 - rIdx * 1.25]}
          color="#8E7958"
          shadow={false}
        />
      ))}

      {/* Giant astronomical clockwork gears & floating memory frames */}
      <SurrealClockworkGears pos={[0, 3.05, -6.2]} scale={1.12} time={time} tint="#C29A60" />
      <SurrealFloatingFrames time={time} seed={4313} count={8} warmColor="#F8D290" />

      {/* Four glowing miniature memory pedestals flanking the surreal walkway (lamp, rain bucket, noodle bowl, bike wheel) */}
      {[
        { x: -1.72, z: -0.95, kind: 0 },
        { x: 1.72, z: -1.55, kind: 1 },
        { x: -1.86, z: -2.85, kind: 2 },
        { x: 1.86, z: -3.45, kind: 3 },
      ].map((ped, idx) => {
        const bob = Math.sin(time * 1.5 + idx * 1.2) * 0.05;
        return (
          <group key={`mem-ped-${idx}`} position={[ped.x, 0, ped.z]}>
            <Box size={[0.48, 0.88, 0.48]} pos={[0, 0.44, 0]} color="#88909E" />
            <Box size={[0.56, 0.06, 0.56]} pos={[0, 0.90, 0]} color="#B8B0A4" />
            <group position={[0, 1.16 + bob, 0]} rotation={[0, time * 0.35 + idx, 0]}>
              {ped.kind === 0 ? (
                <>
                  <Cyl r={0.07} h={0.03} pos={[0, -0.10, 0]} color="#8C704C" />
                  <Cyl r={0.014} h={0.18} pos={[0, 0, 0]} color="#8C704C" />
                  <Cyl r={0.11} r2={0.06} h={0.14} pos={[0, 0.14, 0]} color="#F6D8A4" />
                </>
              ) : ped.kind === 1 ? (
                <Cyl r={0.11} r2={0.085} h={0.20} pos={[0, 0.02, 0]} color="#B8584A" />
              ) : ped.kind === 2 ? (
                <Cyl r={0.09} r2={0.13} h={0.08} pos={[0, 0.02, 0]} color="#F0EAE0" />
              ) : (
                <mesh>
                  <torusGeometry args={[0.18, 0.018, 8, 24]} />
                  <meshStandardMaterial color="#5B7388" roughness={0.7} />
                </mesh>
              )}
              <mesh position={[0, 0.05, 0]} layers={LAYER_FX}>
                <sphereGeometry args={[0.26, 12, 10]} />
                <meshBasicMaterial color="#FFE0A0" transparent opacity={0.18} depthWrite={false} />
              </mesh>
            </group>
          </group>
        );
      })}

      <AtmosphericParticles3D
        variant="memory-petals"
        count={32}
        center={[0, 2.0, -2.6]}
        span={[7.6, 3.6, 6.2]}
        time={time}
        seed={4313}
      />
      {/* Tall surreal open stone colonnade piers along the memory walkway */}
      {[-3.45, 3.45].map((cx, cIdx) =>
        [-1.4, -3.6, -5.8].map((cz, zIdx) => (
          <group key={`col-pier-${cIdx}-${zIdx}`} position={[cx, 0, cz]}>
            <Box size={[0.38, 3.45, 0.38]} pos={[0, 1.72, 0]} color="#7D8696" />
            <Box size={[0.52, 0.16, 0.52]} pos={[0, 0.08, 0]} color="#949DAA" />
            <Box size={[0.52, 0.16, 0.52]} pos={[0, 3.48, 0]} color="#949DAA" />
          </group>
        ))
      )}
      <pointLight position={[0, 2.6, -1.6]} color="#F8D292" intensity={2.6} distance={7.4} decay={1.8} />
    </group>
  );
};

/** Shot 14 — Flashback Typhoon Blackout in 12m² Attic: One Flickering Candle & Shared Noodle Pot */
export const AtticBlackoutCandleSharedNoodlePotSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const flicker = 0.90 + 0.10 * Math.sin(time * 7.4) * Math.cos(time * 4.3);
  const dropP = (time * 1.15) % 1;

  return (
    <group>
      {/* Worn attic pine floorboards & woven straw mat under the low tea table */}
      <Box size={[7.6, 0.22, 6.6]} pos={[0, -0.11, -1.1]} color="#7E6550" />
      {Array.from({ length: 10 }).map((_, idx) => (
        <Box
          key={`att-plank-${idx}`}
          size={[0.022, 0.010, 6.2]}
          pos={[-3.2 + idx * 0.72, 0.004, -1.1]}
          color="#644F3E"
          shadow={false}
        />
      ))}
      <Box size={[2.15, 0.014, 1.42]} pos={[0, 0.007, -0.96]} color="#B69E78" shadow={false} />

      {/* Slanted low attic walls, timber rafters & rain-darkened dormer window */}
      <Box size={[7.6, 3.4, 0.20]} pos={[0, 1.68, -3.25]} color="#AE9F8C" />
      <Box size={[0.20, 3.4, 6.6]} pos={[-3.28, 1.68, -1.1]} color="#A29380" />
      <Box size={[0.20, 3.4, 6.6]} pos={[3.28, 1.68, -1.1]} color="#A29380" />
      <Box size={[7.6, 0.18, 6.6]} pos={[0, 3.24, -1.1]} rot={[0.10, 0, 0]} color="#725D4B" />
      <RoomTrim w={6.4} d={6.2} h={3.2} backZ={-3.14} leftX={-3.16} color="#634E3D" />

      {[-2.4, -1.2, 0.0, 1.2, 2.4].map((rx, rIdx) => (
        <Box key={`att-beam-${rIdx}`} size={[0.10, 0.14, 6.4]} pos={[rx, 3.12, -1.1]} rot={[0.10, 0, 0]} color="#5A4535" />
      ))}

      {/* Rainy blackout dormer window in back wall (darkened skyline outside — power is out!) */}
      <group position={[-0.12, 1.88, -3.12]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[1.76, 1.32]} />
          <meshBasicMaterial color="#445876" />
        </mesh>
        <Box size={[1.92, 0.08, 0.12]} pos={[0, 0.68, 0.04]} color="#685342" />
        <Box size={[1.92, 0.08, 0.18]} pos={[0, -0.68, 0.06]} color="#685342" />
        <Box size={[0.08, 1.42, 0.12]} pos={[-0.90, 0, 0.04]} color="#685342" />
        <Box size={[0.08, 1.42, 0.12]} pos={[0.90, 0, 0.04]} color="#685342" />
        <Box size={[0.05, 1.32, 0.08]} pos={[0, 0, 0.04]} color="#685342" />
        <Box size={[1.76, 0.05, 0.08]} pos={[0, 0, 0.04]} color="#685342" />
      </group>

      {/* Folded futon bed in left corner, secondhand bookshelf in right corner, unplugged standing fan */}
      <LivedInBed pos={[-2.05, 0, -2.18]} rotY={Math.PI / 2} seed={4314} />
      <StuffedBookshelf pos={[2.32, 0, -2.82]} w={1.08} h={1.88} />
      <group position={[1.55, 0, -2.55]}>
        <Cyl r={0.15} h={0.03} pos={[0, 0.015, 0]} color="#6E7886" />
        <Cyl r={0.018} h={0.74} pos={[0, 0.38, 0]} color="#7D8796" />
        <Cyl r={0.18} h={0.06} pos={[0, 0.82, 0.04]} rot={[Math.PI / 2, 0, 0]} color="#8C96A4" />
      </group>

      {/* Red plastic leak bucket + folded rag towel catching roof drops in background left */}
      <group position={[-1.28, 0, -1.82]}>
        <Box size={[0.42, 0.015, 0.38]} pos={[0, 0.008, 0]} color="#C6B8A2" />
        <Cyl r={0.14} r2={0.11} h={0.24} pos={[0, 0.12, 0]} color="#B85648" />
        <mesh position={[0, 2.85 - dropP * 2.62, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.020, 8, 8]} />
          <meshBasicMaterial color="#DCEEFF" transparent opacity={0.78} />
        </mesh>
      </group>

      {/* STRICT v2.12 ANTI-CLIPPING LOW TEA TABLE AT [0, 0, -0.96] (w=0.88, d=0.58 => ends at x=±0.44):
          Minh sits on floor cushion at [-0.64, 0, -0.96] & An sits at [0.64, 0, -0.96] (20cm outside table ends!) */}
      <group position={[0, 0, -0.96]}>
        <Box size={[0.88, 0.04, 0.58]} pos={[0, 0.34, 0]} color="#755740" />
        {([-0.38, 0.38] as const).map((lx) =>
          ([-0.23, 0.23] as const).map((lz, lIdx) => (
            <Box key={`lt-leg-${lx}-${lIdx}`} size={[0.045, 0.32, 0.045]} pos={[lx, 0.16, lz]} color="#59412F" />
          ))
        )}
        {/* Two woven floor cushions placed cleanly outside the table at x = -0.64 & x = +0.64 */}
        <Cyl r={0.22} h={0.05} pos={[-0.64, 0.025, 0]} color="#667A8E" />
        <Cyl r={0.22} h={0.05} pos={[0.64, 0.025, 0]} color="#A86E58" />

        {/* Simmering aluminum pot, two ceramic noodle bowls, chopsticks & ONE flickering candle */}
        <Cyl r={0.13} h={0.11} pos={[0, 0.415, -0.04]} color="#B2BAC6" />
        <Cyl r={0.07} r2={0.095} h={0.055} pos={[-0.25, 0.39, 0.08]} color="#F2ECE2" />
        <Cyl r={0.07} r2={0.095} h={0.055} pos={[0.25, 0.39, 0.08]} color="#F2ECE2" />
        {[0, 1, 2].map((sIdx) => {
          const sp = (time * 0.48 + sIdx * 0.33) % 1;
          return (
            <mesh key={`pot-st-${sIdx}`} position={[Math.sin(sp * 5) * 0.04, 0.52 + sp * 0.32, -0.04]} layers={LAYER_FX}>
              <sphereGeometry args={[0.032 + sp * 0.04, 8, 8]} />
              <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - sp) * 0.34} depthWrite={false} />
            </mesh>
          );
        })}

        {/* Flickering wax candle on ceramic saucer */}
        <group position={[0.02, 0.36, 0.17]}>
          <Cyl r={0.065} h={0.015} pos={[0, 0.008, 0]} color="#EAE2D4" />
          <Cyl r={0.022} h={0.13} pos={[0, 0.075, 0]} color="#F6EFE2" />
          <mesh position={[0, 0.165, 0]} scale={[0.7, 1.35, 0.7]} layers={LAYER_FX}>
            <sphereGeometry args={[0.024, 10, 10]} />
            <meshBasicMaterial color="#FFF4C2" />
          </mesh>
          <mesh position={[0, 0.17, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.26, 14, 10]} />
            <meshBasicMaterial color="#FFCA78" transparent opacity={0.26 * flicker} depthWrite={false} />
          </mesh>
          <pointLight position={[0, 0.28, 0.06]} color="#F8C272" intensity={3.55 * flicker} distance={6.2} decay={1.7} />
        </group>
      </group>
    </group>
  );
};

/** Shot 15 — Luxury High-Rise Glass Elevator Lobby Looking Out Onto Rainy Sidewalk & Elderly Couple Under One Umbrella */
export const HighRiseGlassLobbyRainyCrowdArrivalSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const elderX = -1.65 + u * 1.45;

  return (
    <group>
      {/* Rainy dusk street outside the tall pierced glass lobby wall */}
      <mesh position={[0, 9.4, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#586C88" />
      </mesh>
      <UrbanApartmentFacade pos={[-3.8, 3.8, -11.5]} width={10.8} height={7.8} seed={4325} isNight={true} floors={4} cols={4} />
      <OverheadWires y={5.3} spanX={15.0} zPositions={[-6.4, -9.8]} sag={0.40} />
      <PainterlyTree pos={[-3.45, 0, -5.25]} seed={4326} mood="rainy" scale={1.14} time={time} />
      <PainterlyTree pos={[1.25, 0, -5.85]} seed={4327} mood="rainy" scale={1.08} time={time} />
      <StreetLampProp pos={[-1.15, 0, -4.35]} rotY={0.25} height={4.2} lit={true} />

      {/* Exterior wet sidewalk & asphalt street */}
      <Box size={[17.0, 0.24, 5.2]} pos={[0, -0.14, -5.6]} color="#687280" />
      <ProceduralNPC lane={[[-14.5, -0.02, -5.85], [14.5, -0.02, -5.85]]} speed={0.86} seed={4328} isBlank={true} time={time} />

      {/* Elderly couple outside on the wet sidewalk walking slowly side-by-side under ONE shared umbrella */}
      <group position={[elderX, -0.02, -4.55]}>
        <ProceduralNPC pos={[-0.28, 0, 0]} rotY={Math.PI / 2} seed={4329} mode="walk" isBlank={false} time={time} />
        <ProceduralNPC pos={[0.28, 0, -0.22]} rotY={Math.PI / 2} seed={4330} mode="walk" isBlank={false} time={time} />
        <DomeUmbrellaProp pos={[0, 1.05, -0.10]} rot={[0.04, 0, -0.06]} radius={0.78} shaftLen={0.74} color="#5B768E" />
      </group>

      {/* Luxury marble ground-floor lobby interior (z = -3.1..+2.8) */}
      <Box size={[11.8, 0.24, 6.2]} pos={[0, -0.12, -0.2]} color="#9EA4AE" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`lob-seam-${idx}`}
          size={[0.022, 0.010, 5.8]}
          pos={[-4.8 + idx * 0.96, 0.004, -0.2]}
          color="#838994"
          shadow={false}
        />
      ))}

      {/* Left half: pierced floor-to-ceiling glass lobby facade (x = -4.8..+0.4, z = -3.18) */}
      <Box size={[5.4, 0.22, 0.24]} pos={[-2.2, 0.11, -3.18]} color="#68707C" />
      <Box size={[5.4, 0.36, 0.26]} pos={[-2.2, 4.02, -3.18]} color="#767E8A" />
      {[-4.8, -3.5, -2.2, -0.9, 0.4].map((mx, mIdx) => (
        <Box key={`lob-mull-${mIdx}`} size={[0.09, 3.68, 0.14]} pos={[mx, 2.04, -3.16]} color="#38404C" />
      ))}
      <mesh position={[-2.2, 2.04, -3.14]} layers={LAYER_FX}>
        <planeGeometry args={[5.12, 3.62]} />
        <meshBasicMaterial color="#BFD2E8" transparent opacity={0.13} />
      </mesh>

      {/* Right half: travertine elevator bank wall (x = +0.4..+5.4, z = -3.18) with brushed-bronze elevator doors */}
      <Box size={[5.0, 4.24, 0.28]} pos={[2.92, 2.10, -3.18]} color="#B2ABA0" />
      <Box size={[0.28, 4.24, 6.2]} pos={[5.28, 2.10, -0.2]} color="#A8A196" />
      <Box size={[11.8, 0.24, 6.2]} pos={[0, 4.18, -0.2]} color="#948E84" />

      <group position={[2.18, 0, -3.02]}>
        <Box size={[1.46, 2.56, 0.10]} pos={[0, 1.28, 0]} color="#5C4D3E" />
        <Box size={[0.64, 2.42, 0.06]} pos={[-0.33, 1.21, 0.04]} color="#8C775C" />
        <Box size={[0.64, 2.42, 0.06]} pos={[0.33, 1.21, 0.04]} color="#8C775C" />
        <Box size={[0.38, 0.14, 0.06]} pos={[0, 2.72, 0.04]} color="#2E343E" />
        <mesh position={[0, 2.72, 0.075]} layers={LAYER_FX}>
          <planeGeometry args={[0.26, 0.07]} />
          <meshBasicMaterial color="#F6C87A" />
        </mesh>
        <Box size={[0.10, 0.24, 0.04]} pos={[0.88, 1.18, 0.04]} color="#8C775C" />
      </group>

      {/* Minimalist lobby concierge console & brass umbrella stand */}
      <group position={[3.95, 0, -1.65]} rotation={[0, -0.45, 0]}>
        <Box size={[1.18, 0.96, 0.48]} pos={[0, 0.48, 0]} color="#6A5544" />
        <Box size={[1.22, 0.05, 0.52]} pos={[0, 0.98, 0]} color="#D8D2C8" />
        <DrinkMugProp pos={[-0.28, 1.01, 0.04]} seed={4331} steam={false} time={time} />
      </group>
      <pointLight position={[1.4, 2.6, -1.5]} color="#F2DFBA" intensity={2.35} distance={7.0} decay={1.8} />
    </group>
  );
};

/** Shot 16 — Surreal Psychological Mindscape #4: Translucent Glass Partition Wall & Open Packing Suitcase */
export const SurrealGlassPartitionPackingShadowsSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Split-tone hardwood floor: cool slate-washed left vs muted ochre-walnut right */}
      <Box size={[5.4, 0.24, 7.6]} pos={[-2.7, -0.12, -1.2]} color="#707886" />
      <Box size={[5.4, 0.24, 7.6]} pos={[2.7, -0.12, -1.2]} color="#7E6754" />
      {Array.from({ length: 11 }).map((_, idx) => (
        <Box
          key={`sp-plank-${idx}`}
          size={[0.022, 0.010, 7.2]}
          pos={[-4.5 + idx * 0.9, 0.004, -1.2]}
          color="#5A534E"
          shadow={false}
        />
      ))}

      {/* Chiaroscuro plaster walls with diagonal window-mullion gobo shadow bars */}
      <Box size={[10.8, 4.1, 0.24]} pos={[0, 2.02, -3.55]} color="#A89F94" />
      <Box size={[0.24, 4.1, 7.6]} pos={[-4.55, 2.02, -1.2]} color="#948D84" />
      <Box size={[0.24, 4.1, 7.6]} pos={[4.55, 2.02, -1.2]} color="#9C9286" />
      <Box size={[10.8, 0.24, 7.6]} pos={[0, 4.04, -1.2]} color="#8A837A" />
      <RoomTrim w={8.9} d={7.2} h={4.0} backZ={-3.42} leftX={-4.42} color="#625346" />

      {[-2.6, -1.2, 0.6, 2.0].map((sx, sIdx) => (
        <mesh key={`gobo-${sIdx}`} position={[sx, 2.05, -3.41]} rotation={[0, 0, -0.32]} layers={LAYER_FX}>
          <planeGeometry args={[0.38, 3.6]} />
          <meshBasicMaterial color="#3A3638" transparent opacity={0.22} />
        </mesh>
      ))}

      {/* Left chamber props: unmade LivedInBed & nightstand lamp */}
      <LivedInBed pos={[-2.65, 0, -2.15]} rotY={Math.PI / 2} seed={4316} />
      <group position={[-1.58, 0, -2.95]}>
        <Box size={[0.52, 0.56, 0.44]} pos={[0, 0.28, 0]} color="#685342" />
        <Cyl r={0.07} h={0.02} pos={[0, 0.57, 0]} color="#8C714E" />
        <Cyl r={0.014} h={0.24} pos={[0, 0.69, 0]} color="#8C714E" />
        <Cyl r={0.12} r2={0.07} h={0.16} pos={[0, 0.83, 0]} color="#EAD6B0" />
      </group>

      {/* Right chamber props: WardrobeCabinet, stacked folded sweaters & open SuitcaseProp on floor */}
      <WardrobeCabinet pos={[3.15, 0, -2.78]} rotY={-0.22} seed={4336} />
      <StuffedBookshelf pos={[3.82, 0, -1.15]} rotY={-Math.PI / 2} w={1.12} h={2.02} />
      <SuitcaseProp pos={[1.06, 0, -0.72]} rot={[0, -0.36, 0]} color="#7E5B42" open={true} />
      <Box size={[0.26, 0.08, 0.22]} pos={[1.52, 0.04, -0.92]} rot={[0, 0.18, 0]} color="#647B92" />

      {/* SURREAL FLOOR-TO-CEILING TRANSLUCENT GLASS PARTITION WALL SLICING DOWN x = 0 */}
      <group position={[0, 0, -1.35]}>
        <Box size={[0.07, 3.64, 0.09]} pos={[0, 1.82, -1.95]} color="#38404C" />
        <Box size={[0.07, 3.64, 0.09]} pos={[0, 1.82, 1.55]} color="#38404C" />
        <Box size={[0.07, 0.08, 3.56]} pos={[0, 0.04, -0.20]} color="#38404C" />
        <Box size={[0.07, 0.08, 3.56]} pos={[0, 3.62, -0.20]} color="#38404C" />
        <Box size={[0.06, 0.05, 3.50]} pos={[0, 1.82, -0.20]} color="#454E5C" />
        <Box size={[0.06, 3.56, 0.05]} pos={[0, 1.82, -0.20]} color="#454E5C" />
        <mesh position={[0, 1.82, -0.20]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[3.46, 3.52]} />
          <meshBasicMaterial color="#B8CEE6" transparent opacity={0.18} side={THREE.DoubleSide} />
        </mesh>
      </group>

      <AtmosphericParticles3D
        variant="dust-motes"
        count={26}
        center={[0, 1.7, -1.2]}
        span={[5.8, 2.8, 4.0]}
        time={time}
        seed={4316}
      />
      <pointLight position={[-1.4, 2.35, -1.1]} color="#DCE6F6" intensity={1.85} distance={5.8} decay={1.8} />
      <pointLight position={[1.4, 2.35, -1.1]} color="#F4CE92" intensity={2.15} distance={5.8} decay={1.8} />
    </group>
  );
};

/** Shot 17 — Frame-Within-a-Frame Basement Storage Doorway Discovery: Wiping Ten Years of Dust Off the Old Bicycle */
export const BasementStorageOpenDoorwayLanternDiscoverySet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const glow = 0.94 + 0.05 * Math.sin(time * 3.0);

  return (
    <group>
      {/* Concrete corridor & inner storage room floor */}
      <Box size={[11.6, 0.24, 10.2]} pos={[0, -0.12, -1.6]} color="#7B818C" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <Box
          key={`disc-seam-${idx}`}
          size={[0.024, 0.010, 9.6]}
          pos={[-4.4 + idx * 1.1, 0.004, -1.6]}
          color="#636974"
          shadow={false}
        />
      ))}

      {/* Inner storage room walls, ceiling beams & overhead sprinkler pipes */}
      <Box size={[11.6, 4.0, 0.24]} pos={[0, 1.98, -4.35]} color="#8B919C" />
      <Box size={[0.24, 4.0, 10.2]} pos={[-4.65, 1.98, -1.6]} color="#828894" />
      <Box size={[0.24, 4.0, 10.2]} pos={[4.65, 1.98, -1.6]} color="#828894" />
      <Box size={[11.6, 0.24, 10.2]} pos={[0, 3.96, -1.6]} color="#727884" />
      <Cyl r={0.052} h={10.2} pos={[0, 3.44, -2.85]} rot={[0, 0, Math.PI / 2]} color="#647282" />
      <Cyl r={0.036} h={10.2} pos={[0, 3.28, -2.62]} rot={[0, 0, Math.PI / 2]} color="#8E564A" />

      {/* FOREGROUND FRAME-WITHIN-A-FRAME CORRIDOR PARTITION & HALF-OPEN WIRE STORAGE DOOR AT z = +0.18 */}
      <group position={[0, 0, 0.18]}>
        <Box size={[3.4, 3.92, 0.22]} pos={[-2.65, 1.96, 0]} color="#757B86" />
        <Box size={[3.2, 3.92, 0.22]} pos={[2.75, 1.96, 0]} color="#757B86" />
        <Box size={[2.24, 1.16, 0.22]} pos={[0.10, 3.34, 0]} color="#757B86" />
        <Box size={[0.10, 2.76, 0.24]} pos={[-0.92, 1.38, 0]} color="#3E4652" />
        <Box size={[0.10, 2.76, 0.24]} pos={[1.12, 1.38, 0]} color="#3E4652" />
        {/* Hinged wire-mesh cage door swung inward on left */}
        <group position={[-0.88, 0, -0.06]} rotation={[0, -0.92, 0]}>
          <Box size={[0.96, 0.06, 0.05]} pos={[0.48, 2.66, 0]} color="#49515E" />
          <Box size={[0.96, 0.06, 0.05]} pos={[0.48, 0.08, 0]} color="#49515E" />
          <Cyl r={0.024} h={2.64} pos={[0.94, 1.37, 0]} color="#49515E" />
          <ChainLinkFence pos={[0.48, 0.08, 0]} width={0.90} height={2.56} opacity={0.46} />
        </group>
      </group>

      {/* Shelving, cartons & cleaning crate inside storage bay */}
      <group position={[-2.55, 0, -2.85]}>
        <Box size={[1.65, 0.05, 0.56]} pos={[0, 0.88, 0]} color="#66707E" />
        <Box size={[1.65, 0.05, 0.56]} pos={[0, 1.68, 0]} color="#66707E" />
        <Box size={[0.05, 2.24, 0.56]} pos={[-0.78, 1.12, 0]} color="#48505C" />
        <Box size={[0.05, 2.24, 0.56]} pos={[0.78, 1.12, 0]} color="#48505C" />
        <Box size={[0.48, 0.36, 0.42]} pos={[-0.36, 1.08, 0]} color="#B69B78" />
        <Box size={[0.44, 0.34, 0.40]} pos={[0.28, 1.07, 0.02]} color="#62788E" />
      </group>

      {/* Old VintageBicycleProp pulled into the warm bulb light + wooden crate with oil can & rag beside it */}
      <VintageBicycleProp
        pos={[-0.58, 0, -1.68]}
        rotY={0.24}
        tiltZ={0.04}
        frameColor="#5B7388"
        hasCrate={true}
        hasFrontBasket={true}
      />
      <group position={[-0.12, 0, -1.24]}>
        <Box size={[0.38, 0.24, 0.28]} pos={[0, 0.12, 0]} color="#86684E" />
        <Cyl r={0.032} h={0.12} pos={[-0.08, 0.30, 0.02]} color="#B86E4C" />
        <Box size={[0.16, 0.025, 0.14]} pos={[0.08, 0.25, -0.02]} rot={[0, 0.25, 0]} color="#EAE2D2" />
      </group>

      {/* Overhead caged amber bulb inside the storage bay */}
      <Cyl r={0.010} h={0.62} pos={[-0.32, 3.64, -1.55]} color="#353B45" />
      <mesh position={[-0.32, 3.28, -1.55]} layers={LAYER_FX}>
        <sphereGeometry args={[0.065, 12, 10]} />
        <meshBasicMaterial color="#FFF2C6" />
      </mesh>
      <mesh position={[-0.32, 3.28, -1.55]} layers={LAYER_FX}>
        <sphereGeometry args={[0.36, 14, 10]} />
        <meshBasicMaterial color="#F8CE88" transparent opacity={0.20 * glow} depthWrite={false} />
      </mesh>
      <pointLight position={[-0.32, 3.10, -1.42]} color="#F8CA80" intensity={3.45 * glow} distance={6.8} decay={1.7} />
    </group>
  );
};

/** Shot 18 — Intimate Storage-Room Medium Two-Shot Beside the Old Bicycle, Dented Thermos & Folded Umbrella */
export const BasementBicycleCloseTwoShotKeepsakeBoxSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      <Box size={[9.6, 0.24, 7.6]} pos={[0, -0.12, -1.4]} color="#7D838E" />
      <Box size={[9.6, 3.9, 0.24]} pos={[0, 1.94, -3.55]} color="#8D939E" />
      <Box size={[0.24, 3.9, 7.6]} pos={[-4.15, 1.94, -1.4]} color="#838994" />
      <Box size={[0.24, 3.9, 7.6]} pos={[4.15, 1.94, -1.4]} color="#838994" />
      <Box size={[9.6, 0.24, 7.6]} pos={[0, 3.88, -1.4]} color="#747A86" />
      <RoomTrim w={8.1} d={7.2} h={3.85} backZ={-3.42} leftX={-4.02} color="#5D636E" />

      {/* Back wall pipes, electrical conduit junction box, fire extinguisher cabinet & packed memory shelves */}
      <Cyl r={0.048} h={8.4} pos={[0, 3.32, -3.28]} rot={[0, 0, Math.PI / 2]} color="#667484" />
      <Cyl r={0.032} h={8.4} pos={[0, 3.16, -3.14]} rot={[0, 0, Math.PI / 2]} color="#8E564A" />
      <Box size={[0.42, 0.24, 0.04]} pos={[-0.95, 2.38, -3.41]} color="#555E6C" />
      <Box size={[0.32, 0.08, 0.05]} pos={[-0.95, 2.38, -3.39]} color="#C8A86C" />
      {Array.from({ length: 8 }).map((_, idx) => (
        <Box
          key={`b18-seam-${idx}`}
          size={[0.022, 0.010, 7.2]}
          pos={[-3.5 + idx * 1.0, 0.004, -1.4]}
          color="#646A75"
          shadow={false}
        />
      ))}
      <group position={[1.05, 1.48, -3.36]}>
        <Box size={[0.34, 0.44, 0.14]} pos={[0, 0, 0]} color="#7D8592" />
        <Cyl r={0.014} h={1.85} pos={[-0.08, 1.12, -0.02]} color="#6B7380" />
        <Cyl r={0.014} h={1.85} pos={[0.08, 1.12, -0.02]} color="#6B7380" />
      </group>
      <group position={[-3.92, 1.15, -1.65]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[0.36, 0.62, 0.18]} pos={[0, 0, 0]} color="#9E4E44" />
        <mesh position={[0, 0.04, 0.095]} layers={LAYER_FX}>
          <planeGeometry args={[0.24, 0.38]} />
          <meshBasicMaterial color="#CFE0F0" transparent opacity={0.35} />
        </mesh>
        <Cyl r={0.065} h={0.34} pos={[0, -0.04, 0.02]} color="#B84A3E" />
      </group>
      {/* Small open wooden tool & memory crate on floor foreground-left with rolled albums & old tin */}
      <group position={[-1.28, 0, -0.68]} rotation={[0, 0.28, 0]}>
        <Box size={[0.46, 0.24, 0.34]} pos={[0, 0.12, 0]} color="#84664C" />
        <Box size={[0.20, 0.06, 0.24]} pos={[-0.08, 0.26, 0.02]} rot={[0, 0.12, 0]} color="#5C748C" />
        <Cyl r={0.036} h={0.26} pos={[0.12, 0.27, -0.04]} rot={[0.14, 0, 0.35]} color="#D6CBB8" />
      </group>

      <StuffedBookshelf pos={[2.25, 0, -3.12]} w={1.24} h={2.08} />
      <group position={[-2.35, 0, -2.95]}>
        <Box size={[1.12, 0.10, 0.78]} pos={[0, 0.05, 0]} color="#7A604A" />
        <Box size={[0.52, 0.40, 0.44]} pos={[-0.22, 0.30, 0]} color="#B69B78" />
        <Box size={[0.48, 0.36, 0.42]} pos={[0.28, 0.28, 0.02]} rot={[0, -0.08, 0]} color="#A88E6C" />
        <ChainLinkFence pos={[1.15, 0, 0.35]} rotY={Math.PI / 2} width={1.45} height={2.48} opacity={0.44} />
      </group>

      {/* Centered slightly behind Minh & An: the cleaned VintageBicycleProp + folded blue umbrella on rack */}
      <group position={[0.02, 0, -1.62]} rotation={[0, 0.12, 0]}>
        <VintageBicycleProp
          pos={[0, 0, 0]}
          rotY={0}
          tiltZ={0.03}
          frameColor="#5B7388"
          hasCrate={true}
          hasFrontBasket={true}
        />
        <DomeUmbrellaProp
          pos={[-0.22, 0.88, 0.08]}
          rot={[0, 0, Math.PI / 2 - 0.08]}
          shaftLen={0.62}
          color="#4E6A85"
          folded={true}
        />
      </group>

      <Cyl r={0.010} h={0.56} pos={[0, 3.58, -1.25]} color="#353B45" />
      <mesh position={[0, 3.26, -1.25]} layers={LAYER_FX}>
        <sphereGeometry args={[0.065, 12, 10]} />
        <meshBasicMaterial color="#FFF2C6" />
      </mesh>
      <mesh position={[0, 3.26, -1.25]} layers={LAYER_FX}>
        <sphereGeometry args={[0.38, 14, 10]} />
        <meshBasicMaterial color="#F8CF8A" transparent opacity={0.22} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 2.95, -0.95]} color="#F8CA80" intensity={3.35} distance={6.6} decay={1.7} />

      <AtmosphericParticles3D
        variant="dust-motes"
        count={24}
        center={[0, 1.6, -1.1]}
        span={[4.8, 2.4, 3.4]}
        time={time}
        seed={4318}
      />
    </group>
  );
};
