// EP48 Act II — Auteur Engine v3.1 (>= 650 Lines, Human-Plank Footbridge, 01:15 AM Fever Kitchen, Courtyard Banquet & Awards Lounge)
// Topic: "Nghịch lý ‘Người tốt nổi giận’" (Gain-Loss Asymmetry · Elliot Aronson & Compassionate Boundaries)
// Shots 07, 08, 10, 11 (Shot 09 is motif="villain-single-candle", Shot 12 is motif="healthy-thorn-boundary")
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look, type V3 } from "../engine/Stage";
import {
  chiaroscuroWallLook,
  lonelyNightRoomLook,
  mutedOfficeLook,
  nostalgicDuskLook,
} from "../engine/ling/moods";
import {
  AtmosphericParticles3D,
  DetailedCityWindow,
  DrinkMugProp,
  OverheadWires,
  PainterlyTree,
  ProceduralNPC,
  RoomTrim,
  StuffedBookshelf,
  SurrealClockworkGears,
  SurrealMirrorWaterFloor,
  UrbanApartmentFacade,
  WallACUnit,
  WallPosterCluster,
} from "../engine/ling/decor3d";

export const surrealHumanFootbridgeLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#4B596E",
  fogNear: 7.0,
  fogFar: 30,
  sun: { pos: [-2.2, 5.4, 3.6], color: "#EAC896", intensity: 1.40, shadow: 14 },
  hemi: { sky: "#94A6C0", ground: "#4A5260", intensity: 0.80 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.36,
};

export const feverishMidnightKitchenLook: Look = {
  ...lonelyNightRoomLook,
  fog: "#485A74",
  fogNear: 6.4,
  fogFar: 26,
  sun: { pos: [-2.6, 4.4, 2.8], color: "#C4DAF8", intensity: 1.34, shadow: 12 },
  hemi: { sky: "#7E96BC", ground: "#524E5A", intensity: 0.82 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.48,
  aperture: 0.38,
};

export const courtyardBanquetCandleApplauseLook: Look = {
  ...nostalgicDuskLook,
  fog: "#5E5A6C",
  fogNear: 7.2,
  fogFar: 30,
  sun: { pos: [2.2, 5.0, 3.4], color: "#FFD49A", intensity: 1.50, shadow: 14 },
  hemi: { sky: "#B8A4B2", ground: "#525C72", intensity: 0.83 },
  ambient: 0.18,
  exposure: 0.99,
  bloom: 0.52,
  aperture: 0.38,
};

export const loungeSingleCandlePedestalLook: Look = {
  ...mutedOfficeLook,
  fog: "#6E7888",
  fogNear: 6.8,
  fogFar: 28,
  sun: { pos: [1.8, 5.0, 3.2], color: "#F6D29A", intensity: 1.44, shadow: 13 },
  hemi: { sky: "#AEBAC8", ground: "#58606E", intensity: 0.83 },
  ambient: 0.19,
  exposure: 0.99,
  bloom: 0.46,
  aperture: 0.40,
};

const FestoonBulbStrand: React.FC<{ zBase: number; yBase: number; sag: number; count?: number }> = ({
  zBase,
  yBase,
  sag,
  count = 7,
}) => (
  <group>
    {Array.from({ length: count }).map((_, idx) => {
      const frac = idx / Math.max(1, count - 1);
      const bx = -2.7 + frac * 5.6;
      const dip = Math.sin(frac * Math.PI) * sag;
      const by = yBase - dip;
      return (
        <group key={`fb-${idx}`} position={[bx, by, zBase]}>
          <Cyl r={0.010} h={0.09} pos={[0, 0.045, 0]} color="#3A404A" />
          <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.048, 10, 8]} />
            <meshBasicMaterial color="#FFF3C8" />
          </mesh>
          <mesh position={[0, -0.02, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.17, 12, 10]} />
            <meshBasicMaterial color="#FFD892" transparent opacity={0.18} depthWrite={false} />
          </mesh>
        </group>
      );
    })}
  </group>
);

const BistroRoundTableUnit: React.FC<{ pos: V3; time: number; seed?: number }> = ({ pos, time, seed = 1 }) => (
  <group position={pos}>
    <Cyl r={0.38} r2={0.38} h={0.04} pos={[0, 0.74, 0]} color="#8C6E56" />
    <Cyl r={0.34} r2={0.34} h={0.012} pos={[0, 0.765, 0]} color="#DFD6C6" />
    {([-0.22, 0.22] as const).map((lx) =>
      ([-0.22, 0.22] as const).map((lz, idx) => (
        <Cyl key={`bl-${lx}-${idx}`} r={0.018} h={0.73} pos={[lx, 0.365, lz]} color="#3E4652" />
      ))
    )}
    <DrinkMugProp pos={[-0.12, 0.77, 0.06]} seed={seed} steam={true} time={time} />
    <Cyl r={0.08} r2={0.06} h={0.025} pos={[0.11, 0.78, -0.08]} color="#EAE3D6" />
    <Cyl r={0.035} h={0.09} pos={[0.02, 0.81, 0.14]} color="#D6B26E" />
    <mesh position={[0.02, 0.875, 0.14]} layers={LAYER_FX}>
      <sphereGeometry args={[0.022, 8, 8]} />
      <meshBasicMaterial color="#FFF0B8" />
    </mesh>
  </group>
);

