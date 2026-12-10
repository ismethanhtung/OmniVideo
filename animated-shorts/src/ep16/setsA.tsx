import React, { useMemo } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, V3 } from "../engine/Stage";
import { CityWindows, GlowPlane, Note, Silhouette, canvasTex } from "./setKit";

// ============================================================================
// 1. BEDROOM 12F — 2 a.m., bed, wall of "what if" notes, ceiling fan
// ============================================================================

const MoviePanel: React.FC<{ pos: V3; rot: V3; tint: string; w: number; h: number }> = ({ pos, rot, tint, w, h }) => {
  const tex = useMemo(
    () =>
      canvasTex(256, 160, (c) => {
        const g = c.createLinearGradient(0, 0, 256, 160);
        g.addColorStop(0, tint);
        g.addColorStop(1, "#0a0d12");
        c.fillStyle = g;
        c.fillRect(0, 0, 256, 160);
        c.fillStyle = "rgba(0,0,0,0.55)";
        c.fillRect(24, 96, 208, 8);
        c.fillRect(24, 112, 150, 6);
        c.beginPath();
        c.arc(208, 52, 14, 0, 6.28);
        c.fill();
      }),
    [tint]
  );
  return (
    <mesh position={pos} rotation={rot as V3} layers={LAYER_FX}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} transparent opacity={0.9} />
    </mesh>
  );
};

