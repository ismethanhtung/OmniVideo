// ep19 — "4.mp4 Visual Mastery & Walk Upgrade Lab" (5 iconic shots = 22.3s @ 30fps)
// Proves Engine v2.2 upgrades extracted from public/video/4.mp4:
// 1. Slender proportions + crisp visible neck + thin limbs + tiny ✕ hands + authentic L-feet (┘ └ / └ └)
// 2. Natural walkPose() with crisp knee lift, outward-forward flare & drooping lifted toes (front + side profile!)
// 3. Wider breathing camera framing + brighter vibrant colors (cobalt-blue nights, glowing dusk carousel)
// 4. Matte grey faceless crowd vs bright white hero + SplitEditorialCard overlay.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { RenderQuality, Stage } from "../engine/Stage";
import { Cyl } from "../engine/kit";
import { OnTwos } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, samplePoseTimeline, walkPose, addHeadPop } from "../engine/ling/poseRig";
import { LingSubtitle, SplitEditorialCard } from "../engine/ling/fx2d";
import { SunsetAlleySet } from "../ep17/sets";
import { SunsetParkWalkSet, sunsetParkLook } from "../ep18/setsAct2";
import {
  AmusementCarouselSet, carouselDuskLook,
  SubwayCrowdTunnelSet, subwayCrowdLook,
  CobaltNightDeskSet, cobaltDeskLook,
  brightAlleyLook, LING_BRIGHT,
} from "./sets";

export interface Ep19Props { captions?: boolean; quality?: RenderQuality }

export const DURS19 = [135, 160, 145, 130, 140] as const;
export const totalFrames19 = () => DURS19.reduce((a, b) => a + b, 0);

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, t: frame / fps, u: Math.min(1, frame / Math.max(1, dur - 1)) };
};

const beatPop = (u: number, at: number, width = 0.06) => {
  const d = Math.abs(u - at);
  return d >= width ? 0 : Math.cos((d / width) * Math.PI * 0.5);
};

// Shot 1 — Exact 4.mp4 @1s: Dusk Amusement Carousel + Giraffe Height Chart + Kid w/ Red Balloon vs Adult w/ Grey Rock
const S1: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const bob = Math.sin(t * 2.2) * 0.04;
  const adultFace = sampleFaceTimeline([
    { at: 0.0, face: { ...FACES.smirk, sweat: 0.75, lookX: -0.2 } },
    { at: 0.62, face: { ...FACES.anxious, sweat: 0.9, mouthWave: 0.6 }, snap: 0.07 },
  ], u);
  return (
    <Stage look={carouselDuskLook} quality={q} dur={dur} focus={4.6}
      cam={{ from: [0.1, 1.32, 4.95], to: [0.22, 1.36, 4.35], lookFrom: [0.05, 1.18, 0], fov: 42, sway: 0.2 }}>
      <AmusementCarouselSet time={t} />
      {/* Kid on left laughing > < holding red balloon */}
      <OrganicStickman3D pos={[-1.08, 0, 0.2]} rotY={0.14} scale={0.58} face={FACES.bigLaugh} pose={POSES.holdBalloonLeft} time={t} headColor="#F6F3EC" />
      <Cyl r={0.005} h={0.98} pos={[-1.44, 0.98 + bob * 0.5, 0.24]} rot={[0, 0, 0.24]} color="#2A2624" />
      <mesh position={[-1.56, 1.48 + bob, 0.24]} castShadow>
        <sphereGeometry args={[0.20, 18, 14]} />
        <meshStandardMaterial color="#C84638" roughness={0.4} />
      </mesh>
      {/* Adult on right with slender legs, crisp ┘ └ feet, holding heavy grey stone on string */}
      <OrganicStickman3D pos={[1.18, 0, 0.22]} rotY={-0.12} face={adultFace} pose={POSES.holdStringRight} time={t} headColor="#F5F3EE" />
      <Cyl r={0.006} h={1.25} pos={[1.66, 1.20 + bob * 0.4, 0.26]} rot={[0, 0, -0.22]} color="#2A2624" />
      <mesh position={[1.82, 1.84 + bob * 0.7, 0.26]} castShadow>
        <dodecahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color="#8A8E96" roughness={0.9} />
      </mesh>
    </Stage>
  );
};

// Shot 2 — Exact 4.mp4 @196s: Bright Sunset Alley Walk -> Clean Feet-Together Stop -> Cute M-Squat!
const S2: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const walkEnd = 0.54;
  const squatAt = 0.68;
  const zPos = u < walkEnd ? interpolate(u, [0, walkEnd], [-3.2, -0.15]) : -0.15;
  const pose = u < walkEnd
    ? walkPose(t * 1.25)
    : addHeadPop(samplePoseTimeline([
        { at: walkEnd, pose: POSES.idle },
        { at: squatAt, pose: POSES.squatDown, snap: 0.09 },
      ], u), beatPop(u, squatAt), 0.08);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.calm },
    { at: walkEnd, face: FACES.shocked, snap: 0.05 },
    { at: 0.80, face: FACES.deadpan, snap: 0.07 },
  ], u);
  return (
    <Stage look={brightAlleyLook} quality={q} dur={dur} focus={4.2}
      cam={{ from: [0, 1.32, 4.45], to: [0, 1.12, 3.65], lookFrom: [0, 1.05, -0.5], fov: 44, sway: 0.2 }}>
      <SunsetAlleySet />
      <OrganicStickman3D pos={[0, 0, zPos]} face={face} pose={pose} time={t} headColor="#F6F3EC" />
    </Stage>
  );
};

