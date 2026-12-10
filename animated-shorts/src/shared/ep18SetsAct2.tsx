// ep18 Act 2 Sets — 7 distinct 3D Mini-Dioramas contrasting "Face-to-Face" vs "Side-by-Side" friendship
// Shot 7A: WarmCafeSet | Shot 7B: CyberCafeSet | Shot 8: SunsetParkWalkSet | Shot 10: RepairWorkshopSet
// Shot 11: OfficeCorridorSet | Shot 12: ArmorShadowWallSet | Shot 13: TopDownBeerTableSet
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES, walkPose } from "../engine/ling/poseRig";
import { LING_POST } from "./ep18SetsAct1";

// ---------------------------------------------------------------------------
// SHOT 7A: WARM AFTERNOON CAFE (Quán cà phê nắng chiều — "Mặt đối mặt")
// ---------------------------------------------------------------------------
export const warmCafeLook: Look = {
  ...LING_POST,
  fog: "#ECD5B8", fogNear: 6, fogFar: 24,
  sun: { pos: [-3.5, 4.2, -3.5], color: "#FFE2B2", intensity: 1.9, shadow: 10 },
  hemi: { sky: "#F4DEC0", ground: "#8C6F56", intensity: 0.9 },
  ambient: 0.18, exposure: 1.08, focus: 3.1, aperture: 0.24,
  warm: "#FFCB8C", cool: "#6D687A", vignette: 0.36,
};

export const WarmCafeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[12, 0.2, 10]} pos={[0, -0.1, 0]} color="#B68B62" shadow={false} />
    <Box size={[12, 5, 0.25]} pos={[0, 2.4, -2.5]} color="#E6D5BE" />
    {/* Large sunlit cafe window */}
    <mesh position={[0, 2.1, -2.35]} layers={LAYER_FX}>
      <planeGeometry args={[4.4, 2.3]} /><meshBasicMaterial color="#FFF3D4" />
    </mesh>
    <Box size={[4.5, 0.08, 0.12]} pos={[0, 2.1, -2.32]} color="#6E4D36" />
    <Box size={[0.08, 2.4, 0.12]} pos={[0, 2.1, -2.32]} color="#6E4D36" />
    {/* Warm round cafe table + 2 chairs + 2 steaming teacups + tissue box */}
    <Cyl r={0.56} r2={0.56} h={0.05} pos={[0, 0.76, 0]} color="#9E6E46" />
    <Cyl r={0.05} r2={0.06} h={0.76} pos={[0, 0.38, 0]} color="#5A3D28" />
    <Cyl r={0.055} r2={0.06} h={0.11} pos={[-0.24, 0.84, 0.02]} color="#F2ECE2" />
    <Cyl r={0.055} r2={0.06} h={0.11} pos={[0.24, 0.84, -0.02]} color="#F2ECE2" />
    <Box size={[0.22, 0.10, 0.14]} pos={[0, 0.83, -0.16]} color="#E8B8A2" />
    {/* Gentle tea steam */}
    {[0, 1].map((i) => {
      const p = (time * 0.5 + i * 0.5) % 1;
      return (
        <mesh key={i} position={[i === 0 ? -0.24 : 0.24, 0.94 + p * 0.36, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.035 + p * 0.03, 8, 8]} />
          <meshBasicMaterial color="#FFFDF8" transparent opacity={(1 - p) * 0.32} />
        </mesh>
      );
    })}
    {/* Potted plant in corner */}
    <Cyl r={0.18} r2={0.22} h={0.38} pos={[-2.2, 0.19, -1.6]} color="#B66949" />
    <mesh position={[-2.2, 0.75, -1.6]}><sphereGeometry args={[0.38, 12, 10]} /><meshStandardMaterial color="#587A56" roughness={0.95} /></mesh>
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 7B: DUAL-MONITOR CYBER CAFE (Phòng game 2 màn hình — "Vai kề vai")
// ---------------------------------------------------------------------------
export const cyberCafeLook: Look = {
  ...LING_POST,
  fog: "#151929", fogNear: 4, fogFar: 18,
  sun: { pos: [0, 3.6, 2.8], color: "#8EB8FF", intensity: 0.75, shadow: 8 },
  hemi: { sky: "#35497A", ground: "#121520", intensity: 0.55 },
  ambient: 0.10, exposure: 1.08, focus: 2.5, aperture: 0.26,
  warm: "#A6D4FF", cool: "#2B2658", vignette: 0.55,
};