export const Bedroom12FSet: React.FC<{ mode?: "sleep" | "cinema"; time?: number }> = ({ mode = "sleep" }) => {
  const frame = useCurrentFrame();
  const fan = frame * 0.018;
  const phonePulse = 0.75 + 0.25 * Math.abs(Math.sin(frame * 0.05));

  return (
    <group>
      {/* shell */}
      <Box size={[5.6, 0.16, 5.6]} pos={[0, -0.08, -0.3]} color="#3a332c" rough={0.7} />
      <Box size={[5.6, 3.2, 0.18]} pos={[0, 1.52, -3.05]} color="#383a40" />
      <Box size={[0.18, 3.2, 5.6]} pos={[-2.72, 1.52, -0.3]} color="#32343a" />
      <Box size={[0.18, 3.2, 5.6]} pos={[2.72, 1.52, -0.3]} color="#32343a" />
      <Box size={[5.6, 0.14, 5.6]} pos={[0, 3.08, -0.3]} color="#26282d" />

      {/* bed */}
      <Box size={[2.25, 0.34, 2.45]} pos={[0, 0.17, -1.25]} color="#4a3a30" />
      <Box size={[2.15, 0.16, 2.35]} pos={[0, 0.42, -1.25]} color="#b9c3cc" />
      <Box size={[2.0, 0.2, 1.5]} pos={[0.02, 0.56, -1.32]} rot={[0, 0.03, 0]} color="#d5dde3" />
      <Box size={[1.8, 0.16, 0.62]} pos={[-0.04, 0.68, -1.92]} rot={[0, -0.06, 0.02]} color="#e3ebf0" />
      <Box size={[0.82, 0.16, 0.44]} pos={[-0.52, 0.55, -2.05]} rot={[0, 0.14, 0]} color="#f0e9dc" />
      <Box size={[0.76, 0.15, 0.42]} pos={[0.45, 0.54, -2.02]} rot={[0, -0.12, 0]} color="#e9dfcc" />
      <Box size={[2.35, 1.0, 0.14]} pos={[0, 0.85, -2.46]} color="#55402f" />
      <Box size={[2.4, 0.1, 0.2]} pos={[0, 1.38, -2.46]} color="#6b513c" />

      {/* nightstand + clock + phone */}
      <Box size={[0.66, 0.52, 0.52]} pos={[1.32, 0.26, -2.15]} color="#4b3a2e" />
      <Box size={[0.62, 0.04, 0.48]} pos={[1.32, 0.54, -2.15]} color="#5b473a" />
      <mesh position={[1.16, 0.72, -2.15]} rotation={[0, 0.28, 0]} layers={LAYER_FX}>
        <planeGeometry args={[0.24, 0.26]} />
        <meshBasicMaterial map={canvasTex(96, 104, (c) => {
          c.fillStyle = "#1a1a1e";
          c.fillRect(0, 0, 96, 104);
          c.fillStyle = "#ff6a5a";
          c.font = "bold 26px Menlo, monospace";
          c.textAlign = "center";
          c.fillText("02:07", 48, 60);
          c.fillStyle = "rgba(255,106,90,0.35)";
          c.fillRect(18, 72, 60, 4);
        })} />
      </mesh>
      <GlowPlane pos={[0.5, 0.66, -1.72]} rot={[-1.28, 0, 0.24]} size={[0.15, 0.3]} color="#8fd0ff" opacity={phonePulse} />
      <pointLight position={[0.5, 0.86, -1.6]} color="#7cc4ff" intensity={1.6} distance={2.2} decay={2} />

      {/* window on the right wall, cold city outside */}
      <Box size={[1.9, 1.55, 0.1]} pos={[2.66, 1.9, -1.2]} color="#1b2434" />
      <CityWindows pos={[2.62, 1.86, -1.2]} rotY={-Math.PI / 2} w={1.7} h={1.3} cols={9} rows={5} seed={3} />
      <Box size={[0.06, 1.7, 0.06]} pos={[2.6, 1.9, -1.2]} color="#8b8578" />
      <Box size={[0.06, 1.7, 1.95]} pos={[2.6, 1.9, -2.15]} color="#8b8578" />
      {/* sheer curtain */}
      <Box size={[0.04, 2.3, 0.75]} pos={[2.5, 1.8, -0.32]} rot={[0, 0.06, 0.02]} color="#c8c3b8" rough={0.98} />

      {/* the wall of "what if" notes */}
      <Note pos={[-1.72, 2.16, -2.92]} lines={["NẾU BỊ", "SA THẢI"]} rotZ={0.06} />
      <Note pos={[-1.15, 2.3, -2.92]} lines={["NẾU BỐ", "MẸ ỐM"]} rotZ={-0.05} h={0.26} w={0.22} />
      <Note pos={[-0.6, 2.12, -2.92]} lines={["NẾU..."]} rotZ={0.09} h={0.22} w={0.2} />
      <Note pos={[0.05, 2.28, -2.92]} lines={["NẾU", "KHÔNG CÒN", "YÊU"]} rotZ={-0.03} h={0.34} w={0.24} />
      <Note pos={[0.68, 2.14, -2.92]} lines={["NẾU MẤT", "TẤT CẢ"]} rotZ={0.05} h={0.26} />
      <Note pos={[1.4, 2.24, -2.92]} lines={["NẾU NGÀY", "MAI..."]} rotZ={-0.07} h={0.26} />

      {/* ceiling fan */}
      <group position={[0, 2.88, -0.75]} rotation={[0, fan, 0]}>
        <Cyl r={0.035} h={0.22} pos={[0, 0.11, 0]} color="#2c2d31" />
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            size={[0.92, 0.025, 0.16]}
            pos={[Math.cos((i * Math.PI * 2) / 3) * 0.5, -0.02, Math.sin((i * Math.PI * 2) / 3) * 0.5]}
            rot={[0, -(i * Math.PI * 2) / 3, 0]}
            color="#5a5d63"
          />
        ))}
      </group>

      {/* shot 2: the ceiling becomes a projection of worst cases */}
      {mode === "cinema" ? (
        <group>
          <MoviePanel pos={[-0.95, 2.32, -1.55]} rot={[-0.62, 0.12, 0.03]} tint="#7f2f36" w={1.15} h={0.68} />
          <MoviePanel pos={[0.1, 2.42, -1.05]} rot={[-0.58, -0.04, -0.02]} tint="#5c7f95" w={1.2} h={0.7} />
          <MoviePanel pos={[1.05, 2.3, -1.6]} rot={[-0.64, -0.14, 0.04]} tint="#2e4d74" w={1.05} h={0.64} />
          <pointLight position={[0, 2.15, -1.2]} color="#ff7b6e" intensity={1.2 + Math.sin(frame * 0.11) * 0.5} distance={3.4} decay={2} />
          <pointLight position={[-1.1, 2.1, -1.5]} color="#9fd8ff" intensity={0.9 + Math.sin(frame * 0.07 + 2) * 0.4} distance={3} decay={2} />
        </group>
      ) : null}
    </group>
  );
};

// ============================================================================
// 2. LOBBY MORNING — polished stone, mailboxes, hard sun
// ============================================================================

