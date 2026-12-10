// ep20 Act 2 Sets (Rich Adult Production Design — v2.3)
// Shot 8: PuppetOfficeSet | Shot 9: CoffeeHallwaySet | Shot 10: SunsetDeskCardSet
// Shot 11: SunsetTrainCarSet | Shot 12: SupermarketAisleSet | Shot 13: GiantClockPieSet
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look } from "../engine/Stage";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES } from "../engine/ling/faceRig";
import { POSES } from "../engine/ling/poseRig";
import {
  RoomTrim, WallPosterCluster, DeskClutterPack, LushPottedPlant, StuffedBookshelf,
} from "../engine/ling/decor3d";
import { LING_BRIGHT } from "../shared/ep19Sets";

// ---------------------------------------------------------------------------
// SHOT 8: DENSE CORPORATE PUPPET-STRING OFFICE (Multi-row desks, glass meeting room, crossbar!)
// ---------------------------------------------------------------------------
export const puppetOfficeLook: Look = {
  ...LING_BRIGHT,
  fog: "#D4DAE2", fogNear: 7, fogFar: 28,
  sun: { pos: [2, 6, 4], color: "#FAF8F4", intensity: 1.82, shadow: 14 },
  hemi: { sky: "#E8EEF6", ground: "#8C94A2", intensity: 0.96 },
  ambient: 0.28, exposure: 1.12, focus: 3.0, aperture: 0.20,
  warm: "#FFF2DA", cool: "#76849C", vignette: 0.24,
};

