// ep18 Act 3 Sets — 7 distinct 3D Mini-Dioramas exploring "Pride" & "Not wanting to be a burden"
// Shot 15: RainyOverpassSet | Shot 16: HeavyScaleWarehouseSet | Shot 17: NightBusStopSet
// Shot 18: ApartmentWindowSet | Shot 19A: ConvenienceStore24hSet | Shot 19B: LaundromatNightSet | Shot 19C: SensorHallwaySet
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import { LING_POST } from "./ep18SetsAct1";

// ---------------------------------------------------------------------------
// SHOT 15: RAINY PEDESTRIAN OVERPASS (Cầu vượt bộ hành đêm mưa + dòng xe sáng bên dưới)
// ---------------------------------------------------------------------------
export const rainyOverpassLook: Look = {
  ...LING_POST,
  fog: "#151D2C", fogNear: 6, fogFar: 28,
  sun: { pos: [-3, 5, 2], color: "#C6DAF4", intensity: 1.0, shadow: 12 },
  hemi: { sky: "#334668", ground: "#181E2B", intensity: 0.62 },
  ambient: 0.12, exposure: 1.06, focus: 2.3, aperture: 0.30,
  warm: "#FFD090", cool: "#243658", vignette: 0.56,
};

export const RainyOverpassSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Overpass concrete walkway */}
    <Box size={[14, 0.22, 2.8]} pos={[0, -0.11, 0]} color="#424C5C" shadow={false} />
    {/* Blue-grey steel bridge railings */}
    <Box size={[14, 0.08, 0.08]} pos={[0, 1.05, -1.25]} color="#4E6074" />
    <Box size={[14, 0.05, 0.05]} pos={[0, 0.58, -1.25]} color="#4E6074" />
    {Array.from({ length: 13 }).map((_, i) => (
      <Cyl key={i} r={0.028} h={1.06} pos={[-6 + i, 0.53, -1.25]} color="#3F4E60" />
    ))}
    {/* Overhead arched roof ribs + warm bridge lamp */}
    {[-3.6, 0, 3.6].map((x) => (
      <group key={x} position={[x, 0, 0]}>
        <Cyl r={0.05} h={3.2} pos={[0, 1.6, -1.25]} color="#364252" />
        <Box size={[0.12, 0.12, 3.0]} pos={[0, 3.2, 0]} color="#364252" />
      </group>
    ))}
    <Box size={[14, 0.08, 3.1]} pos={[0, 3.28, 0]} color="#323C4B" />
    <mesh position={[-1.4, 3.16, -0.3]} layers={LAYER_FX}>
      <sphereGeometry args={[0.12, 10, 10]} /><meshBasicMaterial color="#FFE2A4" />
    </mesh>
    <pointLight position={[-1.4, 2.9, 0.1]} color="#FFD08E" intensity={4.8} distance={8} decay={2} />

    {/* Distant night highway below with live moving headlight (white) & taillight (red) streaks (LAYER_FX) */}
    <Box size={[32, 0.2, 14]} pos={[0, -4.6, -9.5]} color="#161C28" shadow={false} />
    {Array.from({ length: 10 }).map((_, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      const z = dir > 0 ? -6.8 - (i % 3) * 1.1 : -10.5 - (i % 3) * 1.1;
      const x = (((time * (5.5 + (i % 3) * 1.6) * dir + i * 4.2) % 24) + 24) % 24 - 12;
      return (
        <group key={i} position={[x, -4.3, z]}>
          <mesh layers={LAYER_FX}>
            <planeGeometry args={[1.65, 0.18]} />
            <meshBasicMaterial color={dir > 0 ? "#FFF2D0" : "#EC5442"} transparent opacity={0.85} />
          </mesh>
        </group>
      );
    })}
    {/* Distant city skyline silhouette */}
    {[-9, -5.5, -2, 2.2, 5.8, 9.2].map((x, i) => (
      <Box key={x} size={[2.6, 8 + (i % 3) * 3, 2]} pos={[x, -1 + (i % 3), -18]} color="#1B2436" shadow={false} />
    ))}
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 16: HEAVY BALANCE SCALE IN WAREHOUSE (Cân thăng bằng gánh nặng cuộc sống)
// ---------------------------------------------------------------------------
export const heavyScaleLook: Look = {
  ...LING_POST,
  fog: "#201E22", fogNear: 7, fogFar: 28,
  sun: { pos: [-4, 7, 3], color: "#FFE6BE", intensity: 1.75, shadow: 14 },
  hemi: { sky: "#6E6A7A", ground: "#242228", intensity: 0.65 },
  ambient: 0.12, exposure: 1.05, focus: 4.1, aperture: 0.24,
  warm: "#FFD092", cool: "#3D4664", vignette: 0.54,
};

