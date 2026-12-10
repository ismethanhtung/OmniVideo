// ep17 — "Ling Style Lab": 8 shots, each a faithful re-creation of a reference beat measured in
// .agents/skills/video-style-3d-stickman-cinema/references/STYLE_BIBLE.md, rendered with the upgraded engine
// (on twos + line boil + brush-pen faces + 2-tone ambient-tinted heads + watercolor paper grain).
import React from "react";
import { AbsoluteFill, Freeze, Sequence, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { RenderQuality, Stage } from "../engine/Stage";
import { OnTwos } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, type RigPose } from "../engine/ling/poseRig";
import { SoundRings, SpeedLines, WatercolorPaper, ThesisWord, LingSubtitle, WhiteFlash } from "../engine/ling/fx2d";
import { CozyBedroomSet, bedroomColdPhoneLook } from "../ep11/sets";
import {
  SunsetAlleySet, alleyLook, ShadowWallSet, shadowWallLook, PovPhoneSet, PovArm, povPhoneLook,
  ShelfSet, shelfLook, DimNightWallSet, dimNightLook,
} from "./sets";

export interface Ep17Props { captions?: boolean; quality?: RenderQuality }

const DURS = [126, 104, 136, 112, 120, 92, 112, 116] as const;
export const totalFrames17 = () => DURS.reduce((a, b) => a + b, 0);
export const stillsCount17 = DURS.length;

const mirror = (p: RigPose): RigPose => {
  const m = (v: [number, number, number]): [number, number, number] => [-v[0], v[1], v[2]];
  return {
    ...p, bodyRot: [p.bodyRot[0], -p.bodyRot[1], -p.bodyRot[2]], headTilt: [p.headTilt[0], -p.headTilt[1], -p.headTilt[2]],
    lElbow: m(p.rElbow), lWrist: m(p.rWrist), rElbow: m(p.lElbow), rWrist: m(p.lWrist),
    lKnee: m(p.rKnee), lAnkle: m(p.rAnkle), rKnee: m(p.lKnee), rAnkle: m(p.lAnkle),
  };
};

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, t: frame / fps, u: Math.min(1, frame / Math.max(1, dur - 1)) };
};

// 1 — Sunset alley, best friends laughing (ref 1.mp4 @0:03)
const S1: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const bob = (k: number) => Math.abs(Math.sin(t * 7 + k)) * 0.03;
  return (
    <Stage look={alleyLook} quality={q} dur={dur} focus={3.9} cam={{ from: [0.15, 1.45, 4.6], to: [0.05, 1.4, 3.7], lookFrom: [0, 1.3, -1], lookTo: [0, 1.32, -1], fov: 42, sway: 0.4 }}>
      <SunsetAlleySet />
      <OrganicStickman3D pos={[-0.42, bob(0), 0]} rotY={0.18} face={FACES.bigLaugh} pose={POSES.armAroundFriend} time={t} hair="stubble" />
      <OrganicStickman3D pos={[0.42, bob(1.3), 0]} rotY={-0.18} face={sampleFaceTimeline([{ at: 0, face: FACES.warmSmile }, { at: 0.25, face: FACES.happyArc, snap: 0.06 }], u)} pose={mirror(POSES.armAroundFriend)} time={t} />
    </Stage>
  );
};

// 2 — Night close-up, irritated, notification rings (ref 1.mp4 @0:12)
const S2: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([{ at: 0, face: FACES.deadpan }, { at: 0.35, face: FACES.annoyed, snap: 0.07 }], u);
  return (
    <AbsoluteFill>
      <Stage look={dimNightLook} quality={q} dur={dur} focus={1.25} cam={{ from: [0.02, 1.36, 1.38], to: [0.0, 1.36, 1.18], lookFrom: [0, 1.36, 0], fov: 46, sway: 0.25 }}>
        <DimNightWallSet />
        <OrganicStickman3D pos={[0, 0, 0]} face={face} pose={POSES.idle} time={t} hair="stubble" />
      </Stage>
      {u > 0.3 ? <SoundRings cx={640} cy={720} maxR={620} /> : null}
    </AbsoluteFill>
  );
};

