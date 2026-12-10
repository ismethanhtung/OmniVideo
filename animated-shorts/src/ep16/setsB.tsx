import React from "react";
import { useCurrentFrame } from "remotion";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, V3 } from "../engine/Stage";
import { LingStickman3D } from "../shared/LingStickman3D";
import { CityWindows, GlowPlane, Note, Silhouette, Rain, canvasTex } from "./setKit";

// ============================================================================
// 6. CLINIC WAITING ROOM — blue chairs, red number board, fish tank
// ============================================================================

export const ClinicWaitingSet: React.FC<{ number?: string; pulse?: number }> = ({ number = "047", pulse = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      <Box size={[9, 0.14, 8]} pos={[0, -0.07, -0.6]} color="#b6c2c2" rough={0.28} />
      <Box size={[9, 3.2, 0.16]} pos={[0, 1.55, -3.6]} color="#dfe9e6" />
      <Box size={[0.16, 3.2, 8]} pos={[-4.5, 1.55, -0.6]} color="#d6e1de" />
      <Box size={[0.16, 3.2, 8]} pos={[4.5, 1.55, -0.6]} color="#d6e1de" />
      <Box size={[9, 0.1, 8]} pos={[0, 3.14, -0.6]} color="#eef3f1" />

      {/* number board */}
      <Box size={[1.9, 0.8, 0.1]} pos={[-1.6, 2.35, -3.48]} color="#262a2d" />
      <mesh position={[-1.6, 2.35, -3.41]} layers={LAYER_FX}>
        <planeGeometry args={[1.7, 0.62]} />
        <meshBasicMaterial
          map={canvasTex(256, 96, (c) => {
            c.fillStyle = "#141719";
            c.fillRect(0, 0, 256, 96);
            c.fillStyle = "#ff4a38";
            c.font = "bold 54px Menlo, monospace";
            c.textAlign = "center";
            c.fillText(number, 128, 66);
            c.fillStyle = "#cfd8d6";
            c.font = "13px Arial";
            c.fillText("PHÒNG KHÁM", 128, 16);
          })}
          transparent
        />
      </mesh>
      <pointLight position={[-1.6, 2.2, -3.1]} color="#ff5a44" intensity={0.4 + pulse * 0.5} distance={2.2} decay={2} />

      {/* corridor door, white */}
      <Box size={[1.0, 2.2, 0.1]} pos={[3.2, 1.1, -3.5]} color="#eef0ec" />
      <Box size={[0.06, 0.06, 0.12]} pos={[2.9, 1.1, -3.42]} color="#a8aaa6" />
      <GlowPlane pos={[3.2, 1.55, -3.43]} size={[0.72, 1.1]} color="#ffffff" opacity={0.25} layer={LAYER_FX} />

      {/* seats: 2 rows of blue plastic chairs */}
      {[-2.6, -1.5, -0.4, 0.7, 1.8, 2.9].map((x, i) => (
        <group key={i} position={[x, 0, -2.15]}>
          <Box size={[0.58, 0.08, 0.5]} pos={[0, 0.44, 0]} color={i % 2 ? "#3f6f86" : "#3a687e"} />
          <Box size={[0.58, 0.62, 0.07]} pos={[0, 0.75, -0.24]} rot={[0.08, 0, 0]} color={i % 2 ? "#39657a" : "#345e72"} />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.24, 0.22, 0]} color="#7c878a" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.24, 0.22, 0]} color="#7c878a" />
          <Box size={[0.05, 0.44, 0.05]} pos={[-0.24, 0.22, 0.2]} color="#7c878a" />
          <Box size={[0.05, 0.44, 0.05]} pos={[0.24, 0.22, 0.2]} color="#7c878a" />
        </group>
      ))}
      {/* second row, half seen */}
      {[-2.0, -0.9, 0.2, 1.3, 2.4].map((x, i) => (
        <group key={`b${i}`} position={[x, 0, -0.9]}>
          <Box size={[0.56, 0.08, 0.48]} pos={[0, 0.44, 0]} color="#39647a" />
          <Box size={[0.56, 0.6, 0.07]} pos={[0, 0.74, -0.23]} color="#33596d" />
        </group>
      ))}

      {/* patients */}
      <Silhouette pos={[-2.6, 0.02, -2.0]} seated color="#4a5560" scale={0.88} />
      <Silhouette pos={[2.9, 0.02, -2.0]} seated color="#3f4a52" scale={1.0} lean={0.4} />
      <Silhouette pos={[1.8, 0.02, -1.98]} seated color="#5a5f63" scale={0.6} />
      {/* kid swinging legs */}
      <mesh position={[1.8, 0.32, -1.72]} rotation={[0.2, 0, 0.3 + Math.sin(frame * 0.12) * 0.2]}>
        <cylinderGeometry args={[0.05, 0.05, 0.42, 8]} />
        <meshStandardMaterial color="#5a5f63" roughness={0.9} />
      </mesh>

      {/* fish tank */}
      <group position={[-3.55, 0, -2.9]}>
        <Box size={[1.0, 0.7, 0.5]} pos={[0, 0.9, 0]} color="#7c8a90" />
        <Box size={[0.92, 0.56, 0.42]} pos={[0, 0.92, 0]} color="#2f6d7a" rough={0.15} />
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[-0.25 + ((frame * 0.006 + i * 0.33) % 0.6), 0.9 + Math.sin(frame * 0.05 + i) * 0.08, 0.16]} layers={LAYER_FX}>
            <sphereGeometry args={[0.05, 10, 8]} />
            <meshBasicMaterial color="#ff9c4a" />
          </mesh>
        ))}
        <pointLight position={[0, 1.0, 0.4]} color="#8fd8e8" intensity={0.5} distance={1.6} decay={2} />
      </group>

      {/* magazine rack + plant + clock */}
      <Box size={[0.7, 0.9, 0.3]} pos={[4.05, 0.45, -1.2]} rot={[0, -0.3, 0]} color="#8a8f92" />
      {[-0.2, 0, 0.2].map((dx, i) => (
        <mesh key={i} position={[4.02 + dx, 0.62 + i * 0.14, -1.05]} rotation={[-1.3, -0.3, 0.05]} castShadow>
          <boxGeometry args={[0.2, 0.26, 0.02]} />
          <meshStandardMaterial color={["#c9b88e", "#a9b8c6", "#c6a9a9"][i]} roughness={0.95} />
        </mesh>
      ))}
      <group position={[-4.0, 0, -0.4]}>
        <Cyl r={0.2} r2={0.26} h={0.4} pos={[0, 0.2, 0]} color="#8d8f8a" />
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.5) * 0.2, 0.66 + (i % 2) * 0.2, Math.sin(i * 1.5) * 0.2]} rotation={[0, i, 0.2]} castShadow>
            <coneGeometry args={[0.14, 0.72, 5]} />
            <meshStandardMaterial color="#4b6b4a" roughness={0.9} />
          </mesh>
        ))}
      </group>
      <Cyl r={0.22} h={0.04} pos={[0.9, 2.75, -3.5]} rot={[Math.PI / 2, 0, 0]} color="#f0f2ee" />
      <GlowPlane pos={[0.9, 2.75, -3.47]} size={[0.36, 0.36]} color="#f6f7f3" opacity={0.9} layer={LAYER_FX} />

      {/* ceiling tubes */}
      {[-2.6, 0, 2.6].map((x, i) => (
        <group key={i} position={[x, 3.02, -1.8]}>
          <Box size={[1.9, 0.05, 0.22]} pos={[0, 0, 0]} color="#f4fbfa" emissive="#e4f6f2" emissiveIntensity={1.4} shadow={false} />
          <pointLight position={[0, -0.26, 0]} color="#e8f6f2" intensity={1.5} distance={6} decay={2} />
        </group>
      ))}
    </group>
  );
};

