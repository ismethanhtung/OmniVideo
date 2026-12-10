import React from "react";
import {
  AbsoluteFill,
  Easing,
  Freeze,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { RenderQuality, Stage } from "../engine/Stage";
import { LingStickman3D, type LingMood } from "./LingStickman3D";
import {
  BalanceScaleSet,
  BathroomMirrorSet,
  CinemaHallSet,
  CozyBedroomSet,
  RiversideBenchSet,
  SubwayPlatformSet,
  bathroomMirrorLook,
  bedroomColdPhoneLook,
  bedroomWarmLook,
  cinemaHallLook,
  riversideBenchLook,
  subwayLook,
  warehouseScaleLook,
} from "./sets";

export interface Ep11Props {
  captions?: boolean;
  quality?: RenderQuality;
}

// Complete 8-shot full story arc: 1380 frames = 46.0s @ 30fps
const SHOT_DURS = [135, 155, 165, 160, 115, 180, 220, 250] as const;
export const stillsCount11 = SHOT_DURS.length;
export const totalFrames11 = () => SHOT_DURS.reduce((a, b) => a + b, 0);

// ============================================================================
// CINEMATIC BOTTOM SUBTITLE OVERLAY (Exact Bilibili / 2.mp4 clean style)
// ============================================================================
const SubtitleBar: React.FC<{ text: string; show?: boolean }> = ({ text, show = true }) => {
  if (!show || !text) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 34,
        left: 60,
        right: 60,
        textAlign: "center",
        pointerEvents: "none",
      }}
    >
      <span
        style={{
          fontFamily: "'Noto Sans', 'Helvetica Neue', Arial, sans-serif",
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: 0.6,
          color: "#F8F6F0",
          textShadow:
            "0 2px 10px rgba(0,0,0,0.92), 0 0 3px rgba(0,0,0,0.95), -1px -1px 0 #111, 1px -1px 0 #111, -1px 1px 0 #111, 1px 1px 0 #111",
        }}
      >
        {text}
      </span>
    </div>
  );
};

