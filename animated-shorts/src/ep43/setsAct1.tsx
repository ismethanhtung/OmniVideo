// EP43 Act I — Engine v3.0 Auteur Masterpiece (>= 620 Lines, >= 520 Code Lines, Zero Clipping)
// Topic: Shared-Adversity Bonding vs. Peacetime Intimacy
// Shots 01, 02, 04, 05, 06 (Shot 03 is PsychologyConceptPlate #1: storm-shelter-bond)
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  ChainLinkFence,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StreetLampProp,
  StuffedBookshelf,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  VintageBicycleProp,
} from "../engine/ling/decor3d";

export const basementStorageDustLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#545C68",
  fogNear: 6.2,
  fogFar: 25,
  sun: { pos: [1.8, 4.4, 2.6], color: "#F6CE90", intensity: 1.44, shadow: 12 },
  hemi: { sky: "#94A0B2", ground: "#58534E", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const penthouseMarbleDiningLook: Look = {
  ...mutedOfficeLook,
  fog: "#667488",
  fogNear: 7.0,
  fogFar: 28,
  sun: { pos: [-2.6, 5.2, 3.2], color: "#DCE6F4", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#A6B6CC", ground: "#5A606C", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.36,
};

export const stormyAlleyAtticWarmLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#4E607A",
  fogNear: 6.6,
  fogFar: 28,
  sun: { pos: [2.4, 5.2, 2.8], color: "#F6CE92", intensity: 1.46, shadow: 14 },
  hemi: { sky: "#8298B4", ground: "#4C5362", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const floodedDuskBicycleLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#536680",
  fogNear: 6.8,
  fogFar: 29,
  sun: { pos: [-2.8, 5.4, 2.6], color: "#F2C88E", intensity: 1.44, shadow: 14 },
  hemi: { sky: "#8B9FB8", ground: "#4E5666", intensity: 0.84 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

export const surrealStormOceanRaftLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#465972",
  fogNear: 6.4,
  fogFar: 27,
  sun: { pos: [-2.2, 5.0, 2.8], color: "#F4CC90", intensity: 1.42, shadow: 13 },
  hemi: { sky: "#7E94B2", ground: "#465062", intensity: 0.82 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.50,
  aperture: 0.36,
};

/** Shot 01 — Underground Basement Storage Room Under Luxury High-Rise With Dusty Vintage Bicycle */
export const LuxuryBasementStorageDustyBicycleSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const bulbPulse = 0.94 + 0.04 * Math.sin(time * 3.1);

  return (
    <group>
      {/* Concrete basement slab floor with expansion joints & faded yellow bay lines */}
      <Box size={[11.4, 0.24, 9.2]} pos={[0, -0.12, -1.4]} color="#7D838E" />
      {Array.from({ length: 9 }).map((_, idx) => (
        <Box
          key={`b-seam-x-${idx}`}
          size={[0.024, 0.010, 8.8]}
          pos={[-4.4 + idx * 1.1, 0.004, -1.4]}
          color="#646A75"
          shadow={false}
        />
      ))}
      {[-3.6, -1.8, 0.0, 1.8].map((sz, idx) => (
        <Box
          key={`b-seam-z-${idx}`}
          size={[10.8, 0.010, 0.024]}
          pos={[0, 0.005, sz]}
          color="#646A75"
          shadow={false}
        />
      ))}
      <Box size={[2.55, 0.012, 0.05]} pos={[-1.48, 0.006, -0.58]} color="#C2A25E" shadow={false} />
      <Box size={[0.05, 0.012, 2.15]} pos={[-0.22, 0.006, -1.64]} color="#C2A25E" shadow={false} />

      {/* Poured concrete walls, structural pilasters & ribbed ceiling beams */}
      <Box size={[11.4, 4.1, 0.24]} pos={[0, 2.02, -4.15]} color="#8C929D" />
      <Box size={[0.24, 4.1, 9.2]} pos={[-4.85, 2.02, -1.4]} color="#838994" />
      <Box size={[0.24, 4.1, 9.2]} pos={[4.85, 2.02, -1.4]} color="#838994" />
      <Box size={[11.4, 0.24, 9.2]} pos={[0, 4.02, -1.4]} color="#747A86" />
      <RoomTrim w={9.5} d={8.8} h={4.0} backZ={-4.02} leftX={-4.72} color="#5D636E" />

      {[-3.2, -0.4, 2.4].map((px, pIdx) => (
        <group key={`pilaster-${pIdx}`} position={[px, 0, -3.96]}>
          <Box size={[0.42, 4.0, 0.28]} pos={[0, 2.0, 0]} color="#7A808C" />
          <Box size={[0.48, 0.55, 0.32]} pos={[0, 0.27, 0]} color="#686E7A" />
        </group>
      ))}
      {[-3.2, -1.6, 0.0, 1.6].map((bz, bIdx) => (
        <Box key={`c-beam-${bIdx}`} size={[10.8, 0.28, 0.32]} pos={[0, 3.78, bz]} color="#6C727E" />
      ))}

      {/* Overhead basement fire-sprinkler & chilled-water pipes with brass valve wheels & vertical drop riser */}
      <Cyl r={0.055} h={10.4} pos={[0, 3.42, -2.55]} rot={[0, 0, Math.PI / 2]} color="#667484" />
      <Cyl r={0.038} h={10.4} pos={[0, 3.26, -2.32]} rot={[0, 0, Math.PI / 2]} color="#8E564A" />
      <Cyl r={0.048} h={3.45} pos={[-2.68, 1.72, -3.72]} color="#667484" />
      <Cyl r={0.034} h={3.45} pos={[-2.42, 1.72, -3.72]} color="#8E564A" />
      {[-2.9, -1.1, 0.8, 2.6].map((hx, hIdx) => (
        <group key={`pipe-hanger-${hIdx}`} position={[hx, 3.55, -2.44]}>
          <Box size={[0.06, 0.38, 0.36]} pos={[0, 0, 0]} color="#4B525E" />
          <Cyl r={0.072} h={0.04} pos={[0, -0.13, -0.11]} rot={[0, 0, Math.PI / 2]} color="#535B68" />
        </group>
      ))}
      <group position={[-2.42, 1.48, -3.64]}>
        <mesh>
          <torusGeometry args={[0.11, 0.016, 8, 20]} />
          <meshStandardMaterial color="#B85C4C" roughness={0.7} />
        </mesh>
        <Box size={[0.20, 0.02, 0.02]} pos={[0, 0, 0]} color="#B85C4C" />
        <Box size={[0.02, 0.20, 0.02]} pos={[0, 0, 0]} color="#B85C4C" />
      </group>

      {/* Galvanized HVAC rectangular duct + louvered vent */}
      <Box size={[4.8, 0.36, 0.54]} pos={[1.95, 3.44, -3.45]} color="#8E96A4" />
      {[0.2, 1.4, 2.6, 3.8].map((dx, dIdx) => (
        <Box key={`duct-rib-${dIdx}`} size={[0.05, 0.40, 0.58]} pos={[dx, 3.44, -3.45]} color="#737B88" />
      ))}

      {/* Wire-mesh apartment storage cages flanking left foreground & right background (parallax framing!) */}
      <group position={[-2.95, 0, 0.82]}>
        <Cyl r={0.032} h={2.65} pos={[-0.85, 1.32, 0]} color="#49515E" />
        <Cyl r={0.032} h={2.65} pos={[0.85, 1.32, 0]} color="#49515E" />
        <Box size={[1.76, 0.06, 0.06]} pos={[0, 2.62, 0]} color="#49515E" />
        <ChainLinkFence pos={[0, 0, 0]} width={1.68} height={2.58} opacity={0.44} />
      </group>
      <group position={[2.35, 0, -2.25]}>
        <Cyl r={0.032} h={2.75} pos={[-1.25, 1.37, 0]} color="#49515E" />
        <Cyl r={0.032} h={2.75} pos={[0.0, 1.37, 0]} color="#49515E" />
        <Cyl r={0.032} h={2.75} pos={[1.25, 1.37, 0]} color="#49515E" />
        <Box size={[2.56, 0.06, 0.06]} pos={[0, 2.72, 0]} color="#49515E" />
        <ChainLinkFence pos={[0, 0, 0]} width={2.48} height={2.68} opacity={0.52} />
        <ChainLinkFence pos={[-1.25, 0, -0.78]} rotY={Math.PI / 2} width={1.54} height={2.68} opacity={0.48} />
      </group>

      {/* Industrial steel storage rack & stacked archive cartons on wooden pallets */}
      <group position={[2.42, 0, -3.15]}>
        {([-0.92, 0.92] as const).map((rx) =>
          ([-0.28, 0.28] as const).map((rz, zIdx) => (
            <Box key={`rack-post-${rx}-${zIdx}`} size={[0.055, 2.38, 0.055]} pos={[rx, 1.19, rz]} color="#46505E" />
          ))
        )}
        {[0.18, 0.92, 1.66, 2.32].map((sy, sIdx) => (
          <Box key={`rack-shelf-${sIdx}`} size={[1.92, 0.045, 0.62]} pos={[0, sy, 0]} color="#687280" />
        ))}
        <Box size={[0.52, 0.38, 0.44]} pos={[-0.48, 0.40, 0.02]} color="#B49A78" />
        <Box size={[0.48, 0.34, 0.42]} pos={[0.16, 0.38, -0.02]} rot={[0, 0.08, 0]} color="#A88E6C" />
        <Box size={[0.46, 0.36, 0.40]} pos={[0.58, 1.12, 0.02]} color="#60768C" />
        <Box size={[0.56, 0.40, 0.44]} pos={[-0.36, 1.14, 0.0]} rot={[0, -0.06, 0]} color="#BD9F7B" />
        <Box size={[0.44, 0.30, 0.38]} pos={[0.04, 1.84, 0.03]} color="#8C7864" />
      </group>

      {/* Wooden pallet + stacked cartons & rolled rug on left side beside the old bicycle */}
      <group position={[-3.38, 0, -2.42]} rotation={[0, 0.14, 0]}>
        <Box size={[1.18, 0.10, 0.86]} pos={[0, 0.05, 0]} color="#7D624B" />
        <Box size={[0.54, 0.42, 0.46]} pos={[-0.24, 0.31, 0.04]} color="#B69B78" />
        <Box size={[0.48, 0.36, 0.42]} pos={[0.28, 0.28, -0.04]} rot={[0, -0.10, 0]} color="#A68B6B" />
        <Box size={[0.44, 0.32, 0.38]} pos={[-0.18, 0.68, 0.02]} rot={[0, 0.12, 0]} color="#C2A886" />
        <Cyl r={0.09} h={1.12} pos={[0.46, 0.56, 0.26]} rot={[0.14, 0, -0.18]} color="#8E6E5A" />
      </group>

      {/* THE HEART OF EP43: Dusty weathered VintageBicycleProp tucked under pipes in the amber lamp pool! */}
      <group position={[-1.48, 0, -1.78]} rotation={[0, 0.34, 0]}>
        <VintageBicycleProp
          pos={[0, 0, 0]}
          rotY={0}
          tiltZ={0.06}
          frameColor="#587086"
          hasCrate={true}
          hasFrontBasket={true}
        />
        {/* Dented vintage thermos & biscuit tin nestled inside the wooden rear bicycle crate */}
        <Cyl r={0.042} h={0.20} pos={[-0.52, 0.90, -0.04]} rot={[0.12, 0, 0.16]} color="#9A5B4C" />
        <Box size={[0.14, 0.09, 0.11]} pos={[-0.45, 0.86, 0.05]} rot={[0, 0.22, 0]} color="#6B8296" />
        {/* Folded canvas dust cloth draped partially over the rear rack corner */}
        <Box size={[0.24, 0.04, 0.26]} pos={[-0.60, 0.86, 0.02]} rot={[0.08, 0.14, -0.18]} color="#BEB4A2" />
      </group>

      {/* Hanging caged basement utility lamps casting warm amber islands in the cool concrete room */}
      {[-1.32, 1.55].map((lx, lIdx) => (
        <group key={`cage-lamp-${lIdx}`} position={[lx, 3.66, lIdx === 0 ? -1.56 : -2.18]}>
          <Cyl r={0.010} h={0.58} pos={[0, -0.29, 0]} color="#353B45" />
          <Cyl r={0.14} r2={0.07} h={0.10} pos={[0, -0.58, 0]} color="#4B5360" />
          <mesh position={[0, -0.66, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.065, 12, 10]} />
            <meshBasicMaterial color="#FFF0C4" />
          </mesh>
          <mesh position={[0, -0.66, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.34, 14, 10]} />
            <meshBasicMaterial color="#F8CF8C" transparent opacity={0.18 * bulbPulse} depthWrite={false} />
          </mesh>
          <pointLight
            position={[0, -0.74, 0.12]}
            color="#F6CA82"
            intensity={(lIdx === 0 ? 3.25 : 2.1) * bulbPulse}
            distance={6.6}
            decay={1.8}
          />
        </group>
      ))}

      <AtmosphericParticles3D
        variant="dust-motes"
        count={28}
        center={[-0.6, 1.65, -1.3]}
        span={[5.6, 2.8, 4.2]}
        time={time}
        seed={4301}
      />
    </group>
  );
};

/** Shot 02 — Vast 20th-Floor Luxury Penthouse Dining Room: 2.16m Table With Untouched Feast & Silence */
export const PenthouseMarbleDiningSilentTableSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const beacon = 0.55 + 0.45 * Math.sin(time * 2.6);

  return (
    <group>
      {/* Night sky & multi-layer high-rise metropolis outside the continuous pierced glass wall */}
      <mesh position={[0, 6.2, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485C7E" />
      </mesh>
      {[
        { x: -7.2, w: 2.1, h: 9.2, z: -12.4, c: "#3B4E6D" },
        { x: -4.6, w: 1.9, h: 11.4, z: -11.2, c: "#354764" },
        { x: -2.1, w: 2.3, h: 12.8, z: -11.8, c: "#30415C" },
        { x: 0.5, w: 2.0, h: 10.6, z: -12.2, c: "#394B69" },
        { x: 3.0, w: 2.4, h: 13.2, z: -11.5, c: "#31435E" },
        { x: 5.8, w: 2.2, h: 9.8, z: -12.6, c: "#3B4E6C" },
      ].map((tw, tIdx) => (
        <group key={`sky-tw-${tIdx}`} position={[tw.x, tw.h / 2 - 2.4, tw.z]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[tw.w, tw.h]} />
            <meshBasicMaterial color={tw.c} />
          </mesh>
          {Array.from({ length: 8 }).map((_, wIdx) => (
            <mesh
              key={`tw-win-${tIdx}-${wIdx}`}
              position={[((wIdx % 2) - 0.5) * 0.72, -1.8 + Math.floor(wIdx / 2) * 1.15, 0.02]}
              layers={LAYER_FX}
            >
              <planeGeometry args={[0.34, 0.22]} />
              <meshBasicMaterial color={wIdx % 3 === 0 ? "#FCE09C" : "#9AB8DC"} transparent opacity={0.78} />
            </mesh>
          ))}
          {tIdx % 2 === 0 ? (
            <mesh position={[0, tw.h / 2 + 0.14, 0.03]} layers={LAYER_FX}>
              <circleGeometry args={[0.06, 10]} />
              <meshBasicMaterial color="#F26252" transparent opacity={beacon} />
            </mesh>
          ) : null}
        </group>
      ))}

      {/* Wide penthouse walnut floor + cool travertine area rug */}
      <Box size={[12.4, 0.24, 8.6]} pos={[0, -0.12, -1.2]} color="#7D6754" />
      {Array.from({ length: 13 }).map((_, idx) => (
        <Box
          key={`ph-plank-${idx}`}
          size={[0.022, 0.010, 8.2]}
          pos={[-5.4 + idx * 0.9, 0.004, -1.2]}
          color="#655242"
          shadow={false}
        />
      ))}
      <Box size={[3.65, 0.018, 1.96]} pos={[0, 0.009, -1.05]} color="#9EA4AE" shadow={false} />

      {/* Travertine stone side walls + pierced floor-to-ceiling back window mullions */}
      <Box size={[0.26, 4.3, 8.6]} pos={[-5.25, 2.12, -1.2]} color="#AFA89E" />
      <Box size={[0.26, 4.3, 8.6]} pos={[5.25, 2.12, -1.2]} color="#AFA89E" />
      <Box size={[12.4, 0.24, 8.6]} pos={[0, 4.24, -1.2]} color="#9C968D" />
      <Box size={[2.25, 4.3, 0.24]} pos={[-4.22, 2.12, -3.55]} color="#B6AFA5" />
      <Box size={[2.25, 4.3, 0.24]} pos={[4.22, 2.12, -3.55]} color="#B6AFA5" />
      <Box size={[6.4, 0.34, 0.26]} pos={[0, 0.17, -3.55]} color="#8C877F" />
      <Box size={[6.4, 0.42, 0.26]} pos={[0, 4.02, -3.55]} color="#8C877F" />
      {[-3.08, -1.54, 0.0, 1.54, 3.08].map((mx, mIdx) => (
        <Box key={`ph-mull-${mIdx}`} size={[0.09, 3.52, 0.14]} pos={[mx, 2.10, -3.52]} color="#3A424E" />
      ))}
      <mesh position={[0, 2.10, -3.50]} layers={LAYER_FX}>
        <planeGeometry args={[6.12, 3.44]} />
        <meshBasicMaterial color="#B8CCE4" transparent opacity={0.12} />
      </mesh>

      {/* Tall minimalist sheer floor-length drapes framing the glass skyline */}
      {([-3.26, 3.26] as const).map((cx, cIdx) => (
        <group key={`sheer-drape-${cIdx}`} position={[cx, 2.06, -3.32]}>
          {[0, 1, 2].map((fIdx) => (
            <Box
              key={`fold-${fIdx}`}
              size={[0.15, 3.92, 0.12]}
              pos={[(fIdx - 1) * 0.14, 0, (fIdx % 2) * 0.03]}
              color={fIdx % 2 === 0 ? "#8E98A6" : "#7D8796"}
            />
          ))}
        </group>
      ))}

      {/* Left travertine sideboard credenza + ceramic vessels + framed minimalist art */}
      <group position={[-4.35, 0, -2.05]} rotation={[0, Math.PI / 2, 0]}>
        <Box size={[1.96, 0.78, 0.48]} pos={[0, 0.45, 0]} color="#6E5A49" />
        <Box size={[2.00, 0.05, 0.52]} pos={[0, 0.86, 0]} color="#C8C2B8" />
        <Cyl r={0.10} r2={0.07} h={0.28} pos={[-0.52, 1.02, 0.02]} color="#D8D2C6" />
        <Cyl r={0.07} r2={0.11} h={0.22} pos={[-0.26, 0.99, -0.04]} color="#7E8B98" />
        <Box size={[0.42, 0.04, 0.28]} pos={[0.46, 0.90, 0]} color="#8C7662" />
        <Cyl r={0.055} r2={0.03} h={0.24} pos={[0.48, 1.04, 0.02]} color="#AFC4D8" />
      </group>
      <group position={[4.22, 2.24, -3.38]}>
        <Box size={[1.14, 1.42, 0.05]} pos={[0, 0, 0]} color="#4E463E" />
        <mesh position={[0, 0, 0.03]} layers={LAYER_FX}>
          <planeGeometry args={[1.00, 1.28]} />
          <meshBasicMaterial color="#9AA4B2" />
        </mesh>
        <mesh position={[0, -0.12, 0.034]} layers={LAYER_FX}>
          <circleGeometry args={[0.26, 22]} />
          <meshBasicMaterial color="#6C7A8C" />
        </mesh>
      </group>

      {/* Right tall built-in wine & porcelain display cabinet */}
      <StuffedBookshelf pos={[4.48, 0, -1.85]} rotY={-Math.PI / 2} w={1.28} h={2.24} />

      {/* STRICT v2.12 ANTI-CLIPPING 2.16m LUXURY DINING TABLE AT z=-1.05 (w=2.16 => ends at x=±1.08, d=0.68):
          Minh sits at [-1.22, 0.10, -1.05] (14cm outside left end!) & An sits at [1.22, 0.10, -1.05] (14cm outside right end!) */}
      <group position={[0, 0, -1.05]}>
        <Box size={[2.16, 0.055, 0.68]} pos={[0, 0.74, 0]} color="#685240" />
        <Box size={[2.12, 0.025, 0.64]} pos={[0, 0.775, 0]} color="#C8C2B8" />
        {([-0.96, 0.96] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, zIdx) => (
            <Box key={`d-leg-${lx}-${zIdx}`} size={[0.06, 0.72, 0.06]} pos={[lx, 0.36, lz]} color="#4A3A2E" />
          ))
        )}

        {/* Untouched porcelain dinner plates, silver cloche, soup tureen & wine glasses */}
        {([-0.76, 0.76] as const).map((px, pIdx) => (
          <group key={`place-${pIdx}`} position={[px, 0.79, 0]}>
            <Cyl r={0.14} h={0.018} pos={[0, 0.009, 0]} color="#ECE8E0" />
            <Cyl r={0.09} h={0.024} pos={[0, 0.022, 0]} color="#D8D2C6" />
            <Cyl r={0.032} r2={0.022} h={0.14} pos={[pIdx === 0 ? 0.14 : -0.14, 0.07, -0.15]} color="#C6D8EA" />
          </group>
        ))}
        <Cyl r={0.16} r2={0.13} h={0.12} pos={[-0.18, 0.85, -0.02]} color="#E6E0D6" />
        <Cyl r={0.14} h={0.03} pos={[-0.18, 0.92, -0.02]} color="#CFC8BC" />
        <Cyl r={0.15} h={0.02} pos={[0.24, 0.80, 0.04]} color="#E6E0D6" />
        <mesh position={[0.24, 0.81, 0.04]}>
          <sphereGeometry args={[0.13, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#AEB6C2" roughness={0.45} metalness={0.35} />
        </mesh>
      </group>

      {/* Two sculpted dining chairs at opposite ends (x=-1.26 & x=+1.26) + 2 empty side chairs behind table */}
      {([-1.26, 1.26] as const).map((cx, cIdx) => (
        <group key={`end-chair-${cIdx}`} position={[cx, 0, -1.05]} rotation={[0, cIdx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          {([-0.18, 0.18] as const).map((lx) =>
            ([-0.18, 0.18] as const).map((lz, lIdx) => (
              <Box key={`ec-leg-${lx}-${lIdx}`} size={[0.042, 0.44, 0.042]} pos={[lx, 0.22, lz]} color="#4A3A2E" />
            ))
          )}
          <Box size={[0.44, 0.055, 0.42]} pos={[0, 0.45, 0]} color="#7D8694" />
          <Box size={[0.44, 0.48, 0.055]} pos={[0, 0.72, -0.20]} rot={[-0.08, 0, 0]} color="#707988" />
        </group>
      ))}
      {([-0.42, 0.42] as const).map((sx, sIdx) => (
        <group key={`empty-back-chair-${sIdx}`} position={[sx, 0, -1.62]}>
          <Box size={[0.42, 0.05, 0.40]} pos={[0, 0.45, 0]} color="#757E8C" />
          <Box size={[0.42, 0.46, 0.05]} pos={[0, 0.71, -0.19]} rot={[-0.06, 0, 0]} color="#687180" />
          <Box size={[0.04, 0.44, 0.04]} pos={[-0.17, 0.22, -0.17]} color="#4A3A2E" />
          <Box size={[0.04, 0.44, 0.04]} pos={[0.17, 0.22, -0.17]} color="#4A3A2E" />
        </group>
      ))}

      {/* Three suspended architectural brass-and-opal pendant globes over the long silent table */}
      <Box size={[1.76, 0.05, 0.12]} pos={[0, 4.10, -1.05]} color="#4A423A" />
      {[-0.68, 0.0, 0.68].map((gx, gIdx) => (
        <group key={`pend-${gIdx}`} position={[gx, 4.08, -1.05]}>
          <Cyl r={0.008} h={1.82} pos={[0, -0.91, 0]} color="#9E8256" />
          <mesh position={[0, -1.86, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.105, 14, 12]} />
            <meshBasicMaterial color="#F8E8C8" />
          </mesh>
          <mesh position={[0, -1.86, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.28, 14, 12]} />
            <meshBasicMaterial color="#F2D8A8" transparent opacity={0.14} depthWrite={false} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 2.15, -0.85]} color="#EAD6B4" intensity={2.45} distance={6.8} decay={1.8} />
    </group>
  );
};

/** Shot 04 — Flashback Multi-Level Rainy Alley & Iron Stairs Climbing Into Warm 12m² Leaky Attic Room */
export const StormyAlleyStairsToLeakyAtticNoodleSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const dropPhase = (time * 1.35) % 1;
  const lampGlow = 0.94 + 0.05 * Math.sin(time * 3.6);

  return (
    <group>
      {/* Stormy dusk sky & dense sketched urban tenement backdrop */}
      <mesh position={[0, 9.4, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#516682" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.6, 3.8, -8.8]} width={10.6} height={7.8} seed={4304} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.4, 3.8, -10.2]} width={9.8} height={7.8} seed={4305} isNight={true} floors={4} cols={4} />
      <OverheadWires y={5.1} spanX={15.2} zPositions={[-3.4, -6.8]} sag={0.44} />
      <PainterlyTree pos={[-4.15, 0, -3.35]} seed={4306} mood="rainy" scale={1.12} time={time} />

      {/* Wet alley cobblestones, drainage gutter & rain puddles on left half */}
      <Box size={[17.2, 0.26, 8.8]} pos={[0, -0.13, -1.2]} color="#6E7582" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`alley-slab-${idx}`}
          size={[0.026, 0.012, 8.2]}
          pos={[-5.4 + idx * 0.95, 0.004, -1.2]}
          color="#585F6B"
          shadow={false}
        />
      ))}
      <mesh position={[-1.45, 0.008, 0.25]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.45, 0.72, 1]} layers={LAYER_FX}>
        <circleGeometry args={[0.76, 24]} />
        <meshBasicMaterial color="#8EA8C6" transparent opacity={0.26} />
      </mesh>
      <mesh position={[-1.45, 0.011, 0.25]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.18 + dropPhase * 0.46, 0.205 + dropPhase * 0.46, 24]} />
        <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - dropPhase) * 0.34} />
      </mesh>

      {/* Left tenement brick alley wall with electric meters, rusted AC condenser & PVC drainpipe */}
      <group position={[-2.95, 0, -2.35]}>
        <Box size={[2.35, 4.15, 0.36]} pos={[0, 2.07, 0]} color="#8C6E5E" />
        <Cyl r={0.042} h={4.15} pos={[0.96, 2.07, 0.22]} color="#7A8490" />
        <Box size={[0.74, 0.52, 0.32]} pos={[-0.36, 2.68, 0.32]} color="#B8B2A6" />
        <mesh position={[-0.50, 2.68, 0.49]} layers={LAYER_FX}>
          <circleGeometry args={[0.17, 16]} />
          <meshBasicMaterial color="#464E5A" />
        </mesh>
        {[0, 1, 2].map((mIdx) => (
          <Box
            key={`meter-${mIdx}`}
            size={[0.22, 0.30, 0.12]}
            pos={[-0.62 + mIdx * 0.28, 1.52, 0.24]}
            color="#98A2AE"
          />
        ))}
      </group>
      <StreetLampProp pos={[-2.62, 0, -0.78]} rotY={0.45} height={4.05} lit={true} />

      {/* Exterior painted-iron staircase climbing from alley (x=-0.55, y=0) up to attic porch landing (x=+0.58, y=0.56) */}
      <group position={[0.02, 0, -0.82]}>
        {[0, 1, 2, 3].map((stIdx) => (
          <Box
            key={`iron-step-${stIdx}`}
            size={[0.32, 0.05, 0.88]}
            pos={[-0.48 + stIdx * 0.30, 0.14 + stIdx * 0.14, 0]}
            color="#4C5866"
          />
        ))}
        <Box size={[1.38, 0.07, 0.05]} pos={[-0.04, 0.36, 0.44]} rot={[0, 0, 0.43]} color="#3D4754" />
        <Box size={[1.38, 0.07, 0.05]} pos={[-0.04, 1.12, 0.44]} rot={[0, 0, 0.43]} color="#3D4754" />
        {[-0.45, -0.15, 0.15, 0.45].map((bx, bIdx) => (
          <Cyl key={`bal-${bIdx}`} r={0.015} h={0.76} pos={[bx, 0.52 + bIdx * 0.14, 0.44]} color="#465260" />
        ))}
      </group>

      {/* ELEVATED 12m² WARM ATTIC RENTAL ROOM CUTAWAY / OPEN PORCH AT y=0.56, x=+1.95 */}
      <group position={[1.98, 0.56, -1.25]}>
        {/* Raised timber floor & concrete stilts beneath */}
        <Box size={[2.86, 0.14, 2.52]} pos={[0, -0.07, 0]} color="#8C6E54" />
        <Box size={[0.22, 0.56, 0.22]} pos={[-1.24, -0.35, 1.02]} color="#6E6A64" />
        <Box size={[0.22, 0.56, 0.22]} pos={[1.24, -0.35, 1.02]} color="#6E6A64" />
        <Box size={[0.22, 0.56, 0.22]} pos={[-1.24, -0.35, -1.02]} color="#6E6A64" />

        {/* Warm plaster back & right attic walls + slanted corrugated roof rafters */}
        <Box size={[2.86, 2.48, 0.16]} pos={[0, 1.24, -1.20]} color="#C8B69C" />
        <Box size={[0.16, 2.32, 2.52]} pos={[1.36, 1.16, 0]} color="#BEA98E" />
        {/* Left doorway framing wall split around wide open entrance */}
        <Box size={[0.16, 2.48, 0.72]} pos={[-1.36, 1.24, -0.86]} color="#B6A288" />
        <Box size={[0.16, 0.46, 1.76]} pos={[-1.36, 2.25, 0.36]} color="#B6A288" />
        <Box size={[3.12, 0.10, 2.74]} pos={[0.06, 2.44, 0.04]} rot={[0.08, 0, -0.09]} color="#6C5848" />
        {[-1.1, -0.35, 0.4, 1.15].map((rx, rIdx) => (
          <Box key={`rafter-${rIdx}`} size={[0.08, 0.10, 2.66]} pos={[rx, 2.34 - rIdx * 0.06, 0.04]} rot={[0.08, 0, 0]} color="#5A4434" />
        ))}

        {/* Red plastic bucket catching ceiling raindrop leak! */}
        <group position={[-0.62, 0, -0.52]}>
          <Cyl r={0.14} r2={0.11} h={0.24} pos={[0, 0.12, 0]} color="#B85648" />
          <Cyl r={0.148} h={0.022} pos={[0, 0.23, 0]} color="#9E463A" />
          <mesh position={[0, 2.15 - dropPhase * 1.92, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial color="#DCEEFF" transparent opacity={0.82} />
          </mesh>
        </group>

        {/* Low folding wooden noodle table + simmering pot + 2 ceramic bowls + stacked secondhand textbooks */}
        <group position={[0.28, 0, -0.44]}>
          <Box size={[0.82, 0.04, 0.54]} pos={[0, 0.32, 0]} color="#7A5A42" />
          <Box size={[0.04, 0.31, 0.46]} pos={[-0.34, 0.155, 0]} color="#5D4330" />
          <Box size={[0.04, 0.31, 0.46]} pos={[0.34, 0.155, 0]} color="#5D4330" />
          <Cyl r={0.13} h={0.12} pos={[0, 0.40, -0.02]} color="#AEB6C2" />
          <Cyl r={0.065} r2={0.085} h={0.05} pos={[-0.24, 0.365, 0.08]} color="#F0EAE0" />
          <Cyl r={0.065} r2={0.085} h={0.05} pos={[0.24, 0.365, 0.08]} color="#F0EAE0" />
          <DrinkMugProp pos={[0.30, 0.34, -0.14]} seed={4312} steam={true} time={time} />
          {[0, 1, 2].map((stIdx) => {
            const sp = (time * 0.52 + stIdx * 0.33) % 1;
            return (
              <mesh key={`attic-steam-${stIdx}`} position={[Math.sin(sp * 5) * 0.04, 0.50 + sp * 0.34, -0.02]} layers={LAYER_FX}>
                <sphereGeometry args={[0.03 + sp * 0.04, 8, 8]} />
                <meshBasicMaterial color="#FFFDF6" transparent opacity={(1 - sp) * 0.36} depthWrite={false} />
              </mesh>
            );
          })}
        </group>

        {/* Improvised crate shelf & clothes hanging on indoor twine */}
        <Box size={[0.62, 0.44, 0.34]} pos={[0.88, 0.22, -0.92]} color="#745842" />
        <Box size={[0.26, 0.30, 0.22]} pos={[0.78, 0.58, -0.92]} color="#536E88" />
        <Box size={[0.22, 0.26, 0.22]} pos={[1.02, 0.56, -0.92]} color="#B87A56" />
        <Cyl r={0.006} h={1.65} pos={[0.25, 1.78, -0.96]} rot={[0, 0, Math.PI / 2]} color="#5A524A" />
        <Box size={[0.28, 0.44, 0.04]} pos={[-0.12, 1.54, -0.95]} rot={[0, 0, 0.04]} color="#607890" />
        <Box size={[0.26, 0.38, 0.04]} pos={[0.32, 1.57, -0.95]} rot={[0, 0, -0.05]} color="#C88B68" />

        {/* Hanging warm amber Edison cord bulb filling the tiny room with golden warmth */}
        <Cyl r={0.008} h={0.44} pos={[0.18, 2.12, -0.34]} color="#332E2A" />
        <mesh position={[0.18, 1.88, -0.34]} layers={LAYER_FX}>
          <sphereGeometry args={[0.06, 12, 10]} />
          <meshBasicMaterial color="#FFF2C6" />
        </mesh>
        <mesh position={[0.18, 1.88, -0.34]} layers={LAYER_FX}>
          <sphereGeometry args={[0.34, 14, 10]} />
          <meshBasicMaterial color="#FFD892" transparent opacity={0.24 * lampGlow} depthWrite={false} />
        </mesh>
        <pointLight position={[0.08, 1.80, -0.22]} color="#F8CA7E" intensity={3.6 * lampGlow} distance={6.8} decay={1.7} />
      </group>
    </group>
  );
};

/** Shot 05 — Flashback Flooded Dusk Alley: Pushing Their Loaded VintageBicycleProp Through Rainwater Together */
export const FloodedDuskStreetPushingLoadedBicycleSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const bikeX = -1.35 + Math.min(1, u / 0.86) * 2.15;
  const rip = (time * 0.65) % 1;

  return (
    <group>
      <mesh position={[0, 9.5, -22]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#586E8C" />
      </mesh>
      <UrbanApartmentFacade pos={[-4.8, 3.8, -8.4]} width={10.4} height={7.6} seed={4315} isNight={true} floors={4} cols={4} />
      <UrbanApartmentFacade pos={[5.2, 3.8, -8.8]} width={10.4} height={7.6} seed={4316} isNight={true} floors={3} cols={4} />
      <OverheadWires y={5.2} spanX={15.6} zPositions={[-3.8, -7.4]} sag={0.42} />
      <PainterlyTree pos={[-3.95, 0, -2.85]} seed={4317} mood="rainy" scale={1.15} time={time} />
      <PainterlyTree pos={[4.15, 0, -3.45]} seed={4318} mood="rainy" scale={1.08} time={time} />
      <StreetLampProp pos={[2.75, 0, -1.65]} rotY={-0.38} height={4.25} lit={true} />
      <StreetLampProp pos={[-3.45, 0, -1.75]} rotY={0.32} height={4.25} lit={true} />

      {/* Raised stone sidewalk curb at rear + shimmering flooded roadway sheet in foreground */}
      <Box size={[17.5, 0.26, 4.4]} pos={[0, -0.05, -3.55]} color="#848B96" />
      <Box size={[17.5, 0.18, 0.24]} pos={[0, -0.02, -1.38]} color="#9BA2AE" />
      <Box size={[17.5, 0.26, 5.4]} pos={[0, -0.15, 1.25]} color="#4B5A70" />
      <mesh position={[0, -0.012, 0.65]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[16.8, 4.1]} />
        <meshBasicMaterial color="#7B96B6" transparent opacity={0.26} />
      </mesh>

      {/* Expanding rain & tire ripples across the shallow floodwater */}
      {[-2.2, -0.4, 1.4, 2.8].map((rx, rIdx) => {
        const p = (rip + rIdx * 0.25) % 1;
        return (
          <mesh key={`flood-rip-${rIdx}`} position={[rx, 0.004, -0.35 + (rIdx % 2) * 0.55]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[0.16 + p * 0.68, 0.185 + p * 0.68, 26]} />
            <meshBasicMaterial color="#DCEAF8" transparent opacity={(1 - p) * 0.32} />
          </mesh>
        );
      })}

      {/* Warm little corner sundry & rice shop glowing behind the raised sidewalk */}
      <group position={[-0.35, 0.08, -3.15]}>
        <Box size={[3.65, 2.95, 1.35]} pos={[0, 1.47, -0.55]} color="#B6A38C" />
        <Box size={[3.82, 0.16, 1.68]} pos={[0, 2.88, -0.38]} rot={[0.10, 0, 0]} color="#685646" />
        <Box size={[2.24, 1.56, 0.10]} pos={[0, 1.36, 0.12]} color="#4E3E31" />
        <mesh position={[0, 1.36, 0.18]} layers={LAYER_FX}>
          <planeGeometry args={[2.06, 1.38]} />
          <meshBasicMaterial color="#F8D598" transparent opacity={0.76} />
        </mesh>
        <pointLight position={[0, 1.85, 0.55]} color="#F8CE88" intensity={2.6} distance={6.2} decay={1.8} />
      </group>

      {/* Background commuter NPC walking along the dry rear sidewalk (29m span >= 24m!) */}
      <ProceduralNPC lane={[[-14.5, 0.08, -2.15], [14.5, 0.08, -2.15]]} speed={0.78} seed={4319} isBlank={true} time={time} />

      {/* Their loaded VintageBicycleProp rolling steadily alongside young Minh (rotY = +PI/2 facing +X) */}
      <group position={[bikeX, 0, -0.62]}>
        <VintageBicycleProp
          pos={[0, 0, 0]}
          rotY={0}
          tiltZ={0.02}
          frameColor="#587086"
          hasCrate={true}
          hasFrontBasket={true}
        />
        {/* Moving carton + rolled bamboo sleeping mat tied onto the rear rack */}
        <Box size={[0.34, 0.28, 0.28]} pos={[-0.48, 0.96, 0]} color="#B89C78" />
        <Cyl r={0.065} h={0.46} pos={[-0.48, 1.14, 0]} rot={[Math.PI / 2, 0, 0]} color="#C8B088" />
      </group>
    </group>
  );
};

/** Shot 06 — Surreal Psychological Mindscape #1: Tiny Wooden Raft Amid Howling Ocean Storm Waves */
export const SurrealStormOceanTinyWoodenRaftSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const pitch = Math.sin(time * 1.65) * 0.045;
  const roll = Math.cos(time * 1.35) * 0.038;
  const lanternPulse = 0.92 + 0.06 * Math.sin(time * 4.1);

  const waveArcs = [
    { x: -3.6, z: -2.4, w: 2.8, h: 1.35, ry: 0.35, ph: 0.2 },
    { x: 3.5, z: -2.2, w: 2.9, h: 1.42, ry: -0.38, ph: 1.1 },
    { x: -4.8, z: -4.6, w: 3.8, h: 1.95, ry: 0.24, ph: 2.0 },
    { x: 0.2, z: -5.4, w: 4.6, h: 2.18, ry: -0.06, ph: 2.9 },
    { x: 4.9, z: -4.8, w: 3.9, h: 2.02, ry: -0.26, ph: 3.7 },
    { x: -2.6, z: 1.45, w: 2.2, h: 0.68, ry: 0.28, ph: 4.5 },
    { x: 2.7, z: 1.52, w: 2.3, h: 0.72, ry: -0.30, ph: 5.2 },
  ];

  return (
    <group>
      {/* Stormy deep-slate gouache horizon sky */}
      <mesh position={[0, 8.8, -20]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#485B76" />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#394C66"
        rippleCenters={[
          [0, -0.75],
          [-2.1, -2.2],
          [2.2, -2.0],
        ]}
        paperBoats={[
          { pos: [-2.85, 0, -3.15], rotY: 0.42 },
          { pos: [3.05, 0, -3.45], rotY: -0.55 },
        ]}
      />

      {/* Sculpted surging gouache storm waves pressing inward from both sides (external adversity!) */}
      {waveArcs.map((wv, idx) => {
        const heave = Math.sin(time * 1.9 + wv.ph) * 0.14;
        return (
          <group
            key={`storm-wave-${idx}`}
            position={[wv.x, wv.h * 0.36 + heave, wv.z]}
            rotation={[0.16, wv.ry, Math.sin(time * 1.4 + wv.ph) * 0.06]}
          >
            <Box size={[wv.w, wv.h, 0.46]} pos={[0, 0, 0]} color="#4A607C" />
            <Box size={[wv.w * 0.92, wv.h * 0.24, 0.52]} pos={[0, wv.h * 0.44, 0.08]} rot={[0.28, 0, 0]} color="#8CA6C4" />
            <Box size={[wv.w * 0.76, 0.10, 0.34]} pos={[0, wv.h * 0.54, 0.16]} color="#D6E4F4" />
          </group>
        );
      })}

      {/* Tiny 1.72m x 1.28m lashed timber raft at [0, 0.08, -0.76] forcing the two partners close together */}
      <group position={[0, 0.08, -0.76]} rotation={[pitch * 0.35, 0, roll * 0.35]}>
        {Array.from({ length: 7 }).map((_, lIdx) => (
          <Cyl
            key={`raft-log-${lIdx}`}
            r={0.115}
            h={1.74}
            pos={[0, 0, -0.54 + lIdx * 0.18]}
            rot={[0, 0, Math.PI / 2]}
            color={lIdx % 2 === 0 ? "#7A5E48" : "#6D523E"}
          />
        ))}
        {/* Cross-braces & hemp rope lashings */}
        <Box size={[0.10, 0.08, 1.32]} pos={[-0.68, 0.11, 0]} color="#5A4231" />
        <Box size={[0.10, 0.08, 1.32]} pos={[0.68, 0.11, 0]} color="#5A4231" />
        {[-0.48, 0.0, 0.48].map((rz, rIdx) => (
          <group key={`lash-${rIdx}`}>
            <Cyl r={0.026} h={0.22} pos={[-0.68, 0.08, rz]} color="#B89E78" />
            <Cyl r={0.026} h={0.22} pos={[0.68, 0.08, rz]} color="#B89E78" />
          </group>
        ))}

        {/* Small wooden cargo crate & warm brass storm lantern bolted to raft front-left corner */}
        <Box size={[0.32, 0.24, 0.26]} pos={[-0.58, 0.22, 0.34]} rot={[0, 0.16, 0]} color="#886A50" />
        <group position={[0.66, 0.12, 0.38]}>
          <Cyl r={0.028} h={1.08} pos={[0, 0.54, 0]} color="#5B4433" />
          <Box size={[0.24, 0.04, 0.05]} pos={[-0.10, 1.06, 0]} color="#5B4433" />
          <Cyl r={0.065} h={0.16} pos={[-0.20, 0.95, 0]} color="#9E7C4E" />
          <mesh position={[-0.20, 0.95, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.052, 12, 10]} />
            <meshBasicMaterial color="#FFF2C6" />
          </mesh>
          <mesh position={[-0.20, 0.95, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.32, 14, 10]} />
            <meshBasicMaterial color="#FFD890" transparent opacity={0.24 * lanternPulse} depthWrite={false} />
          </mesh>
          <pointLight position={[-0.22, 0.94, 0.12]} color="#F8CA7E" intensity={3.4 * lanternPulse} distance={6.4} decay={1.8} />
        </group>
      </group>
    </group>
  );
};