// ============================================================================
// 7. CLASSROOM PAST — 9 years old, green board, rain on the windows
// ============================================================================

export const ClassroomPastSet: React.FC<{ classLaugh?: number }> = ({ classLaugh = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      <Box size={[9, 0.16, 9]} pos={[0, -0.08, -0.6]} color="#6b4e33" rough={0.7} />
      <Box size={[9, 3.4, 0.16]} pos={[0, 1.65, -4.2]} color="#a89a7c" />
      <Box size={[0.16, 3.4, 9]} pos={[-4.5, 1.65, -0.6]} color="#9d9178" />
      <Box size={[0.16, 3.4, 9]} pos={[4.5, 1.65, -0.6]} color="#9d9178" />
      <Box size={[9, 0.12, 9]} pos={[0, 3.36, -0.6]} color="#8d8168" />

      {/* green chalkboard */}
      <Box size={[6.2, 1.9, 0.1]} pos={[-0.4, 1.85, -4.08]} color="#3f5c46" />
      <Box size={[6.4, 0.08, 0.16]} pos={[-0.4, 0.88, -4.04]} color="#7a6547" />
      <mesh position={[-0.4, 1.86, -4.01]} layers={LAYER_FX}>
        <planeGeometry args={[5.9, 1.65]} />
        <meshBasicMaterial
          map={canvasTex(640, 190, (c) => {
            c.fillStyle = "#3d5a44";
            c.fillRect(0, 0, 640, 190);
            c.strokeStyle = "rgba(235,238,220,0.5)";
            c.lineWidth = 2;
            for (let i = 0; i < 7; i++) {
              c.beginPath();
              c.moveTo(40, 32 + i * 22);
              c.lineTo(250 + (i % 3) * 90, 32 + i * 22);
              c.stroke();
            }
            c.strokeStyle = "rgba(240,240,225,0.8)";
            c.lineWidth = 3;
            c.beginPath();
            c.moveTo(360, 52);
            c.lineTo(360, 150);
            c.moveTo(340, 70);
            c.lineTo(380, 70);
            c.stroke();
            c.beginPath();
            c.arc(450, 100, 42, 0, 6.28);
            c.stroke();
          })}
          transparent
        />
      </mesh>
      {/* hanging map with a curled edge */}
      <Box size={[1.1, 1.4, 0.05]} pos={[3.55, 2.05, -4.12]} color="#cfc19c" />
      <mesh position={[3.55, 2.05, -4.06]} layers={LAYER_FX}>
        <planeGeometry args={[1.0, 1.3]} />
        <meshBasicMaterial
          map={canvasTex(160, 200, (c) => {
            c.fillStyle = "#d6c79f";
            c.fillRect(0, 0, 160, 200);
            c.fillStyle = "#a8563f";
            c.beginPath();
            c.moveTo(42, 30);
            c.lineTo(58, 54);
            c.lineTo(44, 86);
            c.lineTo(62, 124);
            c.lineTo(52, 164);
            c.lineTo(82, 176);
            c.lineTo(94, 120);
            c.lineTo(112, 92);
            c.lineTo(106, 48);
            c.lineTo(78, 24);
            c.closePath();
            c.fill();
            c.strokeStyle = "rgba(80,60,40,0.4)";
            c.strokeRect(4, 4, 152, 192);
          })}
          transparent
        />
      </mesh>

      {/* rain windows on the left */}
      {[0, 1].map((i) => (
        <group key={i} position={[-4.4, 2.0, -2.9 + i * 2.0]}>
          <Box size={[0.08, 1.7, 1.6]} pos={[0, 0, 0]} color="#5f5a48" />
          <GlowPlane pos={[0.08, 0, 0]} rot={[0, Math.PI / 2, 0]} size={[1.45, 1.55]} color="#587a8a" opacity={0.9} />
          {Array.from({ length: 10 }).map((_, k) => (
            <mesh key={k} position={[0.1, 0.7 - (((k * 0.23 + frame * 0.006) % 1) * 1.4), -0.6 + ((k * 0.37) % 1.2)]} layers={LAYER_FX}>
              <planeGeometry args={[0.01, 0.16]} />
              <meshBasicMaterial color="#cfe6ef" transparent opacity={0.4} />
            </mesh>
          ))}
          <pointLight position={[0.7, 0.2, 0]} color="#7faec4" intensity={0.8} distance={3.5} decay={2} />
        </group>
      ))}

      {/* teacher desk + chair */}
      <group position={[3.1, 0, -3.2]}>
        <Box size={[1.3, 0.08, 0.6]} pos={[0, 0.8, 0]} color="#7a5a3c" />
        <Box size={[1.2, 0.7, 0.5]} pos={[0, 0.38, 0]} color="#6b4e34" />
        <Box size={[0.3, 0.16, 0.22]} pos={[-0.2, 0.92, 0]} color="#d9cfb5" />
      </group>

      {/* rows of desks, backs to camera */}
      {[
        [-2.6, 0.5], [-1.0, 0.5], [0.6, 0.5], [2.2, 0.5],
        [-2.6, 1.9], [-1.0, 1.9], [0.6, 1.9], [2.2, 1.9],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z - 1.0]}>
          <Box size={[1.15, 0.06, 0.56]} pos={[0, 0.68, 0]} color="#92704a" />
          <Box size={[0.06, 0.62, 0.06]} pos={[-0.48, 0.34, -0.2]} color="#6f5439" />
          <Box size={[0.06, 0.62, 0.06]} pos={[0.48, 0.34, -0.2]} color="#6f5439" />
          <Box size={[0.06, 0.62, 0.06]} pos={[-0.48, 0.34, 0.22]} color="#6f5439" />
          <Box size={[0.06, 0.62, 0.06]} pos={[0.48, 0.34, 0.22]} color="#6f5439" />
          <Silhouette pos={[0, 0.05, 0.34]} seated color={i % 3 === 0 ? "#4b4a45" : "#3f4147"} scale={0.78 + (i % 2) * 0.06} />
        </group>
      ))}

      {/* fans + light */}
      {[-1.6, 1.6].map((x, i) => (
        <group key={i} position={[x, 3.16, -1.2]} rotation={[0, frame * 0.01 * (i ? 1 : -1), 0]}>
          <Cyl r={0.03} h={0.16} pos={[0, 0.1, 0]} color="#3c3c38" />
          {[0, 1, 2].map((k) => (
            <Box key={k} size={[0.8, 0.02, 0.14]} pos={[Math.cos((k * 2.1)) * 0.42, -0.02, Math.sin((k * 2.1)) * 0.42]} rot={[0, -k * 2.1, 0]} color="#6a675e" />
          ))}
        </group>
      ))}
      <pointLight position={[0, 2.9, -1.4]} color="#ffe4b0" intensity={1.2} distance={8} decay={2} />
      {classLaugh > 0 ? <pointLight position={[0, 1.6, 0.5]} color="#ffcf8a" intensity={classLaugh * 0.5} distance={5} decay={2} /> : null}
    </group>
  );
};

