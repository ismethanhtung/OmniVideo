// EP29 Act II Sets (Shots 07, 08, 10, 11 — Shots 09 & 12 are <PsychologyConceptPlate />)
// 100% Episode-Isolated, 0 indoor LushPottedPlant, 0 fillText, dramatic Spotlight & Lighthouse metaphors!
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, type Look } from "../engine/Stage";
import {
  GOUACHE,
  chiaroscuroWallLook,
  melancholyAlleyLook,
  rainyDuskStreetLook,
} from "../engine/ling/moods";
import {
  PainterlyTree,
  ProceduralNPC,
  StreetLampProp,
} from "../engine/ling/decor3d";

export const emptyAuditoriumLook: Look = {
  ...chiaroscuroWallLook,
  fog: "#1F1B22",
  fogNear: 7,
  fogFar: 28,
  exposure: 0.95,
  bloom: 0.54,
};

export const rainyBusShelterLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#202A3C",
  hemi: { sky: "#566E92", ground: "#283040", intensity: 0.74 },
  exposure: 0.96,
  bloom: 0.52,
};

export const windyStoneBridgeLook: Look = {
  ...melancholyAlleyLook,
  fog: "#6E6A74",
  fogNear: 7,
  fogFar: 30,
  exposure: 0.95,
  bloom: 0.48,
};

export const stormyLighthouseLook: Look = {
  ...rainyDuskStreetLook,
  fog: "#243244",
  fogNear: 8,
  fogFar: 34,
  exposure: 0.96,
  bloom: 0.58,
};

/** Shot 07 — Classic Auditorium View Over Empty Red Velvet Rows Onto Lone Spotlighted Stage */
export const WoodenTheaterEmptyAuditoriumSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Raised wooden stage at z = -1.65 (stage top = 0.42) + dark back stage wall + auditorium floor */}
    <Box size={[11.5, 0.42, 3.4]} pos={[0, 0.21, -1.85]} color="#5C4332" />
    <Box size={[14, 6.2, 0.22]} pos={[0, 2.8, -3.65]} color="#262028" />
    <Box size={[18, 0.14, 12]} pos={[0, -0.42, 1.5]} color="#1D1820" />

    {/* Heavy crimson velvet stage curtains framing left & right of stage */}
    {[-3.95, 3.95].map((cx, side) => (
      <group key={side} position={[cx, 2.45, -1.25]}>
        {[0, 1, 2].map((f) => (
          <Box
            key={f}
            size={[0.36, 4.8, 0.32]}
            pos={[(f - 1) * 0.30, 0, (f % 2) * 0.08]}
            color={f % 2 === 0 ? "#783236" : "#5A2428"}
          />
        ))}
      </group>
    ))}

    {/* Translucent overhead spotlight cone shining down onto stage center (`LAYER_FX`) */}
    <mesh position={[0, 2.55, -1.55]} layers={LAYER_FX}>
      <coneGeometry args={[1.18, 4.3, 24, 1, true]} />
      <meshBasicMaterial color="#FFE6B0" transparent opacity={0.15 + Math.sin(time * 2) * 0.02} depthWrite={false} />
    </mesh>
    <mesh position={[0, 0.43, -1.55]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <circleGeometry args={[1.15, 28]} />
      <meshBasicMaterial color="#FFE4A8" transparent opacity={0.32} />
    </mesh>
    <pointLight position={[0.35, 2.95, -0.55]} color="#FFE2A8" intensity={0.68} distance={5.6} />

    {/* 3 Foreground Rows × 7 Completely EMPTY Velvet Auditorium Seats Between Camera & Stage! */}
    {[0, 1, 2].map((row) => {
      const rz = 0.25 + row * 1.08;
      const ry = -0.35 + row * 0.14;
      return (
        <group key={row} position={[0, ry, rz]}>
          {[-2.85, -1.90, -0.95, 0, 0.95, 1.90, 2.85].map((sx, col) => (
            <group key={col} position={[sx, 0, 0]}>
              <Box size={[0.68, 0.54, 0.12]} pos={[0, 0.38, 0.18]} color="#6C3035" />
              <Box size={[0.64, 0.12, 0.44]} pos={[0, 0.20, 0]} color="#522428" />
              <Box size={[0.08, 0.36, 0.44]} pos={[-0.34, 0.22, 0]} color="#3A2F2C" />
              <Box size={[0.08, 0.36, 0.44]} pos={[0.34, 0.22, 0]} color="#3A2F2C" />
            </group>
          ))}
        </group>
      );
    })}
  </group>
);

