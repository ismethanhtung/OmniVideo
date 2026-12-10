import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Box, Cyl } from "../engine/kit";
import { LAYER_FX, RenderQuality, Stage } from "../engine/Stage";
import { LingStickman3D, type LingMood } from "../shared/LingStickman3D";
import { BasementParkingSet, CornerCafeSet } from "./setsA";
import { ClinicWaitingSet, KitchenPastSet, RainStreetSet, RooftopNightSet } from "./setsB";
import { cafeLook, basementLook, clinicLook, kitchenLook, rainStreetLook, rooftopLook } from "./setKit";
import { ClosingQuote, MonoPill, SyncedSubtitle } from "./ui";
import { shotSpans16 } from "./spans";
import { Silhouette } from "./setKit";

type P = { quality?: RenderQuality; captions?: boolean };

// ============================================================================
// SHOT 8 — THE KITCHEN, A SIGH THAT FOLLOWS HIM FOR 20 YEARS
// ============================================================================
export const Shot8: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[7].dur;
  const sigh = interpolate(frame, [55, 125], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  const paperFold = interpolate(frame, [70, 120], [0, 0.5], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Stage
        look={kitchenLook}
        quality={quality}
        dur={dur}
        focus={2.5}
        cam={{
          from: [1.7, 1.46, 1.95],
          to: [1.45, 1.42, 1.55],
          lookFrom: [-0.35, 1.06, -1.92],
          lookTo: [-0.35, 1.04, -1.96],
          fov: 40,
          sway: 0.2,
        }}
      >
        <KitchenPastSet sigh={sigh} />
        {/* the child in the doorway, only a shoulder in the foreground */}
        <Silhouette pos={[1.42, 0, 1.28]} rotY={Math.PI - 0.25} scale={0.84} color="#241f19" />
        <Box size={[0.05, 0.16, 0.05]} pos={[1.2, 1.06, 0.92]} color="#241f19" />
        {/* the folded test paper, on the table */}
        <mesh position={[0.3, 0.83 + paperFold * 0.005, -0.98]} rotation={[-Math.PI / 2, 0, 0.24]} castShadow>
          <planeGeometry args={[0.28, 0.2]} />
          <meshStandardMaterial color="#e8dfc9" roughness={0.95} side={2} />
        </mesh>
        <pointLight position={[-0.9, 1.25, -1.3]} color="#ffc47a" intensity={0.8} distance={2.6} decay={2} />
      </Stage>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#F0DFC0">BẾP NHÀ · 20 NĂM TRƯỚC</MonoPill>
      </div>
      <SyncedSubtitle shotId={8} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 9 — CAFÉ, REHEARSING A GOODBYE THAT NEVER HAPPENS
// ============================================================================
export const Shot9: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[8].dur;
  const friendIn = interpolate(frame, [42, 168], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  const mood: LingMood = frame < 60 ? "anxious" : frame < 170 ? "calm" : "happy";
  const lookUp = interpolate(frame, [160, 190], [0.12, 0.01], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Stage
        look={{ ...cafeLook, exposure: 1.02 }}
        quality={quality}
        dur={dur}
        focus={2.45}
        cam={{
          from: [1.08, 1.42, 1.58],
          to: [0.94, 1.38, 1.14],
          lookFrom: [-0.52, 1.16, -0.6],
          lookTo: [-0.52, 1.14, -0.68],
          fov: 42,
          sway: 0.2,
        }}
      >
        <CornerCafeSet rain={1} friendIn={friendIn} />
        <LingStickman3D
          pos={[-0.55, 0, -0.58]}
          rotY={0.06}
          mood={mood}
          pose="sit-phone"
          time={t}
          blink={frame > 200 && frame < 203}
          headTilt={[lookUp, 0.02, 0]}
          scale={0.98}
        />
        <pointLight position={[-0.7, 1.12, -0.15]} color="#ffcf94" intensity={0.9} distance={2.4} decay={2} />
      </Stage>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#F3E5CE">QUÁN GÓC PHỐ · MƯA</MonoPill>
      </div>
      <SyncedSubtitle shotId={9} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 10 — BASEMENT, REHEARSING "I UNDERSTAND"
// ============================================================================
export const Shot10: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = shotSpans16(fps)[9].dur;
  const noteIn = interpolate(frame, [76, 96], [0, 1], { extrapolateRight: "clamp" });
  const noteX = interpolate(frame, [76, 96], [26, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const mood: LingMood = frame < 80 ? "anxious" : "wow";

  return (
    <AbsoluteFill>
      <Stage
        look={basementLook}
        quality={quality}
        dur={dur}
        focus={2.9}
        cam={{
          from: [2.45, 1.44, 1.95],
          to: [2.08, 1.39, 1.45],
          lookFrom: [-0.15, 0.98, -1.52],
          lookTo: [-0.15, 0.96, -1.58],
          fov: 40,
          sway: 0.2,
        }}
      >
        <BasementParkingSet flicker={1} />
        <pointLight position={[0.1, 0.9, 0.4]} color="#bdeccc" intensity={0.5} distance={2.5} decay={2} />
      </Stage>

      {/* the boss's message, arriving in the middle of the rehearsal */}
      <div
        style={{
          position: "absolute",
          right: 46,
          bottom: 118,
          width: 330,
          opacity: noteIn,
          transform: `translateX(${noteX}px)`,
          padding: "12px 14px",
          borderRadius: 14,
          background: "rgba(16,20,22,0.84)",
          border: "1px solid rgba(255,255,255,0.14)",
          boxShadow: "0 14px 30px rgba(0,0,0,0.44)",
        }}
      >
        <div style={{ fontFamily: "'Noto Sans', Arial, sans-serif", fontSize: 13, color: "#9fb2ae", marginBottom: 3 }}>Sếp · bây giờ</div>
        <div style={{ fontFamily: "'Noto Sans', Arial, sans-serif", fontSize: 19, fontWeight: 700, color: "#F3F0E8" }}>Ăn trưa chưa?</div>
      </div>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#DDEBE4">TẦNG HẦM B2 · 12:40</MonoPill>
      </div>
      <SyncedSubtitle shotId={10} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 11 — CLINIC, A WILL WRITTEN IN HIS HEAD
// ============================================================================
export const Shot11: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[10].dur;
  const number = frame < 108 ? "047" : "048";
  const pulse = frame > 108 && frame < 122 ? 1 : 0;
  const mood: LingMood = frame < 100 ? "anxious" : "calm";
  const squeeze = Math.sin(frame * 0.18) * 0.006;

  return (
    <AbsoluteFill>
      <Stage
        look={clinicLook}
        quality={quality}
        dur={dur}
        focus={4.0}
        cam={{
          from: [0.5, 1.42, 3.05],
          to: [0.38, 1.4, 2.5],
          lookFrom: [-0.38, 1.1, -2.24],
          lookTo: [-0.38, 1.08, -2.3],
          fov: 39,
          sway: 0.18,
        }}
      >
        <ClinicWaitingSet number={number} pulse={pulse} />
        <LingStickman3D
          pos={[-0.4, 0, -1.94]}
          rotY={0.02}
          mood={mood}
          pose="sit-phone"
          time={t}
          blink={frame > 128 && frame < 132}
          headTilt={[0.1, 0, 0]}
          scale={0.98}
        />
        {/* the result slip, squeezed between both hands */}
        <mesh position={[-0.4 + squeeze, 0.72, -1.66]} rotation={[-0.5, 0.06, 0.08]} layers={LAYER_FX}>
          <planeGeometry args={[0.22, 0.15]} />
          <meshBasicMaterial color="#f4f0e4" />
        </mesh>
      </Stage>

      <div style={{ position: "absolute", top: 24, right: 30 }}>
        <MonoPill color="#E8F0EA">KẾT QUẢ · 14:30</MonoPill>
      </div>
      <SyncedSubtitle shotId={11} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 12 — RAIN, NO UMBRELLA, FIRST TIME
// ============================================================================
export const Shot12: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[11].dur;
  const walking = frame < 158;
  const z = interpolate(frame, [0, 158], [-1.22, -0.62], { extrapolateRight: "clamp" });
  const mood: LingMood = frame < 110 ? "calm" : frame < 175 ? "wow" : "happy";
  const head = interpolate(frame, [120, 168], [0.04, -0.17], { extrapolateRight: "clamp" });
  const smile = interpolate(frame, [176, 200], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Stage
        look={rainStreetLook}
        quality={quality}
        dur={dur}
        focus={3.2}
        cam={{
          from: [1.32, 1.5, 2.85],
          to: [1.02, 1.44, 2.15],
          lookFrom: [-0.05, 1.12, -2.0],
          lookTo: [-0.02, 1.14, -2.05],
          fov: 42,
          sway: 0.26,
        }}
      >
        <RainStreetSet rain={1} />
        <LingStickman3D
          pos={[-0.05, 0, z]}
          rotY={0.03}
          mood={mood}
          pose={walking ? "walk-away" : "stand"}
          time={t * 0.95}
          blink={frame > 205 && frame < 208}
          headTilt={[head, 0, 0]}
          scale={1.0}
        />
        {smile > 0 ? <pointLight position={[0.1, 1.6, 0.4]} color="#ffd7a8" intensity={smile * 0.8} distance={2.6} decay={2} /> : null}
      </Stage>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#CFE6F2">KHÔNG MANG Ô</MonoPill>
      </div>
      <SyncedSubtitle shotId={12} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 13 — ROOFTOP, THE YEARS SPENT IN A DEFENSIVE STANCE
// ============================================================================
export const Shot13: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[12].dur;
  const mood: LingMood = frame < 70 ? "sad" : "calm";
  const breathe = Math.sin(t * 1.2) * 0.006;
  const canTilt = interpolate(frame, [60, 110], [0, 0.5], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Stage
        look={rooftopLook}
        quality={quality}
        dur={dur}
        focus={3.4}
        cam={{
          from: [1.42, 1.44, 2.5],
          to: [1.2, 1.39, 2.0],
          lookFrom: [-0.52, 0.98, -1.22],
          lookTo: [-0.52, 0.96, -1.28],
          fov: 44,
          sway: 0.24,
        }}
      >
        <RooftopNightSet doorOpen={0} />
        <LingStickman3D
          pos={[-0.55, 0, -1.3]}
          rotY={0.12}
          mood={mood}
          pose="sit-eat"
          time={t * 0.8}
          blink={frame > 92 && frame < 96}
          headTilt={[0.04 + breathe, 0.03, 0]}
          scale={0.97}
        />
        <Cyl r={0.045} r2={0.04} h={0.14} pos={[-0.42, 0.86, -1.18]} rot={[0, 0, canTilt]} color="#c8d0d2" rough={0.35} />
      </Stage>

      <div style={{ position: "absolute", top: 24, left: 30 }}>
        <MonoPill color="#D7E2F0">SÂN THƯỢNG · 19:40</MonoPill>
      </div>
      <SyncedSubtitle shotId={13} show={captions} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 14 — WIDE, HE STANDS UP AND WALKS IN
// ============================================================================
export const Shot14: React.FC<P> = ({ quality = "balanced", captions = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = shotSpans16(fps)[13].dur;
  const standing = frame < 42 ? "reach" : frame < 78 ? "stand" : "walk-away";
  const x = interpolate(frame, [78, dur], [-0.55, 1.95], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  const z = interpolate(frame, [78, dur], [-1.25, -3.0], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  const ry = interpolate(frame, [78, dur], [0.12, Math.PI * 0.7], { extrapolateRight: "clamp" });
  const doorOpen = interpolate(frame, [50, 110], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      <Stage
        look={{ ...rooftopLook, exposure: 1.02 }}
        quality={quality}
        dur={dur}
        focus={5.0}
        cam={{
          from: [0.32, 1.64, 4.7],
          to: [0.44, 1.7, 4.15],
          lookFrom: [0.25, 1.06, -2.2],
          lookTo: [0.3, 1.08, -2.35],
          fov: 41,
          sway: 0.16,
        }}
      >
        <RooftopNightSet doorOpen={doorOpen} />
        <LingStickman3D
          pos={[x, 0, z]}
          rotY={ry}
          mood="calm"
          pose={standing}
          time={t * 0.75}
          scale={0.97}
          headColor={frame > 95 ? "#6f5d46" : "#f0ece3"}
        />
        <pointLight position={[1.6, 1.5, -2.9]} color="#ffc98c" intensity={1.3 + doorOpen * 2.0} distance={4.4} decay={2} />
      </Stage>

      <ClosingQuote frame={frame} />
      <SyncedSubtitle shotId={14} show={captions} />
    </AbsoluteFill>
  );
};