// ============================================================================
// 8. KITCHEN PAST — formica table, old fridge, one yellow tube, mother's sigh
// ============================================================================

export const KitchenPastSet: React.FC<{ sigh?: number; time?: number }> = ({ sigh = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  return (
    <group>
      <Box size={[5.4, 0.14, 5.2]} pos={[0, -0.07, -0.5]} color="#5e5548" rough={0.6} />
      <Box size={[5.4, 3.0, 0.16]} pos={[0, 1.45, -3.0]} color="#8f8069" />
      <Box size={[0.16, 3.0, 5.2]} pos={[-2.7, 1.45, -0.5]} color="#857761" />
      <Box size={[0.16, 3.0, 5.2]} pos={[2.7, 1.45, -0.5]} color="#857761" />
      <Box size={[5.4, 0.1, 5.2]} pos={[0, 2.98, -0.5]} color="#6f6350" />

      {/* table, aluminium top */}
      <Box size={[2.2, 0.07, 1.3]} pos={[-0.35, 0.78, -1.15]} color="#a7a49a" rough={0.4} />
      <Box size={[2.0, 0.7, 1.1]} pos={[-0.35, 0.38, -1.15]} color="#7c6b52" />
      {/* plates, cups, folded test paper */}
      <Cyl r={0.13} r2={0.13} h={0.03} pos={[-0.75, 0.83, -1.1]} color="#ddd6c4" />
      <Cyl r={0.13} r2={0.13} h={0.03} pos={[-0.2, 0.83, -1.32]} color="#ddd6c4" />
      <Cyl r={0.05} r2={0.06} h={0.11} pos={[0.1, 0.86, -1.0]} color="#d8d0be" />
      <mesh position={[0.3, 0.815, -0.98]} rotation={[-Math.PI / 2, 0, 0.22]} castShadow>
        <planeGeometry args={[0.3, 0.22]} />
        <meshStandardMaterial color="#e8dfc9" roughness={0.95} side={2} />
      </mesh>

      {/* mother, seated far side, facing camera */}
      <LingStickman3D
        pos={[-0.35, 0, -1.85]}
        rotY={0.08}
        mood={sigh > 0.4 ? "sad" : "calm"}
        pose="sit-eat"
        time={t * 0.55}
        scale={1.0}
        headColor="#e8dfcf"
        headTilt={[0.14 + sigh * 0.1, -0.06, 0]}
      />
      <pointLight position={[-0.35, 1.4, -1.5]} color="#ffd58a" intensity={1.2} distance={3} decay={2} />

      {/* fridge with papers + magnets */}
      <Box size={[1.0, 1.9, 0.75]} pos={[2.1, 0.95, -2.2]} color="#c3bfb0" rough={0.55} />
      <Box size={[0.94, 0.02, 0.68]} pos={[2.1, 1.22, -2.2]} color="#8f8b7e" />
      <Box size={[0.05, 0.28, 0.04]} pos={[1.78, 1.6, -1.82]} color="#6a675e" />
      {[[-0.2, 0.4], [0.16, 0.12], [-0.05, -0.2]].map(([dx, dy], i) => (
        <Note key={i} pos={[2.1 + dx, 1.45 + dy, -1.78]} lines={["HỌP", "PHỤ", "HUYNH"]} w={0.18} h={0.14} bg={i === 1 ? "#e8d6a8" : "#e8e4d4"} />
      ))}

      {/* shelves with bowls */}
      <Box size={[1.7, 0.06, 0.3]} pos={[-1.85, 1.8, -2.85]} color="#7b5d40" />
      {[-0.5, 0, 0.5].map((dx, i) => (
        <Cyl key={i} r={0.09} r2={0.11} h={0.1} pos={[-2.4 + dx + 0.55, 1.88, -2.83]} color="#d8d0bc" />
      ))}
      <Box size={[1.7, 0.06, 0.3]} pos={[-1.85, 1.35, -2.85]} color="#7b5d40" />

      {/* dark window over the sink, rain outside */}
      <Box size={[1.2, 0.9, 0.08]} pos={[-1.7, 2.15, -2.95]} color="#2a3038" />
      <GlowPlane pos={[-1.7, 2.15, -2.88]} size={[1.05, 0.78]} color="#3b5566" opacity={0.85} />
      {Array.from({ length: 7 }).map((_, i) => (
        <mesh key={i} position={[-2.1 + ((i * 0.31) % 0.8), 2.45 - (((i * 0.2 + frame * 0.004) % 1) * 0.6), -2.86]} layers={LAYER_FX}>
          <planeGeometry args={[0.012, 0.1]} />
          <meshBasicMaterial color="#c3dbe8" transparent opacity={0.4} />
        </mesh>
      ))}

      {/* single yellow tube */}
      <group position={[0.1, 2.86, -1.1]}>
        <Box size={[1.5, 0.05, 0.16]} pos={[0, 0, 0]} color="#fff2c8" emissive="#ffd98a" emissiveIntensity={1.8} shadow={false} />
        <pointLight position={[0, -0.3, 0]} color="#ffd68a" intensity={2.2} distance={5.4} decay={2} />
      </group>

      {/* doorway frame, foreground left, with a small pair of slippers */}
      <Box size={[0.12, 2.2, 0.12]} pos={[1.35, 1.1, 0.6]} color="#5a4632" />
      <Box size={[0.12, 2.2, 0.12]} pos={[2.55, 1.1, 0.6]} color="#5a4632" />
      <Box size={[1.3, 0.12, 0.12]} pos={[1.95, 2.18, 0.6]} color="#5a4632" />
      {[0, 1].map((i) => (
        <Box key={i} size={[0.16, 0.06, 0.3]} pos={[1.82 + i * 0.2, 0.03, 0.35]} rot={[0, i ? -0.2 : 0.2, 0]} color={i ? "#8a5f4a" : "#7a543f"} />
      ))}
    </group>
  );
};

// ============================================================================
// 9. RAIN STREET — awning, neon, wet asphalt, no umbrella
// ============================================================================

export const RainStreetSet: React.FC<{ time?: number; rain?: number }> = ({ rain = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <group>
      {/* road + sidewalks */}
      <Box size={[14, 0.14, 12]} pos={[0, -0.07, -1.5]} color="#25282e" rough={0.16} />
      <Box size={[14, 0.16, 1.4]} pos={[0, 0.02, 1.0]} color="#5b5a55" rough={0.7} />
      <Box size={[14, 0.16, 1.0]} pos={[0, 0.02, -3.6]} color="#5b5a55" rough={0.7} />
      <Box size={[14, 0.01, 0.1]} pos={[0, 0.045, 1.55]} color="#8d8a7c" shadow={false} />

      {/* shop fronts, left and back */}
      <Box size={[6.5, 3.2, 0.2]} pos={[-2.0, 1.5, -4.2]} color="#3a3530" />
      <Box size={[0.2, 3.2, 6.0]} pos={[-5.0, 1.5, -1.8]} color="#33302c" />
      {/* lit shop windows */}
      {[-3.6, -1.9, -0.2].map((x, i) => (
        <group key={i}>
          <Box size={[1.5, 1.5, 0.08]} pos={[x, 1.45, -4.06]} color="#1e2126" />
          <GlowPlane pos={[x, 1.45, -3.99]} size={[1.34, 1.34]} color={i === 1 ? "#ffd39a" : "#ffb877"} opacity={0.82} />
          <pointLight position={[x, 1.4, -3.7]} color="#ffcf8e" intensity={1.6} distance={4.2} decay={2} />
        </group>
      ))}
      {/* awning over the left shops */}
      <Box size={[5.4, 0.08, 1.6]} pos={[-2.1, 2.55, -3.3]} color="#7c3d33" />
      {[-4.4, -3.3, -2.2, -1.1, 0].map((x, i) => (
        <Box key={i} size={[0.06, 0.55, 1.5]} pos={[x, 2.25, -3.3]} rot={[0, 0, i % 2 ? 0.05 : -0.03]} color="#8a4438" />
      ))}

      {/* food stall on the right, steam */}
      <group position={[3.9, 0, -2.9]}>
        <Box size={[1.8, 0.9, 1.0]} pos={[0, 0.45, 0]} color="#6b4a30" />
        <Box size={[2.0, 0.08, 1.2]} pos={[0, 0.92, 0]} color="#c8b17c" />
        <Box size={[1.9, 0.1, 0.1]} pos={[0, 1.75, -0.5]} color="#7c3d33" />
        {[0, 1].map((i) => (
          <Box key={i} size={[0.08, 0.8, 0.08]} pos={[-0.9 + i * 1.8, 1.35, -0.5]} color="#4a3a2b" />
        ))}
        <GlowPlane pos={[0, 1.6, -0.45]} size={[1.7, 0.3]} color="#ff9a5e" opacity={0.85} />
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[-0.3 + i * 0.3, 1.05 + ((frame * 0.004 + i * 0.15) % 0.6), 0.2]} layers={LAYER_FX}>
            <sphereGeometry args={[0.13 + (i % 2) * 0.04, 10, 8]} />
            <meshBasicMaterial color="#cfd6d8" transparent opacity={0.12} />
          </mesh>
        ))}
        <pointLight position={[0, 1.5, 0.4]} color="#ffb072" intensity={2.0} distance={4} decay={2} />
      </group>

      {/* neon signs */}
      <mesh position={[-4.9, 2.55, -1.8]} rotation={[0, Math.PI / 2, 0]} layers={LAYER_FX}>
        <planeGeometry args={[1.5, 0.42]} />
        <meshBasicMaterial
          map={canvasTex(300, 84, (c) => {
            c.fillStyle = "#0b0d12";
            c.fillRect(0, 0, 300, 84);
            c.strokeStyle = "#ff7a4a";
            c.lineWidth = 5;
            c.strokeRect(6, 6, 288, 72);
            c.fillStyle = "#ff9a62";
            c.font = "bold 40px Arial";
            c.textAlign = "center";
            c.fillText("CƠM TẤM", 150, 56);
          })}
          transparent
        />
      </mesh>
      <mesh position={[2.0, 2.9, -4.05]} layers={LAYER_FX}>
        <planeGeometry args={[1.6, 0.34]} />
        <meshBasicMaterial
          map={canvasTex(320, 68, (c) => {
            c.fillStyle = "#0a0d12";
            c.fillRect(0, 0, 320, 68);
            c.fillStyle = "#7fe8e2";
            c.font = "bold 34px Arial";
            c.textAlign = "center";
            c.fillText("CAFE 24H", 160, 46);
          })}
          transparent
        />
      </mesh>
      <pointLight position={[-4.2, 2.5, -1.8]} color="#ff6a3a" intensity={1.2} distance={3.6} decay={2} />
      <pointLight position={[2.0, 2.7, -3.6]} color="#54d8dc" intensity={0.9} distance={3.6} decay={2} />

      {/* moped parked, wheels */}
      <group position={[-1.2, 0, -0.5]} rotation={[0, 0.5, 0]}>
        <Cyl r={0.26} h={0.09} pos={[-0.55, 0.27, 0]} rot={[0, 0, Math.PI / 2]} color="#1c1e23" />
        <Cyl r={0.26} h={0.09} pos={[0.55, 0.27, 0]} rot={[0, 0, Math.PI / 2]} color="#1c1e23" />
        <Box size={[1.0, 0.24, 0.3]} pos={[0, 0.58, 0]} color="#4c5a66" />
        <Box size={[0.3, 0.12, 0.36]} pos={[0.35, 0.74, 0]} color="#2c3138" />
        <Cyl r={0.03} h={0.5} pos={[-0.35, 0.8, 0]} color="#8b9098" />
      </group>

      {/* puddles reflecting neon */}
      {[[-0.5, 0.65, "#ff7a4a"], [2.6, 0.2, "#54d8dc"], [-3.2, 1.4, "#ffb877"]].map(([x, z, c], i) => (
        <mesh key={i} position={[x as number, 0.012, z as number]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
          <planeGeometry args={[1.1 + i * 0.4, 0.5 + i * 0.2]} />
          <meshBasicMaterial color={c as string} transparent opacity={0.18} />
        </mesh>
      ))}

      {/* people sheltering under the awning, not looking at camera */}
      <Silhouette pos={[-3.3, 0, 0.2]} rotY={2.6} color="#2f3238" scale={0.96} />
      <Silhouette pos={[-2.4, 0, 0.6]} rotY={2.9} color="#353840" scale={1.02} />
      <Silhouette pos={[-1.5, 0, 0.9]} rotY={2.5} color="#2b2e33" scale={0.9} />

      {rain > 0 ? <Rain count={110} area={[13, 5, 11]} center={[0, 2.4, -1.4]} speed={8} opacity={0.34 * rain} /> : null}
      {/* rain splash dots on the asphalt */}
      {Array.from({ length: 18 }).map((_, i) => {
        const ph = (frame * 0.04 + i * 0.37) % 1;
        return (
          <mesh key={i} position={[((i * 1.37) % 9) - 4.5, 0.015, ((i * 0.91) % 5) - 3]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
            <ringGeometry args={[0.03 + ph * 0.06, 0.05 + ph * 0.07, 12]} />
            <meshBasicMaterial color="#a8cfe0" transparent opacity={0.3 * (1 - ph)} />
          </mesh>
        );
      })}
    </group>
  );
};

