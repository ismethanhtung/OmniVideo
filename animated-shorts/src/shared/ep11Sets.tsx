import React, { useMemo } from "react";
import * as THREE from "three";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, Look, V3 } from "../engine/Stage";

// ============================================================================
// LIGHTING MOOD PRESETS (Matching exact cinematic grading of public/video/2.mp4)
// ============================================================================

export const subwayLook: Look = {
  fog: "#161b24",
  fogNear: 9,
  fogFar: 32,
  sun: { pos: [4, 9, 6], color: "#b7cce6", intensity: 1.15, shadow: 14 },
  hemi: { sky: "#6b7d99", ground: "#2a2724", intensity: 0.55 },
  ambient: 0.16,
  exposure: 1.05,
  focus: 5.0,
  aperture: 0.42, // Real optical DOF blurring the foreground character!
  ink: 0.92,
  warm: "#ffd5a0",
  cool: "#415685",
  vignette: 0.55,
  saturation: 0.88,
};

export const bedroomWarmLook: Look = {
  fog: "#251f1c",
  fogNear: 12,
  fogFar: 30,
  sun: { pos: [3.2, 4.4, 2.2], color: "#ffcf94", intensity: 1.65, shadow: 10 },
  hemi: { sky: "#b89f85", ground: "#3d332c", intensity: 0.62 },
  ambient: 0.18,
  exposure: 1.08,
  focus: 4.1,
  aperture: 0.24,
  ink: 0.95,
  warm: "#ffb870",
  cool: "#3e4666",
  vignette: 0.48,
  saturation: 0.94,
};

export const bedroomColdPhoneLook: Look = {
  fog: "#0b101b",
  fogNear: 10,
  fogFar: 26,
  sun: { pos: [-2.5, 4.0, 2.5], color: "#5e7fb0", intensity: 0.45, shadow: 10 },
  hemi: { sky: "#2f446b", ground: "#141821", intensity: 0.35 },
  ambient: 0.08,
  exposure: 1.02,
  focus: 3.2,
  aperture: 0.28,
  ink: 0.95,
  warm: "#ffd49e",
  cool: "#2a4480",
  vignette: 0.62,
  saturation: 0.85,
};

// ============================================================================
// 1. SUBWAY PLATFORM MINI-DIORAMA (Shot 1 — 00:00..00:03 of public/video/2.mp4)
// ============================================================================

