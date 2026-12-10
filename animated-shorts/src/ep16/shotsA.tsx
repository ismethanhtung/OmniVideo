import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, RenderQuality, Stage } from "../engine/Stage";
import { LingStickman3D, type LingMood } from "../shared/LingStickman3D";
import { Bedroom12FSet, LobbyMorningSet, OpenOffice810Set } from "./setsA";
import { ClassroomPastSet } from "./setsB";
import { bedroomNightLook, classroomLook, lobbyMorningLook, officeColdLook, officeWarmLook } from "./setKit";
import { MonoPill, SyncedSubtitle, TitleCard } from "./ui";
import { shotSpans16 } from "./spans";

type P = { quality?: RenderQuality; captions?: boolean };

// ============================================================================
// SHOT 1 — 02:07, AWAKE, A MEETING IN HIS HEAD
// ============================================================================
export const Shot1: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[0].dur;
  const colon = Math.floor(frame / 15) % 2 === 0;
  const blink = (frame > 56 && frame < 60) || (frame > 104 && frame < 107);
  const mood: LingMood = frame < 70 ? "calm" : "anxious";

  return (
    <AbsoluteFill>
      <Stage
        look={bedroomNightLook}
        quality={quality}
        dur={dur}
        focus={2.9}
        cam={{
          from: [1.62, 1.38, 0.62],
          to: [1.4, 1.33, 0.22],
          lookFrom: [0.02, 1.58, -2.02],
          lookTo: [0.02, 1.56, -2.06],
          fov: 40,
          sway: 0.26,
        }}
      >
        <Bedroom12FSet mode="sleep" />
        <LingStickman3D
          pos={[0.02, 0.44, -2.04]}
          rotY={0.14}
          mood={mood}
          pose="sit-phone"
          time={t}
          blink={blink}
          headTilt={[-0.1, 0.04, 0.02]}
          scale={0.98}
        />
        <pointLight position={[0.55, 0.95, -1.7]} color="#7cc4ff" intensity={1.25} distance={2.0} decay={2} />
      </Stage>

      {/* clock + sleep counter */}
      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <div
          style={{
            fontFamily: "'SF Mono', 'Menlo', monospace",
            fontSize: 36,
            fontWeight: 700,
            color: "#F2E6CF",
            letterSpacing: 3,
            textShadow: "0 2px 12px rgba(0,0,0,0.9)",
          }}
        >
          02{colon ? ":" : " "}07
        </div>
        <div style={{ marginTop: 6, opacity: 0.75 }}>
          <MonoPill>THỨC · 3 GIỜ 12 PHÚT</MonoPill>
        </div>
      </div>
      <SyncedSubtitle shotId={1} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 2 — THE CEILING BECOMES A CINEMA OF WORST CASES
// ============================================================================
export const Shot2: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[1].dur;
  const lookUp = interpolate(frame, [0, 60], [0.02, -0.18], { extrapolateRight: "clamp" });
  const mood: LingMood = frame < 110 ? "anxious" : "wow";
  const blink = frame > 150 && frame < 153;

  return (
    <AbsoluteFill>
      <Stage
        look={{ ...bedroomNightLook, exposure: 1.0, ambient: 0.09, focus: 2.6 }}
        quality={quality}
        dur={dur}
        focus={2.7}
        cam={{
          from: [0.92, 1.62, 0.5],
          to: [0.78, 1.58, 0.18],
          lookFrom: [0.0, 1.86, -1.62],
          lookTo: [0.0, 1.92, -1.7],
          fov: 46,
          sway: 0.24,
        }}
      >
        <Bedroom12FSet mode="cinema" />
        <LingStickman3D
          pos={[0.02, 0.44, -2.02]}
          rotY={0.12}
          mood={mood}
          pose="sit-phone"
          time={t}
          blink={blink}
          headTilt={[lookUp, 0.03, 0]}
          scale={0.98}
        />
        <pointLight position={[0.4, 2.1, -1.4]} color="#ff8a76" intensity={0.8} distance={3} decay={2} />
      </Stage>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#FFC9BC">KỊCH BẢN XẤU NHẤT · 12</MonoPill>
      </div>
      <SyncedSubtitle shotId={2} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 3 — LOBBY, PACKING FOR A DISASTER THAT IS NOT COMING
// ============================================================================
export const Shot3: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[2].dur;
  const mood: LingMood = frame < 100 ? "calm" : "anxious";
  const lean = interpolate(frame, [40, 120], [0.06, 0.15], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Stage
        look={lobbyMorningLook}
        quality={quality}
        dur={dur}
        focus={3.6}
        cam={{
          from: [2.45, 1.5, 1.85],
          to: [2.1, 1.46, 1.3],
          lookFrom: [-0.42, 1.12, -2.86],
          lookTo: [-0.4, 1.08, -2.9],
          fov: 42,
          sway: 0.22,
        }}
      >
        <LobbyMorningSet sun={1} />
        <LingStickman3D
          pos={[-0.06, 0, -2.44]}
          rotY={0.3}
          mood={mood}
          pose="stand"
          time={t * 0.7}
          blink={frame > 88 && frame < 91}
          headTilt={[lean, 0.12, 0]}
          scale={1.0}
        />

        {/* check-in bench with the "just in case" kit laid out */}
        <Box size={[0.86, 0.36, 0.5]} pos={[0.86, 0.18, -2.25]} color="#7b6a54" />
        <Box size={[0.92, 0.05, 0.56]} pos={[0.86, 0.37, -2.25]} color="#9a8468" />
        <Box size={[0.36, 0.3, 0.24]} pos={[0.72, 0.55, -2.28]} rot={[0, 0.24, 0]} color="#3f5a6b" />
        <Box size={[0.3, 0.1, 0.1]} pos={[0.72, 0.72, -2.14]} rot={[0, 0.24, 0]} color="#54788c" />
        <Cyl r={0.028} h={0.52} pos={[1.02, 0.64, -2.3]} rot={[0, 0, 1.32]} color="#2e3d4a" />
        <Box size={[0.15, 0.06, 0.09]} pos={[1.16, 0.55, -2.2]} color="#c9c2b0" />
        <Box size={[0.12, 0.09, 0.12]} pos={[1.24, 0.58, -2.36]} color="#d8d2c2" />
        <mesh position={[1.12, 0.43, -2.16]} rotation={[-Math.PI / 2, 0, 0.2]} layers={LAYER_FX}>
          <planeGeometry args={[0.22, 0.3]} />
          <meshBasicMaterial color="#f0ead8" />
        </mesh>
      </Stage>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#F3E7CF">06:50 · SỚM 50 PHÚT</MonoPill>
      </div>
      <div style={{ position: "absolute", top: 70, left: 30, opacity: 0.66 }}>
        <MonoPill>0% MƯA · VẪN MANG Ô</MonoPill>
      </div>
      <SyncedSubtitle shotId={3} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 4 — EMPTY OFFICE, REWRITING ONE MESSAGE THREE TIMES
// ============================================================================
export const Shot4: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[3].dur;
  const mood: LingMood = frame < 90 ? "calm" : "anxious";
  const caret = Math.floor(frame / 12) % 2 === 0;
  const draftChars = Math.min(14, Math.floor(frame / 9));
  const draft = "Em xin lỗi vì…".slice(0, draftChars);
  const phoneGlow = 0.55 + 0.25 * Math.sin(frame * 0.09);

  return (
    <AbsoluteFill>
      <Stage
        look={{ ...officeColdLook, exposure: 0.99, focus: 3.0 }}
        quality={quality}
        dur={dur}
        focus={3.0}
        cam={{
          from: [1.3, 1.4, 0.82],
          to: [1.15, 1.36, 0.46],
          lookFrom: [0.02, 1.14, -1.3],
          lookTo: [0.02, 1.12, -1.36],
          fov: 40,
          sway: 0.22,
        }}
      >
        <OpenOffice810Set crowd={0} sun={0} />
        <LingStickman3D
          pos={[0.06, 0, -0.28]}
          rotY={0.04}
          mood={mood}
          pose="sit-phone"
          time={t}
          blink={frame > 120 && frame < 123}
          headTilt={[0.12, 0, 0.02]}
          scale={0.99}
        />

        {/* his own foreground desk, seen from the near side */}
        <Box size={[1.34, 0.06, 0.72]} pos={[0.06, 0.74, 0.22]} color="#d6d2c8" />
        <Box size={[0.05, 0.72, 0.05]} pos={[-0.55, 0.37, 0.5]} color="#8b8c8e" />
        <Box size={[0.05, 0.72, 0.05]} pos={[0.67, 0.37, 0.5]} color="#8b8c8e" />
        <Box size={[0.62, 0.4, 0.05]} pos={[-0.48, 1.02, 0.28]} rot={[0, -0.5, 0]} color="#24262b" />
        <mesh position={[-0.34, 1.02, 0.21]} rotation={[0, -0.5, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.55, 0.34]} />
          <meshBasicMaterial color="#7fb6e0" transparent opacity={0.5} />
        </mesh>
        <Cyl r={0.055} r2={0.065} h={0.11} pos={[0.52, 0.83, 0.3]} color="#e7deca" />
        <mesh position={[0.24, 0.775, 0.42]} rotation={[-Math.PI / 2, 0, -0.15]} layers={LAYER_FX}>
          <planeGeometry args={[0.2, 0.14]} />
          <meshBasicMaterial color="#f0e08a" />
        </mesh>
        <pointLight position={[-0.2, 0.95, 0.2]} color="#7cc4ff" intensity={1.2 * phoneGlow} distance={2.2} decay={2} />
      </Stage>

      {/* the draft he keeps rewriting, typed live */}
      <div
        style={{
          position: "absolute",
          right: 52,
          bottom: 118,
          width: 360,
          padding: "14px 16px",
          borderRadius: 14,
          background: "rgba(16,20,24,0.78)",
          border: "1px solid rgba(255,255,255,0.14)",
          boxShadow: "0 14px 30px rgba(0,0,0,0.4)",
          fontFamily: "'Noto Sans', Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: 13, color: "#9db0be", marginBottom: 6, fontFamily: "'SF Mono', Menlo, monospace", letterSpacing: 1 }}>
          TIN NHẮN NHÁP · 03
        </div>
        <div style={{ fontSize: 20, fontWeight: 600, color: "#F2EEE4", minHeight: 28 }}>
          {draft}
          <span style={{ opacity: caret ? 1 : 0, color: "#7cc4ff" }}>|</span>
        </div>
      </div>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#E3EDF5">08:10 · CHƯA AI ĐẾN</MonoPill>
      </div>
      <SyncedSubtitle shotId={4} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 5 — NOTHING HAPPENS, THE SUN COMES IN
// ============================================================================
export const Shot5: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[4].dur;
  const mood: LingMood = frame < 55 ? "wow" : "calm";
  const sun = interpolate(frame, [0, 80], [0.25, 1], { extrapolateRight: "clamp" });
  const pill = interpolate(frame, [78, 100], [0, 1], { extrapolateRight: "clamp" });
  const pillY = interpolate(frame, [78, 104], [10, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      <Stage
        look={{ ...officeWarmLook, exposure: 1.02 + sun * 0.03 }}
        quality={quality}
        dur={dur}
        focus={3.8}
        cam={{
          from: [1.5, 1.48, 1.9],
          to: [1.25, 1.44, 1.4],
          lookFrom: [0.0, 1.14, -1.5],
          lookTo: [0.0, 1.12, -1.55],
          fov: 44,
          sway: 0.24,
        }}
      >
        <OpenOffice810Set crowd={1} sun={sun} />
        <LingStickman3D
          pos={[0.04, 0, -1.28]}
          rotY={0.06}
          mood={mood}
          pose="stand"
          time={t}
          blink={frame > 96 && frame < 99}
          headTilt={[-0.04, -0.02, 0]}
          scale={1.0}
        />
        <pointLight position={[0.4, 1.5, -0.8]} color="#ffe0ac" intensity={1.6 * sun} distance={4.5} decay={2} />
      </Stage>

      <div
        style={{
          position: "absolute",
          top: 92,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: pill,
          transform: `translateY(${pillY}px)`,
        }}
      >
        <MonoPill color="#FFE6BC" border="rgba(255,214,160,0.5)">
          KHÔNG CÓ GÌ XẢY RA
        </MonoPill>
      </div>
      <SyncedSubtitle shotId={5} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 6 — TITLE CARD
// ============================================================================
export const Shot6: React.FC<P> = ({ captions = true }) => <TitleCard captions={captions} />;

// ============================================================================
// SHOT 7 — 9 YEARS OLD, CALLED TO THE BOARD
// ============================================================================
export const Shot7: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[6].dur;
  const shake = frame > 120 && frame < 200 ? Math.sin(frame * 0.7) * 0.012 : 0;
  const mood: LingMood = frame < 110 ? "anxious" : "sad";
  const laugh = interpolate(frame, [110, 150], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Stage
        look={classroomLook}
        quality={quality}
        dur={dur}
        focus={2.8}
        cam={{
          from: [0.55, 1.62, 3.05],
          to: [0.45, 1.58, 2.5],
          lookFrom: [-0.5, 1.16, -3.2],
          lookTo: [-0.48, 1.14, -3.25],
          fov: 38,
          sway: 0.2,
        }}
      >
        <ClassroomPastSet classLaugh={laugh} />
        <LingStickman3D
          pos={[-0.58 + shake, 0, -3.12]}
          rotY={0.06}
          mood={mood}
          pose="stand"
          time={t}
          blink={frame > 70 && frame < 73}
          headTilt={[0.1, 0.02, 0.01]}
          scale={0.8}
        />
        {/* the teacher, profile to the board, ruler raised */}
        <group position={[1.12, 0, -3.3]} rotation={[0, -1.15, 0]}>
          <mesh position={[0, 0.86, 0]} castShadow>
            <capsuleGeometry args={[0.15, 0.52, 4, 8]} />
            <meshStandardMaterial color="#3f4046" roughness={0.9} />
          </mesh>
          <mesh position={[0, 1.44, 0]} castShadow>
            <sphereGeometry args={[0.17, 16, 12]} />
            <meshStandardMaterial color="#d9c9ae" roughness={0.9} />
          </mesh>
          <mesh position={[0.1, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 0.66, 8]} />
            <meshStandardMaterial color="#34353a" roughness={0.9} />
          </mesh>
          <mesh position={[-0.1, 0.32, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.07, 0.66, 8]} />
            <meshStandardMaterial color="#34353a" roughness={0.9} />
          </mesh>
          <mesh position={[0.42, 1.28, 0.28]} rotation={[0.5, 0, 0.4]} castShadow>
            <boxGeometry args={[0.05, 0.05, 0.86]} />
            <meshStandardMaterial color="#a8825a" roughness={0.85} />
          </mesh>
        </group>
        {/* chalk dust */}
        {Array.from({ length: 14 }).map((_, i) => (
          <mesh key={i} position={[-0.9 + ((i * 0.61) % 1.6), 1.1 + ((i * 0.37 + frame * 0.002) % 1.2), -3.0 + ((i * 0.23) % 0.5)]} layers={LAYER_FX}>
            <sphereGeometry args={[0.008 + (i % 3) * 0.004, 6, 6]} />
            <meshBasicMaterial color="#e8e2d2" transparent opacity={0.3} />
          </mesh>
        ))}
      </Stage>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#F0DFC0">LỚP 4A · 9 TUỔI</MonoPill>
      </div>
      <SyncedSubtitle shotId={7} show={captions} />
    </AbsoluteFill>
  );
};