// ============================================================================
// 10. ROOFTOP NIGHT — water tank, clothesline, red chair, city below
// ============================================================================

export const RooftopNightSet: React.FC<{ time?: number; doorOpen?: number }> = ({ doorOpen = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.03) * 0.06;
  return (
    <group>
      <Box size={[7.2, 0.16, 6.8]} pos={[0, -0.08, -0.9]} color="#4a4d53" rough={0.72} />
      {/* parapet */}
      <Box size={[7.2, 0.7, 0.2]} pos={[0, 0.35, -4.25]} color="#5a5d63" />
      <Box size={[0.2, 0.7, 6.8]} pos={[-3.55, 0.35, -0.9]} color="#575a60" />
      <Box size={[0.2, 0.7, 6.8]} pos={[3.55, 0.35, -0.9]} color="#575a60" />
      {/* railing */}
      {[-3.4, -2.4, -1.4, -0.4, 0.6, 1.6, 2.6, 3.4].map((x, i) => (
        <Box key={i} size={[0.045, 0.55, 0.045]} pos={[x, 0.95, -4.2]} color="#2f343c" />
      ))}
      <Box size={[7.0, 0.05, 0.05]} pos={[0, 1.22, -4.2]} color="#2f343c" />

      {/* city below and beyond */}
      <CityWindows pos={[0, 0.9, -8.5]} w={16} h={3.4} cols={26} rows={9} seed={7} />
      <CityWindows pos={[-6.5, 1.4, -6.0]} rotY={0.55} w={7} h={3} cols={12} rows={7} seed={11} />
      <CityWindows pos={[6.5, 1.2, -6.5]} rotY={-0.55} w={8} h={3.2} cols={13} rows={8} seed={17} />
      <GlowPlane pos={[0, 1.05, -8.7]} size={[17, 1.2]} color="#1d3452" opacity={0.55} layer={LAYER_FX} />

      {/* moon */}
      <mesh position={[-2.4, 4.2, -9.6]} layers={LAYER_FX}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial color="#e8ecf2" transparent opacity={0.85} />
      </mesh>
      <mesh position={[-2.4, 4.2, -9.62]} layers={LAYER_FX}>
        <circleGeometry args={[1.1, 32]} />
        <meshBasicMaterial color="#9db8dc" transparent opacity={0.1} />
      </mesh>

      {/* water tank */}
      <group position={[-2.35, 0, -2.85]}>
        <Cyl r={0.62} r2={0.62} h={1.35} pos={[0, 1.05, 0]} color="#8b9098" rough={0.5} />
        <Cyl r={0.68} r2={0.62} h={0.12} pos={[0, 1.78, 0]} color="#767b82" />
        <Box size={[1.0, 0.12, 0.12]} pos={[0, 0.35, 0]} color="#5c6168" />
        <Box size={[0.12, 0.12, 1.0]} pos={[0, 0.35, 0]} color="#5c6168" />
        <Cyl r={0.04} h={0.9} pos={[0.45, 0.45, 0.2]} color="#6f747b" />
      </group>

      {/* clothesline with shirts */}
      <group position={[0.7, 0, -2.9]}>
        <Cyl r={0.03} h={2.1} pos={[-1.15, 1.05, 0]} color="#5a5f66" />
        <Cyl r={0.03} h={2.1} pos={[1.15, 1.05, 0]} color="#5a5f66" />
        <Box size={[2.3, 0.02, 0.02]} pos={[0, 2.06, 0]} color="#b8bcc0" />
        {[-0.75, 0, 0.75].map((x, i) => (
          <group key={i} position={[x, 1.66, 0]} rotation={[0, 0, sway * (i % 2 ? 1 : -1)]}>
            <mesh position={[0, -0.22, 0]} castShadow>
              <boxGeometry args={[0.5, 0.44, 0.05]} />
              <meshStandardMaterial color={["#b9c6ce", "#c9b8a0", "#a8b6c0"][i]} roughness={0.95} />
            </mesh>
            <Box size={[0.13, 0.12, 0.06]} pos={[-0.3, -0.06, 0]} color={["#b9c6ce", "#c9b8a0", "#a8b6c0"][i]} />
            <Box size={[0.13, 0.12, 0.06]} pos={[0.3, -0.06, 0]} color={["#b9c6ce", "#c9b8a0", "#a8b6c0"][i]} />
          </group>
        ))}
      </group>

      {/* red plastic chair */}
      <group position={[-0.55, 0, -1.25]} rotation={[0, 0.18, 0]}>
        <Box size={[0.52, 0.06, 0.5]} pos={[0, 0.44, 0]} color="#a83f36" />
        <Box size={[0.52, 0.55, 0.06]} pos={[0, 0.72, 0.26]} rot={[-0.12, 0, 0]} color="#b5473c" />
        <Box size={[0.05, 0.44, 0.05]} pos={[-0.22, 0.22, 0]} color="#8f332d" />
        <Box size={[0.05, 0.44, 0.05]} pos={[0.22, 0.22, 0]} color="#8f332d" />
        <Box size={[0.05, 0.44, 0.05]} pos={[-0.22, 0.22, 0.2]} color="#8f332d" />
        <Box size={[0.05, 0.44, 0.05]} pos={[0.22, 0.22, 0.2]} color="#8f332d" />
      </group>

      {/* potted plants */}
      <group position={[2.3, 0, -1.5]}>
        <Cyl r={0.22} r2={0.28} h={0.46} pos={[0, 0.23, 0]} color="#8a5a3f" />
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.5) * 0.18, 0.72 + (i % 2) * 0.18, Math.sin(i * 1.5) * 0.16]} rotation={[0, i, 0.25]} castShadow>
            <coneGeometry args={[0.13, 0.62, 5]} />
            <meshStandardMaterial color="#3d5c47" roughness={0.9} />
          </mesh>
        ))}
      </group>
      <group position={[2.8, 0, 0.2]}>
        <Cyl r={0.18} r2={0.22} h={0.34} pos={[0, 0.17, 0]} color="#7c6448" />
        <mesh position={[0, 0.48, 0]} castShadow>
          <sphereGeometry args={[0.2, 12, 10]} />
          <meshStandardMaterial color="#46684a" roughness={0.9} />
        </mesh>
      </group>

      {/* stairwell door with warm light */}
      <group position={[2.55, 0, -3.6]}>
        <Box size={[1.0, 2.1, 0.14]} pos={[0, 1.05, 0]} color="#5d5145" />
        <Box size={[0.82, 1.9, 0.06]} pos={[0, 1.02, 0.08]} color="#8a7458" />
        <GlowPlane pos={[0, 1.45, 0.135]} size={[0.4, 0.5]} color="#ffd098" opacity={0.55 + doorOpen * 0.4} layer={LAYER_FX} />
        <pointLight position={[0, 1.4, 0.5]} color="#ffc98c" intensity={1.2 + doorOpen * 2.2} distance={3.4} decay={2} />
      </group>

      {/* string light over the chair */}
      <Cyl r={0.02} h={1.9} pos={[-1.8, 0.95, -2.2]} color="#4a4e54" />
      {[0, 1, 2, 3].map((i) => {
        const xx = -1.75 + i * 0.55;
        const yy = 1.86 - Math.sin(i * 0.9) * 0.1;
        return (
          <group key={i} position={[xx, yy, -2.2]}>
            <mesh layers={LAYER_FX}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color="#ffd9a0" />
            </mesh>
            <pointLight color="#ffcf94" intensity={0.22} distance={1.6} decay={2} />
          </group>
        );
      })}
      <pointLight position={[-0.6, 1.7, -1.0]} color="#7f9ec4" intensity={0.5} distance={4.5} decay={2} />
    </group>
  );
};