export const LobbyMorningSet: React.FC<{ sun?: number }> = ({ sun = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      <Box size={[8, 0.16, 8]} pos={[0, -0.08, -1.2]} color="#77797d" rough={0.22} />
      <Box size={[8, 3.6, 0.18]} pos={[0, 1.72, -3.5]} color="#b9b4aa" />
      <Box size={[0.18, 3.6, 8]} pos={[-4.0, 1.72, -1.2]} color="#a8a49b" />
      <Box size={[0.18, 3.6, 8]} pos={[4.0, 1.72, -1.2]} color="#a8a49b" />
      <Box size={[8, 0.14, 8]} pos={[0, 3.5, -1.2]} color="#cfc8bc" />

      {/* mailbox wall */}
      <Box size={[2.4, 1.5, 0.32]} pos={[-1.3, 1.45, -3.28]} color="#6f7479" />
      {Array.from({ length: 12 }).map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        return (
          <group key={i} position={[-2.22 + col * 0.62, 2.0 - row * 0.5, -3.1]}>
            <Box size={[0.54, 0.42, 0.08]} pos={[0, 0, 0]} color="#878c91" />
            <Box size={[0.34, 0.035, 0.02]} pos={[0, 0.08, 0.05]} color="#5c6166" emissive="#2a2c2e" />
            <mesh position={[0.18, -0.11, 0.05]} layers={LAYER_FX}>
              <planeGeometry args={[0.09, 0.05]} />
              <meshBasicMaterial color="#d8d2c2" />
            </mesh>
          </group>
        );
      })}

      {/* glass entrance, blown out by morning sun */}
      <Box size={[2.3, 2.9, 0.1]} pos={[2.35, 1.5, -3.42]} color="#8e8a80" />
      <GlowPlane pos={[2.35, 1.45, -3.33]} size={[2.1, 2.75]} color="#fff5dd" opacity={0.96} />
      <Box size={[0.1, 2.8, 0.12]} pos={[1.35, 1.5, -3.3]} color="#5f5b52" />
      <Box size={[0.1, 2.8, 0.12]} pos={[2.35, 1.5, -3.3]} color="#5f5b52" />
      <Box size={[0.1, 2.8, 0.12]} pos={[3.35, 1.5, -3.3]} color="#5f5b52" />
      <Box size={[2.1, 0.08, 0.12]} pos={[2.35, 2.8, -3.3]} color="#5f5b52" />

      {/* sun shafts + floor patches */}
      {[0, 1, 2, 3].map((i) => (
        <GlowPlane
          key={i}
          pos={[2.1 - i * 0.28, 0.012, -2.2 + i * 0.75]}
          rot={[-Math.PI / 2, 0, 0.5]}
          size={[0.5, 3.2]}
          color="#ffe9b8"
          opacity={0.24 * sun}
          layer={LAYER_FX}
        />
      ))}
      <pointLight position={[2.4, 2.4, -2.2]} color="#ffe6b8" intensity={3.2 * sun} distance={7} decay={2} />

      {/* plant + bench + notice board */}
      <group position={[3.15, 0, -2.35]}>
        <Cyl r={0.24} r2={0.3} h={0.44} pos={[0, 0.22, 0]} color="#8a5a3f" />
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.3) * 0.2, 0.72 + (i % 3) * 0.16, Math.sin(i * 1.3) * 0.18]} rotation={[0, i, 0.3 - i * 0.12]} castShadow>
            <coneGeometry args={[0.15, 0.62, 5]} />
            <meshStandardMaterial color={i % 2 ? "#41603f" : "#54774c"} roughness={0.9} />
          </mesh>
        ))}
      </group>
      <Box size={[1.7, 0.1, 0.48]} pos={[-2.55, 0.46, -2.5]} color="#7a5a3d" />
      <Box size={[0.12, 0.44, 0.42]} pos={[-3.3, 0.22, -2.5]} color="#5c4530" />
      <Box size={[0.12, 0.44, 0.42]} pos={[-1.8, 0.22, -2.5]} color="#5c4530" />
      <Box size={[1.7, 0.12, 0.06]} pos={[-2.55, 0.9, -2.72]} color="#6b4f36" />
      <Box size={[0.98, 0.7, 0.05]} pos={[-0.2, 1.82, -3.36]} color="#8a6b46" />
      <GlowPlane pos={[-0.2, 1.82, -3.32]} size={[0.84, 0.58]} color="#efe2c6" opacity={0.9} layer={LAYER_FX} />

      {/* guard behind a small desk, far left */}
      <Box size={[1.2, 0.9, 0.6]} pos={[-3.1, 0.45, -1.35]} color="#5c5a52" />
      <Silhouette pos={[-3.05, 0.9, -1.4]} seated color="#3a3c3f" scale={0.94} />
      <mesh position={[-3.05, 1.62, -1.32]} layers={LAYER_FX}>
        <planeGeometry args={[0.16, 0.1]} />
        <meshBasicMaterial color="#d8c9a8" />
      </mesh>

      {/* a child runs across the far end */}
      <Silhouette pos={[1.1 + Math.sin(frame * 0.03) * 0.5, 0, -3.0]} rotY={-1.2} scale={0.62} color="#4b4a48" />
    </group>
  );
};