export const SubwayPlatformSet: React.FC<{ doorOpen: number }> = ({ doorOpen }) => {
  const slideOffset = Math.max(0, Math.min(1, doorOpen)) * 0.52;

  return (
    <group>
      {/* Concrete Tiled Platform Floor */}
      <Box size={[8.5, 0.2, 28]} pos={[1.5, -0.1, -6]} color="#6f7378" shadow={false} rough={0.75} />
      {/* Iconic Yellow Tactile Safety Strip */}
      <Box size={[0.38, 0.02, 28]} pos={[-0.75, 0.01, -6]} color="#b89843" shadow={false} />
      {/* Dark Track Pit & Platform Edge */}
      <Box size={[2.2, 0.2, 28]} pos={[-2.6, -0.1, -6]} color="#25282e" shadow={false} />

      {/* Subway Ceiling & Overhead Fluorescent Light Strips */}
      <Box size={[10, 0.3, 28]} pos={[1.0, 3.65, -6]} color="#232830" shadow={false} />
      {[-12, -8, -4, 0, 4].map((z) => (
        <group key={`ceil-l-${z}`} position={[0.5, 3.48, z]}>
          <Box size={[0.35, 0.06, 2.2]} pos={[0, 0, 0]} color="#e8f1ff" emissive="#c6dfff" emissiveIntensity={2.0} shadow={false} />
          <pointLight position={[0, -0.35, 0]} color="#c9dcff" intensity={3.2} distance={7.5} decay={2} />
        </group>
      ))}

      {/* Right Platform Wall & Structural Columns with Glowing Ad Panels */}
      <Box size={[0.4, 3.8, 28]} pos={[4.4, 1.8, -6]} color="#484d54" shadow={false} />
      {[-11, -6, -1, 4].map((z) => (
        <group key={`pil-${z}`} position={[2.8, 1.8, z]}>
          <Box size={[0.65, 3.6, 0.65]} pos={[0, 0, 0]} color="#535861" />
          {/* Illuminated vertical light-box panel */}
          <Box size={[0.04, 1.75, 0.52]} pos={[-0.34, 0.15, 0]} color="#ece3d0" emissive="#f2dfb8" emissiveIntensity={0.65} shadow={false} />
        </group>
      ))}

      {/* Subway Train + Platform Screen Doors along X = -1.65 */}
      <group position={[-1.65, 0, -4]}>
        {/* Warm Glowing Train Interior Backdrop */}
        <Box size={[0.2, 3.2, 24]} pos={[-1.35, 1.6, 0]} color="#d8c8a8" emissive="#e8c88c" emissiveIntensity={0.55} shadow={false} />
        {/* Interior train ceiling light */}
        <pointLight position={[-0.75, 2.55, 0.5]} color="#ffe2b0" intensity={5.5} distance={6.5} decay={2} />
        <pointLight position={[-0.75, 2.55, -4.5]} color="#ffe2b0" intensity={4.0} distance={6.0} decay={2} />

        {/* Train Exterior Body with Red Accent Line & Modular Doors (Zero Z-Fighting >=0.04m clearance!) */}
        {[-8, -4, 0, 4].map((z, idx) => {
          const isActiveDoor = idx === 2; // Center door where friend enters
          const sOff = isActiveDoor ? slideOffset : 0;
          return (
            <group key={`car-bay-${z}`} position={[0, 0, z]}>
              {/* Upper Header Beam (x: -0.07..+0.07) */}
              <Box size={[0.14, 0.72, 3.98]} pos={[0, 3.05, 0]} color="#3a404a" />
              {/* Dark LED Indicator & Red Subway Accent Stripe cleanly offset in front on LAYER_FX (no flicker!) */}
              <mesh position={[0.082, 2.88, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.76, 0.22]} />
                <meshBasicMaterial color="#191c22" />
              </mesh>
              <mesh position={[0.082, 2.54, 0]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[3.96, 0.12]} />
                <meshBasicMaterial color="#8f3f35" />
              </mesh>

              {/* Left & Right Solid Wall Panels flanking the sliding door (x: -0.07..+0.07) */}
              <Box size={[0.14, 2.68, 1.24]} pos={[0, 1.34, -1.38]} color="#686e77" />
              <Box size={[0.14, 2.68, 1.24]} pos={[0, 1.34, 1.38]} color="#686e77" />
              {/* Warm frosted window panes cleanly in front on LAYER_FX */}
              <mesh position={[0.078, 1.65, -1.38]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.86, 1.16]} />
                <meshBasicMaterial color="#d8c094" />
              </mesh>
              <mesh position={[0.078, 1.65, 1.38]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.86, 1.16]} />
                <meshBasicMaterial color="#d8c094" />
              </mesh>

              {/* Sliding Door Leaves cleanly BEHIND wall panels (x: -0.19..-0.11, 0.04m air gap -> ZERO Z-fighting!) */}
              <Box size={[0.08, 2.55, 0.72]} pos={[-0.15, 1.28, -0.37 - sOff]} color="#4e5560" />
              <Box size={[0.08, 2.55, 0.72]} pos={[-0.15, 1.28, 0.37 + sOff]} color="#4e5560" />
              {/* Door window cutouts cleanly in front of door leaf on LAYER_FX */}
              <mesh position={[-0.105, 1.65, -0.37 - sOff]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.46, 1.1]} />
                <meshBasicMaterial color="#dec597" />
              </mesh>
              <mesh position={[-0.105, 1.65, 0.37 + sOff]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
                <planeGeometry args={[0.46, 1.1]} />
                <meshBasicMaterial color="#dec597" />
              </mesh>

              {/* Dark Steel Mullion Posts cleanly wrapping door edges */}
              <Box size={[0.18, 3.4, 0.12]} pos={[0.04, 1.7, -0.76]} color="#252930" />
              <Box size={[0.18, 3.4, 0.12]} pos={[0.04, 1.7, 0.76]} color="#252930" />
            </group>
          );
        })}
      </group>
    </group>
  );
};

// ============================================================================
// 2. COZY BEDROOM MINI-DIORAMA (Shots 2 & 3 — 00:04..00:18 of public/video/2.mp4)
// ============================================================================