// 3 — Bedroom, warm light dies and the cold phone glow takes over the face (ref 2.mp4 @0:17)
const S3: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const shift = interpolate(u, [0.32, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const face = sampleFaceTimeline([{ at: 0, face: FACES.calm }, { at: 0.5, face: FACES.anxious, snap: 0.06 }], u);
  return (
    <Stage
      look={{ ...bedroomColdPhoneLook, boil: 1.7, boilFps: 10, paper: 1, grain: 0.045, saturation: 0.82, exposure: interpolate(shift, [0, 1], [1.16, 0.98]), ambient: interpolate(shift, [0, 1], [0.24, 0.07]) }}
      quality={q} dur={dur} focus={2.2} cam={{ from: [-0.9, 1.42, 2.1], to: [-0.92, 1.4, 1.75], lookFrom: [-0.93, 1.2, -0.3], fov: 44, sway: 0.25 }}>
      <CozyBedroomSet time={t} lampStrength={1 - shift * 0.95} phoneGlow={0.1 + shift} showRamen={false} />
      <OrganicStickman3D pos={[-0.93, 0.14, -0.28]} face={face} pose={POSES.sitHoldPhone} time={t} />
    </Stage>
  );
};

// 4 — POV phone: two brush arms, re-reading the chat (ref 2.mp4 @0:21)
const S4: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const tremble = Math.sin(t * 9) * 0.006;
  return (
    <Stage look={povPhoneLook} quality={q} dur={dur} focus={1.32} cam={{ from: [0, 1.32, 0.18], to: [0, 1.22, 0.14], lookFrom: [0, 0, -0.05], fov: 52, sway: 0.15 }}>
      <PovPhoneSet time={t} bubbles={Math.min(5, 2 + Math.floor(u * 4))} />
      <PovArm from={[-0.5 + tremble, 0.55, 0.85]} to={[-0.12, 0.06, -0.02]} />
      <PovArm from={[0.55, 0.55, 0.85]} to={[0.14 + tremble, 0.07, -0.18]} />
    </Stage>
  );
};

// 5 — Tiny worried figure, giant blurred shadow on the wall (ref 1.mp4 @2:00)
const S5: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  return (
    <Stage look={shadowWallLook} quality={q} dur={dur} focus={2.6} cam={{ from: [-0.55, 1.15, 3.0], to: [-0.45, 1.12, 2.7], lookFrom: [0.35, 1.25, -1.0], fov: 46, sway: 0.25 }}>
      <ShadowWallSet />
      <OrganicStickman3D pos={[-0.55, 0, 0.3]} face={sampleFaceTimeline([{ at: 0, face: FACES.deadpan }, { at: 0.3, face: FACES.anxious, snap: 0.06 }], u)} pose={POSES.standElbowsOut} time={t} headColor="#F2E2CC" />
    </Stage>
  );
};

// 6 — Outburst with manga speed lines (ref 1.mp4 @1:42)
const S6: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage look={shelfLook} quality={q} dur={dur} focus={1.35} cam={{ from: [0, 1.32, 2.0], to: [0, 1.36, 1.25], lookFrom: [0, 1.38, 0], fov: 46, ease: "out", sway: 0.5 }}>
        <ShelfSet />
        <OrganicStickman3D pos={[0, 0, 0]} face={FACES.yelling} pose={POSES.fistsUp} time={t} />
      </Stage>
      <SpeedLines opacity={interpolate(u, [0, 0.12], [0, 0.9], { extrapolateRight: "clamp" })} />
    </AbsoluteFill>
  );
};

// 7 — Gleeful close-up in a dim room, band of light across the face (ref 3.mp4 @1:03)
const S7: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([{ at: 0, face: FACES.warmSmile }, { at: 0.28, face: FACES.gleeful, snap: 0.07 }], u);
  return (
    <Stage look={dimNightLook} quality={q} dur={dur} focus={1.2} cam={{ from: [0.0, 1.36, 1.3], to: [0.0, 1.36, 1.16], lookFrom: [0, 1.34, 0], fov: 46, sway: 0.2 }}>
      <DimNightWallSet />
      <OrganicStickman3D pos={[0, 0, 0]} face={face} pose={POSES.handsCheeks} time={t} />
    </Stage>
  );
};