/** Shot 08 — Rainy Dusk Bus Shelter Where Every Commuter Only Looks At Their Own Small Phone Glow */
export const RainyBusShelterOwnUmbrellasSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[24, 0.16, 6.0]} pos={[0, -0.08, -0.5]} color="#424956" />
    <Box size={[24, 0.12, 10.0]} pos={[0, -0.18, -7.5]} color="#232A38" />
    <PainterlyTree pos={[-4.65, 0, -2.85]} seed={2981} mood="rainy" scale={1.18} time={time} />
    <PainterlyTree pos={[4.85, 0, -3.05]} seed={2982} mood="rainy" scale={1.15} time={time} />
    <StreetLampProp pos={[-3.55, 0, -1.65]} height={3.45} lit />

    {/* Steel-and-glass Bus Shelter Canopy + Bench */}
    <group position={[0, 0, -1.35]}>
      <Box size={[5.6, 0.14, 1.95]} pos={[0, 2.58, 0.15]} rot={[0.06, 0, 0]} color="#2D3542" />
      <Box size={[0.10, 2.58, 0.10]} pos={[-2.65, 1.29, -0.65]} color="#252C38" />
      <Box size={[0.10, 2.58, 0.10]} pos={[2.65, 1.29, -0.65]} color="#252C38" />
      <mesh position={[0, 1.32, -0.65]} layers={LAYER_FX}>
        <planeGeometry args={[5.15, 2.25]} />
        <meshBasicMaterial color="#7C94B2" transparent opacity={0.18} />
      </mesh>
      <Box size={[3.4, 0.08, 0.44]} pos={[-0.65, 0.44, -0.35]} color={GOUACHE.weatheredWood} />
    </group>

    {/* 4 Commuters absorbed completely in their own small phone screens (3 seated on bench, 1 standing on right) */}
    {[-2.05, -1.05, 0.05, 2.15].map((nx, idx) => {
      const onBench = idx < 3;
      return (
        <group key={idx} position={[nx, 0, onBench ? -1.62 : -1.15]}>
          <ProceduralNPC
            pos={[0, onBench ? 0.10 : 0, 0]}
            rotY={0.12 - idx * 0.08}
            seed={2985 + idx * 17}
            mode={onBench ? "sit" : "stand"}
            isBlank={idx % 2 === 1}
            time={time}
          />
          <mesh position={[0.02, onBench ? 0.78 : 0.96, 0.34]} layers={LAYER_FX}>
            <circleGeometry args={[0.075, 12]} />
            <meshBasicMaterial color="#8EB4DC" transparent opacity={0.48} />
          </mesh>
        </group>
      );
    })}
  </group>
);

/** Shot 10 — Windy Stone River Bridge Where Carrying Heavy Showoff Frames Makes Every Step Wobble */
export const WindyBridgeHoldingPaperSignboardsSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Stone bridge deck + carved stone balustrades + dark rippling river water below */}
    <Box size={[26, 0.38, 4.2]} pos={[0, -0.19, -0.8]} color="#68635D" />
    <Box size={[28, 0.12, 20]} pos={[0, -1.65, -8.5]} color="#2C3C4E" />
    <Box size={[26, 0.16, 0.28]} pos={[0, 0.86, -2.75]} color="#7D766E" />
    {Array.from({ length: 17 }).map((_, i) => (
      <Box key={i} size={[0.18, 0.86, 0.22]} pos={[-7.2 + i * 0.9, 0.43, -2.75]} color="#736C64" />
    ))}

    <PainterlyTree pos={[-5.4, -1.2, -6.8]} seed={29101} mood="dusk" scale={1.3} rotY={Math.sin(time * 2.5) * 0.09} time={time} />
    <PainterlyTree pos={[5.6, -1.2, -7.2]} seed={29102} mood="dusk" scale={1.25} rotY={Math.sin(time * 2.5) * 0.09} time={time} />
    <StreetLampProp pos={[-2.8, 0, -2.62]} height={3.25} lit />
    <StreetLampProp pos={[3.2, 0, -2.62]} height={3.25} lit />

    {/* Sweeping wind-streak ribbons across the bridge (`LAYER_FX`) */}
    {[0, 1, 2, 3, 4].map((wIdx) => {
      const wx = 7 - (((time * 5.2 + wIdx * 2.8) % 16));
      return (
        <mesh key={wIdx} position={[wx, 1.15 + (wIdx % 3) * 0.45, -0.4 - (wIdx % 2) * 1.1]} layers={LAYER_FX}>
          <planeGeometry args={[1.65, 0.035]} />
          <meshBasicMaterial color="#EAE3D4" transparent opacity={0.38} />
        </mesh>
      );
    })}

    {/* Unencumbered pedestrians walking smoothly past in the opposite direction */}
    {[0, 1, 2, 3].map((i) => (
      <ProceduralNPC
        key={i}
        seed={29110 + i * 23}
        isBlank
        speed={1.15 + (i % 2) * 0.18}
        lane={[
          [14, 0, -1.55 - (i % 2) * 0.55],
          [-14, 0, -1.55 - (i % 2) * 0.55],
        ]}
        time={time}
      />
    ))}
  </group>
);