// ============================================================================
// 3. OPEN OFFICE 8:10 — 24 desks, glass board, one cleaning cart
// ============================================================================

const DeskUnit: React.FC<{ pos: V3; screen?: string; glow?: number }> = ({ pos, screen = "#1a2530", glow = 0.5 }) => (
  <group position={pos}>
    <Box size={[1.25, 0.05, 0.72]} pos={[0, 0.74, 0]} color="#d7d3ca" />
    <Box size={[0.05, 0.72, 0.05]} pos={[-0.55, 0.37, -0.3]} color="#8b8c8e" />
    <Box size={[0.05, 0.72, 0.05]} pos={[0.55, 0.37, -0.3]} color="#8b8c8e" />
    <Box size={[0.05, 0.72, 0.05]} pos={[-0.55, 0.37, 0.3]} color="#8b8c8e" />
    <Box size={[0.05, 0.72, 0.05]} pos={[0.55, 0.37, 0.3]} color="#8b8c8e" />
    <Box size={[0.62, 0.4, 0.05]} pos={[0, 1.02, -0.2]} rot={[-0.12, 0, 0]} color="#24262b" />
    <GlowPlane pos={[0, 1.02, -0.16]} rot={[-0.12, 0, 0]} size={[0.56, 0.34]} color={screen} opacity={glow} layer={LAYER_FX} />
    <Box size={[0.2, 0.04, 0.14]} pos={[0, 0.79, -0.18]} color="#2a2c30" />
    {/* chair, turned away */}
    <Box size={[0.46, 0.07, 0.44]} pos={[0, 0.46, 0.38]} color="#3f434a" />
    <Box size={[0.44, 0.5, 0.07]} pos={[0, 0.7, 0.58]} color="#454a51" />
    <Cyl r={0.04} h={0.42} pos={[0, 0.24, 0.38]} color="#2c2e33" />
  </group>
);