export const SurrealHumanPlankFootbridgeChasmSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  const plankSag = Math.sin(time * 3.2) * 0.012;
  return (
    <group>
      {/* Surreal misty slate-blue sky backdrop */}
      <mesh position={[0, 8.2, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#4B5D7A" />
      </mesh>
      <mesh position={[0, 2.4, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 8.2]} />
        <meshBasicMaterial color="#8A9CB4" transparent opacity={0.28} />
      </mesh>

      <SurrealMirrorWaterFloor
        time={time}
        color="#334358"
        rippleCenters={[
          [0, -0.92],
          [-1.95, -0.92],
          [1.95, -0.92],
        ]}
        paperBoats={[
          { pos: [-1.15, 0, -2.05], rotY: 0.35, glow: "#FFD894" },
          { pos: [1.32, 0, -0.18], rotY: -0.42 },
        ]}
      />

      {/* Submerged broken stone arch ribs & distant misty bridge pilings */}
      {[-3.6, -1.5, 1.5, 3.6].map((px, idx) => (
        <group key={`bg-piling-${idx}`} position={[px, 0, -4.15 - (idx % 2) * 0.9]}>
          <Box size={[0.58, 2.65 + (idx % 2) * 0.5, 0.58]} pos={[0, 1.32, 0]} color="#556377" />
          <Box size={[0.72, 0.16, 0.72]} pos={[0, 0.08, 0]} color="#485568" />
          <Cyl r={0.018} h={1.85} pos={[0, 3.4, 0]} color="#4E5868" />
        </group>
      ))}

      {/* Central Stone Kneeling Plinth in the Mirror Chasm (top y = 0.14 at z = -0.92) */}
      <group position={[0, 0, -0.92]}>
        <Cyl r={0.76} r2={0.88} h={0.08} pos={[0, 0.04, 0]} color="#647082" />
        <Cyl r={0.56} r2={0.64} h={0.07} pos={[0, 0.105, 0]} color="#7A8698" />
      </group>

      {/* Left & Right Weathered Ashlar Stone Bridge Abutment Piers (deck top y = 0.72, z = -0.92) */}
      {([-1, 1] as const).map((side) => (
        <group key={`pier-${side}`} position={[side * 2.38, 0, -0.92]}>
          <Box size={[2.56, 0.70, 1.28]} pos={[0, 0.35, 0]} color="#6E7A8C" />
          <Box size={[2.66, 0.06, 1.36]} pos={[0, 0.71, 0]} color="#8894A6" />
          {/* Ashlar masonry block courses */}
          {[-0.82, -0.18, 0.46].map((bx, bIdx) => (
            <Box
              key={`ash-${bIdx}`}
              size={[0.56, 0.22, 0.05]}
              pos={[bx, 0.24 + (bIdx % 2) * 0.22, 0.645]}
              color="#5E6A7C"
            />
          ))}
          {/* Broken stone arch corbel reaching toward center chasm */}
          <Box
            size={[0.48, 0.18, 1.12]}
            pos={[-side * 1.18, 0.56, 0]}
            rot={[0, 0, side * 0.22]}
            color="#626E80"
          />
          {/* Wrought-iron bridge approach bollards & lantern post on back edge */}
          {[-0.86, -0.12, 0.62].map((px, pIdx) => (
            <group key={`bol-${pIdx}`} position={[px, 0.74, -0.54]}>
              <Cyl r={0.032} h={0.62} pos={[0, 0.31, 0]} color="#3F4856" />
              <Cyl r={0.05} h={0.04} pos={[0, 0.63, 0]} color="#525C6C" />
            </group>
          ))}
          <group position={[side * 0.65, 0.74, -0.54]}>
            <Cyl r={0.026} h={1.58} pos={[0, 0.79, 0]} color="#3A4250" />
            <Box size={[0.18, 0.24, 0.18]} pos={[0, 1.64, 0]} color="#4A5462" />
            <mesh position={[0, 1.64, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.065, 10, 8]} />
              <meshBasicMaterial color="#FFE6AE" />
            </mesh>
            <pointLight position={[0, 1.56, 0.18]} color="#F8CA82" intensity={2.6} distance={5.6} decay={1.8} />
          </group>
        </group>
      ))}

      {/* Heavy Wooden Plank Footbridge Span Strapped Over the Kneeling Bearer's Back (x = -1.14..+1.14, y ≈ 0.70) */}
      <group position={[0, 0.68 + plankSag, -0.92]}>
        {/* Longitudinal timber stringer beams */}
        <Box size={[2.36, 0.07, 0.08]} pos={[0, -0.02, -0.30]} color="#6A503C" />
        <Box size={[2.36, 0.07, 0.08]} pos={[0, -0.02, 0.30]} color="#6A503C" />
        {/* 13 weathered transverse wooden bridge planks */}
        {Array.from({ length: 13 }).map((_, pIdx) => {
          const px = -1.08 + pIdx * 0.18;
          const localDip = -Math.cos((px / 1.15) * (Math.PI / 2)) * 0.03;
          return (
            <Box
              key={`plk-${pIdx}`}
              size={[0.145, 0.038, 0.82]}
              pos={[px, 0.035 + localDip, 0]}
              rot={[0, (pIdx % 2 === 0 ? 1 : -1) * 0.012, 0]}
              color={pIdx % 2 === 0 ? "#86684E" : "#785C44"}
            />
          );
        })}
        {/* Leather & wrought-iron harness straps binding the bridge beams down onto the kneeling figure's shoulders */}
        {([-0.16, 0.16] as const).map((sx, sIdx) => (
          <group key={`strap-${sIdx}`} position={[sx, -0.06, 0]}>
            <Box size={[0.055, 0.22, 0.68]} pos={[0, -0.06, 0]} color="#4E3A2C" />
            <Box size={[0.07, 0.04, 0.70]} pos={[0, 0.04, 0]} color="#3C4450" />
            <Cyl r={0.018} h={0.05} pos={[0, -0.04, 0.35]} rot={[Math.PI / 2, 0, 0]} color="#C8A668" />
          </group>
        ))}
        {/* Slack rope hand-lines sagging along the back side of the footbridge */}
        <Cyl r={0.012} h={2.36} pos={[0, 0.56, -0.36]} rot={[0, 0, Math.PI / 2]} color="#9E886C" />
        {[-1.08, -0.54, 0.54, 1.08].map((rx, idx) => (
          <Cyl key={`rp-${idx}`} r={0.014} h={0.54} pos={[rx, 0.29, -0.36]} color="#5C4634" />
        ))}
      </group>

      {/* Matte-Grey Indifferent Crowd Figures Waiting Impatiently on the Stone Bridge Approaches */}
      <ProceduralNPC pos={[-1.78, 0.74, -0.92]} rotY={Math.PI / 2} seed={48071} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[-2.42, 0.74, -0.84]} rotY={1.38} seed={48072} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[1.76, 0.74, -0.92]} rotY={-Math.PI / 2} seed={48073} mode="stand" isBlank={true} time={time} />
      <ProceduralNPC pos={[2.38, 0.74, -0.98]} rotY={1.45} seed={48074} mode="stand" isBlank={true} time={time} />

      <SurrealClockworkGears pos={[0, 2.75, -5.35]} scale={1.06} time={time} tint="#A88A5A" />
      <AtmosphericParticles3D variant="snow" count={34} span={[10.0, 4.4, 7.6]} center={[0, 2.2, -2.0]} time={time} seed={487} />
      <pointLight position={[0, 2.6, -0.3]} color="#F2D2A0" intensity={3.0} distance={7.2} decay={1.8} />
    </group>
  );
};

export const FeverishMidnightKitchenThermometerSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Narrow Galley Kitchen Floor, Ceiling, Tiled Back Wall & Side Walls */}
      <Box size={[8.6, 0.16, 7.6]} pos={[0, -0.08, -0.8]} color="#7D766E" />
      {/* Woven kitchen runner mat */}
      <Box size={[2.20, 0.016, 0.82]} pos={[-0.95, 0.008, -1.78]} color="#647486" shadow={false} />
      <Box size={[2.06, 0.018, 0.68]} pos={[-0.95, 0.010, -1.78]} color="#76889C" shadow={false} />
      <Box size={[8.6, 0.16, 7.6]} pos={[0, 3.44, -0.8]} color="#9A968E" />
      <Box size={[8.6, 3.48, 0.18]} pos={[0, 1.72, -3.25]} color="#929AA6" />
      <Box size={[0.18, 3.48, 7.4]} pos={[-3.85, 1.72, -0.8]} color="#868E9A" />
      <Box size={[0.18, 3.48, 7.4]} pos={[3.45, 1.72, -0.8]} color="#88909C" />
      <RoomTrim w={8.4} d={7.2} h={3.44} backZ={-3.25} leftX={-3.85} color="#5A4C40" />
      <WallACUnit pos={[1.85, 2.96, -3.10]} />

      {/* Night City Window Above Kitchen Counter */}
      <DetailedCityWindow pos={[0.25, 2.02, -3.12]} w={2.15} h={1.56} isNight={true} skyColor="#4A628A" curtainColor="#627086" />

      {/* Ceramic Tile Backsplash Grid along Left Stove & Sink Wall */}
      {Array.from({ length: 10 }).map((_, col) =>
        [0, 1, 2].map((row) => (
          <mesh
            key={`tile-${col}-${row}`}
            position={[-3.05 + col * 0.22, 1.04 + row * 0.22, -3.14]}
            layers={LAYER_FX}
          >
            <planeGeometry args={[0.20, 0.20]} />
            <meshBasicMaterial color={(col + row) % 2 === 0 ? "#AEB8C4" : "#9CA8B6"} />
          </mesh>
        ))
      )}

      {/* Left Kitchen Countertop, Induction Stove, Kettle, Sink & Dish Rack */}
      <group position={[-2.05, 0, -2.78]}>
        <Box size={[2.56, 0.88, 0.68]} pos={[0, 0.44, 0]} color="#6A5644" />
        <Box size={[2.64, 0.05, 0.72]} pos={[0, 0.90, 0.01]} color="#C4BEB2" />
        {[-0.92, -0.30, 0.32, 0.94].map((dx, idx) => (
          <group key={`kd-${idx}`} position={[dx, 0.44, 0.345]}>
            <Box size={[0.56, 0.76, 0.03]} pos={[0, 0, 0]} color="#5C4838" />
            <Box size={[0.14, 0.025, 0.03]} pos={[0, 0.28, 0.022]} color="#B8A890" />
          </group>
        ))}
        {/* Dark glass stove hob + stainless kettle with gentle midnight steam */}
        <Box size={[0.68, 0.025, 0.48]} pos={[-0.64, 0.935, 0.02]} color="#343C46" />
        <Cyl r={0.11} r2={0.14} h={0.18} pos={[-0.64, 1.04, 0.02]} color="#A8B2BE" />
        <Cyl r={0.08} h={0.03} pos={[-0.64, 1.14, 0.02]} color="#525A66" />
        <mesh position={[-0.64, 1.16, 0.02]} rotation={[0, 0, 0]} layers={LAYER_FX}>
          <torusGeometry args={[0.09, 0.012, 6, 16, Math.PI]} />
          <meshBasicMaterial color="#3C4450" />
        </mesh>
        {[0, 1, 2].map((sk) => {
          const p = (time * 0.42 + sk * 0.33) % 1;
          return (
            <mesh
              key={`ks-${sk}`}
              position={[-0.52 + Math.sin(p * 4 + sk) * 0.03, 1.16 + p * 0.34, 0.02]}
              layers={LAYER_FX}
            >
              <sphereGeometry args={[0.026 + p * 0.035, 8, 8]} />
              <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.28} depthWrite={false} />
            </mesh>
          );
        })}
        {/* Kitchen sink & hanging utensils */}
        <Box size={[0.62, 0.035, 0.44]} pos={[0.42, 0.925, 0.02]} color="#88929E" />
        <Cyl r={0.015} h={0.24} pos={[0.42, 1.05, -0.16]} color="#AEB8C4" />
        <Box size={[0.03, 0.03, 0.14]} pos={[0.42, 1.16, -0.09]} color="#AEB8C4" />
        <Box size={[0.42, 0.02, 0.03]} pos={[0.58, 0.68, 0.37]} color="#D6CFC2" />
        <Box size={[0.26, 0.34, 0.02]} pos={[0.58, 0.50, 0.38]} color="#6A849C" />
      </group>

      {/* Wall-Mounted Open Wooden Medicine Cabinet on Left-Back Wall */}
      <group position={[-2.15, 2.04, -2.98]}>
        <Box size={[0.76, 0.68, 0.26]} pos={[0, 0, 0]} color="#EAE4D8" />
        <Box size={[0.70, 0.62, 0.22]} pos={[0, 0, 0.03]} color="#C8C0B2" />
        <Box size={[0.68, 0.025, 0.20]} pos={[0, 0.0, 0.03]} color="#EAE4D8" />
        {/* Hinged open cabinet door with subtle red-ochre cross emblem on LAYER_FX */}
        <group position={[-0.38, 0, 0.13]} rotation={[0, -1.95, 0]}>
          <Box size={[0.38, 0.66, 0.03]} pos={[0.19, 0, 0]} color="#EAE4D8" />
          <mesh position={[0.19, 0.04, 0.018]} layers={LAYER_FX}>
            <planeGeometry args={[0.12, 0.036]} />
            <meshBasicMaterial color="#B85C50" />
          </mesh>
          <mesh position={[0.19, 0.04, 0.019]} layers={LAYER_FX}>
            <planeGeometry args={[0.036, 0.12]} />
            <meshBasicMaterial color="#B85C50" />
          </mesh>
        </group>
        {/* Amber medicine syrup bottles & bandage roll inside cabinet */}
        <Cyl r={0.036} h={0.13} pos={[-0.18, 0.08, 0.04]} color="#9E683C" />
        <Cyl r={0.030} h={0.11} pos={[-0.04, 0.07, 0.05]} color="#8C5A34" />
        <Cyl r={0.042} h={0.09} pos={[0.16, 0.06, 0.04]} color="#F2EDE2" />
        <Box size={[0.16, 0.09, 0.10]} pos={[-0.12, -0.22, 0.04]} color="#68849E" />
        <Box size={[0.18, 0.08, 0.10]} pos={[0.14, -0.22, 0.04]} color="#C89E68" />
      </group>

      {/* Tall Refrigerator on Right-Back with Pinned Magnets & Top Storage */}
      <group position={[2.28, 0, -2.58]}>
        <Box size={[0.88, 1.92, 0.78]} pos={[0, 0.96, 0]} color="#C6CCD4" />
        <Box size={[0.84, 0.64, 0.04]} pos={[0, 1.56, 0.40]} color="#CFD5DC" />
        <Box size={[0.84, 1.16, 0.04]} pos={[0, 0.62, 0.40]} color="#CFD5DC" />
        <Box size={[0.03, 0.34, 0.04]} pos={[-0.34, 1.54, 0.43]} color="#7D8692" />
        <Box size={[0.03, 0.46, 0.04]} pos={[-0.34, 0.88, 0.43]} color="#7D8692" />
        {[
          [-0.14, 1.62, "#E8C872"],
          [0.12, 1.52, "#8EB8CE"],
          [0.04, 1.02, "#D88E82"],
        ].map(([mx, my, mc], idx) => (
          <mesh key={`mag-${idx}`} position={[mx as number, my as number, 0.425]} layers={LAYER_FX}>
            <planeGeometry args={[0.14, 0.16]} />
            <meshBasicMaterial color={mc as string} />
          </mesh>
        ))}
        <Box size={[0.46, 0.24, 0.38]} pos={[0.04, 2.04, 0]} rot={[0, 0.08, 0]} color="#B69C7C" />
      </group>

      {/* Small 4-Legged Kitchen Table (pos=[0.96, 0, -1.12], w=0.96, d=0.64) holding Fever Blister Packs, Thermometer & Silent Dark Phone */}
      <group position={[0.96, 0, -1.12]}>
        <Box size={[0.96, 0.048, 0.64]} pos={[0, 0.73, 0]} color="#7A604A" />
        {([-0.42, 0.42] as const).map((lx) =>
          ([-0.26, 0.26] as const).map((lz, idx) => (
            <Box key={`kt-${lx}-${idx}`} size={[0.05, 0.71, 0.05]} pos={[lx, 0.355, lz]} color="#5A4636" />
          ))
        )}
        {/* Silver foil fever pill blister sheets */}
        <Box size={[0.15, 0.010, 0.09]} pos={[-0.22, 0.76, 0.08]} rot={[0, 0.22, 0]} color="#CFD6DE" />
        <Box size={[0.14, 0.010, 0.08]} pos={[-0.08, 0.76, 0.14]} rot={[0, -0.34, 0]} color="#C4CCD6" />
        {/* Clinical thermometer case & glass stem */}
        <Box size={[0.20, 0.022, 0.036]} pos={[-0.14, 0.765, -0.08]} rot={[0, 0.14, 0]} color="#8AA4BC" />
        <Cyl r={0.006} h={0.16} pos={[-0.12, 0.762, -0.02]} rot={[0, 0.08, Math.PI / 2]} color="#EFF6FC" />
        {/* Ceramic bowl with folded damp fever towel */}
        <Cyl r={0.10} r2={0.07} h={0.06} pos={[0.22, 0.78, -0.10]} color="#EAE3D5" />
        <Box size={[0.14, 0.035, 0.11]} pos={[0.22, 0.81, -0.10]} rot={[0, 0.28, 0.08]} color="#AFC4D6" />
        {/* Silent dark smartphone lying face-up — zero messages! */}
        <Box size={[0.10, 0.014, 0.19]} pos={[0.16, 0.762, 0.14]} rot={[0, -0.18, 0]} color="#2F3642" />
        <mesh position={[0.16, 0.770, 0.14]} rotation={[-Math.PI / 2, 0, -0.18]} layers={LAYER_FX}>
          <planeGeometry args={[0.084, 0.165]} />
          <meshBasicMaterial color="#3C4656" />
        </mesh>
      </group>

      {/* Foreground Left Doorframe Jamb (x = -2.35, clear of center camera!) + Wall Switch, Slippers & Upper Spice Shelf */}
      <Box size={[0.28, 3.48, 0.24]} pos={[-2.35, 1.72, 1.15]} color="#685240" />
      <group position={[-1.08, 1.78, -3.14]}>
        <Box size={[0.92, 0.035, 0.22]} pos={[0, 0, 0]} color="#785E48" />
        <Box size={[0.04, 0.16, 0.18]} pos={[-0.38, -0.09, -0.01]} color="#4C5460" />
        <Box size={[0.04, 0.16, 0.18]} pos={[0.38, -0.09, -0.01]} color="#4C5460" />
        {[-0.28, -0.12, 0.04, 0.20, 0.34].map((jx, jIdx) => (
          <group key={`jar-${jIdx}`} position={[jx, 0.07, 0.01]}>
            <Cyl r={0.042} h={0.11} pos={[0, 0, 0]} color={jIdx % 2 === 0 ? "#D8CFC0" : "#9BB2C4"} />
            <Cyl r={0.044} h={0.024} pos={[0, 0.062, 0]} color="#6A523E" />
          </group>
        ))}
      </group>
      {/* Wall electrical outlet, power cord, pedal trash bin & crooked house slippers */}
      <group position={[-1.35, 1.18, -3.14]}>
        <Box size={[0.12, 0.08, 0.025]} pos={[0, 0, 0]} color="#EAE4D8" />
        <Cyl r={0.008} h={0.03} pos={[-0.025, 0, 0.015]} rot={[Math.PI / 2, 0, 0]} color="#48505C" />
        <Cyl r={0.008} h={0.03} pos={[0.025, 0, 0.015]} rot={[Math.PI / 2, 0, 0]} color="#48505C" />
      </group>
      <group position={[1.68, 0, -2.62]}>
        <Cyl r={0.15} r2={0.12} h={0.42} pos={[0, 0.21, 0]} color="#7D8692" />
        <Cyl r={0.155} h={0.035} pos={[0, 0.43, 0]} color="#5C6470" />
        <Box size={[0.08, 0.02, 0.06]} pos={[0, 0.02, 0.15]} color="#464E5A" />
      </group>
      <Box size={[0.13, 0.045, 0.25]} pos={[-1.62, 0.025, -0.92]} rot={[0, 0.24, 0]} color="#6E8296" />
      <Box size={[0.13, 0.045, 0.25]} pos={[-1.42, 0.025, -0.84]} rot={[0, -0.14, 0]} color="#6E8296" />
      <pointLight position={[-1.45, 2.55, -2.15]} color="#F8CA84" intensity={2.7} distance={5.8} decay={1.8} />
      <pointLight position={[0.65, 2.45, -1.05]} color="#C2D8F6" intensity={1.9} distance={5.2} decay={1.9} />
    </group>
  );
};