export const HeavyScaleWarehouseSet: React.FC<{ time: number }> = ({ time }) => {
  // Right pan is already weighed heavily down by buddy's life pressures, wobbling slightly
  const tilt = -0.24 + Math.sin(time * 1.7) * 0.025;
  const armLen = 1.65;
  const lY = 2.65 - Math.sin(tilt) * armLen;
  const rY = 2.65 + Math.sin(tilt) * armLen;
  return (
    <group>
      <Box size={[18, 0.2, 16]} pos={[0, -0.1, -2]} color="#3F3C42" shadow={false} />
      <Box size={[18, 8, 0.3]} pos={[0, 3.8, -6.5]} color="#4B4852" />
      {[-4.5, 4.5].map((x) => <Box key={x} size={[0.35, 8, 0.35]} pos={[x, 3.8, -5.8]} color="#333138" />)}

      {/* Dusty sunbeam cone slicing across warehouse (LAYER_FX) */}
      <mesh position={[-1.4, 3.6, -2.0]} rotation={[0, 0, -0.45]} layers={LAYER_FX}>
        <planeGeometry args={[2.4, 8.5]} />
        <meshBasicMaterial color="#FFEBC2" transparent opacity={0.08} />
      </mesh>

      {/* Giant central wooden-iron balance scale */}
      <group position={[0.35, 0, -1.2]}>
        <Box size={[1.1, 0.26, 0.9]} pos={[0, 0.13, 0]} color="#3A3634" />
        <Cyl r={0.11} r2={0.08} h={2.7} pos={[0, 1.48, 0]} color="#52463E" />
        {/* Tilting beam */}
        <group position={[0, 2.65, 0]} rotation={[0, 0, tilt]}>
          <Box size={[armLen * 2 + 0.3, 0.14, 0.14]} pos={[0, 0, 0]} color="#7D5E44" />
        </group>

        {/* Left pan (empty — A hesitates to add his boulder) */}
        <group position={[-armLen, lY - 1.25, 0]}>
          <Cyl r={0.014} h={1.25} pos={[-0.32, 0.62, 0]} rot={[0, 0, -0.22]} color="#262422" />
          <Cyl r={0.014} h={1.25} pos={[0.32, 0.62, 0]} rot={[0, 0, 0.22]} color="#262422" />
          <Cyl r={0.58} r2={0.52} h={0.08} pos={[0, 0, 0]} color="#6E665E" />
        </group>

        {/* Right pan (OVERLOADED with bills, briefcase, tiny house roof, ticking clock!) */}
        <group position={[armLen, rY - 1.25, 0]}>
          <Cyl r={0.014} h={1.25} pos={[-0.32, 0.62, 0]} rot={[0, 0, -0.22]} color="#262422" />
          <Cyl r={0.014} h={1.25} pos={[0.32, 0.62, 0]} rot={[0, 0, 0.22]} color="#262422" />
          <Cyl r={0.62} r2={0.56} h={0.08} pos={[0, 0, 0]} color="#6E665E" />
          {/* Stack of bills */}
          <Box size={[0.38, 0.28, 0.28]} pos={[-0.24, 0.18, 0.12]} color="#E8DFC8" />
          {/* Office briefcase */}
          <Box size={[0.48, 0.34, 0.16]} pos={[0.20, 0.21, -0.10]} color="#5C4030" />
          {/* Miniature house burden */}
          <Box size={[0.38, 0.32, 0.34]} pos={[0.0, 0.44, 0.04]} color="#B89678" />
          <Box size={[0.46, 0.12, 0.40]} pos={[0.0, 0.64, 0.04]} rot={[0, 0, 0.18]} color="#8C483A" />
        </group>
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 17: NIGHT BUS STOP (Bến xe buýt đêm — 2 người đàn ông xa lạ cùng thở dài)
// ---------------------------------------------------------------------------
export const nightBusStopLook: Look = {
  ...LING_POST,
  fog: "#182030", fogNear: 6, fogFar: 24,
  sun: { pos: [-1.5, 4.2, 3.2], color: "#F4DBA8", intensity: 1.35, shadow: 12 },
  hemi: { sky: "#3B4F72", ground: "#181E2B", intensity: 0.62 },
  ambient: 0.12, exposure: 1.05, focus: 3.5, aperture: 0.24,
  warm: "#FFE0A4", cool: "#28395C", vignette: 0.50,
};

export const NightBusStopSet: React.FC<{ time: number; sighP: number }> = ({ time, sighP }) => (
  <group>
    <Box size={[18, 0.2, 14]} pos={[0, -0.1, -1]} color="#353E4E" shadow={false} />
    <Box size={[18, 0.08, 4.4]} pos={[0, 0.04, -0.2]} color="#495262" shadow={false} />
    {/* Bus shelter roof + steel pillars + frosted back glass */}
    <Box size={[4.6, 0.12, 1.8]} pos={[0, 2.55, -0.8]} rot={[0.08, 0, 0]} color="#3A4454" />
    {[-2.1, 2.1].map((x) => <Cyl key={x} r={0.055} h={2.55} pos={[x, 1.28, -1.45]} color="#2F3744" />)}
    <mesh position={[-0.3, 1.35, -1.45]} layers={LAYER_FX}>
      <planeGeometry args={[2.9, 2.1]} /><meshBasicMaterial color="#7B93B2" transparent opacity={0.22} />
    </mesh>
    {/* Glowing yellow-white route map lightbox on right panel (LAYER_FX) */}
    <Box size={[1.15, 1.85, 0.18]} pos={[1.55, 1.35, -1.42]} color="#2A303C" />
    <mesh position={[1.55, 1.38, -1.31]} layers={LAYER_FX}>
      <planeGeometry args={[0.96, 1.56]} /><meshBasicMaterial color="#F7E4B6" />
    </mesh>
    <pointLight position={[1.45, 1.6, -0.7]} color="#FFE3A8" intensity={3.8} distance={7} decay={2} />

    {/* Wooden bus-stop bench */}
    <Box size={[3.1, 0.08, 0.52]} pos={[-0.25, 0.48, -0.92]} color="#7D5E46" />
    <Box size={[0.10, 0.48, 0.46]} pos={[-1.55, 0.24, -0.92]} color="#2C323B" />
    <Box size={[0.10, 0.48, 0.46]} pos={[1.05, 0.24, -0.92]} color="#2C323B" />

    {/* Red-white bus stop sign pole on far left */}
    <Cyl r={0.04} h={2.8} pos={[-2.9, 1.4, -0.5]} color="#424C5C" />
    <Box size={[0.42, 0.52, 0.06]} pos={[-2.9, 2.65, -0.5]} color="#C84E3E" />

    {/* Leather briefcase beside stranger's feet */}
    <Box size={[0.42, 0.30, 0.14]} pos={[0.88, 0.19, -0.42]} rot={[0, -0.2, 0]} color="#4C3628" />

    {/* Synchronized cold white breath puffs rising from BOTH men when they sigh! */}
    {sighP > 0.02 && sighP < 0.98 && [-1.05, 0.52].map((x, idx) => (
      <mesh key={idx} position={[x, 1.32 + sighP * 0.28, -0.38 + sighP * 0.25]} layers={LAYER_FX}>
        <sphereGeometry args={[0.06 + sighP * 0.09, 10, 8]} />
        <meshBasicMaterial color="#EAF2FA" transparent opacity={Math.sin(sighP * Math.PI) * 0.42} />
      </mesh>
    ))}

    {/* Drifting dry leaves across foreground */}
    {[0, 1, 2].map((i) => {
      const lx = -3.8 + ((time * 1.1 + i * 2.4) % 7.8);
      const ly = 0.25 + Math.abs(Math.sin(time * 2.2 + i)) * 0.35;
      return <Box key={i} size={[0.10, 0.02, 0.06]} pos={[lx, ly, 0.4 + i * 0.25]} rot={[0.4, time + i, 0.3]} color="#9E7448" shadow={false} />;
    })}
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 18: APARTMENT WINDOW LOOKING OUT AT 36+ GLOWING WINDOWS (Cửa sổ chung cư trăm ô sáng)
// ---------------------------------------------------------------------------
export const apartmentWindowLook: Look = {
  ...LING_POST,
  fog: "#121B2E", fogNear: 8, fogFar: 32,
  sun: { pos: [0, 3, -10], color: "#F6D496", intensity: 0.9, shadow: 10 },
  hemi: { sky: "#2B3F66", ground: "#121724", intensity: 0.55 },
  ambient: 0.09, exposure: 1.06, focus: 2.3, aperture: 0.26,
  warm: "#FFD082", cool: "#1B2A4A", vignette: 0.58,
};

export const ApartmentWindowSet: React.FC<{ time: number; u: number }> = ({ time, u }) => (
  <group>
    {/* Dark indoor bedroom floor + silhouette window wall framing the view */}
    <Box size={[8, 0.2, 6]} pos={[0, -0.1, 1.5]} color="#1D222E" shadow={false} />
    <Box size={[2.2, 4.4, 0.25]} pos={[-2.6, 2.1, -0.6]} color="#1F2634" />
    <Box size={[2.2, 4.4, 0.25]} pos={[2.6, 2.1, -0.6]} color="#1F2634" />
    <Box size={[3.4, 1.1, 0.25]} pos={[0, 0.45, -0.6]} color="#1F2634" />
    <Box size={[3.4, 1.2, 0.25]} pos={[0, 3.6, -0.6]} color="#1F2634" />
    {/* Wooden window sill + steaming mug */}
    <Box size={[3.2, 0.08, 0.45]} pos={[0, 1.02, -0.52]} color="#4B3B30" />
    <Cyl r={0.055} r2={0.055} h={0.12} pos={[0.85, 1.12, -0.48]} color="#DDD5C6" />
    {[0, 1].map((k) => {
      const p = (time * 0.45 + k * 0.5) % 1;
      return (
        <mesh key={k} position={[0.85 + Math.sin(p * 4) * 0.04, 1.22 + p * 0.42, -0.48]} layers={LAYER_FX}>
          <sphereGeometry args={[0.03 + p * 0.04, 8, 8]} />
          <meshBasicMaterial color="#F2EEE6" transparent opacity={(1 - p) * 0.35} />
        </mesh>
      );
    })}

    {/* Distant night sky backdrop + giant 3D apartment block with 36 glowing warm windows */}
    <mesh position={[0, 3.2, -14.5]} layers={LAYER_FX}>
      <planeGeometry args={[28, 16]} /><meshBasicMaterial color="#16223A" />
    </mesh>
    <Box size={[10.5, 11.5, 2.4]} pos={[0, 3.5, -10.5]} color="#212C42" shadow={false} />
    {Array.from({ length: 6 }).map((_, row) =>
      Array.from({ length: 6 }).map((__, col) => {
        const idx = row * 6 + col;
        const litBase = ((idx * 17 + 5) % 11) > 3;
        // Two windows softly switch off mid-shot
        const turnedOff = (idx === 14 && u > 0.45) || (idx === 22 && u > 0.72);
        const lit = litBase && !turnedOff;
        const wx = -3.8 + col * 1.52;
        const wy = -0.3 + row * 1.28;
        return (
          <mesh key={idx} position={[wx, wy, -9.24]} layers={LAYER_FX}>
            <planeGeometry args={[0.82, 0.62]} />
            <meshBasicMaterial color={lit ? (idx % 3 === 0 ? "#FFD788" : "#F2C472") : "#1B2438"} />
          </mesh>
        );
      })
    )}
    <pointLight position={[0, 2.2, -3.5]} color="#F6C87E" intensity={2.4} distance={9} decay={2} />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 19A: 24H CONVENIENCE STORE COUNTER (Cửa hàng tiện lợi 24h lúc 10h đêm)
// ---------------------------------------------------------------------------
export const convenienceLook: Look = {
  ...LING_POST,
  fog: "#D8E2EC", fogNear: 5, fogFar: 20,
  sun: { pos: [0, 4.5, 2.2], color: "#F6FAFF", intensity: 1.7, shadow: 10 },
  hemi: { sky: "#E8F0FA", ground: "#7C8694", intensity: 0.9 },
  ambient: 0.22, exposure: 1.08, focus: 2.5, aperture: 0.24,
  warm: "#F4F8FF", cool: "#5C7294", vignette: 0.36,
};

export const ConvenienceStore24hSet: React.FC = () => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#D4D9E0" shadow={false} />
    {/* Dark night window wall in front of counter */}
    <mesh position={[0, 2.1, -2.2]} layers={LAYER_FX}>
      <planeGeometry args={[9, 3.6]} /><meshBasicMaterial color="#182234" />
    </mesh>
    {/* Window dining counter + bento box + bar stool */}
    <Box size={[6.5, 0.08, 0.62]} pos={[0, 0.96, -1.6]} color="#E6DDD0" />
    <Box size={[0.32, 0.08, 0.24]} pos={[0.04, 1.04, -1.55]} color="#323842" />
    <Box size={[0.28, 0.04, 0.20]} pos={[0.04, 1.08, -1.55]} color="#E6C682" shadow={false} />
    <Cyl r={0.18} r2={0.18} h={0.05} pos={[0, 0.62, -0.85]} color="#B65B4A" />
    <Cyl r={0.03} h={0.62} pos={[0, 0.31, -0.85]} color="#424852" />
    {/* Colorful stocked snack shelves on side */}
    <Box size={[0.6, 2.2, 3.2]} pos={[-2.5, 1.1, -0.4]} color="#E4E7EC" />
    {Array.from({ length: 8 }).map((_, i) => (
      <Box key={i} size={[0.34, 0.22, 0.32]}
        pos={[-2.35, 0.72 + (i % 3) * 0.52, -1.4 + Math.floor(i / 3) * 0.72]}
        color={["#D85A4A", "#5A9E74", "#E6B64E", "#5C8CC8"][i % 4]} />
    ))}
    {/* Overhead bright 24h ceiling strip */}
    <Box size={[4.5, 0.06, 0.24]} pos={[0, 3.2, -0.8]} color="#FFFFFF" emissive="#F2FAFF" emissiveIntensity={1.8} shadow={false} />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 19B: MIDNIGHT LAUNDROMAT (Tiệm giặt ủi tự động — lồng máy quay đều)
// ---------------------------------------------------------------------------
export const laundromatLook: Look = {
  ...LING_POST,
  fog: "#243040", fogNear: 5, fogFar: 20,
  sun: { pos: [0, 4.2, 2.5], color: "#DCEEFF", intensity: 1.4, shadow: 10 },
  hemi: { sky: "#6E8CB0", ground: "#2A3442", intensity: 0.74 },
  ambient: 0.14, exposure: 1.06, focus: 2.5, aperture: 0.25,
  warm: "#D6EEFF", cool: "#2A3E5E", vignette: 0.46,
};

export const LaundromatNightSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#7D8896" shadow={false} />
    <Box size={[10, 4.5, 0.2]} pos={[0, 2.2, -2.2]} color="#9BA8B8" />
    {/* Row of 4 white front-loading washing machines with spinning blue drums */}
    {[-1.8, -0.6, 0.6, 1.8].map((x, idx) => (
      <group key={x} position={[x, 0, -1.55]}>
        <Box size={[1.05, 1.48, 0.92]} pos={[0, 0.74, 0]} color="#E6EAEF" />
        <Box size={[0.92, 0.18, 0.06]} pos={[0, 1.32, 0.46]} color="#C2CCD8" />
        {/* Round drum door + spinning laundry paddle */}
        <mesh position={[0, 0.72, 0.48]} layers={LAYER_FX}>
          <circleGeometry args={[0.36, 20]} /><meshBasicMaterial color="#384454" />
        </mesh>
        <mesh position={[0, 0.72, 0.49]} layers={LAYER_FX}>
          <circleGeometry args={[0.30, 20]} /><meshBasicMaterial color={idx === 1 ? "#8AC0E8" : "#6A86A6"} />
        </mesh>
        <group position={[0, 0.72, 0.50]} rotation={[0, 0, -time * (idx === 1 ? 5.2 : 3.4) + idx]}>
          <mesh position={[0.10, 0.06, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.10, 10]} /><meshBasicMaterial color="#E6F2FC" />
          </mesh>
          <mesh position={[-0.12, -0.05, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.08, 10]} /><meshBasicMaterial color="#C8DCF0" />
          </mesh>
        </group>
      </group>
    ))}
    <pointLight position={[-0.6, 0.8, -0.6]} color="#88C6F8" intensity={3.2} distance={5} decay={2} />
    {/* Waiting plastic chair */}
    <Box size={[0.48, 0.06, 0.46]} pos={[0.2, 0.46, 0.45]} color="#4D6E8C" />
    <Box size={[0.48, 0.42, 0.06]} pos={[0.2, 0.70, 0.68]} color="#4D6E8C" />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 19C: MOTION-SENSOR APARTMENT HALLWAY (Hành lang đèn cảm biến bật sáng)
// ---------------------------------------------------------------------------
export const sensorHallwayLook = (lit: boolean): Look => ({
  ...LING_POST,
  fog: lit ? "#3A3128" : "#0D111A", fogNear: 4, fogFar: 18,
  sun: { pos: [0, 3.4, 1.2], color: lit ? "#FFD694" : "#3E5278", intensity: lit ? 1.85 : 0.25, shadow: 8 },
  hemi: { sky: lit ? "#9E8464" : "#222E44", ground: "#181920", intensity: lit ? 0.72 : 0.32 },
  ambient: lit ? 0.16 : 0.06, exposure: lit ? 1.08 : 0.92, focus: 2.8, aperture: 0.22,
  warm: "#FFD082", cool: "#22304C", vignette: lit ? 0.46 : 0.68,
});

export const SensorHallwaySet: React.FC<{ lit: boolean }> = ({ lit }) => (
  <group>
    <Box size={[3.0, 0.2, 12]} pos={[0, -0.1, -2]} color="#4A4D56" shadow={false} />
    <Box size={[3.0, 0.2, 12]} pos={[0, 3.1, -2]} color="#525660" shadow={false} />
    <Box size={[0.25, 3.2, 12]} pos={[-1.45, 1.5, -2]} color="#686B74" />
    <Box size={[0.25, 3.2, 12]} pos={[1.45, 1.5, -2]} color="#686B74" />
    {/* Closed apartment door ahead */}
    <Box size={[2.8, 3.2, 0.25]} pos={[0, 1.5, -2.6]} color="#5C606A" />
    <Box size={[1.15, 2.25, 0.08]} pos={[0, 1.12, -2.42]} color="#5E4636" />
    <mesh position={[0.42, 1.08, -2.35]} layers={LAYER_FX}>
      <circleGeometry args={[0.045, 12]} /><meshBasicMaterial color="#D6B97A" />
    </mesh>
    {/* Motion-sensor ceiling dome light */}
    <mesh position={[0, 2.94, -0.6]} layers={LAYER_FX}>
      <sphereGeometry args={[0.16, 12, 10]} />
      <meshBasicMaterial color={lit ? "#FFF0C2" : "#323A4A"} />
    </mesh>
    <pointLight position={[0, 2.75, -0.5]} color="#FFCE82" intensity={lit ? 6.5 : 0.12} distance={8} decay={1.8} />
  </group>
);
