// ep20 Act 3 Sets (Rich Adult Production Design — v2.3)
// Shot 14: DoorLockSanctuarySet | Shot 16: MidnightKingdomRoomSet | Shot 17: AlarmShadowWallSet
// Shot 18: NightMacroFaceSet | Shot 19: EndlessNightStairsSet
import React from "react";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import {
  RoomTrim, StuffedBookshelf, WallPosterCluster, LushPottedPlant, DetailedCityWindow,
} from "../engine/ling/decor3d";
import { LING_BRIGHT } from "../shared/ep19Sets";

// ---------------------------------------------------------------------------
// SHOT 14: AUTHENTIC STUDIO ENTRYWAY ("GENKAN") AT 23:15 (Shoe rack, coat hooks, umbrella stand, chain lock!)
// ---------------------------------------------------------------------------
export const doorLockLook = (lampOn: number): Look => ({
  ...LING_BRIGHT,
  fog: lampOn > 0.5 ? "#5A4E48" : "#28344B", fogNear: 6, fogFar: 22,
  sun: { pos: [-2.4, 3.8, 3.0], color: lampOn > 0.5 ? "#FFE0A8" : "#8FAEE0", intensity: 1.2 + lampOn * 0.65, shadow: 10 },
  hemi: { sky: lampOn > 0.5 ? "#E4C8A4" : "#5670A0", ground: "#4A4452", intensity: 0.88 },
  ambient: 0.22 + lampOn * 0.06, exposure: 1.11 + lampOn * 0.04, focus: 3.1, aperture: 0.18,
  warm: "#FFD08C", cool: "#4C6AA6", vignette: 0.30,
});