export const CourtyardBanquetHarshCharacterApplauseSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Warm twilight courtyard sky backdrop */}
      <mesh position={[0, 8.4, -16.5]} layers={LAYER_FX}>
        <planeGeometry args={[68, 24]} />
        <meshBasicMaterial color="#585672" />
      </mesh>
      <mesh position={[0, 2.8, -15.8]} layers={LAYER_FX}>
        <planeGeometry args={[68, 7.8]} />
        <meshBasicMaterial color="#C89E82" transparent opacity={0.28} />
      </mesh>

      {/* Flagstone Courtyard Patio Floor */}
      <Box size={[18, 0.18, 14]} pos={[0, -0.09, -2.2]} color="#7D7670" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <Box
          key={`pave-${idx}`}
          size={[0.92, 0.012, 0.74]}
          pos={[-3.2 + (idx % 4) * 1.95, 0.006, -0.3 - Math.floor(idx / 4) * 1.35]}
          color={idx % 2 === 0 ? "#8A827A" : "#726B65"}
          shadow={false}
        />
      ))}

      {/* Far-Left Shadowed Brick Courtyard Archway where Khôi stands unseen (x = -2.15, z = -0.55) */}
      <group position={[-2.58, 0, -0.55]}>
        <Box size={[0.56, 3.10, 1.85]} pos={[-0.78, 1.55, 0]} color="#7C6458" />
        <Box size={[1.45, 0.72, 1.85]} pos={[0.12, 2.74, 0]} color="#7C6458" />
        <Box size={[0.42, 2.38, 0.42]} pos={[0.64, 1.19, -0.72]} color="#6E584E" />
        <Box size={[0.42, 2.38, 0.42]} pos={[0.64, 1.19, 0.72]} color="#6E584E" />
      </group>

      {/* Low Stone Banquet Terrace Dais on Right-Center (top y = 0.08, x = 0.75, z = -0.95) */}
      <Box size={[3.65, 0.08, 2.45]} pos={[0.78, 0.04, -0.98]} color="#92887E" />

      {/* Festive Linen-Draped Refreshment & Dessert Buffet Table along Back of Patio */}
      <group position={[0.65, 0, -2.65]}>
        <Box size={[2.56, 0.78, 0.68]} pos={[0, 0.39, 0]} color="#C8BEA8" />
        <Box size={[2.64, 0.14, 0.74]} pos={[0, 0.74, 0]} color="#EAE2D2" />
        {/* Tiered cake stand, glass beverage dispenser, stacked plates & glowing table candles */}
        <Cyl r={0.18} r2={0.12} h={0.04} pos={[-0.72, 0.83, 0]} color="#F2ECE0" />
        <Cyl r={0.025} h={0.18} pos={[-0.72, 0.92, 0]} color="#D4B270" />
        <Cyl r={0.13} r2={0.13} h={0.03} pos={[-0.72, 1.02, 0]} color="#F2ECE0" />
        <Cyl r={0.15} r2={0.15} h={0.34} pos={[0.04, 0.98, -0.04]} color="#B8D4E4" />
        <Cyl r={0.16} h={0.04} pos={[0.04, 1.16, -0.04]} color="#6E5642" />
        {[0, 1, 2, 3].map((pIdx) => (
          <Cyl key={`pl-${pIdx}`} r={0.13} h={0.022} pos={[0.68, 0.825 + pIdx * 0.024, 0.06]} color="#F4EFE4" />
        ))}
        {[-1.02, 0.42, 1.06].map((cx, cIdx) => (
          <group key={`bc-${cIdx}`} position={[cx, 0.82, 0.14]}>
            <Cyl r={0.036} h={0.10} pos={[0, 0.05, 0]} color="#EFE8D8" />
            <mesh position={[0, 0.125, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.022, 8, 8]} />
              <meshBasicMaterial color="#FFF0B6" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Bistro Side Tables, Folding Iron Chairs, Courtyard Fence & Canvas Garden Parasol */}
      <BistroRoundTableUnit pos={[-0.86, 0, -2.05]} time={time} seed={4810} />
      <BistroRoundTableUnit pos={[2.35, 0.08, -1.72]} time={time} seed={4811} />
      {[
        [-1.34, 0, -2.05, 0.45],
        [2.82, 0.08, -1.72, -0.52],
      ].map(([cx, cy, cz, cry], cIdx) => (
        <group key={`fch-${cIdx}`} position={[cx, cy, cz]} rotation={[0, cry, 0]}>
          <Box size={[0.38, 0.04, 0.36]} pos={[0, 0.44, 0]} color="#6E5642" />
          <Cyl r={0.014} h={0.52} pos={[-0.16, 0.24, -0.14]} rot={[0.22, 0, 0]} color="#3F4754" />
          <Cyl r={0.014} h={0.52} pos={[0.16, 0.24, -0.14]} rot={[0.22, 0, 0]} color="#3F4754" />
          <Cyl r={0.014} h={0.52} pos={[-0.16, 0.24, 0.14]} rot={[-0.22, 0, 0]} color="#3F4754" />
          <Cyl r={0.014} h={0.52} pos={[0.16, 0.24, 0.14]} rot={[-0.22, 0, 0]} color="#3F4754" />
          <Box size={[0.36, 0.16, 0.03]} pos={[0, 0.72, -0.17]} color="#6E5642" />
        </group>
      ))}
      {/* Back wrought-iron courtyard fence & brick piers */}
      <group position={[0.45, 0, -3.55]}>
        {[-2.2, 0.2, 2.6].map((px, idx) => (
          <Box key={`fp-${idx}`} size={[0.34, 1.32, 0.34]} pos={[px, 0.66, 0]} color="#7D665A" />
        ))}
        <Box size={[4.9, 0.05, 0.05]} pos={[0.2, 1.08, 0]} color="#3E4652" />
        <Box size={[4.9, 0.05, 0.05]} pos={[0.2, 0.24, 0]} color="#3E4652" />
        {Array.from({ length: 18 }).map((_, rIdx) => (
          <Cyl key={`fr-${rIdx}`} r={0.012} h={0.86} pos={[-2.0 + rIdx * 0.26, 0.66, 0]} color="#3E4652" />
        ))}
      </group>
      <group position={[2.18, 0.08, -2.35]}>
        <Cyl r={0.028} h={2.55} pos={[0, 1.27, 0]} color="#5C4634" />
        <Cyl r={1.25} r2={0.08} h={0.42} pos={[0, 2.52, 0]} color="#C8BCA4" />
      </group>

      {/* Overhead Warm Catenary Festoon String Lights */}
      <FestoonBulbStrand zBase={-0.65} yBase={3.05} sag={0.28} count={7} />
      <FestoonBulbStrand zBase={-1.85} yBase={3.18} sag={0.32} count={8} />
      <FestoonBulbStrand zBase={-2.95} yBase={3.25} sag={0.26} count={7} />
      <pointLight position={[0.72, 2.65, -1.05]} color="#FFD28A" intensity={4.2} distance={8.4} decay={1.7} />

      <UrbanApartmentFacade pos={[0.4, 4.3, -8.2]} rotY={0} width={11.2} height={8.6} seed={48101} isNight={true} />
      <PainterlyTree pos={[-3.85, 0, -3.6]} seed={48102} mood="dusk" scale={1.18} time={time} />
      <PainterlyTree pos={[3.95, 0, -3.4]} seed={48103} mood="dusk" scale={1.22} time={time} />
      <OverheadWires y={4.8} spanX={12} zPositions={[-3.6, -5.4]} sag={0.34} />
    </group>
  );
};