// ============================================================================
// SHOT 1: SUBWAY PLATFORM (00:00..00:04.5)
// ============================================================================
const Shot1Subway: React.FC<{ quality?: RenderQuality; captions?: boolean }> = ({
  quality = "balanced",
  captions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = SHOT_DURS[0];

  const doorOpen = interpolate(frame, [0, 78, 116], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const friendX = interpolate(frame, [0, 62, 98], [0.18, 0.18, -1.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const friendMood: LingMood = frame < 55 ? "happy" : "sad";
  const friendPose = frame < 55 ? "wave" : frame < 96 ? "walk-away" : "stand";
  const friendRotY = frame < 58 ? 0.35 : -Math.PI * 0.48;
  const blink = frame >= 34 && frame <= 38;

  return (
    <AbsoluteFill>
      <Stage
        look={subwayLook}
        quality={quality}
        dur={dur}
        focus={4.9}
        cam={{
          from: [1.55, 1.56, 2.75],
          to: [1.38, 1.54, 2.35],
          lookFrom: [-0.45, 1.32, -3.2],
          lookTo: [-0.65, 1.32, -3.4],
          fov: 44,
          sway: 0.45,
        }}
      >
        <SubwayPlatformSet doorOpen={doorOpen} />
        <LingStickman3D pos={[-0.22, -0.05, 0.82]} rotY={Math.PI * 0.88} mood="back" pose="stand" time={t} scale={1.04} />
        <LingStickman3D pos={[friendX, 0, -2.35]} rotY={friendRotY} mood={friendMood} pose={friendPose} time={t} blink={blink} hasGlasses scale={0.98} />
      </Stage>
      <SubtitleBar
        show={captions}
        text={
          frame < 75
            ? "Hạ thấp kỳ vọng, mới giữ được thiện cảm lâu dài"
            : "Bạn có bao giờ nhận ra điều này không?"
        }
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 2: COZY WARM BEDROOM — EATING RAMEN (00:04.5..00:09.7)
// ============================================================================
const Shot2BedroomRamen: React.FC<{ quality?: RenderQuality; captions?: boolean }> = ({
  quality = "balanced",
  captions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = SHOT_DURS[1];

  const mood: LingMood = frame < 58 ? "calm" : frame < 95 ? "happy" : "laugh";
  const blink = frame >= 42 && frame <= 46;
  const focusDist = interpolate(frame, [0, dur - 1], [3.65, 2.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  return (
    <AbsoluteFill>
      <Stage
        look={bedroomWarmLook}
        quality={quality}
        dur={dur}
        focus={focusDist}
        cam={{
          from: [0.25, 1.52, 3.15],
          to: [0.18, 1.38, 1.62],
          lookFrom: [0.15, 1.18, -0.35],
          lookTo: [0.14, 1.24, -0.35],
          fov: 46,
          fovTo: 40,
          sway: 0.4,
        }}
      >
        <CozyBedroomSet time={t} lampStrength={1.0} showRamen />
        <LingStickman3D
          pos={[0.14, 0, -0.38]}
          rotY={0.05}
          mood={mood}
          pose="sit-eat"
          time={t}
          blink={blink}
          headTilt={[0.04, Math.sin(t * 1.4) * 0.06, Math.sin(t * 2.2) * 0.03]}
        />
      </Stage>
      <SubtitleBar
        show={captions}
        text={
          frame < 80
            ? "Khoảng thời gian thoải mái nhất trong một mối quan hệ"
            : "Thường là lúc bạn vẫn chưa đặt nặng quá nhiều vào họ"
        }
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 3: LATE-NIGHT PHONE GLOW — WARM TO COLD TRANSITION (00:09.7..00:15.2)
// ============================================================================
const Shot3PhoneNight: React.FC<{ quality?: RenderQuality; captions?: boolean }> = ({
  quality = "balanced",
  captions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = SHOT_DURS[2];

  const shift = interpolate(frame, [20, 96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const lampStrength = 1 - shift * 0.96;
  const phoneGlow = 0.15 + shift * 0.95;
  const mood: LingMood = frame < 48 ? "calm" : "anxious";

  return (
    <AbsoluteFill>
      <Stage
        look={{
          ...bedroomColdPhoneLook,
          exposure: interpolate(shift, [0, 1], [1.14, 0.96]),
          ambient: interpolate(shift, [0, 1], [0.22, 0.07]),
        }}
        quality={quality}
        dur={dur}
        focus={2.55}
        cam={{
          from: [-0.88, 1.56, 2.22],
          to: [-0.90, 1.44, 1.38],
          lookFrom: [-0.92, 1.32, -0.62],
          lookTo: [-0.92, 1.36, -0.62],
          fov: 44,
          fovTo: 38,
          sway: 0.35,
        }}
      >
        <CozyBedroomSet time={t} lampStrength={lampStrength} phoneGlow={phoneGlow} showRamen={false} />
        <LingStickman3D
          pos={[-0.92, 0.25, -0.62]}
          rotY={0.04}
          mood={mood}
          pose="sit-phone"
          time={t}
          headTilt={[0.14, 0, shift > 0.5 ? Math.sin(t * 16) * 0.015 : 0]}
        />
      </Stage>
      <SubtitleBar
        show={captions}
        text={
          frame < 82
            ? "Nhưng khi bạn càng thích họ nhiều hơn..."
            : "Một tin nhắn trả lời chậm cũng đủ khiến lòng rối bời"
        }
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 4: DIM CINEMA HALL — OVERTHINKING BREAKUP MOVIE (00:15.2..00:20.5)
// ============================================================================
const Shot4Cinema: React.FC<{ quality?: RenderQuality; captions?: boolean }> = ({
  quality = "balanced",
  captions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = SHOT_DURS[3];

  const screenSep = interpolate(frame, [15, 130], [0.35, 1.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  return (
    <AbsoluteFill>
      <Stage
        look={cinemaHallLook}
        quality={quality}
        dur={dur}
        focus={5.2}
        cam={{
          from: [0.35, 2.55, 4.1],
          to: [0.65, 2.15, 2.6],
          lookFrom: [0.1, 1.85, -3.8],
          lookTo: [0.35, 1.55, -2.5],
          fov: 48,
          sway: 0.3,
        }}
      >
        <CinemaHallSet screenSep={screenSep} />
        {/* Protagonist sitting alone in the dim theater watching their own overthinking drama */}
        <LingStickman3D pos={[1.1, 0.36, 0.92]} rotY={Math.PI} mood="back" pose="sit-eat" time={t} scale={0.92} />
      </Stage>
      <SubtitleBar
        show={captions}
        text={
          frame < 80
            ? "Đối phương chỉ vừa nhạt giọng đi một chút"
            : "Trong đầu bạn đã tự diễn xong cả một bộ phim chia tay"
        }
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 5: 2D WATERCOLOR MOTION GRAPHICS TITLE CARD (00:20.5..00:24.3)
// ============================================================================
const Shot5TitleCard: React.FC<{ captions?: boolean; forceFrame?: number }> = ({
  captions = true,
  forceFrame,
}) => {
  const curFrame = useCurrentFrame();
  const frame = forceFrame ?? curFrame;
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const titleOp = interpolate(frame, [10, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [10, 34], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const subOp = interpolate(frame, [30, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const kiteY = Math.sin(t * 2.2) * 10;
  const shirtSway = Math.sin(t * 3.1) * 5;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 32% 38%, #8ea3a1 0%, #6d8180 54%, #4f6162 100%)",
      }}
    >
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06) 40%, rgba(16,22,24,0.42) 100%)",
        }}
      />
      <svg viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g stroke="#1b2223" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <line x1="650" y1="535" x2="1195" y2="535" />
          <line x1="705" y1="535" x2="705" y2="395" />
          <line x1="835" y1="535" x2="835" y2="395" />
          <path d={`M 705 408 Q 770 ${422 + shirtSway * 0.4} 835 408`} />
          <path
            d={`M ${742 + shirtSway * 0.3} 415 L ${725 + shirtSway} 436 L ${738 + shirtSway} 446 L ${745 + shirtSway * 0.5} 438 L ${745 + shirtSway * 0.6} 478 L ${785 + shirtSway * 0.6} 478 L ${785 + shirtSway * 0.5} 438 L ${793 + shirtSway} 446 L ${805 + shirtSway} 436 L ${788 + shirtSway * 0.3} 415 Z`}
            fill="#7b908f"
          />
          <rect x="875" y="405" width="165" height="72" rx="18" fill="#6b807f" />
          <line x1="905" y1="477" x2="892" y2="535" />
          <line x1="1010" y1="477" x2="1024" y2="535" />
          <line x1="900" y1="508" x2="1016" y2="508" />
          <circle cx="968" cy="364" r="26" fill="#1b2223" />
          <line x1="968" y1="390" x2="968" y2="412" />
          <line x1="968" y1="412" x2="950" y2="438" />
          <line x1="968" y1="412" x2="984" y2="438" />
          <line x1="968" y1="400" x2="1008" y2="392" />
          <path d={`M 1008 392 Q 1055 ${290 + kiteY * 0.5} 1072 ${180 + kiteY}`} strokeWidth="2" />
          <polygon points={`1072,${110 + kiteY} 1106,${155 + kiteY} 1072,${196 + kiteY} 1038,${155 + kiteY}`} fill="#1b2223" />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 145,
          top: 205,
          opacity: titleOp,
          transform: `translateY(${titleY}px)`,
          color: "#1a2021",
        }}
      >
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 22, letterSpacing: 7, opacity: 0.72, marginBottom: 14 }}>
          NGƯỢC TRỰC GIÁC
        </div>
        <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 78, fontWeight: 800, lineHeight: 1.06, letterSpacing: 2 }}>
          HẠ THẤP
          <br />
          KỲ VỌNG
        </div>
        <div style={{ marginTop: 22, fontFamily: "'Noto Sans', Arial, sans-serif", fontSize: 26, fontWeight: 500, letterSpacing: 2, opacity: subOp * 0.85 }}>
          mới giữ được thiện cảm lâu dài
        </div>
      </div>
      <SubtitleBar show={captions} text="Hôm nay muốn chia sẻ với bạn một điều hơi ngược trực giác..." />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 6: WAREHOUSE GIANT BALANCE SCALE (00:24.3..00:30.3)
// ============================================================================
const Shot6BalanceScale: React.FC<{ quality?: RenderQuality; captions?: boolean }> = ({
  quality = "balanced",
  captions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = SHOT_DURS[5];

  const tiltRad = interpolate(frame, [0, 120, 179], [0.08, -0.24, -0.20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });
  const mood: LingMood = frame < 75 ? "anxious" : "sad";

  return (
    <AbsoluteFill>
      <Stage
        look={warehouseScaleLook}
        quality={quality}
        dur={dur}
        focus={5.1}
        cam={{
          from: [-0.2, 2.35, 5.4],
          to: [-1.15, 2.55, 3.6],
          lookFrom: [0, 2.25, 0],
          lookTo: [-1.45, 2.45, 0],
          fov: 46,
          sway: 0.35,
        }}
      >
        <BalanceScaleSet
          tiltRad={tiltRad}
          leftPanChildren={
            <LingStickman3D pos={[0, 0.08, 0]} rotY={0.12} mood={mood} pose="sit-phone" time={t} scale={0.78} />
          }
        />
      </Stage>
      <SubtitleBar
        show={captions}
        text={
          frame < 90
            ? "Một khi đã quá để tâm, ta bắt đầu đặt mọi hành động lên bàn cân"
            : "Và liên tục tự hỏi: Mình thực sự nặng bao nhiêu trong lòng họ?"
        }
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 7: RIVERSIDE NIGHT BENCH UNDER STREETLAMP (00:30.3..00:37.7)
// ============================================================================
const Shot7RiversideBench: React.FC<{ quality?: RenderQuality; captions?: boolean }> = ({
  quality = "balanced",
  captions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = SHOT_DURS[6];

  const relaxed = frame > 95;
  const leftMood: LingMood = frame < 85 ? "anxious" : frame < 130 ? "calm" : "laugh";
  const rightMood: LingMood = frame < 95 ? "calm" : "laugh";
  const rightX = interpolate(frame, [85, 145], [0.68, 0.44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.sin),
  });

  return (
    <AbsoluteFill>
      <Stage
        look={riversideBenchLook}
        quality={quality}
        dur={dur}
        focus={4.2}
        cam={{
          from: [0.0, 1.55, 4.1],
          to: [0.0, 1.48, 2.85],
          lookFrom: [0, 1.18, -0.35],
          lookTo: [0, 1.24, -0.35],
          fov: 44,
          sway: 0.3,
        }}
      >
        <RiversideBenchSet time={t} />
        <LingStickman3D
          pos={[-0.48, 0.04, -0.25]}
          rotY={relaxed ? 0.16 : 0.0}
          mood={leftMood}
          pose="sit-eat"
          time={t}
          scale={0.96}
        />
        <LingStickman3D
          pos={[rightX, 0.04, -0.25]}
          rotY={relaxed ? -0.18 : -0.05}
          mood={rightMood}
          pose="sit-eat"
          time={t}
          hasGlasses
          scale={0.96}
        />
      </Stage>
      <SubtitleBar
        show={captions}
        text={
          frame < 105
            ? "Ngược lại, khi bạn thả lỏng và tin vào sự tự nhiên"
            : "Bạn thấy nhẹ nhõm hơn — và đối phương cũng muốn lại gần hơn"
        }
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SHOT 8: BATHROOM MIRROR SELF-REFLECTION & CLOSING (00:37.7..00:46.0)
// ============================================================================
const Shot8BathroomMirror: React.FC<{ quality?: RenderQuality; captions?: boolean }> = ({
  quality = "balanced",
  captions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = SHOT_DURS[7];

  const mirrorMood: LingMood = frame < 85 ? "sad" : frame < 145 ? "calm" : "happy";
  const blink = frame >= 115 && frame <= 119;

  return (
    <AbsoluteFill>
      <Stage
        look={bathroomMirrorLook}
        quality={quality}
        dur={dur}
        focus={2.7}
        cam={{
          from: [-0.72, 1.72, 0.72],
          to: [-0.52, 1.68, 0.35],
          lookFrom: [0.06, 1.56, -2.05],
          lookTo: [0.02, 1.56, -2.15],
          fov: 46,
          sway: 0.25,
        }}
      >
        <BathroomMirrorSet />
        {/* Real character standing on left foreground (offset cleanly so mirror reflection is 100% visible!) */}
        <LingStickman3D pos={[-0.58, 0.22, -0.58]} rotY={Math.PI * 0.92} mood="back" pose="stand" time={t} scale={1.0} />
        {/* True 3D Mirrored Reflection inside the recessed mirror frame! */}
        <LingStickman3D
          pos={[0.26, 0.22, -2.18]}
          rotY={-0.08}
          mood={mirrorMood}
          pose="stand"
          time={t}
          blink={blink}
          scale={0.98}
        />
      </Stage>
      <SubtitleBar
        show={captions}
        text={
          frame < 115
            ? "Cảm giác an toàn không bao giờ đến từ việc thử lòng đối phương"
            : "Hãy chăm sóc tốt bản thân — mối quan hệ tốt nhất là khi buông tay, họ vẫn ở lại."
        }
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN EPISODE 11 COMPOSITION + STILLS PREVIEW EXPORTS
// ============================================================================
export const Episode11: React.FC<Ep11Props> = ({
  captions = true,
  quality = "balanced",
}) => {
  let offset = 0;
  const starts = SHOT_DURS.map((d) => {
    const s = offset;
    offset += d;
    return s;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#111318" }}>
      <Sequence from={starts[0]} durationInFrames={SHOT_DURS[0]}>
        <Shot1Subway quality={quality} captions={captions} />
      </Sequence>
      <Sequence from={starts[1]} durationInFrames={SHOT_DURS[1]}>
        <Shot2BedroomRamen quality={quality} captions={captions} />
      </Sequence>
      <Sequence from={starts[2]} durationInFrames={SHOT_DURS[2]}>
        <Shot3PhoneNight quality={quality} captions={captions} />
      </Sequence>
      <Sequence from={starts[3]} durationInFrames={SHOT_DURS[3]}>
        <Shot4Cinema quality={quality} captions={captions} />
      </Sequence>
      <Sequence from={starts[4]} durationInFrames={SHOT_DURS[4]}>
        <Shot5TitleCard captions={captions} />
      </Sequence>
      <Sequence from={starts[5]} durationInFrames={SHOT_DURS[5]}>
        <Shot6BalanceScale quality={quality} captions={captions} />
      </Sequence>
      <Sequence from={starts[6]} durationInFrames={SHOT_DURS[6]}>
        <Shot7RiversideBench quality={quality} captions={captions} />
      </Sequence>
      <Sequence from={starts[7]} durationInFrames={SHOT_DURS[7]}>
        <Shot8BathroomMirror quality={quality} captions={captions} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const ShotStill11: React.FC<{ id?: number; quality?: RenderQuality }> = ({
  id = 1,
  quality = "balanced",
}) => {
  if (id === 1) return <Shot1Subway quality={quality} />;
  if (id === 2) return <Shot2BedroomRamen quality={quality} />;
  if (id === 3) return <Shot3PhoneNight quality={quality} />;
  if (id === 4) return <Shot4Cinema quality={quality} />;
  if (id === 5) return <Shot5TitleCard forceFrame={65} />;
  if (id === 6) return <Shot6BalanceScale quality={quality} />;
  if (id === 7) return <Shot7RiversideBench quality={quality} />;
  return <Shot8BathroomMirror quality={quality} />;
};

export const StillsSequence11: React.FC<{
  previewFrame?: number;
  quality?: RenderQuality;
}> = ({ previewFrame = 30, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const shotId = Math.min(SHOT_DURS.length, Math.max(1, frame + 1));
  if (shotId === 5) {
    return <Shot5TitleCard forceFrame={65} />;
  }
  const targetFrame = shotId === 2 ? 105 : shotId === 3 ? 105 : shotId === 7 ? 150 : shotId === 8 ? 160 : previewFrame;
  return (
    <Freeze frame={targetFrame}>
      <ShotStill11 id={shotId} quality={quality} />
    </Freeze>
  );
};
