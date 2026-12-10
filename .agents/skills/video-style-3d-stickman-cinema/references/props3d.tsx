// Reusable 3D Prop Components for 3D Stickman Cinema (all strictly obeying the 7 Golden Rules:
// LAYER_FX for flat wall art/windows/glows, zero Z-fighting, M1-friendly low-poly geometry!)
import React from "react";
import { Box, Cyl } from "../kit";
import { LAYER_FX, V3 } from "../Stage";

export const PolaroidWallProp: React.FC<{ pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    {[
      { p: [-0.82, 0.08, 0] as V3, col: "#c29469", rot: 0.05 },
      { p: [-0.40, 0.20, 0] as V3, col: "#7d998d", rot: -0.04 },
      { p: [0.02, -0.04, 0] as V3, col: "#b57d6a", rot: 0.06 },
      { p: [0.42, 0.14, 0] as V3, col: "#8a98b0", rot: -0.05 },
      { p: [0.82, -0.08, 0] as V3, col: "#bfa97a", rot: 0.03 },
    ].map((f, i) => (
      <group key={`pw-${i}`} position={f.p} rotation={[0, 0, f.rot]}>
        <mesh position={[0.014, -0.014, -0.004]} layers={LAYER_FX}>
          <planeGeometry args={[0.27, 0.33]} />
          <meshBasicMaterial color="#1a1715" transparent opacity={0.26} />
        </mesh>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[0.26, 0.32]} />
          <meshStandardMaterial color="#e6dfd2" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.028, 0.003]} layers={LAYER_FX}>
          <planeGeometry args={[0.21, 0.21]} />
          <meshStandardMaterial color={f.col} roughness={0.85} />
        </mesh>
      </group>
    ))}
  </group>
);

export const FloorLampProp: React.FC<{ pos: V3; strength?: number }> = ({
  pos,
  strength = 1.0,
}) => {
  const p = Math.max(0, strength);
  return (
    <group position={pos}>
      <Cyl r={0.22} r2={0.20} h={0.05} pos={[0, 0.025, 0]} color="#3b332d" />
      <Cyl r={0.028} r2={0.024} h={1.85} pos={[0, 0.95, 0]} color="#3b332d" />
      <Cyl
        r={0.30}
        r2={0.18}
        h={0.42}
        pos={[0, 1.95, 0]}
        color={p > 0.1 ? "#fff0c8" : "#6c6862"}
        emissive="#ffbe63"
        emissiveIntensity={p * 2.1}
      />
      {p > 0.02 && (
        <>
          <pointLight
            position={[-0.18, 1.82, 0.25]}
            color="#ffbe6b"
            intensity={p * 11.5}
            distance={9.0}
            decay={1.8}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0005}
          />
          <mesh position={[0, 1.92, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.52, 14, 10]} />
            <meshBasicMaterial color="#ffd280" transparent opacity={p * 0.14} depthWrite={false} />
          </mesh>
        </>
      )}
    </group>
  );
};

export const GlowingPhoneProp: React.FC<{ pos: V3; rot?: V3; glow?: number }> = ({
  pos,
  rot = [-0.45, 0, 0],
  glow = 1.0,
}) => (
  <group position={pos} rotation={rot}>
    <Box
      size={[0.14, 0.22, 0.02]}
      pos={[0, 0, 0]}
      color="#cde6ff"
      emissive="#78c4ff"
      emissiveIntensity={glow * 1.7}
      shadow={false}
    />
    {glow > 0.05 && (
      <pointLight
        position={[0, 0.12, 0.22]}
        color="#7cc4ff"
        intensity={glow * 2.4}
        distance={3.6}
        decay={2}
      />
    )}
  </group>
);

export const SteamingMugProp: React.FC<{ pos: V3; time: number; color?: string }> = ({
  pos,
  time,
  color = "#d4c7b4",
}) => (
  <group position={pos}>
    <Cyl r={0.055} r2={0.062} h={0.12} pos={[0, 0.06, 0]} color={color} />
    {[0, 1, 2].map((si) => {
      const ph = (time * 0.68 + si / 3) % 1;
      return (
        <mesh
          key={`sm-${si}`}
          position={[Math.sin(time * 2.2 + si * 2) * 0.022, 0.16 + ph * 0.34, 0]}
          layers={LAYER_FX}
        >
          <sphereGeometry args={[0.018 + ph * 0.022, 8, 8]} />
          <meshBasicMaterial color="#fff8eb" transparent opacity={Math.sin(ph * Math.PI) * 0.22} depthWrite={false} />
        </mesh>
      );
    })}
  </group>
);