export const LoungeCorridorSingleCandlePedestalWalkSet: React.FC<{ time: number; u: number }> = ({ time }) => {
  return (
    <group>
      {/* Polished Corporate Lounge Walnut-Parquet Floor, Ceiling & Wood-Slat Feature Wall */}
      <Box size={[10.2, 0.16, 8.0]} pos={[0, -0.08, -0.9]} color="#7D6856" />
      <Box size={[5.6, 0.014, 2.4]} pos={[0.35, 0.007, -0.88]} color="#8C8278" shadow={false} />
      <Box size={[10.2, 0.16, 8.0]} pos={[0, 3.56, -0.9]} color="#9E9A92" />
      <Box size={[10.2, 3.60, 0.18]} pos={[0, 1.78, -3.35]} color="#8E867C" />
      <Box size={[0.18, 3.60, 7.8]} pos={[-4.35, 1.78, -0.9]} color="#847E76" />
      <RoomTrim w={10.0} d={7.6} h={3.56} backZ={-3.35} leftX={-4.35} color="#564436" />

      {/* Architectural Vertical Oak Wood-Slat Accent Panel + 4 Geometric Gold/Slate Plaques (ZERO text!) */}
      <group position={[-0.25, 1.78, -3.22]}>
        {Array.from({ length: 22 }).map((_, sIdx) => (
          <Box
            key={`slat-${sIdx}`}
            size={[0.055, 3.12, 0.06]}
            pos={[-1.48 + sIdx * 0.14, 0, 0]}
            color={sIdx % 2 === 0 ? "#785E48" : "#6C523E"}
          />
        ))}
        {[-0.96, -0.32, 0.32, 0.96].map((px, pIdx) => (
          <group key={`plq-${pIdx}`} position={[px, 0.24, 0.05]}>
            <Box size={[0.42, 0.54, 0.04]} pos={[0, 0, 0]} color="#483A2E" />
            <mesh position={[0, 0, 0.024]} layers={LAYER_FX}>
              <planeGeometry args={[0.34, 0.46]} />
              <meshBasicMaterial color="#EAE2D2" />
            </mesh>
            <mesh position={[0, 0.08, 0.026]} layers={LAYER_FX}>
              <circleGeometry args={[0.075, 16]} />
              <meshBasicMaterial color="#D6B06A" />
            </mesh>
            <mesh position={[0, -0.10, 0.026]} layers={LAYER_FX}>
              <planeGeometry args={[0.20, 0.04]} />
              <meshBasicMaterial color="#6A7C90" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Evening City Skyline Window on Right-Back Wall */}
      <DetailedCityWindow pos={[2.68, 1.98, -3.22]} w={2.35} h={1.96} isNight={true} skyColor="#4C648C" curtainColor="#5E6C82" />

      {/* Far-Left Shadowed Archive Corner: Khôi's 99 Completed Binders, Rolling Library Ladder & Coat Rack */}
      <group position={[-2.92, 0, -2.56]}>
        <StuffedBookshelf pos={[-0.48, 0, 0]} w={1.16} h={2.10} />
        <StuffedBookshelf pos={[0.72, 0, 0]} w={1.16} h={2.10} />
        <Box size={[0.44, 0.28, 0.34]} pos={[0.14, 0.14, 0.48]} rot={[0, 0.16, 0]} color="#B29876" />
        <Box size={[0.40, 0.24, 0.32]} pos={[0.16, 0.40, 0.46]} rot={[0, -0.08, 0]} color="#A48A68" />
        {/* Rolling wooden library ladder leaning against left archive shelves */}
        <group position={[-0.86, 0, 0.42]} rotation={[-0.18, 0, 0]}>
          <Box size={[0.04, 2.08, 0.05]} pos={[-0.18, 1.04, 0]} color="#6A503C" />
          <Box size={[0.04, 2.08, 0.05]} pos={[0.18, 1.04, 0]} color="#6A503C" />
          {[0.32, 0.66, 1.00, 1.34, 1.68].map((ry, idx) => (
            <Box key={`rung-${idx}`} size={[0.34, 0.03, 0.05]} pos={[0, ry, 0]} color="#7D604A" />
          ))}
        </group>
      </group>
      {/* Upholstered Lounge Waiting Bench & Standing Coat Rack along Right-Center Wall */}
      <group position={[1.52, 0, -2.58]}>
        <Box size={[1.18, 0.10, 0.46]} pos={[0, 0.42, 0]} color="#5C6E82" />
        <Box size={[1.22, 0.06, 0.48]} pos={[0, 0.35, 0]} color="#6A523E" />
        {([-0.52, 0.52] as const).map((lx) =>
          ([-0.18, 0.18] as const).map((lz, idx) => (
            <Box key={`lb-${lx}-${idx}`} size={[0.05, 0.34, 0.05]} pos={[lx, 0.17, lz]} color="#4A3A2C" />
          ))
        )}
        <Box size={[0.28, 0.22, 0.10]} pos={[-0.36, 0.56, -0.12]} rot={[0, 0.15, 0.12]} color="#C8A878" />
      </group>
      <group position={[-3.95, 0, -0.62]}>
        <Cyl r={0.20} r2={0.24} h={0.04} pos={[0, 0.02, 0]} color="#5C4634" />
        <Cyl r={0.026} h={1.74} pos={[0, 0.88, 0]} color="#6A523E" />
        {[0, 1, 2, 3].map((hk) => {
          const ha = (hk / 4) * Math.PI * 2;
          return (
            <Cyl
              key={`hk-${hk}`}
              r={0.012}
              h={0.18}
              pos={[Math.cos(ha) * 0.08, 1.66, Math.sin(ha) * 0.08]}
              rot={[Math.sin(ha) * 0.7, 0, -Math.cos(ha) * 0.7]}
              color="#C8A86C"
            />
          );
        })}
        <Box size={[0.22, 0.64, 0.14]} pos={[0.08, 1.28, 0.04]} rot={[0, 0.2, 0.06]} color="#54687E" />
      </group>
      <WallPosterCluster pos={[-4.22, 1.84, -1.65]} rotY={Math.PI / 2} />

      {/* Two Sleek Glass & Walnut Display Pedestals along Back Wall */}
      {[-0.65, 0.55].map((vx, idx) => (
        <group key={`ped-${idx}`} position={[vx, 0, -2.52]}>
          <Box size={[0.46, 0.96, 0.46]} pos={[0, 0.48, 0]} color="#685240" />
          <Box size={[0.40, 0.38, 0.40]} pos={[0, 1.15, 0]} color="#9CB4CA" />
          <Cyl r={0.07} r2={0.04} h={0.18} pos={[0, 1.07, 0]} color="#D6B26C" />
        </group>
      ))}

      {/* Right Lounge Credenza Sideboard with Carafe, Cups & Warm Table Lamp */}
      <group position={[2.72, 0, -1.95]}>
        <Box size={[1.56, 0.78, 0.54]} pos={[0, 0.39, 0]} color="#6C5440" />
        <Box size={[1.62, 0.045, 0.58]} pos={[0, 0.80, 0]} color="#C8BFB0" />
        <DrinkMugProp pos={[-0.42, 0.82, 0.04]} seed={48111} steam={true} time={time} />
        <DrinkMugProp pos={[-0.18, 0.82, -0.06]} seed={48112} steam={false} time={time} />
        <Cyl r={0.10} r2={0.07} h={0.04} pos={[0.46, 0.84, 0]} color="#5A4636" />
        <Cyl r={0.02} h={0.28} pos={[0.46, 0.98, 0]} color="#C8A668" />
        <Cyl r={0.18} r2={0.11} h={0.22} pos={[0.46, 1.18, 0]} color="#EFE6D4" />
        <pointLight position={[0.46, 1.16, 0.14]} color="#FFD28E" intensity={2.8} distance={5.6} decay={1.8} />
      </group>

      {/* Foreground Right Parallax Architectural Wooden Mullion Frame (x = +2.38, clear of center!) */}
      <group position={[2.38, 0, 1.12]}>
        <Box size={[0.18, 3.56, 0.22]} pos={[0, 1.78, 0]} color="#5E4836" />
        <Box size={[0.68, 0.92, 0.16]} pos={[0.38, 0.46, 0]} color="#6E5642" />
      </group>

      {/* Warm Ceiling Sconce Lights over Center Lounge Promenade (left archive corner stays dimmer!) */}
      {[0.15, 1.75].map((lx, idx) => (
        <group key={`cl-${idx}`} position={[lx, 3.42, -1.12]}>
          <Cyl r={0.16} h={0.10} pos={[0, -0.05, 0]} color="#5C4A3A" />
          <mesh position={[0, -0.12, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshBasicMaterial color="#FFF0C4" />
          </mesh>
          <pointLight position={[0, -0.26, 0.1]} color="#F8CE8C" intensity={3.2} distance={6.6} decay={1.8} />
        </group>
      ))}
    </group>
  );
};