/** Shot 11 — Weathered Stone Lighthouse Standing Serene & Unshaken Amidst Crashing Coastal Storm Waves */
export const StormyCoastStoneLighthouseSet: React.FC<{ time: number }> = ({ time }) => {
  const beamRot = Math.sin(time * 0.7) * 0.35;
  return (
    <group>
      {/* Turbulent midnight-slate ocean + crashing white gouache sea-foam rings around rocky headland */}
      <Box size={[36, 0.14, 30]} pos={[0, -1.15, -8]} color="#1D2C3E" />
      {/* Layered dark basalt headland cliffs */}
      <Box size={[5.8, 1.45, 4.6]} pos={[0.65, -0.42, -4.8]} rot={[0, 0.22, -0.03]} color="#353B44" />
      <Box size={[4.2, 1.15, 3.8]} pos={[-2.15, -0.58, -3.4]} rot={[0, -0.18, 0.04]} color="#2E343D" />
      <Box size={[4.5, 0.85, 3.6]} pos={[-1.45, -0.35, -0.85]} color="#3B414B" />

      {/* Animated crashing white sea-spray foam discs at base of cliff (`LAYER_FX`) */}
      {[0, 1, 2, 3].map((fIdx) => {
        const p = (time * 0.65 + fIdx * 0.25) % 1;
        return (
          <mesh
            key={fIdx}
            position={[-1.2 + fIdx * 1.15, -1.04, -2.8 - (fIdx % 2) * 1.2]}
            rotation={[-Math.PI / 2, 0, 0]}
            layers={LAYER_FX}
          >
            <ringGeometry args={[0.45 + p * 0.65, 0.62 + p * 0.72, 22]} />
            <meshBasicMaterial color="#DCE8F2" transparent opacity={(1 - p) * 0.58} />
          </mesh>
        );
      })}

      {/* Wind-bent coastal pine tree */}
      <PainterlyTree
        pos={[2.85, 0.28, -4.65]}
        seed={29115}
        mood="rainy"
        scale={1.08}
        rotY={0.2 + Math.sin(time * 2.6) * 0.08}
        time={time}
      />

      {/* Iconic Weathered Grey-Stone Lighthouse Standing Calm & Warm on Cliff (base y = 0.28) */}
      <group position={[0.65, 0.28, -4.85]}>
        <Cyl r={0.78} h={1.35} pos={[0, 0.67, 0]} color="#8C8982" />
        <Cyl r={0.68} h={1.35} pos={[0, 1.95, 0]} color="#9A968E" />
        <Cyl r={0.58} h={1.15} pos={[0, 3.12, 0]} color="#A8A39A" />
        {/* Iron gallery balcony + warm glowing lantern room + conical slate roof */}
        <Cyl r={0.72} h={0.10} pos={[0, 3.72, 0]} color="#2B303A" />
        <Cyl r={0.48} h={0.62} pos={[0, 4.08, 0]} color="#FFE09C" />
        <Cyl r={0.04} h={0.55} pos={[0, 4.58, 0]} color="#2B303A" />
        {/* Sweeping golden lighthouse beam on LAYER_FX */}
        <group position={[0, 4.08, 0]} rotation={[0, beamRot, -Math.PI / 2]}>
          <mesh position={[0, -2.6, 0]} layers={LAYER_FX}>
            <coneGeometry args={[0.95, 5.2, 20, 1, true]} />
            <meshBasicMaterial color="#FFE2A2" transparent opacity={0.22} depthWrite={false} />
          </mesh>
        </group>
        <pointLight position={[0, 4.08, 0.8]} color="#FFD28A" intensity={1.15} distance={9.5} />
      </group>
    </group>
  );
};