export const OpenOffice810Set: React.FC<{ crowd?: number; sun?: number }> = ({ crowd = 0, sun = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      <Box size={[9, 0.14, 10]} pos={[0, -0.07, -0.8]} color="#8f959c" rough={0.5} />
      <Box size={[9, 0.12, 10]} pos={[0, 3.1, -0.8]} color="#d7dade" />
      <Box size={[9, 3.2, 0.16]} pos={[0, 1.55, -3.9]} color="#c6cbd1" />
      <Box size={[0.16, 3.2, 10]} pos={[-4.5, 1.55, -0.8]} color="#bcc1c7" />
      <Box size={[0.16, 3.2, 10]} pos={[4.5, 1.55, -0.8]} color="#bcc1c7" />

      {/* glazed city wall at the back */}
      {Array.from({ length: 5 }).map((_, i) => (
        <group key={i}>
          <Box size={[1.7, 2.4, 0.06]} pos={[-3.4 + i * 1.7, 1.55, -3.78]} color="#8d98a4" />
          <GlowPlane pos={[-3.4 + i * 1.7, 1.55, -3.72]} size={[1.56, 2.24]} color="#dfe9f2" opacity={0.72 + sun * 0.2} />
        </group>
      ))}
      <Box size={[9, 0.12, 0.16]} pos={[0, 2.78, -3.72]} color="#5d636a" />
      <Box size={[0.12, 2.6, 0.16]} pos={[-4.3, 1.55, -3.72]} color="#5d636a" />

      {/* ceiling light strips */}
      {[-2.4, 0, 2.4].map((x) =>
        [-2.6, -0.4, 1.8].map((z) => (
          <group key={`${x}-${z}`} position={[x, 2.94, z]}>
            <Box size={[0.28, 0.05, 1.9]} pos={[0, 0, 0]} color="#f4f8ff" emissive="#dfeaff" emissiveIntensity={1.6} shadow={false} />
            <pointLight position={[0, -0.3, 0]} color="#e8f1ff" intensity={1.6} distance={5.4} decay={2} />
          </group>
        ))
      )}

      {/* rows of desks */}
      {[-2.55, -0.85, 0.85].map((x) =>
        [-2.6, -0.9].map((z) => <DeskUnit key={`${x}-${z}`} pos={[x, 0, z]} screen={z < -2 ? "#223240" : "#18222c"} />)
      )}
      {/* Ling's own desk, centre */}
      <DeskUnit pos={[0.05, 0, -0.7]} screen="#2a4a63" glow={0.85} />
      {/* foreground row, backs to camera, blurred */}
      {[-1.7, 0.3, 2.2].map((x) => (
        <group key={x} position={[x, 0, 1.3]}>
          <Box size={[1.3, 0.06, 0.76]} pos={[0, 0.74, 0]} color="#cfccc4" />
          <Box size={[0.46, 0.52, 0.08]} pos={[0, 0.74, 0.42]} color="#3c4149" />
          <Silhouette pos={[0, 0.05, 0.5]} seated color="#4a4d52" scale={0.92} />
        </group>
      ))}

      {/* glass board on the left wall, red arrows */}
      <Box size={[0.05, 1.7, 3.2]} pos={[-4.4, 1.6, -1.5]} color="#dde3e7" />
      <mesh position={[-4.36, 1.62, -1.5]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[3.0, 1.5]} />
        <meshBasicMaterial
          map={canvasTex(512, 256, (c) => {
            c.fillStyle = "#f2f5f6";
            c.fillRect(0, 0, 512, 256);
            c.strokeStyle = "#c23a34";
            c.lineWidth = 4;
            const pts = [[40, 190], [150, 120], [240, 160], [330, 70], [450, 110]];
            c.beginPath();
            pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])));
            c.stroke();
            pts.slice(1).forEach((p) => {
              c.beginPath();
              c.moveTo(p[0] - 9, p[1] + 12);
              c.lineTo(p[0], p[1]);
              c.lineTo(p[0] + 9, p[1] + 12);
              c.stroke();
            });
            c.strokeStyle = "#3d4750";
            c.lineWidth = 3;
            [[60, 60], [90, 92], [130, 58], [420, 190], [450, 160]].forEach(([x, y], k) => {
              c.beginPath();
              c.moveTo(x, y);
              c.lineTo(x + 46 + (k % 3) * 12, y);
              c.stroke();
            });
          })}
          transparent
        />
      </mesh>

      {/* water cooler + cleaning cart + plants */}
      <group position={[-3.8, 0, 0.6]}>
        <Cyl r={0.2} h={0.95} pos={[0, 0.48, 0]} color="#dfe3e6" />
        <Cyl r={0.14} h={0.4} pos={[0, 1.1, 0]} color="#8fc3dd" />
      </group>
      <group position={[3.4, 0, -2.6]}>
        <Box size={[0.7, 0.5, 0.44]} pos={[0, 0.3, 0]} color="#5c6168" />
        <Cyl r={0.03} h={1.2} pos={[0, 1.05, 0]} color="#8b9098" />
        <Box size={[0.5, 0.04, 0.3]} pos={[0, 0.6, 0]} color="#d4b04a" />
      </group>
      <group position={[4.0, 0, 1.6]}>
        <Cyl r={0.26} r2={0.32} h={0.5} pos={[0, 0.25, 0]} color="#8a5a3f" />
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.5) * 0.22, 0.8 + (i % 2) * 0.2, Math.sin(i * 1.5) * 0.2]} rotation={[0, i, 0.2]} castShadow>
            <coneGeometry args={[0.16, 0.7, 5]} />
            <meshStandardMaterial color="#43663f" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* shot 5: colleagues arrive */}
      {crowd > 0
        ? [
            { x: -2.2, z: 0.9, s: 1.0 },
            { x: 1.9, z: 0.4, s: 0.96 },
            { x: -0.4, z: 1.7, s: 1.05 },
          ].map((p, i) => (
            <Silhouette key={i} pos={[p.x + Math.sin(frame * 0.02 + i) * 0.03, 0, p.z]} rotY={Math.PI + (i - 1) * 0.3} scale={p.s} color="#3f434a" />
          ))
        : null}
      {sun > 0 ? <pointLight position={[3.2, 2.0, -1.4]} color="#ffdca8" intensity={4 * sun} distance={9} decay={2} /> : null}
      {sun > 0
        ? [0, 1, 2, 3].map((i) => (
            <GlowPlane key={i} pos={[0.6 + i * 0.7, 0.012, -1.2 + i * 0.55]} rot={[-Math.PI / 2, 0, 0.55]} size={[0.4, 2.6]} color="#ffe2b0" opacity={0.22 * sun} layer={LAYER_FX} />
          ))
        : null}
    </group>
  );
};

// ============================================================================
// 4. CORNER CAFÉ — rain on the glass, amber pendants
// ============================================================================