export const PuppetOfficeSet: React.FC<{ time: number; u: number }> = ({ time, u }) => {
  const dropCount = u < 0.25 ? 2 : u < 0.50 ? 3 : u < 0.75 ? 4 : 5;
  const tugX = Math.sin(time * 4.5) * 0.14;
  return (
    <group>
      <Box size={[18, 0.2, 16]} pos={[0, -0.1, -2]} color="#B6BDC6" shadow={false} />
      <Box size={[18, 5.4, 0.24]} pos={[0, 2.6, -5.2]} color="#DCE1E8" />
      <RoomTrim w={18} d={16} h={5.4} backZ={-5.2} color="#8A929E" />

      {/* Ceiling acoustic grid + recessed fluorescent light troffers */}
      {[-3.2, 0, 3.2].map((x) => (
        <group key={x}>
          <Box size={[1.4, 0.06, 0.35]} pos={[x, 4.35, -1.2]} color="#FFFFFF" emissive="#F4FAFF" emissiveIntensity={1.6} shadow={false} />
          <Box size={[1.4, 0.06, 0.35]} pos={[x, 4.35, -3.6]} color="#FFFFFF" emissive="#F4FAFF" emissiveIntensity={1.5} shadow={false} />
        </group>
      ))}

      {/* Back glass conference room with whiteboard & bar charts (LAYER_FX) */}
      <group position={[2.8, 0, -4.95]}>
        <Box size={[4.2, 2.8, 0.12]} pos={[0, 1.4, 0]} color="#8C97A6" />
        <mesh position={[0, 1.55, 0.08]} layers={LAYER_FX}><planeGeometry args={[3.8, 1.9]} /><meshBasicMaterial color="#EEF3F8" /></mesh>
        {/* Chart bars on whiteboard */}
        {[-1.1, -0.7, -0.3, 0.1, 0.5].map((bx, i) => (
          <mesh key={i} position={[bx, 1.25 + i * 0.10, 0.09]} layers={LAYER_FX}>
            <planeGeometry args={[0.22, 0.35 + i * 0.22]} /><meshBasicMaterial color={i === 4 ? "#D95A48" : "#5C8CC8"} />
          </mesh>
        ))}
      </group>
      {/* Tall grey metal filing cabinets & water cooler along left back wall */}
      <Box size={[0.85, 2.05, 0.65]} pos={[-4.2, 1.02, -4.4]} color="#7D8694" />
      <Box size={[0.85, 2.05, 0.65]} pos={[-3.25, 1.02, -4.4]} color="#88919E" />
      <LushPottedPlant pos={[-5.1, 0, -4.2]} scale={1.1} time={time} />

      {/* Second row of cubicles in mid-background with matte grey coworkers & monitors */}
      {[-2.4, 0.2, 2.8].map((x, i) => (
        <group key={x} position={[x, 0, -2.9]}>
          <Box size={[2.2, 0.08, 0.95]} pos={[0, 0.80, 0]} color="#C8B69F" />
          <Box size={[2.3, 1.25, 0.08]} pos={[0, 0.62, -0.52]} color="#949FAC" />
          <Box size={[0.72, 0.44, 0.05]} pos={[0.1, 1.15, -0.25]} color="#2A303A" />
          <mesh position={[0.1, 1.15, -0.22]} layers={LAYER_FX}><planeGeometry args={[0.65, 0.38]} /><meshBasicMaterial color="#CFE2F8" /></mesh>
          <OrganicStickman3D pos={[-0.1, 0.06, 0.25]} rotY={Math.PI} isBlank pose={POSES.sitStudyDesk} time={time + i * 0.4} headColor="#9FA5AE" scale={0.94} />
        </group>
      ))}

      {/* Hero foreground workstation with dual monitors, corkboard, clutter & dropping task stacks */}
      <Box size={[4.4, 1.28, 0.10]} pos={[0, 0.64, -1.25]} color="#95A0AE" />
      <Box size={[3.0, 0.08, 1.20]} pos={[0, 0.80, -0.56]} color="#C8B49B" />
      <Box size={[0.08, 0.80, 1.05]} pos={[-1.4, 0.40, -0.56]} color="#6E747E" />
      <Box size={[0.08, 0.80, 1.05]} pos={[1.4, 0.40, -0.56]} color="#6E747E" />
      {/* Dual glowing monitors */}
      <Box size={[0.88, 0.54, 0.06]} pos={[0.25, 1.22, -0.92]} color="#262C36" />
      <mesh position={[0.25, 1.22, -0.88]} layers={LAYER_FX}><planeGeometry args={[0.80, 0.46]} /><meshBasicMaterial color="#DCEBFF" /></mesh>
      <Box size={[0.72, 0.46, 0.06]} pos={[1.06, 1.18, -0.82]} rot={[0, -0.35, 0]} color="#262C36" />
      <mesh position={[1.04, 1.18, -0.78]} rotation={[0, -0.35, 0]} layers={LAYER_FX}><planeGeometry args={[0.64, 0.38]} /><meshBasicMaterial color="#FFE6C2" /></mesh>
      <DeskClutterPack pos={[0.15, 0.84, -0.46]} time={time} />
      <WallPosterCluster pos={[-1.65, 1.55, -1.18]} />

      {/* Giant frantically spinning office clock */}
      <group position={[-1.55, 2.75, -2.24]}>
        <mesh position={[0, 0, -0.005]} layers={LAYER_FX}><circleGeometry args={[0.56, 24]} /><meshBasicMaterial color="#242220" /></mesh>
        <mesh layers={LAYER_FX}><circleGeometry args={[0.52, 24]} /><meshBasicMaterial color="#F8F6F0" /></mesh>
        <group rotation={[0, 0, -time * 7.5]} position={[0, 0, 0.01]}>
          <mesh position={[0, 0.19, 0]} layers={LAYER_FX}><planeGeometry args={[0.032, 0.38]} /><meshBasicMaterial color="#1E1C1A" /></mesh>
        </group>
        <group rotation={[0, 0, -time * 1.4]} position={[0, 0, 0.012]}>
          <mesh position={[0, 0.13, 0]} layers={LAYER_FX}><planeGeometry args={[0.044, 0.26]} /><meshBasicMaterial color="#D24A38" /></mesh>
        </group>
      </group>

      {/* Overhead wooden Puppet Crossbar Controller + 3 taut strings pulling A's head & wrists! */}
      <group position={[-0.22 + tugX, 2.55, -0.18]} rotation={[0, 0, tugX * 0.8]}>
        <Box size={[0.85, 0.06, 0.08]} pos={[0, 0, 0]} color="#5C4432" />
        <Box size={[0.08, 0.06, 0.55]} pos={[0, 0, 0]} color="#5C4432" />
      </group>
      <Cyl r={0.006} h={1.8} pos={[-0.22 + tugX * 0.5, 1.95, -0.18]} color="#1A1816" />
      <Cyl r={0.005} h={1.9} pos={[-0.48 + tugX * 0.6, 1.72, -0.12]} color="#1A1816" />
      <Cyl r={0.005} h={1.9} pos={[0.04 + tugX * 0.6, 1.72, -0.12]} color="#1A1816" />

      {/* Towering urgent task folders dropping onto A's desk */}
      {Array.from({ length: dropCount }).map((_, i) => (
        <Box key={i} size={[0.42, 0.13, 0.30]} pos={[-0.92, 0.90 + i * 0.135, -0.52]} rot={[0, (i - 2) * 0.14, 0]}
          color={["#D95A48", "#E6A844", "#5B8EC8", "#C86A7E", "#E28246"][i % 5]} />
      ))}
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 9: CORPORATE PANTRY & SUNLIT HALLWAY (Espresso bar, fridge, cabinets, coworkers!)
// ---------------------------------------------------------------------------
export const coffeeHallwayLook: Look = {
  ...LING_BRIGHT,
  fog: "#E8E2D8", fogNear: 7, fogFar: 26,
  sun: { pos: [3.5, 5.2, 3.5], color: "#FFF4E0", intensity: 1.85, shadow: 12 },
  hemi: { sky: "#F2EEE6", ground: "#9A9288", intensity: 0.96 },
  ambient: 0.26, exposure: 1.13, focus: 3.4, aperture: 0.20,
  warm: "#FFE4BA", cool: "#7C889C", vignette: 0.24,
};

export const CoffeeHallwaySet: React.FC<{ time?: number }> = ({ time = 0 }) => (
  <group>
    <Box size={[16, 0.2, 12]} pos={[0, -0.1, 0]} color="#CFC6B8" shadow={false} />
    <Box size={[16, 4.8, 0.24]} pos={[0, 2.3, -2.2]} color="#EAE4DA" />
    <RoomTrim w={16} d={12} h={4.8} backZ={-2.2} color="#8A7C6E" />

    {/* Tall sunlit hallway window + warm floor sun patch + frosted glass office door */}
    <mesh position={[3.0, 2.15, -2.04]} layers={LAYER_FX}><planeGeometry args={[2.6, 2.3]} /><meshBasicMaterial color="#FFF7DF" /></mesh>
    <Box size={[2.7, 0.08, 0.10]} pos={[3.0, 1.0, -2.02]} color="#8C867E" />
    <Box size={[0.08, 2.35, 0.10]} pos={[3.0, 2.15, -2.02]} color="#8C867E" />
    <mesh position={[2.4, 0.015, 0.25]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[2.9, 2.2]} /><meshBasicMaterial color="#FFF4D0" transparent opacity={0.34} />
    </mesh>

    {/* Full corporate coffee pantry: tiled backsplash, upper cabinets, espresso machine, microwave, cups, fridge */}
    <mesh position={[-2.1, 1.45, -2.06]} layers={LAYER_FX}><planeGeometry args={[2.8, 1.1]} /><meshBasicMaterial color="#D6CEC2" /></mesh>
    <Box size={[2.6, 0.92, 0.76]} pos={[-2.1, 0.46, -1.68]} color="#8C6E54" />
    <Box size={[2.65, 0.06, 0.80]} pos={[-2.1, 0.94, -1.68]} color="#F2EDE4" />
    {/* Upper pantry wall cabinets */}
    <Box size={[2.5, 0.82, 0.45]} pos={[-2.1, 2.48, -1.85]} color="#D8CFC2" />
    {/* Dual-group espresso machine + microwave + stacked paper cups */}
    <Box size={[0.62, 0.56, 0.44]} pos={[-2.75, 1.24, -1.68]} color="#343A42" />
    <Box size={[0.56, 0.36, 0.38]} pos={[-1.45, 1.15, -1.72]} color="#E6E8EC" />
    <mesh position={[-1.52, 1.15, -1.52]} layers={LAYER_FX}><planeGeometry args={[0.32, 0.22]} /><meshBasicMaterial color="#252A32" /></mesh>
    <Cyl r={0.04} r2={0.048} h={0.22} pos={[-2.15, 1.08, -1.55]} color="#F6F4EE" />
    <Cyl r={0.04} r2={0.048} h={0.18} pos={[-2.02, 1.06, -1.58]} color="#F6F4EE" />

    {/* Tall silver office fridge with colorful magnets + water dispenser + noticeboard */}
    <Box size={[0.88, 2.15, 0.78]} pos={[-3.95, 1.08, -1.65]} color="#BCC4CE" />
    <Box size={[0.04, 0.48, 0.06]} pos={[-3.62, 1.48, -1.24]} color="#5C6470" />
    <WallPosterCluster pos={[0.25, 1.95, -2.02]} />
    <LushPottedPlant pos={[-0.65, 0, -1.72]} scale={1.1} time={time} />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 10: RICH 18:15 LATE-AFTERNOON OFFICE (Blinds, dual monitors, bookshelves, clutter)
// ---------------------------------------------------------------------------
export const sunsetDeskLook: Look = {
  ...LING_BRIGHT,
  fog: "#DFB892", fogNear: 7, fogFar: 26,
  sun: { pos: [-4.5, 3.2, -3.5], color: "#FFCA86", intensity: 2.05, shadow: 12 },
  hemi: { sky: "#F2CCA8", ground: "#6E6070", intensity: 0.92 },
  ambient: 0.22, exposure: 1.12, focus: 2.75, aperture: 0.20,
  warm: "#FFB86C", cool: "#5E6884", vignette: 0.28,
};

export const SunsetDeskCardSet: React.FC = () => (
  <group>
    <Box size={[14, 0.2, 12]} pos={[0, -0.1, 0]} color="#9E826E" shadow={false} />
    <Box size={[14, 5.0, 0.24]} pos={[0, 2.4, -2.2]} color="#D6B698" />
    <RoomTrim w={14} d={12} h={5.0} backZ={-2.2} color="#7A5C46" />
    {/* Tall sunset window with horizontal venetian blind slats */}
    <mesh position={[-1.6, 2.2, -2.04]} layers={LAYER_FX}><planeGeometry args={[3.2, 2.25]} /><meshBasicMaterial color="#FFE2A8" /></mesh>
    {Array.from({ length: 9 }).map((_, i) => (
      <Box key={i} size={[3.24, 0.04, 0.06]} pos={[-1.6, 1.2 + i * 0.24, -2.0]} color="#8C684C" shadow={false} />
    ))}
    {/* Detailed office desk, powered-down monitor, lamp, notebooks, drawers, plant, bookshelf */}
    <Box size={[2.55, 0.08, 1.10]} pos={[-0.95, 0.80, -0.65]} color="#8C684B" />
    <Box size={[0.56, 0.76, 0.92]} pos={[-1.88, 0.38, -0.65]} color="#6E523C" />
    <Box size={[0.84, 0.52, 0.06]} pos={[-0.42, 1.18, -0.96]} color="#242832" />
    <DeskClutterPack pos={[-1.05, 0.84, -0.58]} />
    <StuffedBookshelf pos={[-3.35, 0, -1.78]} w={1.10} h={2.05} />
    <LushPottedPlant pos={[0.62, 0, -1.65]} scale={0.95} />
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 11: AUTHENTIC SUNSET COMMUTER TRAIN CAR (Luggage racks, LCD map, double doors, scrolling city!)
// ---------------------------------------------------------------------------
export const sunsetTrainLook: Look = {
  ...LING_BRIGHT,
  fog: "#E8BC90", fogNear: 8, fogFar: 32,
  sun: { pos: [-2.5, 3.2, -6.5], color: "#FFC884", intensity: 2.05, shadow: 14 },
  hemi: { sky: "#F2CCA4", ground: "#686274", intensity: 0.94 },
  ambient: 0.24, exposure: 1.13, focus: 3.1, aperture: 0.20,
  warm: "#FFBA70", cool: "#586686", vignette: 0.28,
};

export const SunsetTrainCarSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Ribbed rubber train floor + curved ceiling + glowing ceiling light strips */}
    <Box size={[16, 0.2, 4.4]} pos={[0, -0.1, 0]} color="#94908C" shadow={false} />
    <mesh position={[0, 0.012, 0.45]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[16, 0.14]} /><meshBasicMaterial color="#DFC452" transparent opacity={0.7} />
    </mesh>
    <Box size={[16, 0.2, 4.4]} pos={[0, 3.05, 0]} color="#E2DCD2" shadow={false} />
    {[-3.5, 0, 3.5].map((x) => (
      <Box key={x} size={[2.2, 0.05, 0.26]} pos={[x, 2.92, -0.3]} color="#FFFFFF" emissive="#FFF5E0" emissiveIntensity={1.3} shadow={false} />
    ))}

    {/* Lower train interior wall + window pillars + metallic sliding double doors + LCD route display */}
    <Box size={[16, 1.02, 0.16]} pos={[0, 0.51, -1.65]} color="#CFC6BA" />
    {[-4.6, -1.8, 1.8, 4.6].map((x) => <Box key={x} size={[0.26, 2.0, 0.18]} pos={[x, 2.0, -1.65]} color="#C8BEB2" />)}
    {/* Center sliding double door frame + glowing route LCD above door (LAYER_FX) */}
    <Box size={[1.65, 0.34, 0.08]} pos={[0, 2.66, -1.54]} color="#2E3440" />
    <mesh position={[0, 2.66, -1.49]} layers={LAYER_FX}><planeGeometry args={[1.46, 0.20]} /><meshBasicMaterial color="#CFE4FA" /></mesh>
    <mesh position={[-0.45, 2.66, -1.48]} layers={LAYER_FX}><circleGeometry args={[0.04, 10]} /><meshBasicMaterial color="#D85242" /></mesh>
    <mesh position={[0.0, 2.66, -1.48]} layers={LAYER_FX}><circleGeometry args={[0.04, 10]} /><meshBasicMaterial color="#5BA46E" /></mesh>
    <mesh position={[0.45, 2.66, -1.48]} layers={LAYER_FX}><circleGeometry args={[0.04, 10]} /><meshBasicMaterial color="#5BA46E" /></mesh>

    {/* Overhead stainless luggage racks with resting commuter bags */}
    <Box size={[12, 0.04, 0.45]} pos={[0, 2.34, -1.35]} color="#A2A8B2" />
    <Box size={[0.48, 0.28, 0.32]} pos={[-2.6, 2.50, -1.35]} rot={[0, 0.12, 0]} color="#4B5B74" />
    <Box size={[0.42, 0.24, 0.28]} pos={[2.8, 2.48, -1.35]} rot={[0, -0.18, 0]} color="#8C624A" />

    {/* Overhead hanging paper ads (LAYER_FX) */}
    {[-2.8, -0.9, 1.2, 3.0].map((x, i) => (
      <mesh key={x} position={[x, 2.62, 0.35]} layers={LAYER_FX}>
        <planeGeometry args={[0.58, 0.34]} />
        <meshBasicMaterial color={["#F6EAD2", "#DCEAF6", "#F4DCD6", "#E4EFE0"][i % 4]} />
      </mesh>
    ))}

    {/* Rich multi-layer scrolling sunset skyline + warm lit windows + glowing horizon sun (LAYER_FX) */}
    <mesh position={[0, 2.2, -10.5]} layers={LAYER_FX}><planeGeometry args={[32, 11]} /><meshBasicMaterial color="#F6C892" /></mesh>
    <mesh position={[-3.5, 2.35, -10.2]} layers={LAYER_FX}><circleGeometry args={[1.3, 24]} /><meshBasicMaterial color="#FFF3CA" /></mesh>
    {Array.from({ length: 12 }).map((_, i) => {
      const bx = (((-time * 6.5 + i * 2.8) % 34) + 34) % 34 - 17;
      const bh = 2.4 + (i % 4) * 1.1;
      return (
        <group key={i} position={[bx, bh / 2 - 0.5, -5.8 - (i % 2) * 1.4]}>
          <Box size={[1.95, bh, 1.1]} pos={[0, 0, 0]} color={i % 2 === 0 ? "#6A6074" : "#7E7082"} shadow={false} />
          <mesh position={[0.3, 0.3, 0.58]} layers={LAYER_FX}><planeGeometry args={[0.22, 0.18]} /><meshBasicMaterial color="#FFE28C" /></mesh>
        </group>
      );
    })}

    {/* Cushioned commuter bench + stainless vertical grab poles + 4 sleeping grey commuters */}
    <Box size={[12, 0.10, 0.68]} pos={[0, 0.50, -1.25]} color="#5A7496" />
    {[-3.4, -0.9, 1.5, 3.6].map((x) => <Cyl key={x} r={0.022} h={2.9} pos={[x, 1.48, -0.88]} color="#A8B0BA" />)}
    {[-2.4, -1.25, 1.25, 2.45].map((x, i) => (
      <OrganicStickman3D key={x} pos={[x, 0.14, -1.16]} rotY={0} isBlank pose={POSES.sitSlumpHandsDown} time={time + i} headColor="#9AA0A8" scale={0.94} />
    ))}

    {/* Overhead handrail bar + 9 swaying triangular grab straps */}
    <Cyl r={0.024} h={12} pos={[0, 2.48, -0.25]} rot={[0, 0, Math.PI / 2]} color="#7A828E" />
    {[-3.2, -2.4, -1.6, -0.8, 0, 0.8, 1.6, 2.4, 3.2].map((x, i) => {
      const sw = Math.sin(time * 2.8 + i * 0.35) * 0.10;
      return (
        <group key={x} position={[x, 2.48, -0.25]} rotation={[0, 0, sw]}>
          <Cyl r={0.009} h={0.44} pos={[0, -0.22, 0]} color="#2A2C32" />
          <Box size={[0.14, 0.12, 0.03]} pos={[0, -0.46, 0]} color="#E6E2D8" />
        </group>
      );
    })}
  </group>
);

// ---------------------------------------------------------------------------
// SHOT 12: REAL DENSE 20:15 SUPERMARKET AISLE (72+ Packed Products, Cooler, Aisle Sign, Cart!)
// ---------------------------------------------------------------------------
export const supermarketLook: Look = {
  ...LING_BRIGHT,
  fog: "#E4EAEE", fogNear: 9, fogFar: 30,
  sun: { pos: [0, 5.8, 4.0], color: "#FAFCFF", intensity: 1.85, shadow: 14 },
  hemi: { sky: "#F2F6FA", ground: "#9AA4B0", intensity: 0.98 },
  ambient: 0.28, exposure: 1.13, focus: 3.8, aperture: 0.18,
  warm: "#FFF5E2", cool: "#7E90A8", vignette: 0.22,
};

function drawAisleSign(c: HTMLCanvasElement) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#2E4A68";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = "#F4E8CE"; ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, c.width - 16, c.height - 16);
  ctx.fillStyle = "#FFF8EA";
  ctx.font = "800 34px 'Helvetica Neue', Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("QUẦY 04 · ĐỒ UỐNG & MÌ GÓI", c.width / 2, 56);
}

export const SupermarketAisleSet: React.FC<{ time: number }> = ({ time }) => {
  const signTex = useMemo(() => {
    const c = document.createElement("canvas"); c.width = 512; c.height = 88;
    drawAisleSign(c);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => () => signTex.dispose(), [signTex]);

  const prodCols = ["#D86452", "#5FA076", "#E8BA54", "#6492C8", "#C8829E", "#E68A4A", "#7A98B8", "#F0E6CC"];
  return (
    <group>
      {/* Tiled supermarket floor + subtle aisle guide lines */}
      <Box size={[10, 0.2, 26]} pos={[0, -0.1, -6]} color="#D6DCE2" shadow={false} />
      {[-1.2, 0, 1.2].map((x) => (
        <mesh key={x} position={[x, 0.012, -5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.03, 24]} /><meshBasicMaterial color="#B6BFC8" />
        </mesh>
      ))}

      {/* Left & right dense multi-tier Gondola shelving bays with 72+ packed products & price strips! */}
      {([-1, 1] as const).map((side) => (
        <group key={side}>
          {/* Backboard + base kickplate + 4 continuous shelf tiers + price tag strips */}
          <Box size={[0.14, 2.35, 18]} pos={[side * 2.55, 1.18, -5]} color="#E8ECEF" />
          {[0.18, 0.72, 1.26, 1.80].map((sy, tier) => (
            <group key={tier}>
              <Box size={[0.68, 0.05, 18]} pos={[side * 2.18, sy, -5]} color="#D2D8E0" />
              {/* Colored price strip lip along front of each shelf */}
              <Box size={[0.03, 0.06, 18]} pos={[side * 1.84, sy, -5]} color={tier % 2 === 0 ? "#D95A48" : "#4E78A2"} shadow={false} />
              {/* Dense row of 12 varied products (boxes & bottles) per tier */}
              {Array.from({ length: 12 }).map((_, j) => {
                const idx = tier * 12 + j + (side > 0 ? 7 : 0);
                const z = 2.8 - j * 1.25;
                const h = 0.22 + ((idx * 13) % 4) * 0.055;
                const col = prodCols[idx % prodCols.length];
                return idx % 3 === 0 ? (
                  <Cyl key={j} r={0.09} r2={0.075} h={h + 0.04} pos={[side * 2.08, sy + (h + 0.04) / 2 + 0.025, z]} color={col} />
                ) : (
                  <Box key={j} size={[0.28, h, 0.36 + (idx % 2) * 0.14]} pos={[side * 2.08, sy + h / 2 + 0.025, z]} color={col} />
                );
              })}
            </group>
          ))}
          {/* Metal vertical gondola uprights */}
          {[3, -1, -5, -9, -13].map((z) => <Box key={z} size={[0.07, 2.35, 0.07]} pos={[side * 1.86, 1.18, z]} color="#8C96A2" />)}
        </group>
      ))}

      {/* Glowing refrigerated glass beverage cooler at far end of aisle! */}
      <group position={[0, 0, -13.5]}>
        <Box size={[4.6, 2.6, 0.9]} pos={[0, 1.3, 0]} color="#CFD8E2" />
        <mesh position={[0, 1.45, 0.48]} layers={LAYER_FX}><planeGeometry args={[4.1, 1.85]} /><meshBasicMaterial color="#CBE6FA" /></mesh>
        <pointLight position={[0, 1.6, 1.4]} color="#C8E6FF" intensity={4.0} distance={8} decay={2} />
      </group>

      {/* Hanging aisle category sign overhead (LAYER_FX) */}
      <Cyl r={0.012} h={1.2} pos={[-1.0, 3.25, -2.5]} color="#5C6470" />
      <Cyl r={0.012} h={1.2} pos={[1.0, 3.25, -2.5]} color="#5C6470" />
      <mesh position={[0, 2.75, -2.5]} layers={LAYER_FX}><planeGeometry args={[2.35, 0.42]} /><meshBasicMaterial map={signTex} /></mesh>

      {/* Overhead bright aisle light strips */}
      {[1.5, -3.5, -8.5].map((z) => (
        <Box key={z} size={[1.9, 0.06, 0.24]} pos={[0, 3.85, z]} color="#FFFFFF" emissive="#F4FAFF" emissiveIntensity={1.6} shadow={false} />
      ))}

      {/* Distant matte grey shopper pushing a metal cart */}
      <OrganicStickman3D pos={[0.92, 0, -7.2]} rotY={Math.PI * 0.6} isBlank pose={POSES.idle} time={time} headColor="#9EA4AC" />
      <Box size={[0.52, 0.42, 0.72]} pos={[0.35, 0.62, -7.2]} color="#949EA8" />
    </group>
  );
};

// ---------------------------------------------------------------------------
// SHOT 13: MONUMENTAL SURREALIST 3D CLOCKWORK HALL (Rotating gears + vaulted columns + golden slit!)
// ---------------------------------------------------------------------------
export const giantClockPieLook: Look = {
  ...LING_BRIGHT,
  fog: "#EAE2D6", fogNear: 9, fogFar: 32,
  sun: { pos: [1.5, 5.2, 4.5], color: "#FFF2D8", intensity: 1.85, shadow: 14 },
  hemi: { sky: "#F2EAE0", ground: "#8C8278", intensity: 0.94 },
  ambient: 0.26, exposure: 1.12, focus: 4.5, aperture: 0.18,
  warm: "#FFD088", cool: "#6E7C94", vignette: 0.26,
};

const Gear3D: React.FC<{ pos: [number, number, number]; r: number; rotZ: number; color: string }> = ({ pos, r, rotZ, color }) => (
  <group position={pos} rotation={[0, 0, rotZ]}>
    <Cyl r={r} r2={r} h={0.14} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color={color} />
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <Box key={i} size={[r * 0.24, r * 0.28, 0.14]} pos={[Math.cos(a) * r, Math.sin(a) * r, 0]} rot={[0, 0, a]} color={color} />;
    })}
  </group>
);