export const CozyBedroomSet: React.FC<{
  time: number;
  /** 0 = lamp completely off (cold phone night), 1 = full cozy warm amber glow */
  lampStrength: number;
  /** 0 = no phone glow, 1 = strong icy-blue smartphone uplight */
  phoneGlow?: number;
  /** Show steaming ramen bowl on table (Shot 2) */
  showRamen?: boolean;
}> = ({ time, lampStrength, phoneGlow = 0, showRamen = true }) => {
  const lampPower = Math.max(0, lampStrength);
  const fairyCurve = useMemo(() => {
    const pts: V3[] = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      const x = -2.2 + u * 2.5;
      const sag = Math.sin(u * Math.PI) * 0.24;
      pts.push([x, 2.75 - sag, -2.14]);
    }
    return pts;
  }, []);

  return (
    <group>
      {/* Room Floor (Warm Wood) & Walls (Muted Warm Plaster) */}
      <Box size={[6.4, 0.15, 6.2]} pos={[0, -0.075, 0.2]} color="#7e6c5a" shadow={false} rough={0.88} />
      {/* Back Wall */}
      <Box size={[6.4, 3.6, 0.2]} pos={[0, 1.8, -2.3]} color="#b4a38d" shadow={false} />
      {/* Left Wall */}
      <Box size={[0.2, 3.6, 6.2]} pos={[-2.9, 1.8, 0.2]} color="#9d8d79" shadow={false} />
      {/* Right Wall */}
      <Box size={[0.2, 3.6, 6.2]} pos={[2.9, 1.8, 0.2]} color="#998975" shadow={false} />

      {/* Night City Window on Back Wall (X: 0.45..1.85, Y: 1.3..2.7) */}
      <group position={[1.15, 2.0, -2.18]}>
        {/* Deep Night Sky Backdrop & Distant City Silhouettes cleanly inside the frame (in front of wall z=-2.20!) */}
        <mesh position={[0, 0, -0.005]} layers={LAYER_FX}>
          <planeGeometry args={[1.44, 1.44]} />
          <meshBasicMaterial color="#1d2b47" />
        </mesh>
        <mesh position={[-0.36, -0.32, 0.002]} layers={LAYER_FX}>
          <planeGeometry args={[0.38, 0.78]} />
          <meshBasicMaterial color="#111929" />
        </mesh>
        <mesh position={[0.08, -0.22, 0.002]} layers={LAYER_FX}>
          <planeGeometry args={[0.42, 0.96]} />
          <meshBasicMaterial color="#151e30" />
        </mesh>
        <mesh position={[0.45, -0.38, 0.002]} layers={LAYER_FX}>
          <planeGeometry args={[0.36, 0.68]} />
          <meshBasicMaterial color="#101826" />
        </mesh>
        {[
          [0.02, -0.04],
          [0.16, -0.22],
          [-0.34, -0.18],
          [0.42, -0.34],
        ].map(([wx, wy], wi) => (
          <mesh key={`cw-${wi}`} position={[wx, wy, 0.008]} layers={LAYER_FX}>
            <planeGeometry args={[0.09, 0.09]} />
            <meshBasicMaterial color="#ffd98a" />
          </mesh>
        ))}
        {/* Crisp Window Frame & Cross Mullions */}
        <Box size={[1.55, 0.09, 0.12]} pos={[0, 0.74, 0.02]} color="#53463c" />
        <Box size={[1.55, 0.10, 0.18]} pos={[0, -0.74, 0.04]} color="#53463c" />
        <Box size={[0.09, 1.55, 0.12]} pos={[-0.74, 0, 0.02]} color="#53463c" />
        <Box size={[0.09, 1.55, 0.12]} pos={[0.74, 0, 0.02]} color="#53463c" />
        <Box size={[0.05, 1.45, 0.08]} pos={[0, 0, 0.02]} color="#53463c" />
        <Box size={[1.45, 0.05, 0.08]} pos={[0, -0.05, 0.02]} color="#53463c" />
        {/* Soft Cool Moonlight Spill from Window */}
        <pointLight position={[0, 0, 0.65]} color="#6f97d6" intensity={1.1} distance={4.8} decay={2} />
      </group>

      {/* Hanging Warm Fairy Lights + 5 Polaroid Frames on Back Wall (exact 2.mp4 00:05 detail!) */}
      {fairyCurve.map((p, idx) => (
        <mesh key={`fairy-${idx}`} position={p} layers={LAYER_FX}>
          <sphereGeometry args={[0.038, 10, 8]} />
          <meshBasicMaterial
            color={lampPower > 0.15 ? "#ffe39c" : "#6c7894"}
            transparent
            opacity={0.45 + lampPower * 0.55}
          />
        </mesh>
      ))}
      {/* 5 Polaroid Frames on LAYER_FX planes (zero dotted edge-pass aliasing!) */}
      {[
        { pos: [-1.85, 2.15, -2.185] as V3, col: "#c29469", rot: 0.05 },
        { pos: [-1.42, 2.28, -2.185] as V3, col: "#7d998d", rot: -0.04 },
        { pos: [-1.02, 2.02, -2.185] as V3, col: "#b57d6a", rot: 0.06 },
        { pos: [-0.62, 2.22, -2.185] as V3, col: "#8a98b0", rot: -0.05 },
        { pos: [-0.22, 1.98, -2.185] as V3, col: "#bfa97a", rot: 0.03 },
      ].map((f, i) => (
        <group key={`pol-${i}`} position={f.pos} rotation={[0, 0, f.rot]}>
          {/* Subtle drop shadow behind Polaroid */}
          <mesh position={[0.014, -0.014, -0.004]} layers={LAYER_FX}>
            <planeGeometry args={[0.27, 0.33]} />
            <meshBasicMaterial color="#1a1715" transparent opacity={0.28} />
          </mesh>
          {/* Crisp Polaroid Paper Frame */}
          <mesh position={[0, 0, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.26, 0.32]} />
            <meshStandardMaterial color="#e6dfd2" roughness={0.9} />
          </mesh>
          {/* Inner Photo */}
          <mesh position={[0, 0.028, 0.003]} layers={LAYER_FX}>
            <planeGeometry args={[0.21, 0.21]} />
            <meshStandardMaterial color={f.col} roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* LEFT SIDE: Single Bed with White Blanket, Pillow & Pink Slippers */}
      <group position={[-1.45, 0, -0.75]}>
        {/* Wooden Bed Frame & Headboard */}
        <Box size={[1.95, 0.34, 2.35]} pos={[0, 0.17, 0]} color="#5c4738" />
        <Box size={[1.95, 0.95, 0.12]} pos={[0, 0.62, -1.14]} color="#533f32" />
        {/* Mattress & Folded Quilt */}
        <Box size={[1.82, 0.22, 2.22]} pos={[0, 0.44, 0]} color="#dcd4c6" />
        <Box size={[1.86, 0.14, 1.48]} pos={[0, 0.56, 0.35]} color="#c9beab" />
        {/* Pillow */}
        <Box size={[0.68, 0.16, 0.44]} pos={[-0.35, 0.62, -0.74]} color="#ece6db" />
        {/* Tiny Pink Slippers on floor beside bed */}
        <Box size={[0.14, 0.06, 0.26]} pos={[1.18, 0.03, 0.35]} color="#d4908c" />
        <Box size={[0.14, 0.06, 0.26]} pos={[1.36, 0.03, 0.38]} color="#d4908c" />
      </group>

      {/* RIGHT SIDE: Grey Sofa with Stacked Boxes + Tall Standing Floor Lamp */}
      <group position={[1.85, 0, 0.35]}>
        {/* Sofa Base, Backrest, Armrests & Cushions */}
        <Box size={[0.92, 0.42, 2.15]} pos={[0, 0.21, 0]} color="#686d67" />
        <Box size={[0.24, 0.78, 2.15]} pos={[0.36, 0.62, 0]} color="#5b605b" />
        <Box size={[0.92, 0.60, 0.20]} pos={[0, 0.42, -1.02]} color="#5b605b" />
        <Box size={[0.92, 0.60, 0.20]} pos={[0, 0.42, 1.02]} color="#5b605b" />
        {/* Stacked Cardboard Boxes on Sofa */}
        <Box size={[0.45, 0.22, 0.58]} pos={[-0.05, 0.53, -0.32]} color="#a18262" />
        <Box size={[0.34, 0.16, 0.40]} pos={[-0.04, 0.72, -0.28]} color="#6b6e78" />
      </group>

      {/* Tall Standing Floor Lamp (Primary Warm Key Light Source!) */}
      <group position={[1.85, 0, -1.45]}>
        <Cyl r={0.22} r2={0.20} h={0.05} pos={[0, 0.025, 0]} color="#3b332d" />
        <Cyl r={0.028} r2={0.024} h={1.85} pos={[0, 0.95, 0]} color="#3b332d" />
        <Cyl
          r={0.30}
          r2={0.18}
          h={0.42}
          pos={[0, 1.95, 0]}
          color={lampPower > 0.1 ? "#fff0c8" : "#6c6862"}
          emissive="#ffbe63"
          emissiveIntensity={lampPower * 2.2}
        />
        {lampPower > 0.02 && (
          <>
            <pointLight
              position={[-0.18, 1.82, 0.25]}
              color="#ffbe6b"
              intensity={lampPower * 12.5}
              distance={9.5}
              decay={1.8}
              castShadow
              shadow-mapSize={[1024, 1024]}
              shadow-bias={-0.0005}
            />
            <mesh position={[0, 1.92, 0]} layers={LAYER_FX}>
              <sphereGeometry args={[0.55, 16, 12]} />
              <meshBasicMaterial color="#ffd280" transparent opacity={lampPower * 0.15} depthWrite={false} />
            </mesh>
          </>
        )}
      </group>

      {/* CENTER: Low Wooden Coffee Table with Laptop, Desktop PC & Steaming Ramen Bowl */}
      <group position={[0.42, 0, 0.22]}>
        <Box size={[1.18, 0.06, 0.76]} pos={[0, 0.48, 0]} color="#9e7c58" />
        {/* 4 Table Legs */}
        {[-0.52, 0.52].map((lx) =>
          [-0.32, 0.32].map((lz) => (
            <Box key={`tl-${lx}-${lz}`} size={[0.05, 0.46, 0.05]} pos={[lx, 0.23, lz]} color="#5c4738" />
          )),
        )}

        {/* Open Silver Laptop */}
        <group position={[0.26, 0.52, 0.04]} rotation={[0, -0.32, 0]}>
          <Box size={[0.42, 0.025, 0.30]} pos={[0, 0, 0]} color="#b4b9c0" />
          <Box size={[0.42, 0.28, 0.02]} pos={[0, 0.14, -0.14]} rot={[-0.18, 0, 0]} color="#3a3f47" />
          <Box size={[0.37, 0.23, 0.01]} pos={[0, 0.14, -0.128]} rot={[-0.18, 0, 0]} color="#c9dff5" emissive="#8cbef0" emissiveIntensity={0.75} shadow={false} />
        </group>

        {/* Compact PC Tower */}
        <Box size={[0.18, 0.28, 0.30]} pos={[0.02, 0.65, -0.18]} color="#4d535c" />

        {/* Steaming Ramen Bowl (Shot 2!) */}
        {showRamen && (
          <group position={[-0.32, 0.52, 0.12]}>
            <Cyl r={0.10} r2={0.17} h={0.14} pos={[0, 0.07, 0]} color="#874832" />
            <Cyl r={0.15} r2={0.15} h={0.02} pos={[0, 0.135, 0]} color="#e0b565" />
            {/* Delicate Animated Rising 3D Steam Wisps */}
            {[0, 1, 2].map((si) => {
              const phase = (time * 0.75 + si / 3) % 1;
              const sy = 0.22 + phase * 0.52;
              const sx = Math.sin(time * 2.5 + si * 2.1) * 0.035;
              const r = 0.022 + phase * 0.035;
              const op = Math.sin(phase * Math.PI) * 0.20;
              return (
                <mesh key={`st-${si}`} position={[sx, sy, 0]} layers={LAYER_FX}>
                  <sphereGeometry args={[r, 10, 8]} />
                  <meshBasicMaterial color="#fff8eb" transparent opacity={op} depthWrite={false} />
                </mesh>
              );
            })}
          </group>
        )}
      </group>

      {/* SHOT 3 SPECIAL: Glowing Icy-Blue Smartphone in Character's Hands on Bed! */}
      {phoneGlow > 0.02 && (
        <group position={[-0.92, 0.98, -0.30]}>
          <Box
            size={[0.13, 0.20, 0.02]}
            pos={[0, 0, 0]}
            rot={[-0.45, 0, 0]}
            color="#c8e4ff"
            emissive="#70beff"
            emissiveIntensity={phoneGlow * 1.8}
            shadow={false}
          />
          <pointLight
            position={[0, 0.24, 0.24]}
            color="#7cc4ff"
            intensity={phoneGlow * 2.6}
            distance={3.8}
            decay={2}
          />
        </group>
      )}
    </group>
  );
};

// ============================================================================
// 3. DIM CINEMA HALL MINI-DIORAMA (Overthinking breakup movie — 00:23 of 2.mp4)
// ============================================================================

export const cinemaHallLook: Look = {
  fog: "#141114",
  fogNear: 10,
  fogFar: 28,
  sun: { pos: [0, 3.5, -2.5], color: "#d6e2f5", intensity: 0.9, shadow: 12 },
  hemi: { sky: "#50586e", ground: "#1f1518", intensity: 0.42 },
  ambient: 0.12,
  exposure: 1.05,
  focus: 5.5,
  aperture: 0.22,
  ink: 0.9,
  warm: "#ffcf99",
  cool: "#384673",
  vignette: 0.62,
  saturation: 0.9,
};

export const CinemaHallSet: React.FC<{ screenSep: number }> = ({ screenSep }) => {
  const sep = Math.max(0.22, Math.min(1.35, screenSep));
  return (
    <group>
      {/* Cinema Floor, Stage & Dark Walls */}
      <Box size={[10, 0.2, 12]} pos={[0, -0.1, 1]} color="#262024" shadow={false} />
      <Box size={[10, 0.35, 1.8]} pos={[0, 0.175, -4.1]} color="#342b2e" shadow={false} />
      <Box size={[10, 5.2, 0.2]} pos={[0, 2.5, -4.9]} color="#231f24" shadow={false} />
      <Box size={[0.2, 5.2, 12]} pos={[-4.8, 2.5, 1]} color="#2c262b" shadow={false} />
      <Box size={[0.2, 5.2, 12]} pos={[4.8, 2.5, 1]} color="#2c262b" shadow={false} />

      {/* Burgundy Curtains flanking Cinema Screen */}
      <Box size={[1.15, 4.4, 0.28]} pos={[-3.85, 2.4, -4.62]} color="#5c282c" />
      <Box size={[1.15, 4.4, 0.28]} pos={[3.85, 2.4, -4.62]} color="#5c282c" />

      {/* Bright Glowing Cinema Screen on LAYER_FX (zero aliasing!) */}
      <mesh position={[0, 2.45, -4.72]} layers={LAYER_FX}>
        <planeGeometry args={[6.2, 3.25]} />
        <meshBasicMaterial color="#e4e2dc" />
      </mesh>
      <pointLight position={[0, 2.3, -3.5]} color="#dce6f5" intensity={7.5} distance={11} decay={2} />

      {/* 2 Stickman Silhouettes acting out the breakup drama on the cinema screen! */}
      {[-sep, sep].map((sx, idx) => (
        <group key={`scr-st-${idx}`} position={[sx, 1.85, -4.66]}>
          <mesh position={[0, 0.42, 0]} layers={LAYER_FX}>
            <circleGeometry args={[0.24, 24]} />
            <meshBasicMaterial color="#1d1e22" />
          </mesh>
          <mesh position={[0, -0.05, 0]} layers={LAYER_FX}>
            <planeGeometry args={[0.04, 0.62]} />
            <meshBasicMaterial color="#1d1e22" />
          </mesh>
          <mesh position={[-0.08, -0.44, 0]} rotation={[0, 0, -0.25]} layers={LAYER_FX}>
            <planeGeometry args={[0.036, 0.34]} />
            <meshBasicMaterial color="#1d1e22" />
          </mesh>
          <mesh position={[0.08, -0.44, 0]} rotation={[0, 0, 0.25]} layers={LAYER_FX}>
            <planeGeometry args={[0.036, 0.34]} />
            <meshBasicMaterial color="#1d1e22" />
          </mesh>
        </group>
      ))}

      {/* Rows of Low-Poly Red Cinema Seats (3 rows x 6 seats with center aisle) */}
      {[0, 1, 2].map((row) =>
        [-2.7, -1.9, -1.1, 1.1, 1.9, 2.7].map((cx) => (
          <group key={`seat-${row}-${cx}`} position={[cx, row * 0.14, -1.2 + row * 1.15]}>
            <Box size={[0.62, 0.72, 0.14]} pos={[0, 0.46, 0.22]} color="#5e2428" />
            <Box size={[0.62, 0.16, 0.52]} pos={[0, 0.24, 0]} color="#4d1e22" />
            <Box size={[0.08, 0.34, 0.44]} pos={[-0.31, 0.32, 0.04]} color="#2b2426" />
          </group>
        )),
      )}
    </group>
  );
};

// ============================================================================
// 4. WAREHOUSE GIANT BALANCE SCALE (Weighing every message — 00:44 of 2.mp4)
// ============================================================================

export const warehouseScaleLook: Look = {
  fog: "#242628",
  fogNear: 10,
  fogFar: 28,
  sun: { pos: [-3.5, 6.5, 4.0], color: "#e8d8be", intensity: 1.5, shadow: 14 },
  hemi: { sky: "#8d949e", ground: "#353330", intensity: 0.55 },
  ambient: 0.16,
  exposure: 1.02,
  focus: 5.2,
  aperture: 0.26,
  ink: 0.92,
  warm: "#f0c890",
  cool: "#3e4b66",
  vignette: 0.54,
  saturation: 0.82,
};

export const BalanceScaleSet: React.FC<{ tiltRad: number; leftPanChildren?: React.ReactNode }> = ({
  tiltRad,
  leftPanChildren,
}) => {
  const armLen = 1.95;
  const pivotY = 3.2;
  // Compute exact suspended pan anchor positions so pans always stay level!
  const leftX = -Math.cos(tiltRad) * armLen;
  const leftY = pivotY - Math.sin(tiltRad) * armLen;
  const rightX = Math.cos(tiltRad) * armLen;
  const rightY = pivotY + Math.sin(tiltRad) * armLen;

  return (
    <group>
      {/* Dim Industrial Warehouse Room */}
      <Box size={[14, 0.2, 12]} pos={[0, -0.1, 0]} color="#585a5e" shadow={false} />
      <Box size={[14, 6.5, 0.2]} pos={[0, 3.2, -4.4]} color="#696c70" shadow={false} />
      {/* Warehouse Shutter Doors & Overhead Beams */}
      <Box size={[2.6, 2.8, 0.14]} pos={[-3.4, 1.4, -4.25]} color="#4e5257" />
      <Box size={[2.6, 2.8, 0.14]} pos={[3.4, 1.4, -4.25]} color="#4e5257" />
      <Box size={[14, 0.24, 0.35]} pos={[0, 4.6, -1.2]} color="#4a453f" />

      {/* Central Steel Fulcrum Post hanging from ceiling */}
      <Cyl r={0.07} h={1.55} pos={[0, 3.95, 0]} color="#423d38" />
      <Cyl r={0.14} h={0.22} pos={[0, pivotY, 0]} rot={[Math.PI / 2, 0, 0]} color="#78634a" />

      {/* Pivoting Giant Balance Beam */}
      <group position={[0, pivotY, 0]} rotation={[0, 0, tiltRad]}>
        <Box size={[armLen * 2 + 0.3, 0.14, 0.16]} pos={[0, 0, 0]} color="#7d6449" />
      </group>

      {/* LEFT SUSPENDED SCALE PAN (holds protagonist stickman!) */}
      <group position={[leftX, leftY - 1.55, 0]}>
        <Cyl r={0.78} r2={0.92} h={0.16} pos={[0, 0, 0]} color="#6e5a44" />
        {/* 3 Suspension Rods */}
        {[-0.65, 0.65].map((rx) => (
          <Cyl
            key={`lrod-${rx}`}
            r={0.018}
            h={1.58}
            pos={[rx * 0.5, 0.78, 0]}
            rot={[0, 0, rx > 0 ? 0.38 : -0.38]}
            color="#9e7f4f"
          />
        ))}
        {leftPanChildren}
      </group>

      {/* RIGHT SUSPENDED SCALE PAN (heavy grey iron weights!) */}
      <group position={[rightX, rightY - 1.55, 0]}>
        <Cyl r={0.78} r2={0.92} h={0.16} pos={[0, 0, 0]} color="#6e5a44" />
        {[-0.65, 0.65].map((rx) => (
          <Cyl
            key={`rrod-${rx}`}
            r={0.018}
            h={1.58}
            pos={[rx * 0.5, 0.78, 0]}
            rot={[0, 0, rx > 0 ? 0.38 : -0.38]}
            color="#9e7f4f"
          />
        ))}
        {/* Heavy Iron Weight Blocks */}
        <Box size={[0.56, 0.44, 0.48]} pos={[-0.18, 0.29, 0.04]} color="#42474f" />
        <Box size={[0.42, 0.36, 0.42]} pos={[0.26, 0.25, -0.06]} color="#4e545e" />
        <Box size={[0.38, 0.30, 0.36]} pos={[0.02, 0.64, 0]} color="#3a3f47" />
      </group>
    </group>
  );
};

// ============================================================================
// 5. RIVERSIDE NIGHT BENCH UNDER STREETLAMP (01:56..02:16 of public/video/2.mp4)
// ============================================================================

export const riversideBenchLook: Look = {
  fog: "#0f1522",
  fogNear: 12,
  fogFar: 36,
  sun: { pos: [0, 5.5, 2.5], color: "#ffcb82", intensity: 0.55, shadow: 12 },
  hemi: { sky: "#283654", ground: "#181a20", intensity: 0.38 },
  ambient: 0.09,
  exposure: 1.06,
  focus: 4.5,
  aperture: 0.24,
  ink: 0.92,
  warm: "#ffc170",
  cool: "#253969",
  vignette: 0.58,
  saturation: 0.92,
};

export const RiversideBenchSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Stone Riverside Boardwalk */}
    <Box size={[16, 0.2, 5.2]} pos={[0, -0.1, 0.8]} color="#484b52" shadow={false} />
    {/* Metal Guardrail along River Edge */}
    <Box size={[16, 0.06, 0.06]} pos={[0, 1.05, -1.65]} color="#2b3038" />
    <Box size={[16, 0.04, 0.04]} pos={[0, 0.58, -1.65]} color="#2b3038" />
    {[-4, -2, 0, 2, 4].map((x) => (
      <Box key={`railp-${x}`} size={[0.06, 1.1, 0.06]} pos={[x, 0.55, -1.65]} color="#2b3038" />
    ))}

    {/* Wooden Park Bench */}
    <group position={[0, 0, -0.35]}>
      <Box size={[2.35, 0.09, 0.56]} pos={[0, 0.46, 0]} color="#7d6044" />
      <Box size={[2.35, 0.44, 0.08]} pos={[0, 0.82, -0.24]} rot={[-0.12, 0, 0]} color="#73573d" />
      <Box size={[0.10, 0.46, 0.52]} pos={[-0.98, 0.23, 0]} color="#30343b" />
      <Box size={[0.10, 0.46, 0.52]} pos={[0.98, 0.23, 0]} color="#30343b" />
    </group>

    {/* Iconic Single Warm Streetlamp Directly Behind Bench! */}
    <group position={[0, 0, -1.35]}>
      <Cyl r={0.055} r2={0.045} h={3.65} pos={[0, 1.82, 0]} color="#252930" />
      <Box size={[0.65, 0.09, 0.26]} pos={[0, 3.65, 0.16]} color="#252930" />
      <mesh position={[0, 3.58, 0.16]} rotation={[Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.52, 0.18]} />
        <meshBasicMaterial color="#fff0c2" />
      </mesh>
      <pointLight
        position={[0, 3.25, 0.55]}
        color="#ffbe66"
        intensity={13.5}
        distance={9.0}
        decay={1.9}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Soft Translucent Volumetric Light Cone on LAYER_FX */}
      <mesh position={[0, 1.85, 0.28]} layers={LAYER_FX}>
        <coneGeometry args={[2.0, 3.4, 24, 1, true]} />
        <meshBasicMaterial
          color="#ffcf78"
          transparent
          opacity={0.085}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>

    {/* Dark Night River & Distant City Skyline Silhouettes on LAYER_FX */}
    <mesh position={[0, -0.2, -7.5]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
      <planeGeometry args={[28, 12]} />
      <meshBasicMaterial color="#121a2a" />
    </mesh>
    {/* Shimmering Golden River Ripples */}
    {[0, 1, 2, 3].map((ri) => (
      <mesh
        key={`rip-${ri}`}
        position={[Math.sin(time * 1.4 + ri * 1.9) * 0.25, -0.18, -3.5 - ri * 1.1]}
        rotation={[-Math.PI / 2, 0, 0]}
        layers={LAYER_FX}
      >
        <planeGeometry args={[1.6 - ri * 0.2, 0.08]} />
        <meshBasicMaterial color="#e8ba6b" transparent opacity={0.28} />
      </mesh>
    ))}
    {/* Distant City Buildings & Warm Lit Windows */}
    {[
      { x: -4.2, w: 2.2, h: 4.8 },
      { x: -1.6, w: 2.6, h: 6.2 },
      { x: 1.5, w: 2.4, h: 5.4 },
      { x: 4.4, w: 2.5, h: 4.5 },
    ].map((b, bi) => (
      <group key={`rcb-${bi}`} position={[b.x, b.h * 0.5 - 0.5, -13.5]}>
        <mesh layers={LAYER_FX}>
          <planeGeometry args={[b.w, b.h]} />
          <meshBasicMaterial color="#162033" />
        </mesh>
        {[-0.5, 0.1, 0.6].map((wx, wi) => (
          <mesh key={`rw-${wi}`} position={[wx, 0.4 + ((bi + wi) % 3) * 0.7 - 0.6, 0.05]} layers={LAYER_FX}>
            <planeGeometry args={[0.24, 0.22]} />
            <meshBasicMaterial color="#ffd585" transparent opacity={0.78} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

// ============================================================================
// 6. BATHROOM MIRROR MINI-DIORAMA (Self-reflection — 03:28 of public/video/2.mp4)
// ============================================================================

export const bathroomMirrorLook: Look = {
  fog: "#252420",
  fogNear: 10,
  fogFar: 24,
  sun: { pos: [1.5, 3.6, 2.2], color: "#ffe3b8", intensity: 1.3, shadow: 10 },
  hemi: { sky: "#b8b0a0", ground: "#45423d", intensity: 0.6 },
  ambient: 0.2,
  exposure: 1.06,
  focus: 2.9,
  aperture: 0.22,
  ink: 0.9,
  warm: "#ffd9a0",
  cool: "#525e78",
  vignette: 0.45,
  saturation: 0.9,
};

export const BathroomMirrorSet: React.FC = () => (
  <group>
    {/* Tiled Bathroom Walls & Counter */}
    <Box size={[5.2, 0.15, 5.0]} pos={[0, -0.075, 0.5]} color="#87847d" shadow={false} />
    {/* Back Wall with Recessed Mirror Opening */}
    <Box size={[5.2, 0.95, 0.2]} pos={[0, 0.475, -1.6]} color="#c9c4b8" shadow={false} />
    <Box size={[5.2, 0.95, 0.2]} pos={[0, 2.92, -1.6]} color="#c9c4b8" shadow={false} />
    <Box size={[1.55, 1.55, 0.2]} pos={[-1.82, 1.72, -1.6]} color="#c9c4b8" shadow={false} />
    <Box size={[1.55, 1.55, 0.2]} pos={[1.82, 1.72, -1.6]} color="#c9c4b8" shadow={false} />

    {/* Mirror Recessed Room Backdrop (gives true 3D depth to the reflection!) */}
    <Box size={[2.3, 2.2, 0.12]} pos={[0, 1.72, -3.1]} color="#b0aa9d" shadow={false} />
    <Box size={[0.12, 2.2, 1.6]} pos={[-1.12, 1.72, -2.35]} color="#9e988c" shadow={false} />
    <Box size={[0.12, 2.2, 1.6]} pos={[1.12, 1.72, -2.35]} color="#9e988c" shadow={false} />

    {/* Warm Mirror Frame & Top Vanity Light Bar */}
    <Box size={[2.22, 0.08, 0.14]} pos={[0, 2.48, -1.52]} color="#4a3c32" />
    <Box size={[2.22, 0.08, 0.14]} pos={[0, 0.96, -1.52]} color="#4a3c32" />
    <Box size={[0.08, 1.58, 0.14]} pos={[-1.08, 1.72, -1.52]} color="#4a3c32" />
    <Box size={[0.08, 1.58, 0.14]} pos={[1.08, 1.72, -1.52]} color="#4a3c32" />

    <Box size={[1.35, 0.08, 0.12]} pos={[0, 2.66, -1.42]} color="#fff2cc" emissive="#ffd88c" emissiveIntensity={1.8} shadow={false} />
    <pointLight position={[0, 2.45, -0.9]} color="#ffe0a8" intensity={6.5} distance={6.5} decay={2} />
    <pointLight position={[0, 2.35, -2.2]} color="#ffe0a8" intensity={5.2} distance={5.5} decay={2} />

    {/* Vanity Sink Counter & Toiletries */}
    <Box size={[2.5, 0.12, 0.72]} pos={[0, 0.88, -1.24]} color="#e6e2d8" />
    <Box size={[2.3, 0.82, 0.64]} pos={[0, 0.41, -1.28]} color="#6b5645" />
    {/* Faucet & Bottles */}
    <Cyl r={0.03} h={0.22} pos={[0, 1.04, -1.42]} color="#b4bcc4" />
    <Cyl r={0.045} h={0.18} pos={[0.68, 1.03, -1.25]} color="#6d8d94" />
    <Cyl r={0.04} h={0.14} pos={[0.82, 1.01, -1.22]} color="#c9956b" />
    <Cyl r={0.04} h={0.12} pos={[-0.72, 1.00, -1.25]} color="#d4c7b4" />
  </group>
);