export const CornerCafeSet: React.FC<{ rain?: number; friendIn?: number }> = ({ rain = 1, friendIn = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      <Box size={[7, 0.12, 7]} pos={[0, -0.06, -0.8]} color="#5a4030" rough={0.6} />
      <Box size={[7, 3.0, 0.16]} pos={[0, 1.45, -3.3]} color="#3d2c22" />
      <Box size={[0.16, 3.0, 7]} pos={[-3.4, 1.45, -0.8]} color="#3a2a20" />

      {/* rainy window wall */}
      <Box size={[5.0, 2.2, 0.08]} pos={[-0.6, 1.6, -3.2]} color="#2b2a2c" />
      <GlowPlane pos={[-0.6, 1.6, -3.11]} size={[4.8, 2.0]} color="#24405a" opacity={0.9} tex={canvasTex(512, 256, (c) => {
        const g = c.createLinearGradient(0, 0, 0, 256);
        g.addColorStop(0, "#2c4b66");
        g.addColorStop(1, "#16283a");
        c.fillStyle = g;
        c.fillRect(0, 0, 512, 256);
        for (let i = 0; i < 34; i++) {
          c.fillStyle = `rgba(180,215,240,${0.05 + (i % 5) * 0.02})`;
          c.fillRect((i * 37.3) % 500, (i * 61.7) % 240, 3, 40 + (i % 7) * 12);
        }
      })} />
      <Box size={[0.1, 2.3, 0.1]} pos={[-0.6, 1.6, -3.08]} color="#5d4330" />
      <Box size={[4.9, 0.08, 0.08]} pos={[-0.6, 2.65, -3.08]} color="#5d4330" />
      <Box size={[4.9, 0.08, 0.08]} pos={[-0.6, 0.56, -3.08]} color="#5d4330" />

      {/* counter on the right */}
      <Box size={[1.9, 1.05, 3.4]} pos={[2.45, 0.52, -1.5]} color="#6b4a32" />
      <Box size={[2.05, 0.09, 3.55]} pos={[2.45, 1.09, -1.5]} color="#8a6544" />
      <Box size={[1.9, 0.9, 0.12]} pos={[2.45, 0.5, -3.2]} color="#5c3e2b" />
      {/* espresso machine */}
      <Box size={[0.62, 0.44, 0.5]} pos={[2.3, 1.36, -2.35]} color="#8f9296" rough={0.35} />
      <Cyl r={0.09} h={0.18} pos={[2.3, 1.18, -2.1]} color="#3c3f42" />
      <Box size={[0.44, 0.06, 0.3]} pos={[2.3, 1.14, -2.0]} color="#6c6f73" />
      {/* glass shelf + cups */}
      <Box size={[1.7, 0.05, 0.3]} pos={[2.45, 2.0, -3.12]} color="#7c5a3d" />
      {[-0.45, 0, 0.45].map((dx, i) => (
        <Cyl key={i} r={0.05} r2={0.07} h={0.16} pos={[2.45 + dx, 2.11, -3.1]} color="#d9cbb4" />
      ))}
      {/* hanging pendant lamps */}
      {[-1.1, 0.1, 1.3].map((x, i) => (
        <group key={i} position={[x, 0, -1.35]}>
          <Cyl r={0.012} h={1.0} pos={[0, 2.5, 0]} color="#2c2622" />
          <Cyl r={0.14} r2={0.06} h={0.22} pos={[0, 1.98, 0]} color="#2f2a24" />
          <Cyl r={0.08} h={0.04} pos={[0, 1.88, 0]} color="#ffd9a0" emissive="#ffc87a" emissiveIntensity={2.4} />
          <pointLight position={[0, 1.8, 0]} color="#ffcf8e" intensity={2.4} distance={4.2} decay={2} />
        </group>
      ))}

      {/* Ling's table, foreground-left; empty chair opposite */}
      <Cyl r={0.52} r2={0.52} h={0.06} pos={[-0.55, 0.76, -0.6]} color="#7a5638" />
      <Cyl r={0.05} h={0.74} pos={[-0.55, 0.38, -0.6]} color="#4b3a2b" />
      <Cyl r={0.56} r2={0.56} h={0.06} pos={[0.55, 0.76, -1.15]} color="#7a5638" />
      <Cyl r={0.05} h={0.74} pos={[0.55, 0.38, -1.15]} color="#4b3a2b" />
      {/* notebook + two cups */}
      <mesh position={[-0.62, 0.8, -0.55]} rotation={[-1.5, 0, 0.2]} castShadow>
        <boxGeometry args={[0.3, 0.22, 0.03]} />
        <meshStandardMaterial color="#e5d8bd" roughness={0.95} />
      </mesh>
      <Cyl r={0.06} r2={0.05} h={0.11} pos={[-0.45, 0.85, -0.68]} color="#e8ddc7" />
      <Cyl r={0.06} r2={0.05} h={0.11} pos={[-0.28, 0.85, -0.5]} color="#e8ddc7" />

      {/* empty chair facing Ling (over the shoulder) */}
      <group position={[-0.55, 0, 0.25]}>
        <Box size={[0.5, 0.06, 0.48]} pos={[0, 0.46, 0]} color="#4b3a2c" />
        <Box size={[0.5, 0.62, 0.07]} pos={[0, 0.78, 0.28]} color="#54402f" />
        <Box size={[0.05, 0.46, 0.05]} pos={[-0.23, 0.22, 0]} color="#3f3025" />
        <Box size={[0.05, 0.46, 0.05]} pos={[0.23, 0.22, 0]} color="#3f3025" />
      </group>

      {/* the friend, walking in from the door then sitting */}
      {friendIn > 0 ? (
        <group
          position={[
            interpolate2(friendIn, 0, 0.55, 1.6, -0.55),
            0,
            interpolate2(friendIn, 0, 0.55, -2.9, -0.05),
          ]}
          rotation={[0, interpolate2(friendIn, 0, 0.55, 0.35, 0), 0]}
        >
          <Silhouette pos={[0, 0, 0]} seated={friendIn > 0.92} color="#43372f" scale={0.98} />
        </group>
      ) : null}

      {/* rain outside, seen as streaks on the glass */}
      {rain > 0 ? <RainOnGlass intensity={rain} /> : null}
      <pointLight position={[-0.6, 2.2, -2.6]} color="#7fb4d6" intensity={0.7} distance={5} decay={2} />
    </group>
  );
};