// 8 — Watercolor thesis card (ref 3.mp4 @1:00 "孤单")
const S8: React.FC = () => {
  const frame = useCurrentFrame();
  const d = Math.floor(frame / 2);
  const wob = (k: number) => Math.sin(d * 1.7 + k) * 1.2;
  return (
    <AbsoluteFill>
      <WatercolorPaper base="#6F8AA6" dark="#3F5672" light="#9DB3C8" seed={7} />
      <ThesisWord word="CÔ ĐƠN" small="một chút ấm áp cũng ngỡ là ánh sáng" x={150} y={210} size={132} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <g stroke="#161413" strokeWidth={3.5} fill="none" strokeLinecap="round">
          <line x1={760} y1={500 + wob(1)} x2={1180} y2={500 + wob(2)} />
          <rect x={1040 + wob(3)} y={300} width={80} height={80} />
          <line x1={1080} y1={300} x2={1080 + wob(4)} y2={380} />
          <line x1={1040} y1={340} x2={1120} y2={340 + wob(5)} />
        </g>
        <circle cx={930 + wob(6)} cy={392} r={34} fill="#161413" />
        <g stroke="#161413" strokeWidth={3.5} strokeLinecap="round">
          <line x1={930} y1={426} x2={930 + wob(7)} y2={468} />
          <line x1={930} y1={468} x2={905} y2={496} /><line x1={930} y1={468} x2={955 + wob(8)} y2={496} />
          <line x1={930} y1={440} x2={905} y2={466} /><line x1={930} y1={440} x2={955} y2={466 + wob(9)} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const SUBS = [
  "Rõ ràng trước đây hai người thân nhau đến thế",
  "Vậy mà giờ đến tiếng báo tin nhắn cũng thấy chói tai",
  "Rồi bỗng một ngày, mọi thứ thay đổi",
  "Bạn mở khung chat ra xem đi xem lại cả chục lần",
  "Bạn tưởng mình đang ghét người trước mặt",
  "Bạn làm thế là sai rồi!",
  "Nói chuyện lâu rồi, cảm xúc cũng chẳng còn do mình quản",
  "Cô đơn đến mức một chút ấm áp cũng ngỡ là ánh sáng",
];

const Shot: React.FC<{ i: number; q: RenderQuality; captions: boolean }> = ({ i, q, captions }) => {
  const dur = DURS[i];
  const bodies = [
    <S1 q={q} dur={dur} />, <S2 q={q} dur={dur} />, <S3 q={q} dur={dur} />, <S4 q={q} dur={dur} />,
    <S5 q={q} dur={dur} />, <S6 q={q} dur={dur} />, <S7 q={q} dur={dur} />, <S8 />,
  ];
  return (
    <AbsoluteFill>
      <OnTwos step={2}>{bodies[i]}</OnTwos>
      {i === 5 ? <WhiteFlash at={2} dur={8} peak={0.7} /> : null}
      {captions ? <LingSubtitle text={SUBS[i]} /> : null}
    </AbsoluteFill>
  );
};

export const Episode17: React.FC<Ep17Props> = ({ captions = true, quality = "balanced" }) => {
  let off = 0;
  return (
    <AbsoluteFill style={{ background: "#0E0E10" }}>
      {DURS.map((d, i) => {
        const from = off;
        off += d;
        return <Sequence key={i} from={from} durationInFrames={d}><Shot i={i} q={quality} captions={captions} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};

const STILL_AT = [70, 70, 100, 80, 80, 50, 70, 60];
export const StillsSequence17: React.FC<{ quality?: RenderQuality }> = ({ quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const i = Math.min(DURS.length - 1, frame);
  return <Freeze key={i} frame={STILL_AT[i]}><Shot i={i} q={quality} captions /></Freeze>;
};