export const CyberCafeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#202532" shadow={false} />
    <Box size={[10, 4.5, 0.2]} pos={[0, 2.2, -1.8]} color="#252B3C" />
    {/* Long gaming desk in front of both friends */}
    <Box size={[4.6, 0.08, 1.1]} pos={[0, 0.76, 0.65]} color="#2D3240" />
    {/* Two glowing monitors facing the characters (towards -Z, glowing onto their faces) */}
    {[-0.68, 0.68].map((x, idx) => (
      <group key={x} position={[x, 1.18, 0.92]}>
        <Box size={[0.88, 0.52, 0.05]} pos={[0, 0, 0]} color="#161820" />
        <Box size={[0.10, 0.36, 0.06]} pos={[0, -0.32, 0.02]} color="#1A1D26" />
        <mesh position={[0, 0, -0.03]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.82, 0.46]} />
          <meshBasicMaterial color={idx === 0 ? "#6EA8F8" : "#A27EE8"} />
        </mesh>
        {/* Keyboard + energy drink can */}
        <Box size={[0.42, 0.03, 0.16]} pos={[-0.06, -0.40, -0.26]} color="#1D2230" />
        <Cyl r={0.035} r2={0.035} h={0.14} pos={[0.32, -0.34, -0.24]} color={idx === 0 ? "#54A46A" : "#D4644A"} />
        <pointLight position={[0, 0.05, -0.42]} color={idx === 0 ? "#8CC0FF" : "#C49EFF"} intensity={3.2 + Math.sin(time * 9 + idx) * 0.4} distance={3.5} decay={2} />
      </group>
    ))}
    {/* Neon wall accent bar behind */}
    <mesh position={[0, 2.55, -1.66]} layers={LAYER_FX}>
      <planeGeometry args={[5.5, 0.09]} /><meshBasicMaterial color="#7C6AF0" />
    </mesh>
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 8: SUNSET PARK WALK (Công viên chiều hoàng hôn — cây xanh, ghế đá, người qua đường!)
// ---------------------------------------------------------------------------
export const sunsetParkLook: Look = {
  ...LING_POST,
  fog: "#ECC69A", fogNear: 8, fogFar: 34,
  sun: { pos: [-9, 4.2, -10], color: "#FFD294", intensity: 2.15, shadow: 20 },
  hemi: { sky: "#F5D9B4", ground: "#5B664C", intensity: 0.92 },
  ambient: 0.16, exposure: 1.07, focus: 4.5, aperture: 0.22,
  warm: "#FFB86C", cool: "#4C5E74", vignette: 0.38,
};

const ParkTree: React.FC<{ pos: [number, number, number]; scale?: number; foliage?: string; time: number; seed: number }> = ({
  pos, scale = 1, foliage = "#5F7E56", time, seed,
}) => {
  const sway = Math.sin(time * 1.4 + seed) * 0.035;
  return (
    <group position={pos} scale={[scale, scale, scale]}>
      <Cyl r={0.15} r2={0.10} h={2.2} pos={[0, 1.1, 0]} color="#6E523D" />
      <group position={[0, 2.35, 0]} rotation={[0, 0, sway]}>
        <mesh castShadow><sphereGeometry args={[1.05, 14, 12]} /><meshStandardMaterial color={foliage} roughness={0.96} /></mesh>
        <mesh position={[-0.65, -0.22, 0.28]} castShadow><sphereGeometry args={[0.72, 12, 10]} /><meshStandardMaterial color={foliage} roughness={0.96} /></mesh>
        <mesh position={[0.62, -0.18, -0.22]} castShadow><sphereGeometry args={[0.76, 12, 10]} /><meshStandardMaterial color={foliage} roughness={0.96} /></mesh>
      </group>
    </group>
  );
};