export const DoorLockSanctuarySet: React.FC<{ lampOn: number }> = ({ lampOn }) => (
  <group>
    <Box size={[10, 0.2, 8]} pos={[0, -0.1, 0]} color="#9E8066" shadow={false} />
    <Box size={[10, 5.0, 0.24]} pos={[0, 2.4, -1.8]} color="#CFC2B4" />
    <RoomTrim w={10} d={8} h={5.0} backZ={-1.8} color="#685648" />

    {/* Detailed apartment security door: inset panels, peephole, chain lock, brass deadbolt, mail slot */}
    <Box size={[1.44, 2.50, 0.09]} pos={[0, 1.25, -1.70]} color="#523E2E" />
    <Box size={[1.28, 2.38, 0.10]} pos={[0, 1.19, -1.64]} color="#7D5E46" />
    <Box size={[0.92, 0.82, 0.03]} pos={[0, 1.72, -1.58]} color="#6E523C" />
    <Box size={[0.92, 0.78, 0.03]} pos={[0, 0.72, -1.58]} color="#6E523C" />
    <mesh position={[0, 1.65, -1.55]} layers={LAYER_FX}><circleGeometry args={[0.028, 10]} /><meshBasicMaterial color="#D6C698" /></mesh>
    <mesh position={[0.46, 1.15, -1.56]} layers={LAYER_FX}><circleGeometry args={[0.052, 12]} /><meshBasicMaterial color="#E6C67A" /></mesh>
    <Box size={[0.26, 0.07, 0.03]} pos={[0, 1.02, -1.57]} color="#B8A47C" />
    {/* Light switch + circuit breaker box on right wall beside door */}
    <Box size={[0.14, 0.20, 0.03]} pos={[0.98, 1.38, -1.66]} color="#EFECE6" />
    <Box size={[0.44, 0.34, 0.08]} pos={[1.15, 2.25, -1.66]} color="#DDD8CE" />

    {/* Woven entryway welcome mat */}
    <Box size={[1.25, 0.03, 0.72]} pos={[0, 0.015, -1.04]} color="#687A74" shadow={false} />

    {/* Wooden shoe rack holding 3 pairs of sneakers + ceramic umbrella stand on right */}
    <group position={[1.48, 0, -1.35]}>
      <Box size={[0.88, 0.05, 0.36]} pos={[0, 0.42, 0]} color="#7C5E44" />
      <Box size={[0.88, 0.05, 0.36]} pos={[0, 0.12, 0]} color="#7C5E44" />
      <Box size={[0.05, 0.46, 0.34]} pos={[-0.41, 0.23, 0]} color="#5E4632" />
      <Box size={[0.05, 0.46, 0.34]} pos={[0.41, 0.23, 0]} color="#5E4632" />
      {/* Pairs of shoes */}
      <Box size={[0.14, 0.09, 0.26]} pos={[-0.24, 0.49, 0.02]} color="#EAE6DC" />
      <Box size={[0.14, 0.09, 0.26]} pos={[-0.06, 0.49, 0.02]} color="#EAE6DC" />
      <Box size={[0.14, 0.09, 0.26]} pos={[0.18, 0.49, 0.02]} color="#485B74" />
      <Box size={[0.14, 0.09, 0.26]} pos={[-0.20, 0.19, 0.02]} color="#9E6248" />
    </group>
    {/* Ceramic umbrella stand + folded umbrella */}
    <Cyl r={0.12} r2={0.14} h={0.48} pos={[2.12, 0.24, -1.32]} color="#58748C" />
    <Cyl r={0.018} h={0.82} pos={[2.10, 0.48, -1.30]} rot={[0.08, 0, 0.12]} color="#28303E" />

    {/* Wall coat rack on left with hanging jacket & commuter backpack + warm floor lamp */}
    <Box size={[0.76, 0.10, 0.05]} pos={[-1.25, 1.72, -1.66]} color="#5E4632" />
    <Box size={[0.38, 0.68, 0.14]} pos={[-1.42, 1.32, -1.56]} color="#4C6482" />
    <Box size={[0.34, 0.44, 0.18]} pos={[-1.02, 1.44, -1.54]} color="#3A424E" />
    <Cyl r={0.028} h={1.88} pos={[-2.15, 0.94, -1.1]} color="#383432" />
    <Cyl r={0.28} r2={0.18} h={0.34} pos={[-2.15, 1.94, -1.1]} color="#F5E6C8" emissive="#FFCE80" emissiveIntensity={lampOn * 1.45} />
    <pointLight position={[-1.95, 1.85, -0.75]} color="#FFD088" intensity={1.0 + lampOn * 6.5} distance={8} decay={1.8} />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 16: SURREALIST 00:15 BEDROOM AMUSEMENT KINGDOM (Ferris Wheel + Carousel + Bokeh + Ramen + Bookshelf!)
// ---------------------------------------------------------------------------
export const midnightKingdomLook: Look = {
  ...LING_BRIGHT,
  fog: "#4B4468", fogNear: 8, fogFar: 32,
  sun: { pos: [-2.0, 4.8, 3.8], color: "#FFE2AE", intensity: 1.75, shadow: 12 },
  hemi: { sky: "#96A8DE", ground: "#7A6264", intensity: 0.95 },
  ambient: 0.25, exposure: 1.15, focus: 3.6, aperture: 0.20,
  warm: "#FFCC80", cool: "#5C78BE", vignette: 0.26,
};

export const MidnightKingdomRoomSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    <Box size={[14, 0.2, 12]} pos={[0, -0.1, 0]} color="#7D6B68" shadow={false} />
    {/* Deep starry indigo dreamscape wall behind bed */}
    <Box size={[14, 6.0, 0.24]} pos={[0, 2.8, -2.9]} color="#4A5B86" />
    {/* Subtle twinkling night stars & warm floating paper lanterns (LAYER_FX) */}
    {[[-3.4, 3.6], [-2.2, 4.1], [2.4, 3.8], [3.6, 3.4], [1.4, 4.3], [-1.2, 4.2]].map(([sx, sy], i) => (
      <mesh key={i} position={[sx, sy, -2.68]} layers={LAYER_FX}>
        <circleGeometry args={[0.04, 8]} /><meshBasicMaterial color="#FFF6D4" transparent opacity={0.75} />
      </mesh>
    ))}
    {[[-2.4, 2.9], [2.5, 2.75]].map(([lx, ly], i) => (
      <group key={i} position={[lx, ly + Math.sin(time * 1.8 + i) * 0.08, -1.8]}>
        <mesh><sphereGeometry args={[0.20, 12, 10]} /><meshStandardMaterial color="#F29648" emissive="#FF963C" emissiveIntensity={1.5} /></mesh>
      </group>
    ))}

    {/* Glowing rotating miniature Ferris Wheel right behind the bed */}
    <group position={[0.10, 2.42, -2.1]}>
      <Cyl r={0.04} h={1.85} pos={[-0.48, -1.0, -0.15]} rot={[0, 0, -0.26]} color="#3A3846" />
      <Cyl r={0.04} h={1.85} pos={[0.48, -1.0, -0.15]} rot={[0, 0, 0.26]} color="#3A3846" />
      <group rotation={[0, 0, time * 0.42]}>
        <mesh>
          <torusGeometry args={[1.22, 0.036, 10, 32]} />
          <meshStandardMaterial color="#FFE29E" emissive="#FFC468" emissiveIntensity={1.45} />
        </mesh>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <group key={i}>
              <Cyl r={0.012} h={2.44} pos={[0, 0, 0]} rot={[0, 0, a]} color="#D6BA8A" />
              <mesh position={[Math.cos(a) * 1.22, Math.sin(a) * 1.22, 0.05]} layers={LAYER_FX}>
                <circleGeometry args={[0.13, 12]} />
                <meshBasicMaterial color={["#FF9E7A", "#FFE48A", "#92D2E8", "#F4A4B8"][i % 4]} />
              </mesh>
            </group>
          );
        })}
      </group>
      <pointLight position={[0, 0, 0.6]} color="#FFCE7E" intensity={6.8} distance={9} decay={1.7} />
    </group>

    {/* Mini glowing carousel pavilion peeking on left background */}
    <group position={[-2.35, 0, -2.15]} scale={[0.52, 0.52, 0.52]}>
      <Cyl r={0.45} r2={0.45} h={2.2} pos={[0, 1.1, 0]} color="#FFF2D6" emissive="#FFCE82" emissiveIntensity={1.2} />
      <Cyl r={2.2} r2={2.0} h={0.40} pos={[0, 2.3, 0]} color="#B86B46" />
      <Cyl r={2.1} r2={2.1} h={0.08} pos={[0, 2.1, 0]} color="#FFE2A4" emissive="#FFC46C" emissiveIntensity={1.4} />
    </group>

    {/* Double-layered warm bokeh fairy-light garlands across upper room (LAYER_FX) */}
    {Array.from({ length: 16 }).map((_, i) => {
      const fx = -3.8 + i * 0.51;
      const fy = 3.35 - Math.sin((i / 15) * Math.PI) * 0.55;
      return (
        <mesh key={i} position={[fx, fy, -1.6]} layers={LAYER_FX}>
          <circleGeometry args={[0.075, 10]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#FFF4C6" : "#FFD08A"} transparent opacity={0.92} />
        </mesh>
      );
    })}

    {/* Foreground framing stuffed bookshelf on right + lush plant on left */}
    <StuffedBookshelf pos={[2.65, 0, -1.45]} rotY={-0.25} w={1.10} h={2.0} />
    <LushPottedPlant pos={[-2.65, 0, -0.85]} scale={0.95} time={time} />

    {/* Cozy layered bed piled with pillows, steaming ramen cup + chopsticks, soda can, comic book, headphones */}
    <Box size={[2.8, 0.44, 1.62]} pos={[0, 0.22, -0.35]} color="#6E5A4C" />
    <Box size={[2.65, 0.24, 1.50]} pos={[0, 0.52, -0.35]} color="#5C7498" />
    <Box size={[0.82, 0.26, 1.54]} pos={[0.92, 0.53, -0.35]} color="#C89B6E" />
    <Box size={[0.72, 0.22, 0.48]} pos={[-0.78, 0.66, -0.82]} rot={[0.18, 0, 0]} color="#F4EFE6" />
    <Box size={[0.72, 0.22, 0.48]} pos={[0.78, 0.66, -0.82]} rot={[0.18, 0, 0]} color="#DCE4F0" />

    {/* Bedside wooden tray: steaming red ramen cup + chopsticks + cold blue soda can */}
    <Box size={[0.78, 0.04, 0.52]} pos={[-0.86, 0.66, -0.10]} color="#B68B62" />
    <Cyl r={0.11} r2={0.13} h={0.15} pos={[-0.94, 0.75, -0.10]} color="#D85B46" />
    <Cyl r={0.008} h={0.28} pos={[-0.88, 0.85, -0.06]} rot={[0.2, 0, -0.45]} color="#EAD6AE" />
    <Cyl r={0.042} r2={0.042} h={0.14} pos={[-0.62, 0.74, -0.14]} color="#78B4DC" />
    {[0, 1, 2].map((k) => {
      const p = (time * 0.5 + k * 0.33) % 1;
      return (
        <mesh key={k} position={[-0.94 + Math.sin(p * 4) * 0.04, 0.88 + p * 0.52, -0.10]} layers={LAYER_FX}>
          <sphereGeometry args={[0.04 + p * 0.045, 8, 8]} />
          <meshBasicMaterial color="#FFF8EC" transparent opacity={(1 - p) * 0.38} />
        </mesh>
      );
    })}
    {/* Open illustrated comic book + wireless headphones */}
    <Box size={[0.42, 0.03, 0.30]} pos={[0.88, 0.66, -0.08]} rot={[0, -0.25, 0]} color="#F5EFE2" />
    <Box size={[0.18, 0.032, 0.26]} pos={[0.78, 0.67, -0.08]} rot={[0, -0.25, 0]} color="#E6C88C" shadow={false} />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 17: GIANT TREMBLING ALARM CLOCK SHADOW ON DETAILED PLASTER WALL
// ---------------------------------------------------------------------------
export const alarmShadowLook: Look = {
  ...LING_BRIGHT,
  fog: "#3A312C", fogNear: 8, fogFar: 28,
  sun: { pos: [0.4, 1.5, 5.2], color: "#FFE2B6", intensity: 0.78, shadow: 10 },
  hemi: { sky: "#D8BA94", ground: "#4C3E38", intensity: 0.74 },
  ambient: 0.18, exposure: 1.10, focus: 3.1, aperture: 0.20,
  warm: "#FFCC8C", cool: "#5A5268", vignette: 0.38,
};

export const AlarmShadowWallSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const shake = Math.sin(time * 28) * 0.035;
  const handAng = -0.55 - u * 0.55;
  return (
    <group>
      <Box size={[14, 0.2, 10]} pos={[0, -0.1, 0]} color="#6E5848" shadow={false} />
      <Box size={[14, 7, 0.24]} pos={[0, 3.4, -2.2]} color="#DEC4A4" />
      <RoomTrim w={14} d={10} h={7} backZ={-2.2} color="#6E5442" />
      {/* Door frame trim on far left + wooden dresser on right + framed picture */}
      <Box size={[0.12, 4.6, 0.12]} pos={[-3.2, 2.2, -2.04]} color="#4A382C" />
      <Box size={[1.25, 0.88, 0.55]} pos={[2.35, 0.44, -1.78]} color="#7D5E46" />
      <Cyl r={0.10} r2={0.14} h={0.26} pos={[2.45, 1.02, -1.75]} color="#C87A54" />
      <spotLight position={[1.4, 1.2, 3.8]} target-position={[-0.2, 1.5, -2.2]} angle={0.95} penumbra={0.6} intensity={40} distance={14} decay={1.6} color="#FFDBA8" castShadow />

      {/* Giant trembling twin-bell alarm clock shadow looming on wall (LAYER_FX) */}
      <group position={[-0.72, 1.72, -2.02]} rotation={[0, 0, shake]}>
        {[{ s: 1.06, op: 0.22 }, { s: 1.0, op: 0.54 }].map((l, idx) => (
          <group key={idx} scale={[l.s, l.s, 1]} position={[0, 0, idx * 0.008]}>
            <mesh layers={LAYER_FX}><circleGeometry args={[1.18, 32]} /><meshBasicMaterial color="#1B1614" transparent opacity={l.op} /></mesh>
            <mesh position={[-0.86, 1.02, 0]} rotation={[0, 0, 0.45]} layers={LAYER_FX}>
              <circleGeometry args={[0.38, 20]} /><meshBasicMaterial color="#1B1614" transparent opacity={l.op} />
            </mesh>
            <mesh position={[0.86, 1.02, 0]} rotation={[0, 0, -0.45]} layers={LAYER_FX}>
              <circleGeometry args={[0.38, 20]} /><meshBasicMaterial color="#1B1614" transparent opacity={l.op} />
            </mesh>
            <mesh position={[-0.65, -1.12, 0]} rotation={[0, 0, -0.4]} layers={LAYER_FX}>
              <planeGeometry args={[0.16, 0.42]} /><meshBasicMaterial color="#1B1614" transparent opacity={l.op} />
            </mesh>
            <mesh position={[0.65, -1.12, 0]} rotation={[0, 0, 0.4]} layers={LAYER_FX}>
              <planeGeometry args={[0.16, 0.42]} /><meshBasicMaterial color="#1B1614" transparent opacity={l.op} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.34, 0.02]} layers={LAYER_FX}><planeGeometry args={[0.055, 0.72]} /><meshBasicMaterial color="#DEC4A4" transparent opacity={0.78} /></mesh>
        <group rotation={[0, 0, handAng]} position={[0, 0, 0.022]}>
          <mesh position={[0, 0.26, 0]} layers={LAYER_FX}><planeGeometry args={[0.075, 0.56]} /><meshBasicMaterial color="#DEC4A4" transparent opacity={0.78} /></mesh>
        </group>
      </group>
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 18: 02:30 MACRO FACE CLOSE-UP (Detailed Cobalt Bedroom Window & Curtain Depth Behind)
// ---------------------------------------------------------------------------
export const nightMacroLook: Look = {
  ...LING_BRIGHT,
  fog: "#243048", fogNear: 5, fogFar: 18,
  sun: { pos: [0.3, -1.2, 2.8], color: "#C6E0FF", intensity: 1.55, shadow: 6 },
  hemi: { sky: "#5C7AB0", ground: "#384B6E", intensity: 0.80 },
  ambient: 0.18, exposure: 1.09, focus: 1.38, aperture: 0.26,
  warm: "#D4E8FF", cool: "#3B5284", vignette: 0.40,
};

export const NightMacroFaceSet: React.FC = () => (
  <group>
    <Box size={[10, 5, 0.24]} pos={[0, 2.2, -1.75]} color="#485B7E" />
    <DetailedCityWindow pos={[-0.75, 1.85, -1.58]} w={2.0} h={1.85} skyColor="#5A7EBD" curtainColor="#3E4B68" isNight />
    <StuffedBookshelf pos={[1.35, 0.2, -1.45]} w={1.0} h={1.9} />
    <pointLight position={[0, 0.85, 0.75]} color="#C2DEFF" intensity={2.7} distance={3.4} decay={2} />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 19: URBAN CANYON DESCENDING NIGHT STAIRCASE (4.mp4 @117s & @217s — Apartments, AC Units, Wires!)
// ---------------------------------------------------------------------------
export const endlessStairsLook: Look = {
  ...LING_BRIGHT,
  fog: "#24324B", fogNear: 7, fogFar: 28,
  sun: { pos: [2.5, 5.5, 3.0], color: "#B8D0F4", intensity: 1.38, shadow: 14 },
  hemi: { sky: "#5E7BB0", ground: "#222A3C", intensity: 0.80 },
  ambient: 0.20, exposure: 1.10, focus: 4.6, aperture: 0.18,
  warm: "#FFD690", cool: "#2C426C", vignette: 0.32,
};

export const EndlessNightStairsSet: React.FC = () => (
  <group>
    <Box size={[24, 0.2, 24]} pos={[0, -3.4, -2]} color="#2A364C" shadow={false} />
    {/* 14 crisp diagonal staircase steps + iron handrail posts */}
    {Array.from({ length: 14 }).map((_, i) => {
      const sx = 3.2 - i * 0.48;
      const sy = 2.1 - i * 0.28;
      const sz = -2.5 + i * 0.36;
      return (
        <group key={i}>
          <Box size={[1.85, 0.28, 0.56]} pos={[sx, sy, sz]} rot={[0, 0.42, 0]} color={i % 2 === 0 ? "#4F6280" : "#455672"} />
          {i % 2 === 0 ? (
            <Cyl r={0.022} h={0.92} pos={[sx + 0.78, sy + 0.58, sz + 0.34]} color="#262E3C" />
          ) : null}
        </group>
      );
    })}

    {/* Towering apartment buildings flanking the night staircase canyon (4.mp4 @217s!) */}
    <group position={[3.8, 0.5, -5.8]}>
      <Box size={[4.5, 9.0, 3.2]} pos={[0, 2.5, 0]} color="#364662" />
      {[0.2, 1.8, 3.4, 5.0].map((wy, row) => (
        <group key={row}>
          <mesh position={[-1.0, wy, 1.64]} layers={LAYER_FX}><planeGeometry args={[0.85, 0.65]} /><meshBasicMaterial color={row === 1 ? "#FFD786" : "#4E6488"} /></mesh>
          <mesh position={[0.8, wy, 1.64]} layers={LAYER_FX}><planeGeometry args={[0.85, 0.65]} /><meshBasicMaterial color={row === 2 ? "#F4C470" : "#4A5F82"} /></mesh>
        </group>
      ))}
      <Box size={[0.55, 0.42, 0.38]} pos={[-1.8, 2.6, 1.75]} color="#C8C4BC" />
    </group>
    <group position={[-4.2, -1.2, -4.6]}>
      <Box size={[4.2, 8.5, 3.2]} pos={[0, 2.2, 0]} color="#32415C" />
      {/* Glowing 24h shuttered storefront down in the canyon (4.mp4 @217s detail!) */}
      <mesh position={[0.4, -0.8, 1.64]} layers={LAYER_FX}><planeGeometry args={[1.6, 1.2]} /><meshBasicMaterial color="#FFF0CC" /></mesh>
      <pointLight position={[0.4, -0.6, 2.4]} color="#FFCE82" intensity={4.5} distance={7} decay={2} />
    </group>

    {/* Overhead utility wires + streetlamp casting warm pool at top of stairs */}
    {[-1.5, -3.5, -5.2].map((z, i) => (
      <Cyl key={z} r={0.014} h={9.5} pos={[0, 4.2 + i * 0.4, z]} rot={[0, 0, Math.PI / 2 + 0.08]} color="#1C222E" />
    ))}
    <Cyl r={0.05} h={3.8} pos={[2.6, 3.8, -2.8]} color="#252C38" />
    <mesh position={[2.6, 5.7, -2.8]} layers={LAYER_FX}><sphereGeometry args={[0.16, 10, 10]} /><meshBasicMaterial color="#FFEAB8" /></mesh>
    <pointLight position={[2.5, 5.2, -2.4]} color="#FFD692" intensity={5.8} distance={11} decay={1.6} />
  </group>
);