const interpolate2 = (v: number, a: number, b: number, c: number, d: number) => {
  const u = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return c + (d - c) * (u * u * (3 - 2 * u));
};

const RainOnGlass: React.FC<{ intensity: number }> = ({ intensity }) => {
  const frame = useCurrentFrame();
  return (
    <group position={[-0.6, 1.6, -3.11]}>
      {Array.from({ length: 26 }).map((_, i) => {
        const y = 1.0 - (((i * 0.173 + frame * 0.004 * (1 + (i % 3))) % 1) * 1.9);
        return (
          <mesh key={i} position={[-2.3 + ((i * 0.61) % 4.6), y, 0.01]} layers={LAYER_FX}>
            <planeGeometry args={[0.01, 0.1 + (i % 4) * 0.04]} />
            <meshBasicMaterial color="#cfe6f5" transparent opacity={0.4 * intensity} />
          </mesh>
        );
      })}
    </group>
  );
};

// ============================================================================
// 5. BASEMENT PARKING — flickering tube, cutaway car, wet concrete
// ============================================================================

export const BasementParkingSet: React.FC<{ flicker?: number; time?: number }> = ({ flicker = 1 }) => {
  const frame = useCurrentFrame();
  const lamp = Math.max(0.15, Math.min(1, flicker * (0.62 + 0.38 * Math.sin(frame * 0.9) * Math.sin(frame * 0.37 + 1.2))));

  return (
    <group>
      <Box size={[9, 0.14, 11]} pos={[0, -0.07, -1.4]} color="#4b4e52" rough={0.42} />
      <Box size={[9, 0.12, 11]} pos={[0, 2.95, -1.4]} color="#3b3e42" />
      <Box size={[9, 3.0, 0.16]} pos={[0, 1.45, -6.0]} color="#3f4246" />
      <Box size={[0.16, 3.0, 11]} pos={[-4.5, 1.45, -1.4]} color="#3d4044" />
      <Box size={[0.16, 3.0, 11]} pos={[4.5, 1.45, -1.4]} color="#3d4044" />

      {/* concrete columns */}
      {[[-2.6, -1.4], [2.6, -1.4], [-2.6, -4.4], [2.6, -4.4]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <Box size={[0.52, 2.95, 0.52]} pos={[0, 1.47, 0]} color="#5b5e61" />
          <Box size={[0.62, 0.1, 0.62]} pos={[0, 2.9, 0]} color="#46494c" />
          <Box size={[0.62, 0.16, 0.62]} pos={[0, 0.08, 0]} color="#3c3f42" />
        </group>
      ))}

      {/* floor markings */}
      {[-1.9, 0.2, 2.3].map((z, i) => (
        <Box key={i} size={[6.4, 0.01, 0.09]} pos={[0, 0.008, z - 1.4]} color="#a89443" shadow={false} />
      ))}
      <Box size={[0.09, 0.01, 6.5]} pos={[-2.4, 0.008, -2.2]} color="#a89443" shadow={false} />

      {/* puddles reflecting the tube */}
      {[[-2.0, -3.9], [2.0, -0.6], [0.5, -5.0]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.012, z]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.9 + i * 0.3, 0.5 + i * 0.2]} />
          <meshBasicMaterial color="#6fae93" transparent opacity={0.32} />
        </mesh>
      ))}

      {/* ceiling tubes, one flickering */}
      {[[-1.8, -0.2], [1.8, -2.2], [-1.8, -4.2]].map(([x, z], i) => {
        const on = i === 1 ? lamp : 0.9;
        return (
          <group key={i} position={[x, 2.82, z]}>
            <Box size={[0.12, 0.1, 1.6]} pos={[0, 0, 0]} color="#e6f2e8" emissive="#c8f0d4" emissiveIntensity={2 * on} shadow={false} />
            <pointLight position={[0, -0.28, 0]} color="#bdeccc" intensity={2.6 * on} distance={6.2} decay={2} />
          </group>
        );
      })}

      {/* EXIT sign */}
      <GlowPlane pos={[-3.8, 2.6, -2.4]} rot={[0, Math.PI / 2, 0]} size={[0.7, 0.3]} color="#54e08c" opacity={0.95} layer={LAYER_FX} />
      <pointLight position={[-3.5, 2.5, -2.4]} color="#54e08c" intensity={0.45} distance={3} decay={2} />

      {/* parked mopeds, far back */}
      {[[-3.2, -4.6], [3.2, -4.6]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, i ? -0.3 : 0.3, 0]}>
          <Cyl r={0.22} h={0.08} pos={[-0.35, 0.24, 0]} color="#22242a" rot={[0, 0, Math.PI / 2]} />
          <Cyl r={0.22} h={0.08} pos={[0.35, 0.24, 0]} color="#22242a" rot={[0, 0, Math.PI / 2]} />
          <Box size={[0.72, 0.18, 0.22]} pos={[0, 0.5, 0]} color="#3a4350" />
          <Box size={[0.24, 0.1, 0.3]} pos={[0.24, 0.62, 0]} color="#2c313a" />
        </group>
      ))}

      {/* the car — cutaway side, facing +z, Ling behind the wheel */}
      <group position={[0, 0, -1.0]}>
        <Box size={[2.0, 0.42, 3.9]} pos={[0, 0.46, -0.2]} color="#3a4450" />
        <Box size={[1.85, 0.42, 1.5]} pos={[0, 0.9, -0.8]} color="#2f3944" />
        <Box size={[1.85, 0.1, 1.55]} pos={[0, 1.46, -0.8]} color="#3f4a56" />
        {/* pillars */}
        {[[-0.88, -0.15], [0.88, -0.15], [-0.88, -1.45], [0.88, -1.45]].map(([x, z], i) => (
          <Box key={i} size={[0.09, 0.56, 0.09]} pos={[x, 1.18, z]} color="#2a333d" />
        ))}
        {/* windshield */}
        <mesh position={[0, 1.16, 0.02]} rotation={[-0.38, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.72, 0.62]} />
          <meshBasicMaterial color="#8fb6cf" transparent opacity={0.24} />
        </mesh>
        {/* seats + wheel */}
        <Box size={[0.44, 0.12, 0.42]} pos={[-0.35, 0.82, -0.5]} color="#24282e" />
        <Box size={[0.44, 0.5, 0.1]} pos={[-0.35, 1.08, -0.72]} rot={[-0.18, 0, 0]} color="#24282e" />
        <Cyl r={0.16} r2={0.16} h={0.04} pos={[-0.35, 1.06, 0.16]} rot={[1.35, 0, 0]} color="#1d2024" />
        {/* Ling, behind the wheel */}
        <group position={[-0.35, 0.12, -0.55]}>
          <Driver />
        </group>
        {/* headlights */}
        <GlowPlane pos={[-0.68, 0.62, 1.76]} rot={[0, 0, 0]} size={[0.34, 0.16]} color="#ffe9b8" opacity={0.95} layer={LAYER_FX} />
        <GlowPlane pos={[0.68, 0.62, 1.76]} rot={[0, 0, 0]} size={[0.34, 0.16]} color="#ffe9b8" opacity={0.95} layer={LAYER_FX} />
        <pointLight position={[0, 0.7, 2.0]} color="#ffe2b0" intensity={1.4} distance={4} decay={2} />
        {/* phone glow in his hands */}
        <pointLight position={[-0.35, 1.0, -0.2]} color="#7cc4ff" intensity={1.1} distance={1.6} decay={2} />
      </group>
    </group>
  );
};

// tiny local driver body: only used inside the car, so it never leaves the seat
import { LingStickman3D } from "../shared/LingStickman3D";
const Driver: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  return <LingStickman3D pos={[0, 0, 0]} rotY={0} mood="anxious" pose="sit-phone" time={t} scale={0.9} headTilt={[0.1, 0.05, 0]} />;
};