const ParkBench: React.FC<{ pos: [number, number, number]; rotY?: number }> = ({ pos, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Box size={[1.7, 0.07, 0.48]} pos={[0, 0.46, 0]} color="#4B6E57" />
    <Box size={[1.7, 0.38, 0.06]} pos={[0, 0.72, -0.22]} rot={[-0.14, 0, 0]} color="#4B6E57" />
    <Box size={[0.08, 0.46, 0.42]} pos={[-0.72, 0.23, 0]} color="#2F343A" />
    <Box size={[0.08, 0.46, 0.42]} pos={[0.72, 0.23, 0]} color="#2F343A" />
  </group>
);

const StickDog: React.FC<{ pos: [number, number, number]; time: number }> = ({ pos, time }) => {
  const s = Math.sin(time * 9) * 0.06;
  return (
    <group position={pos}>
      <Box size={[0.42, 0.16, 0.16]} pos={[0, 0.26, 0]} color="#C89F72" />
      <Box size={[0.16, 0.16, 0.15]} pos={[0.24, 0.38, 0]} color="#C89F72" />
      <Cyl r={0.018} h={0.22} pos={[-0.14, 0.11, 0.05]} rot={[0, 0, s]} color="#26201D" />
      <Cyl r={0.018} h={0.22} pos={[0.14, 0.11, 0.05]} rot={[0, 0, -s]} color="#26201D" />
      <Cyl r={0.015} h={0.16} pos={[-0.24, 0.36, 0]} rot={[0, 0, 0.6 + s * 3]} color="#26201D" />
    </group>
  );
};

export const SunsetParkWalkSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const walkerX = -6.5 + u * 10.5;
  const joggerX = 8.0 - u * 13.5;
  return (
    <group>
      {/* Rolling grass lawn + tiled pedestrian walkway */}
      <Box size={[34, 0.2, 24]} pos={[0, -0.1, -4]} color="#7D9262" shadow={false} />
      <Box size={[34, 0.06, 3.2]} pos={[0, 0.02, 0.2]} color="#D2B694" shadow={false} />
      {/* Path kerbstone edges */}
      <Box size={[34, 0.09, 0.14]} pos={[0, 0.04, -1.42]} color="#B89B7C" shadow={false} />
      <Box size={[34, 0.09, 0.14]} pos={[0, 0.04, 1.82]} color="#B89B7C" shadow={false} />

      {/* Warm sunset sky disc behind trees (LAYER_FX) */}
      <mesh position={[-8, 5.5, -16]} layers={LAYER_FX}>
        <circleGeometry args={[3.4, 24]} /><meshBasicMaterial color="#FFF0CB" />
      </mesh>

      {/* Rich park tree rows (green + warm autumn gold) */}
      <ParkTree pos={[-6.8, 0, -3.2]} scale={1.15} foliage="#5B7B52" time={time} seed={1} />
      <ParkTree pos={[-2.6, 0, -3.5]} scale={1.25} foliage="#C4854A" time={time} seed={2} />
      <ParkTree pos={[1.8, 0, -3.2]} scale={1.1} foliage="#668558" time={time} seed={3} />
      <ParkTree pos={[6.2, 0, -3.6]} scale={1.3} foliage="#B87A42" time={time} seed={4} />
      <ParkTree pos={[-5.2, 0, -7.2]} scale={1.45} foliage="#4E6B48" time={time} seed={5} />
      <ParkTree pos={[0.2, 0, -7.5]} scale={1.5} foliage="#8B8D52" time={time} seed={6} />
      <ParkTree pos={[5.0, 0, -7.0]} scale={1.4} foliage="#58744E" time={time} seed={7} />

      {/* 3 Park benches + metal trash bins + vintage lamp posts */}
      <ParkBench pos={[-4.5, 0, -1.95]} />
      <ParkBench pos={[0.4, 0, -1.95]} />
      <ParkBench pos={[4.8, 0, -1.95]} />
      <Cyl r={0.14} r2={0.16} h={0.62} pos={[-2.9, 0.31, -1.9]} color="#5E6A68" />
      <Cyl r={0.14} r2={0.16} h={0.62} pos={[2.2, 0.31, -1.9]} color="#5E6A68" />
      {[-3.4, 2.8].map((x) => (
        <group key={x} position={[x, 0, -2.0]}>
          <Cyl r={0.055} r2={0.04} h={3.6} pos={[0, 1.8, 0]} color="#2E363A" />
          <mesh position={[0, 3.68, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.18, 12, 10]} /><meshBasicMaterial color="#FFE7B4" />
          </mesh>
        </group>
      ))}

      {/* Living park NPCs: reader on bench, distant jogger, background dog walker (never blocks hero duo!) */}
      <OrganicStickman3D pos={[0.25, 0.14, -1.95]} rotY={0.15} face={FACES.peaceful} pose={POSES.sitHoldPhone} time={time} hasGlasses scale={0.94} headColor="#EDE3D5" />
      <OrganicStickman3D pos={[joggerX, 0, -4.6]} rotY={-Math.PI / 2} face={FACES.calm} pose={walkPose(time * 2.2)} time={time} hair="tuft" scale={0.92} headColor="#E8DFD2" />
      <group position={[walkerX, 0, -2.55]}>
        <OrganicStickman3D pos={[0, 0, 0]} rotY={Math.PI / 2} face={FACES.warmSmile} pose={walkPose(time * 1.3)} time={time} scale={0.90} headColor="#EDE4D6" />
        <StickDog pos={[0.82, 0, 0.15]} time={time} />
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 10: REPAIR WORKSHOP METAPHOR (Xưởng cơ khí — cầm cờ-lê sửa quả cầu nỗi buồn)
// ---------------------------------------------------------------------------
export const repairWorkshopLook: Look = {
  ...LING_POST,
  fog: "#241E1A", fogNear: 5, fogFar: 20,
  sun: { pos: [0.5, 4.5, 2.4], color: "#FFE2B0", intensity: 1.85, shadow: 10 },
  hemi: { sky: "#A68664", ground: "#2A221D", intensity: 0.72 },
  ambient: 0.14, exposure: 1.06, focus: 2.7, aperture: 0.24,
  warm: "#FFC980", cool: "#464C64", vignette: 0.48,
};

export const RepairWorkshopSet: React.FC<{ strikePhase: number; cracks: number }> = ({ strikePhase, cracks }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#4B3E34" shadow={false} />
    <Box size={[10, 4.8, 0.2]} pos={[0, 2.3, -1.8]} color="#6E5A49" />
    {/* Tool pegboard behind */}
    <Box size={[3.6, 1.6, 0.08]} pos={[0, 1.95, -1.65]} color="#8C735B" />
    {[-1.2, -0.6, 0, 0.6, 1.2].map((x, i) => (
      <group key={x} position={[x, 1.95 + (i % 2) * 0.15, -1.56]}>
        <Box size={[0.08, 0.62, 0.04]} pos={[0, 0, 0]} color="#434A54" />
        <Box size={[0.24, 0.12, 0.05]} pos={[0, 0.30, 0]} color="#434A54" />
      </group>
    ))}
    {/* Heavy wooden workbench */}
    <Box size={[3.0, 0.12, 1.1]} pos={[0, 0.88, 0]} color="#9E7652" />
    {[-1.3, 1.3].map((x) => <Box key={x} size={[0.12, 0.88, 0.95]} pos={[x, 0.44, 0]} color="#6E4E34" />)}
    {/* Hanging workshop lamp cone */}
    <Cyl r={0.02} h={1.2} pos={[0, 3.1, 0.1]} color="#221E1B" />
    <Cyl r={0.34} r2={0.12} h={0.26} pos={[0, 2.48, 0.1]} color="#3A4248" />
    <pointLight position={[0, 2.25, 0.15]} color="#FFD698" intensity={5.2} distance={6.5} decay={2} />

    {/* Glowing blue "sadness" glass orb in center of workbench — cracks widen with strikes */}
    <group position={[0, 1.12, 0.08]} scale={[1 + strikePhase * 0.08, 1 - strikePhase * 0.08, 1]}>
      <mesh castShadow>
        <sphereGeometry args={[0.20, 20, 16]} />
        <meshStandardMaterial color="#6EA6DC" emissive="#4278B8" emissiveIntensity={0.55} roughness={0.25} />
      </mesh>
      {/* Dynamic dark crack bands growing across orb (LAYER_FX) */}
      {Array.from({ length: cracks }).map((_, i) => (
        <mesh key={i} position={[0, 0.02, 0.205]} rotation={[0, 0, -0.7 + i * 0.65]} layers={LAYER_FX}>
          <planeGeometry args={[0.025, 0.24 + i * 0.03]} />
          <meshBasicMaterial color="#182230" />
        </mesh>
      ))}
    </group>
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 11: OFFICE CORRIDOR (Hành lang văn phòng — vỗ lưng chọc quê cho đỡ ngượng)
// ---------------------------------------------------------------------------
export const officeCorridorLook: Look = {
  ...LING_POST,
  fog: "#C6CDD6", fogNear: 6, fogFar: 24,
  sun: { pos: [0.5, 4.5, 3.5], color: "#F2F6FC", intensity: 1.5, shadow: 12 },
  hemi: { sky: "#D8E0EB", ground: "#6E7784", intensity: 0.85 },
  ambient: 0.18, exposure: 1.06, focus: 3.1, aperture: 0.24,
  warm: "#EAF0FA", cool: "#5C6B82", vignette: 0.42,
};

export const OfficeCorridorSet: React.FC = () => (
  <group>
    <Box size={[4.2, 0.2, 24]} pos={[0, -0.1, -8]} color="#B8BFC8" shadow={false} />
    <Box size={[4.2, 0.2, 24]} pos={[0, 3.6, -8]} color="#D4DAE2" shadow={false} />
    <Box size={[0.25, 3.8, 24]} pos={[-2.1, 1.8, -8]} color="#DFE4EC" />
    <Box size={[0.25, 3.8, 24]} pos={[2.1, 1.8, -8]} color="#DFE4EC" />
    {/* Repeating frosted office doors along both walls */}
    {[-1, -5, -9, -13].map((z) => (
      <group key={z}>
        <Box size={[0.08, 2.35, 1.1]} pos={[-1.94, 1.18, z]} color="#8C99A8" />
        <mesh position={[-1.88, 1.48, z]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.78, 1.1]} /><meshBasicMaterial color="#C8D6E4" />
        </mesh>
        <Box size={[0.08, 2.35, 1.1]} pos={[1.94, 1.18, z]} color="#8C99A8" />
        <mesh position={[1.88, 1.48, z]} rotation={[0, -Math.PI / 2, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.78, 1.1]} /><meshBasicMaterial color="#C8D6E4" />
        </mesh>
        {/* Overhead fluorescent tubes */}
        <Box size={[1.4, 0.05, 0.18]} pos={[0, 3.46, z]} color="#FFFFFF" emissive="#F2F7FF" emissiveIntensity={1.5} shadow={false} />
      </group>
    ))}
    {/* Water dispenser in corner */}
    <group position={[1.55, 0, -2.5]}>
      <Box size={[0.42, 0.98, 0.42]} pos={[0, 0.49, 0]} color="#E6E9EE" />
      <Cyl r={0.14} r2={0.14} h={0.44} pos={[0, 1.20, 0]} color="#8ABAE2" />
    </group>
    {/* Wall clock at end of corridor */}
    <mesh position={[0, 2.55, -7.2]} layers={LAYER_FX}>
      <circleGeometry args={[0.28, 20]} /><meshBasicMaterial color="#F5F3EE" />
    </mesh>
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 12: GIANT ARMORED SHADOW ON PLASTER WALL (Bóng khổng lồ cõng tảng đá trên tường)
// ---------------------------------------------------------------------------
export const armorShadowLook: Look = {
  ...LING_POST,
  fog: "#26201C", fogNear: 9, fogFar: 28,
  sun: { pos: [0.3, 1.2, 5.2], color: "#FFE0B2", intensity: 0.4, shadow: 8 },
  hemi: { sky: "#CCA982", ground: "#382C26", intensity: 0.58 },
  ambient: 0.12, exposure: 1.08, focus: 2.7, aperture: 0.24,
  warm: "#FFC68A", cool: "#524B60", vignette: 0.56,
};

export const ArmorShadowWallSet: React.FC<{ time: number }> = ({ time }) => {
  const breathe = Math.sin(time * 2.1) * 0.03;
  return (
    <group>
      <Box size={[14, 0.2, 10]} pos={[0, -0.1, 0]} color="#5A473A" shadow={false} />
      <Box size={[14, 7, 0.2]} pos={[0, 3.4, -2.2]} color="#D6BC9B" />
      <spotLight position={[1.4, 1.0, 3.6]} target-position={[-0.2, 1.4, -2.2]} angle={0.95} penumbra={0.65} intensity={40} distance={14} decay={1.6} color="#FFD8A6" castShadow />
      {/* Sketchy door frame edge on left */}
      <Box size={[0.08, 4.6, 0.08]} pos={[-3.3, 2.2, -2.06]} color="#3A2A22" />

      {/* Giant blurred shadow on wall carrying a massive heavy stone block on its back (LAYER_FX) */}
      <group position={[-0.65, 0.05, -2.04]} scale={[1.05, 1.02 + breathe * 0.4, 1]}>
        {/* Soft outer halo + crisp inner dark shadow */}
        {([
          { scale: 1.07, op: 0.22 },
          { scale: 1.00, op: 0.52 },
        ]).map((layer, idx) => (
          <group key={idx} scale={[layer.scale, layer.scale, 1]} position={[0, 0, idx * 0.008]}>
            {/* Hunched torso + bent legs */}
            <mesh position={[-0.1, 1.15, 0]} rotation={[0, 0, -0.22]} layers={LAYER_FX}>
              <planeGeometry args={[0.14, 1.45]} /><meshBasicMaterial color="#1A1513" transparent opacity={layer.op} />
            </mesh>
            <mesh position={[-0.32, 0.42, 0]} rotation={[0, 0, -0.16]} layers={LAYER_FX}>
              <planeGeometry args={[0.12, 0.92]} /><meshBasicMaterial color="#1A1513" transparent opacity={layer.op} />
            </mesh>
            <mesh position={[0.08, 0.42, 0]} rotation={[0, 0, 0.14]} layers={LAYER_FX}>
              <planeGeometry args={[0.12, 0.92]} /><meshBasicMaterial color="#1A1513" transparent opacity={layer.op} />
            </mesh>
            {/* Bowed giant shadow head */}
            <mesh position={[0.42, 1.85, 0]} layers={LAYER_FX}>
              <circleGeometry args={[0.62, 24]} /><meshBasicMaterial color="#1A1513" transparent opacity={layer.op} />
            </mesh>
            {/* MASSIVE heavy box/boulder crushing down on the shadow's back! */}
            <mesh position={[-0.62, 2.42 + breathe, 0]} rotation={[0, 0, 0.14]} layers={LAYER_FX}>
              <planeGeometry args={[1.65, 1.38]} /><meshBasicMaterial color="#171311" transparent opacity={layer.op * 1.1} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 13: TOP-DOWN 90° MIDNIGHT TABLE (Góc từ trên xuống bàn nhậu tàn nửa đêm)
// ---------------------------------------------------------------------------
export const topDownTableLook: Look = {
  ...LING_POST,
  fog: "#0E1016", fogNear: 4, fogFar: 16,
  sun: { pos: [0, 5.5, 0.2], color: "#FFE2AE", intensity: 1.6, shadow: 8 },
  hemi: { sky: "#3E3630", ground: "#101218", intensity: 0.45 },
  ambient: 0.08, exposure: 1.06, focus: 2.7, aperture: 0.18,
  warm: "#FFCC86", cool: "#242C42", vignette: 0.68,
};

export const TopDownBeerTableSet: React.FC = () => (
  <group>
    <Box size={[10, 0.2, 10]} pos={[0, -0.1, 0]} color="#171A22" shadow={false} />
    {/* Round midnight table spotlight */}
    <Cyl r={1.08} r2={1.08} h={0.08} pos={[0, 0.72, 0]} color="#6E5542" />
    <spotLight position={[0, 3.6, 0]} target-position={[0, 0.72, 0]} angle={0.55} penumbra={0.62} intensity={28} distance={9} decay={1.6} color="#FFD79A" castShadow />
    {/* Scattered cans, peanut plate, chopsticks, wide empty center */}
    <Cyl r={0.045} r2={0.045} h={0.14} pos={[-0.62, 0.83, -0.45]} color="#427A52" />
    <Cyl r={0.045} r2={0.045} h={0.14} pos={[-0.50, 0.83, -0.58]} color="#C89B42" />
    <Cyl r={0.045} r2={0.045} h={0.14} pos={[0.66, 0.83, 0.42]} color="#427A52" />
    <Cyl r={0.045} r2={0.045} h={0.14} pos={[0.52, 0.83, 0.56]} color="#C89B42" />
    <Cyl r={0.16} r2={0.14} h={0.03} pos={[0.48, 0.78, -0.48]} color="#E6DFD2" />
    <Box size={[0.015, 0.015, 0.34]} pos={[-0.55, 0.78, 0.46]} rot={[0, 0.4, 0]} color="#D2B88C" />
    <Box size={[0.015, 0.015, 0.34]} pos={[-0.51, 0.78, 0.48]} rot={[0, 0.25, 0]} color="#D2B88C" />
    {/* Water ring stain in the empty gap */}
    <mesh position={[-0.22, 0.768, 0.05]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <ringGeometry args={[0.06, 0.075, 20]} /><meshBasicMaterial color="#9FB6CC" transparent opacity={0.4} />
    </mesh>
  </group>
);