// Shot 3 — Exact 4.mp4 @85s: Subway Tunnel Matte Grey Faceless Crowd vs Bright White Hero Walking Against Flow!
const S3: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroZ = interpolate(u, [0, 1], [-3.6, -1.6]);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.deadpan },
    { at: 0.55, face: { ...FACES.sad, lookX: -0.25 }, snap: 0.07 },
  ], u);
  return (
    <Stage look={subwayCrowdLook} quality={q} dur={dur} focus={4.8}
      cam={{ from: [0, 2.35, 4.45], to: [0, 2.25, 3.85], lookFrom: [0, 0.85, -3.2], fov: 48, sway: 0.16 }}>
      <SubwayCrowdTunnelSet time={t} />
      {/* ONLY the hero is bright white, walking TOWARD camera against the grey crowd along the yellow line! */}
      <OrganicStickman3D pos={[-0.28, 0, heroZ]} rotY={0} face={face} pose={walkPose(t * 1.15)} time={t} headColor="#FAF8F4" />
    </Stage>
  );
};

// Shot 4 — Exact 4.mp4 @9s + @53s: Bright Cobalt-Blue Night Study Desk + SplitEditorialCard Overlay
const S4: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([
    { at: 0.0, face: { ...FACES.deadpan, lookX: 0.35 } },
    { at: 0.48, face: { ...FACES.anxious, sweat: 0.85 }, snap: 0.06 },
  ], u);
  return (
    <AbsoluteFill>
      <Stage look={cobaltDeskLook} quality={q} dur={dur} focus={2.25}
        cam={{ from: [-0.25, 1.48, 1.72], to: [-0.10, 1.44, 1.52], lookFrom: [-0.20, 1.12, -0.78], fov: 46, sway: 0.14 }}>
        <CobaltNightDeskSet />
        <OrganicStickman3D pos={[-0.48, 0.08, -0.22]} rotY={0.28} face={face} pose={POSES.sitStudyDesk} time={t} headColor="#F5F3EE" />
      </Stage>
      <SplitEditorialCard side="right" tag="SOI CHIẾU · 4.MP4" title="PHẢN BẢN NĂNG" sub="Bản năng chỉ muốn an ổn và kiểm soát — còn trưởng thành luôn đi kèm cảm giác chông chênh." revealAt={42} widthPct={41} />
    </AbsoluteFill>
  );
};

// Shot 5 — Side-Profile Natural Walk Showcase in Bright Sunset Park (proves forward-pointing L-feet from side!)
const S5: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const xPos = interpolate(u, [0, 1], [-2.2, 2.2]);
  const brightParkLook = { ...sunsetParkLook, ...LING_BRIGHT, exposure: 1.14, ambient: 0.24, vignette: 0.26 };
  return (
    <Stage look={brightParkLook} quality={q} dur={dur} focus={5.0}
      cam={{ from: [-1.6, 1.32, 5.15], to: [1.6, 1.32, 5.15], lookFrom: [-1.6, 0.96, 0], lookTo: [1.6, 0.96, 0], fov: 42, sway: 0.15 }}>
      <SunsetParkWalkSet time={t} u={u} />
      <OrganicStickman3D pos={[xPos, 0.03, 0.35]} rotY={Math.PI * 0.5} face={FACES.warmSmile} pose={walkPose(t * 1.30)} time={t} headColor="#FAF6EE" />
      <OrganicStickman3D pos={[xPos - 1.05, 0.03, -0.28]} rotY={Math.PI * 0.5} face={FACES.happyArc} pose={walkPose(t * 1.30 + 0.45)} time={t} hair="stubble" headColor="#F6F1E8" />
    </Stage>
  );
};

const SUBS19 = [
  "Tỉ lệ thân thanh mảnh, bàn chân chữ L & ánh sáng rực rỡ chuẩn 4.mp4",
  "Dáng đi nhấc gối tự nhiên, dừng gọn gàng và ngồi xổm mượt mà",
  "Đám đông xám vô diện đối lập nhân vật chính đi ngược dòng",
  "Phòng đêm xanh coban trong trẻo & thẻ luận điểm chia đôi màn hình",
  "Góc ngang công viên rộng: bàn chân bước thẳng tự nhiên, không còn ngố",
];

const Shot19: React.FC<{ i: number; q: RenderQuality; captions: boolean }> = ({ i, q, captions }) => {
  const dur = DURS19[i];
  const bodies = [
    <S1 q={q} dur={dur} />, <S2 q={q} dur={dur} />, <S3 q={q} dur={dur} />, <S4 q={q} dur={dur} />, <S5 q={q} dur={dur} />,
  ];
  return (
    <AbsoluteFill>
      <OnTwos step={2}>{bodies[i]}</OnTwos>
      {captions ? <LingSubtitle text={SUBS19[i]} /> : null}
    </AbsoluteFill>
  );
};

export const Episode19: React.FC<Ep19Props> = ({ captions = true, quality = "balanced" }) => {
  let off = 0;
  return (
    <AbsoluteFill style={{ background: "#0E0E10" }}>
      {DURS19.map((d, i) => {
        const from = off;
        off += d;
        return <Sequence key={i} from={from} durationInFrames={d}><Shot19 i={i} q={quality} captions={captions} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};

const STILL_AT19 = [60, 44, 72, 80, 74];
export const StillsSequence19: React.FC<{ quality?: RenderQuality }> = ({ quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const i = Math.min(DURS19.length - 1, frame);
  return <Freeze key={i} frame={STILL_AT19[i]}><Shot19 i={i} q={quality} captions /></Freeze>;
};