export const GiantClockPieSet: React.FC<{ u: number; time?: number }> = ({ u, time = 0 }) => {
  const coveredRad = Math.min(Math.PI * 1.66, u * Math.PI * 2.15);
  return (
    <group>
      <Box size={[18, 0.2, 16]} pos={[0, -0.1, -1]} color="#CFC4B4" shadow={false} />
      <Box size={[18, 8, 0.28]} pos={[0, 3.8, -3.2]} color="#E2D8C8" />
      {/* Architectural concrete hall columns + diagonal sunbeam dust shafts (LAYER_FX) */}
      {[-4.2, 4.2].map((x) => (
        <group key={x}>
          <Box size={[0.55, 7.5, 0.55]} pos={[x, 3.6, -2.5]} color="#C8BCAC" />
          <Box size={[0.68, 0.35, 0.68]} pos={[x, 0.18, -2.5]} color="#B2A696" />
        </group>
      ))}
      <mesh position={[-1.8, 3.8, -1.6]} rotation={[0, 0, -0.42]} layers={LAYER_FX}>
        <planeGeometry args={[2.0, 8.5]} /><meshBasicMaterial color="#FFF3D2" transparent opacity={0.11} />
      </mesh>

      {/* Interlocking rotating 3D brass/slate clockwork gears behind the main dial */}
      <Gear3D pos={[-1.55, 2.95, -2.85]} r={0.72} rotZ={time * 0.45} color="#A89070" />
      <Gear3D pos={[2.15, 1.35, -2.85]} r={0.86} rotZ={-time * 0.35} color="#8A8E96" />

      {/* Colossal 3.2m standing brass-rimmed clock monument */}
      <group position={[0.25, 2.08, -2.32]}>
        {/* 3D extruded metallic outer rim */}
        <mesh>
          <torusGeometry args={[1.64, 0.085, 12, 48]} />
          <meshStandardMaterial color="#4A423B" roughness={0.6} />
        </mesh>
        {/* Glowing golden-peach 23:00-02:00 freedom slice */}
        <mesh layers={LAYER_FX}><circleGeometry args={[1.58, 48]} /><meshBasicMaterial color="#FFD682" /></mesh>
        {/* Heavy slate-grey claimed daytime wedges sweeping clockwise */}
        {coveredRad > 0.02 ? (
          <mesh position={[0, 0, 0.012]} rotation={[0, 0, Math.PI * 0.32 - coveredRad]} layers={LAYER_FX}>
            <circleGeometry args={[1.57, 48, 0, coveredRad]} /><meshBasicMaterial color="#768090" />
          </mesh>
        ) : null}
        {/* Divider spokes between daytime slices */}
        {[0, 0.65, 1.15, 1.55].map((ang, i) => (
          coveredRad > ang ? (
            <mesh key={i} position={[0, 0, 0.018]} rotation={[0, 0, Math.PI * 0.32 - ang]} layers={LAYER_FX}>
              <planeGeometry args={[1.56, 0.025]} /><meshBasicMaterial color="#2C3038" />
            </mesh>
          ) : null
        ))}
        {/* 12 crisp hour ticks + center pin */}
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.sin(a) * 1.38, Math.cos(a) * 1.38, 0.024]} rotation={[0, 0, -a]} layers={LAYER_FX}>
              <planeGeometry args={[0.048, i % 3 === 0 ? 0.24 : 0.13]} /><meshBasicMaterial color="#1D1A18" />
            </mesh>
          );
        })}
        <mesh position={[0, 0, 0.03]} layers={LAYER_FX}><circleGeometry args={[0.08, 16]} /><meshBasicMaterial color="#1D1A18" /></mesh>
        <pointLight position={[0, 0.95, 0.85]} color="#FFD27A" intensity={5.2} distance={8} decay={2} />
      </group>
    </group>
  );
};
