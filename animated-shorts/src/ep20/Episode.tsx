// ep20 — "Nghiện thức khuya không phải vì không buồn ngủ — mà là 'trả thù cho một ngày không thuộc về mình'"
// Full 24-Scene High-Quality 1080p Film on Engine v2.2 (OnTwos 15fps + 3-layer Line Boil + slender L-feet
// + natural walkPose + bright cobalt nights + grey subway crowd + SplitEditorialCard + PolaroidCard)
// Voiceover: ZeroTTS voice clone `2.zip` (NO background music per user request).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RenderQuality, Stage } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import {
  POSES, samplePoseTimeline, walkPose, addHeadPop, addTalkGesture, mirrorPose,
} from "../engine/ling/poseRig";
import {
  SoundRings, SpeedLines, WhiteFlash, IrritationOrbs, Letterbox,
  WatercolorPaper, ThesisWord, LingSubtitle, PolaroidCard, SplitEditorialCard,
} from "../engine/ling/fx2d";
import { PovArm } from "../shared/ep17Sets";
import { SunsetParkWalkSet, sunsetParkLook } from "../shared/ep18SetsAct2";
import { SubwayCrowdTunnelSet, subwayCrowdLook, LING_BRIGHT } from "../shared/ep19Sets";
import {
  CobaltBedroomClockSet, cobaltBedLook, DoomscrollPhoneSet, doomscrollLook,
  MorningMirrorBathSet, morningBathLook, TimeLapseBedroomSet, timeLapseBedLook,
  TopDownBedGlowSet, topDownBedLook,
} from "./setsAct1";
import {
  PuppetOfficeSet, puppetOfficeLook, CoffeeHallwaySet, coffeeHallwayLook,
  SunsetDeskCardSet, sunsetDeskLook, SunsetTrainCarSet, sunsetTrainLook,
  SupermarketAisleSet, supermarketLook, GiantClockPieSet, giantClockPieLook,
} from "./setsAct2";
import {
  DoorLockSanctuarySet, doorLockLook, MidnightKingdomRoomSet, midnightKingdomLook,
  AlarmShadowWallSet, alarmShadowLook, NightMacroFaceSet, nightMacroLook,
  EndlessNightStairsSet, endlessStairsLook,
} from "./setsAct3";
import {
  PhoneFaceDownSet, phoneFaceDownLook, MorningSunBalconySet, morningBalconyLook,
} from "./setsAct4";
import { shotSpans20, totalFrames20 } from "./spans";

export { totalFrames20 };
export interface Ep20Props { captions?: boolean; quality?: RenderQuality }

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, t: frame / fps, u: Math.min(1, frame / Math.max(1, dur - 1)) };
};

const beatPop = (u: number, at: number, width = 0.06) => {
  const d = Math.abs(u - at);
  return d >= width ? 0 : Math.cos((d / width) * Math.PI * 0.5);
};

// ---------------------------------------------------------------------------
// ACT 1: 02:00 AM — THE BROKEN VOW
// ---------------------------------------------------------------------------

// Shot 1 — Cobalt Bedroom 01:58 -> 02:00: drowsily nodding off -> snapping awake to keep scrolling!
const S01: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const clockText = u < 0.38 ? "01:58" : u < 0.54 ? "01:59" : "02:00";
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.sleepy },
    { at: 0.52, face: FACES.shocked, snap: 0.05 },
    { at: 0.72, face: { ...FACES.deadpan, lookY: 0.15 }, snap: 0.08 },
  ], u);
  // +0.46*PI places head cleanly on the LEFT white pillow (-0.72) while legs stretch right across the duvet!
  const lieLeft = { ...POSES.liePhoneBed, bodyRot: [0, 0, Math.PI * 0.46] as [number, number, number] };
  const pose = addHeadPop(samplePoseTimeline([
    { at: 0.0, pose: { ...lieLeft, headTilt: [0.16, 0, -0.14] } },
    { at: 0.52, pose: { ...lieLeft, headTilt: [-0.06, 0, 0.04] }, snap: 0.07 },
  ], u), beatPop(u, 0.52), -0.08);
  return (
    <Stage look={cobaltBedLook} quality={q} dur={dur} focus={3.0}
      cam={{ from: [-0.45, 1.54, 2.85], to: [-0.65, 1.46, 2.25], lookFrom: [-0.72, 1.02, -0.45], fov: 44, sway: 0.16 }}>
      <CobaltBedroomClockSet clockText={clockText} />
      <OrganicStickman3D pos={[0.58, 0.88, -0.44]} rotY={0.04} face={face} pose={pose} time={t} headColor="#F6F3EC" contactShadow={false} />
      {/* Glowing phone held cleanly in front of A's eyes */}
      <Box size={[0.04, 0.22, 0.13]} pos={[-0.38, 1.12, 0.06]} rot={[0.15, -0.35, -0.15]} color="#D6ECFF" emissive="#B8DCFF" emissiveIntensity={1.6} shadow={false} />
    </Stage>
  );
};

// Shot 2 — POV Live Doomscrolling Feed + Red Battery Drop + Alarm Warning Popup
const S02: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const swipe = Math.sin(t * 7.5) * 0.045;
  return (
    <AbsoluteFill>
      <Stage look={doomscrollLook} quality={q} dur={dur} focus={1.45}
        cam={{ from: [0, 1.54, 0.28], to: [0, 1.44, 0.24], lookFrom: [0, 0, 0.10], fov: 50, sway: 0.14 }}>
        <DoomscrollPhoneSet time={t} u={u} />
        <PovArm from={[-0.56, 0.56, 0.92]} to={[-0.18, 0.05, 0.22]} />
        <PovArm from={[0.58, 0.56, 0.92]} to={[0.16, 0.06, 0.22 + swipe]} />
      </Stage>
      {u >= 0.54 ? <SoundRings cx={640} cy={220} count={3} maxR={360} speed={0.9} opacity={0.78} /> : null}
      {u >= 0.58 ? <IrritationOrbs cx={640} cy={320} count={18} spread={250} /> : null}
    </AbsoluteFill>
  );
};

// Shot 3 — Gouache Watercolor Opening Title Card
const S03: React.FC = () => {
  const frame = useCurrentFrame();
  const d = Math.floor(frame / 2);
  const w = (k: number) => Math.sin(d * 1.7 + k) * 1.3;
  return (
    <AbsoluteFill>
      <WatercolorPaper base="#627D9E" dark="#374F6E" light="#92ACCA" seed={19} />
      <ThesisWord word="THỨC KHUYA TRẢ THÙ" small="Không phải vì bạn không buồn ngủ — mà vì cả ngày hôm nay chưa giây nào thuộc về bạn" x={92} y={240} size={78} revealAt={4} />
      <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
        <circle cx={1040} cy={476} r={54} fill="rgba(255,232,168,0.28)" />
        <circle cx={1040 + w(1)} cy={476} r={16} fill="#FFF0C2" stroke="#1A1716" strokeWidth={2.5} />
        <g stroke="#1A1716" strokeWidth={3.2} fill="none" strokeLinecap="round">
          <line x1={820} y1={536 + w(2)} x2={1150} y2={536 + w(3)} />
          <circle cx={965 + w(4)} cy={456} r={24} fill="#F5F1E8" />
          <line x1={965} y1={480} x2={965} y2={514} />
          <line x1={965} y1={492} x2={1024} y2={480} />
          <line x1={965} y1={514} x2={946} y2={535} /><line x1={965} y1={514} x2={984} y2={535} />
        </g>
      </svg>
      <Letterbox amount={0.11} topText="01 · CƠN NGHIỆN NỬA ĐÊM" />
      <WhiteFlash at={2} dur={10} peak={0.78} />
    </AbsoluteFill>
  );
};

// Shot 4 — 07:00 Morning Bathroom Mirror: Exhausted slump -> Fists-up vow w/ True 3D Reflection!
const S04: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([
    { at: 0.0, face: { ...FACES.anxious, eyeOpen: 0.45, sweat: 0.85 } },
    { at: 0.50, face: FACES.furious, snap: 0.06 },
  ], u);
  const pose = addHeadPop(samplePoseTimeline([
    { at: 0.0, pose: POSES.slumpTired },
    { at: 0.50, pose: POSES.fistsUp, snap: 0.09 },
  ], u), beatPop(u, 0.50), -0.09);
  return (
    <AbsoluteFill>
      <Stage look={morningBathLook} quality={q} dur={dur} focus={2.6}
        cam={{ from: [0.85, 1.56, 1.85], to: [0.62, 1.52, 1.48], lookFrom: [-0.22, 1.42, -1.65], fov: 45, sway: 0.14 }}>
        <MorningMirrorBathSet />
        {/* Real A offset to lower-right foreground third (Over-the-Shoulder rule — never blocks mirror!) */}
        <OrganicStickman3D pos={[0.88, -0.06, -0.15]} rotY={Math.PI * 0.92} isBack pose={pose} time={t} headColor="#F5F1E8" />
        {/* TRUE 3D mirrored reflection dead-center in mirror frame showing full face & raised fists! */}
        <OrganicStickman3D pos={[-0.24, 0.16, -1.82]} rotY={0.14} face={face} pose={mirrorPose(pose)} time={t} headColor="#F6F3EC" contactShadow={false} />
      </Stage>
      {u >= 0.50 ? <SpeedLines opacity={0.48} inner={0.58} /> : null}
      <WhiteFlash at={1} dur={8} peak={0.75} />
    </AbsoluteFill>
  );
};

// Shot 5 — Time-Lapse Day->Sunset->Cobalt Night & Instant Breaking of the Vow at 23:30 + SplitEditorialCard
const S05: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const nightMix = interpolate(u, [0.0, 0.42], [0, 1], { extrapolateRight: "clamp" });
  const phoneOn = u >= 0.58;
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.peaceful },
    { at: 0.58, face: FACES.gleeful, snap: 0.05 },
  ], u);
  const lieLeft = { ...POSES.liePhoneBed, bodyRot: [0, 0, Math.PI * 0.46] as [number, number, number] };
  const pose = addHeadPop(samplePoseTimeline([
    { at: 0.0, pose: { ...lieLeft, lWrist: [-0.12, 0.72, 0.08], rWrist: [0.12, 0.72, 0.08] } },
    { at: 0.58, pose: lieLeft, snap: 0.08 },
  ], u), beatPop(u, 0.58), -0.08);
  return (
    <AbsoluteFill>
      <Stage look={timeLapseBedLook(nightMix)} quality={q} dur={dur} focus={3.4}
        cam={{ from: [-0.25, 1.56, 3.35], to: [-0.45, 1.48, 2.85], lookFrom: [-0.92, 1.04, -0.45], fov: 45, sway: 0.15 }}>
        <TimeLapseBedroomSet nightMix={nightMix} phoneOn={phoneOn} />
        <OrganicStickman3D pos={[0.05, 0.88, -0.45]} rotY={0.04} face={face} pose={pose} time={t} headColor="#F6F3EC" contactShadow={false} />
        {phoneOn ? <Box size={[0.04, 0.22, 0.13]} pos={[-0.92, 1.12, 0.04]} rot={[0.15, -0.35, -0.15]} color="#D6ECFF" emissive="#B8DCFF" emissiveIntensity={1.7} shadow={false} /> : null}
      </Stage>
      <SplitEditorialCard side="right" tag="VÒNG LẶP 23:30" title="TỈNH TÁO LÚC 0H" sub="Cả ngày chỉ muốn ngủ — đến đêm lại không nỡ nhắm mắt." revealAt={Math.floor(dur * 0.48)} widthPct={40} />
    </AbsoluteFill>
  );
};

// Shot 6 — Top-Down 90° Campfire Phone Glow on Quiet Bed (Lying flat on back looking UP at glowing screen!)
const S06: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const lieBack = {
    ...POSES.idle,
    bodyRot: [-Math.PI * 0.5, 0, 0] as [number, number, number],
    lElbow: [-0.26, 0.82, 0.18] as [number, number, number],
    lWrist: [-0.12, 0.96, 0.44] as [number, number, number],
    rElbow: [0.26, 0.82, 0.18] as [number, number, number],
    rWrist: [0.12, 0.96, 0.44] as [number, number, number],
  };
  return (
    <Stage look={topDownBedLook} quality={q} dur={dur} focus={3.0}
      cam={{ from: [0, 3.55, 0.12], to: [0, 2.95, 0.08], lookFrom: [0, 0.35, -0.35], fov: 44, sway: 0.12 }}>
      <TopDownBedGlowSet time={t} />
      {/* Lying flat on back centered on bed, head resting on white pillow at z = -1.20 looking up! */}
      <OrganicStickman3D pos={[0, 0.36, 0.18]} rotY={0} face={FACES.calm} pose={lieBack} time={t} headColor="#F5F3EC" contactShadow={false} />
      <Box size={[0.20, 0.03, 0.34]} pos={[0, 0.82, -0.62]} color="#D4ECFF" emissive="#B8DCFF" emissiveIntensity={1.6} shadow={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// ACT 2: THE STOLEN 16 DAYTIME HOURS
// ---------------------------------------------------------------------------

// Shot 7 — Rush-Hour Subway Tunnel: 21 Matte Grey Faceless Crowd NPCs Sweeping White Hero Along
const S07: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroZ = interpolate(u, [0, 1], [-1.2, -3.6]);
  return (
    <Stage look={subwayCrowdLook} quality={q} dur={dur} focus={4.6}
      cam={{ from: [0, 2.38, 4.45], to: [0, 2.24, 3.75], lookFrom: [0, 0.88, -3.2], fov: 48, sway: 0.16 }}>
      <SubwayCrowdTunnelSet time={t} />
      {/* Bright white hero swept forward WITH the crowd, glancing back tiredly */}
      <OrganicStickman3D pos={[-0.30, 0, heroZ]} rotY={Math.PI * 0.85} face={FACES.deadpan} pose={walkPose(t * 1.25)} time={t} headColor="#FAF8F4" />
    </Stage>
  );
};

// Shot 8 — Puppet-String Office: Spinning Clock, Tugging Strings & Dropping Urgent Task Blocks!
const S08: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const tug = Math.sin(t * 4.5) * 0.24;
  const ding = (u > 0.24 && u < 0.36) || (u > 0.50 && u < 0.62) || (u > 0.74 && u < 0.86);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.deadpan },
    { at: 0.30, face: { ...FACES.anxious, lookX: -0.4, sweat: 0.7 }, snap: 0.06 },
    { at: 0.65, face: { ...FACES.anxious, lookX: 0.4, sweat: 1.0 }, snap: 0.06 },
  ], u);
  const pose = addTalkGesture({ ...POSES.sitStudyDesk, headTilt: [0.04, tug, tug * 0.4] }, t * 2.2, 0.9);
  return (
    <AbsoluteFill>
      <Stage look={puppetOfficeLook} quality={q} dur={dur} focus={3.0}
        cam={{ from: [0.25, 1.54, 2.95], to: [-0.05, 1.48, 2.55], lookFrom: [-0.15, 1.25, -0.6], fov: 45, sway: 0.2 }}>
        <PuppetOfficeSet time={t} u={u} />
        <OrganicStickman3D pos={[-0.22, 0.08, -0.22]} rotY={0.14} face={face} pose={pose} time={t} headColor="#F6F3EC" />
      </Stage>
      {ding ? <SoundRings cx={740} cy={350} count={2} maxR={240} speed={1.2} opacity={0.72} /> : null}
    </AbsoluteFill>
  );
};

// Shot 9 — Coffee Corner Hallway: Instant Fake Polite Smile -> Instant Drop to Empty Deadpan!
const S09: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const bossX = interpolate(u, [0, 0.72], [-2.4, 3.2], { extrapolateRight: "clamp" });
  const faceA = sampleFaceTimeline([
    { at: 0.0, face: FACES.deadpan },
    { at: 0.26, face: FACES.bigLaugh, snap: 0.05 },
    { at: 0.62, face: { ...FACES.deadpan, sweat: 0.85 }, snap: 0.05 },
  ], u);
  const poseA = addHeadPop(samplePoseTimeline([
    { at: 0.0, pose: POSES.idle },
    { at: 0.26, pose: POSES.wave, snap: 0.08 },
    { at: 0.62, pose: POSES.slumpTired, snap: 0.08 },
  ], u), beatPop(u, 0.26) + beatPop(u, 0.62), 0.08);
  return (
    <Stage look={coffeeHallwayLook} quality={q} dur={dur} focus={3.4}
      cam={{ from: [0.1, 1.38, 3.65], to: [0.15, 1.34, 3.15], lookFrom: [0.1, 1.15, -0.3], fov: 44, sway: 0.16 }}>
      <CoffeeHallwaySet time={t} />
      <OrganicStickman3D pos={[0.42, 0, -0.45]} rotY={-0.14} face={faceA} pose={poseA} time={t} headColor="#F6F3EC" />
      {/* Boss walking briskly past with slender walkPose & L-feet */}
      <OrganicStickman3D pos={[bossX, 0, 0.35]} rotY={Math.PI * 0.46} hasGlasses hair="tuft" face={FACES.warmSmile} pose={walkPose(t * 1.4)} time={t} headColor="#ECE8E0" />
    </Stage>
  );
};

// Shot 10 — 18:15 Sunset Empty Office + SplitEditorialCard ("MẤT QUYỀN LÀM CHỦ")
const S10: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage look={sunsetDeskLook} quality={q} dur={dur} focus={2.7}
        cam={{ from: [-0.25, 1.48, 2.35], to: [-0.45, 1.42, 2.02], lookFrom: [-0.95, 1.16, -0.65], fov: 46, sway: 0.16 }}>
        <SunsetDeskCardSet />
        <OrganicStickman3D pos={[-1.02, 0.08, -0.25]} rotY={0.22} face={FACES.sad} pose={POSES.sitSlumpHandsDown} time={t} headColor="#F6EBDC" />
      </Stage>
      <SplitEditorialCard side="right" tag="NGUYÊN NHÂN" title="MẤT QUYỀN LÀM CHỦ" sub="8 tiếng cho công ty, 2 tiếng kẹt xe, 4 tiếng cho những vai diễn — chẳng còn phút nào của riêng mình." revealAt={12} widthPct={42} />
    </AbsoluteFill>
  );
};

// Shot 11 — Sunset Commuter Train Car: Holding Overhead Grab Strap Gazing Out Window
const S11: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const trainSway = Math.sin(t * 2.8) * 0.06;
  const poseHold: typeof POSES.idle = {
    ...POSES.idle,
    bodyRot: [0, 0, trainSway],
    headTilt: [0.04, -0.35, trainSway * 0.5],
    rElbow: [0.22, 1.18, 0.06],
    rWrist: [0.16, 1.62, 0.04],
  };
  return (
    <Stage look={sunsetTrainLook} quality={q} dur={dur} focus={3.1}
      cam={{ from: [0.45, 1.38, 2.95], to: [-0.25, 1.34, 2.55], lookFrom: [0, 1.18, -0.4], fov: 45, sway: 0.25 }}>
      <SunsetTrainCarSet time={t} />
      <OrganicStickman3D pos={[0.05, 0, -0.22]} rotY={-0.32} face={FACES.sad} pose={poseHold} time={t} headColor="#F6EBDC" />
    </Stage>
  );
};

// Shot 12 — 20:15 Bright Supermarket Aisle: Carrying Heavy Grocery Bags + Pocket Ring Flinch
const S12: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const ring = u >= 0.56 && u <= 0.80;
  const zPos = interpolate(u, [0, 1], [-2.8, 0.4]);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.deadpan },
    { at: 0.56, face: FACES.annoyed, snap: 0.05 },
    { at: 0.82, face: FACES.sad, snap: 0.08 },
  ], u);
  const wPose = walkPose(t * 1.05);
  return (
    <AbsoluteFill>
      <Stage look={supermarketLook} quality={q} dur={dur} focus={3.8}
        cam={{ from: [0, 1.38, 3.65], to: [0, 1.34, 3.95], lookFrom: [0, 1.05, -0.6], fov: 44, sway: 0.16 }}>
        <SupermarketAisleSet time={t} />
        <group position={[0, 0, zPos]}>
          <OrganicStickman3D pos={[0, 0, 0]} face={face} pose={wPose} time={t} headColor="#F6F5F0" />
          {/* Two heavy paper grocery bags swinging at A's wrists */}
          <Box size={[0.24, 0.30, 0.16]} pos={[-0.22, 0.36, 0.04]} color="#B68B60" />
          <Box size={[0.24, 0.30, 0.16]} pos={[0.22, 0.36, 0.04]} color="#B68B60" />
        </group>
      </Stage>
      {ring ? <SoundRings cx={640} cy={430} count={2} maxR={260} speed={1.1} opacity={0.75} /> : null}
    </AbsoluteFill>
  );
};

// Shot 13 — 3D Metaphor: Giant 3.2m Standing Clock Face Claimed 85% by Grey Slices, Leaving Golden 23:00-02:00!
const S13: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([
    { at: 0.0, face: { ...FACES.anxious, lookY: -0.35 } },
    { at: 0.72, face: { ...FACES.warmSmile, lookY: -0.35 }, snap: 0.08 },
  ], u);
  return (
    <Stage look={giantClockPieLook} quality={q} dur={dur} focus={4.5}
      cam={{ from: [-0.25, 1.65, 4.95], to: [0.05, 1.80, 4.35], lookFrom: [0.1, 1.75, -2.0], fov: 46, sway: 0.16 }}>
      <GiantClockPieSet u={u} time={t} />
      <OrganicStickman3D pos={[-1.45, 0, 0.15]} rotY={0.42} face={face} pose={{ ...POSES.idle, headTilt: [-0.24, 0.15, 0] }} time={t} headColor="#F6F1E6" />
    </Stage>
  );
};

// ---------------------------------------------------------------------------
// ACT 3: THE 00:00 FREEDOM KINGDOM & ITS HIDDEN PRICE
// ---------------------------------------------------------------------------

// Shot 14 — Locking the Apartment Door at 23:15 -> Warm Lamp Flares ON -> Peaceful Slide Down
const S14: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const lampOn = interpolate(u, [0.22, 0.34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.deadpan },
    { at: 0.36, face: FACES.peaceful, snap: 0.08 },
  ], u);
  const pose = samplePoseTimeline([
    { at: 0.0, pose: POSES.idle },
    { at: 0.42, pose: POSES.squatDown, snap: 0.18 },
  ], u);
  return (
    <AbsoluteFill>
      <Stage look={doorLockLook(lampOn)} quality={q} dur={dur} focus={3.2}
        cam={{ from: [0.35, 1.36, 2.35], to: [0.15, 1.12, 1.95], lookFrom: [0, 1.05, -1.4], fov: 45, sway: 0.16 }}>
        <DoorLockSanctuarySet lampOn={lampOn} />
        <OrganicStickman3D pos={[0, 0, -1.25]} rotY={0.05} face={face} pose={pose} time={t} headColor="#F6EFE2" />
      </Stage>
      {u > 0.14 && u < 0.38 ? <SoundRings cx={740} cy={340} count={2} maxR={260} speed={1.0} opacity={0.78} /> : null}
    </AbsoluteFill>
  );
};

// Shot 15 — Warm Copper-Terracotta Gouache Thesis Card
const S15: React.FC = () => (
  <AbsoluteFill>
    <WatercolorPaper base="#C48854" dark="#84522A" light="#E2B284" seed={43} />
    <ThesisWord word="TRẢ THÙ THỜI GIAN" small="Khi ban ngày mất tự do — ta đánh cắp ban đêm để đòi lại quyền làm chủ" x={92} y={248} size={86} color="#181412" revealAt={4} />
    <Letterbox amount={0.11} topText="02 · BẢN CHẤT TÂM LÝ" />
    <WhiteFlash at={2} dur={10} peak={0.72} />
  </AbsoluteFill>
);

// Shot 16 — 00:15 Miniature Glowing Amusement Park in Bedroom! (Rotating Ferris Wheel + Bokeh + Steaming Ramen!)
const S16: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.gleeful },
    { at: 0.55, face: FACES.bigLaugh, snap: 0.06 },
  ], u);
  const pose = addTalkGesture(POSES.sitHoldPhone, t * 1.4, 0.8);
  return (
    <Stage look={midnightKingdomLook} quality={q} dur={dur} focus={3.6}
      cam={{ from: [-0.35, 1.56, 3.65], to: [0.35, 1.52, 3.25], lookFrom: [0, 1.38, -0.45], fov: 46, sway: 0.2 }}>
      <MidnightKingdomRoomSet time={t} />
      <OrganicStickman3D pos={[0.05, 0.28, -0.18]} rotY={0.04} face={face} pose={pose} time={t} headColor="#F8F3E8" contactShadow={false} />
    </Stage>
  );
};

// Shot 17 — Giant Trembling Two-Bell Alarm Clock Shadow Looming on Warm Plaster Wall
const S17: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.warmSmile },
    { at: 0.34, face: { ...FACES.anxious, lookX: -0.45, sweat: 0.9 }, snap: 0.06 },
  ], u);
  return (
    <Stage look={alarmShadowLook} quality={q} dur={dur} focus={3.0}
      cam={{ from: [0.35, 1.32, 3.55], to: [0.15, 1.28, 3.05], lookFrom: [-0.25, 1.45, -1.4], fov: 48, sway: 0.18 }}>
      <AlarmShadowWallSet time={t} u={u} />
      <OrganicStickman3D pos={[1.05, 0, 0.32]} rotY={-0.24} scale={0.86} face={face} pose={POSES.standElbowsOut} time={t} headColor="#F5E8D4" />
    </Stage>
  );
};

// Shot 18 — 02:30 Intimate Macro Face Close-Up: Joy Fading Into Quiet Dread of Tomorrow
const S18: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.deadpan },
    { at: 0.46, face: { ...FACES.sad, lookY: 0.2 }, snap: 0.07 },
  ], u);
  return (
    <Stage look={nightMacroLook} quality={q} dur={dur} focus={1.38}
      cam={{ from: [0, 1.36, 1.56], to: [0, 1.32, 1.34], lookFrom: [0, 1.26, 0], fov: 44, sway: 0.14 }}>
      <NightMacroFaceSet />
      <OrganicStickman3D pos={[0, 0, 0]} face={face} pose={POSES.idle} time={t} headColor="#ECF0F6" />
    </Stage>
  );
};

// Shot 19 — Endless Descending Night Staircase (4.mp4 @125s) + SplitEditorialCard ("VAY MƯỢN NGÀY MAI")
const S19: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const stepIdx = interpolate(u, [0, 1], [3, 9.5]);
  const x = 3.2 - stepIdx * 0.48;
  const y = 2.26 - stepIdx * 0.28;
  const z = -2.5 + stepIdx * 0.36;
  return (
    <AbsoluteFill>
      <Stage look={endlessStairsLook} quality={q} dur={dur} focus={4.5}
        cam={{ from: [-1.8, 3.6, 3.8], to: [-2.4, 3.1, 3.4], lookFrom: [0.6, 0.3, -0.5], fov: 48, sway: 0.16 }}>
        <EndlessNightStairsSet />
        <OrganicStickman3D pos={[x, y, z]} rotY={-0.85} face={FACES.sad} pose={{ ...walkPose(t * 0.9), headTilt: [0.22, 0, 0] }} time={t} headColor="#E8EEF6" />
      </Stage>
      <SplitEditorialCard side="left" tag="NGHỊCH LÝ" title="VAY MƯỢN NGÀY MAI" sub="Dùng sức khỏe ngày mai để trả nợ cho nỗi ấm ức hôm nay — càng thức càng kiệt sức." revealAt={14} widthPct={40} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// ACT 4: RECLAIMING DAYTIME FREEDOM & PEACEFUL MORNING
// ---------------------------------------------------------------------------

// Shot 20 — Sage Watercolor Card "ĐÒI LẠI BAN NGÀY" + 3 Dropping Polaroid Micro-Freedoms
const S20: React.FC = () => {
  const frame = useCurrentFrame();
  const d = Math.floor(frame / 2);
  const w = (k: number) => Math.sin(d * 1.7 + k) * 1.2;
  return (
    <AbsoluteFill>
      <WatercolorPaper base="#74958C" dark="#44625A" light="#A4C2B8" seed={61} />
      <ThesisWord word="ĐÒI LẠI BAN NGÀY" small="Trả lại cho bản thân vài mảnh tự do nhỏ xíu ngay khi trời còn sáng" x={88} y={88} size={86} revealAt={4} />
      <PolaroidCard x={115} y={316} rot={-5} caption="15 phút ngồi công viên" revealAt={12} bg="#DCE8D0">
        <svg width={212} height={184} viewBox="0 0 212 184">
          <circle cx={155} cy={52} r={26} fill="#6E9466" stroke="#1B1716" strokeWidth={2.5} />
          <line x1={155} y1={78} x2={155} y2={145} stroke="#1B1716" strokeWidth={3} />
          <rect x={44} y={118} width={92} height={8} fill="#5C7E66" stroke="#1B1716" strokeWidth={2.5} />
          <circle cx={90 + w(1)} cy={78} r={19} fill="#F6F2E8" stroke="#1B1716" strokeWidth={3} />
          <line x1={90} y1={97} x2={90} y2={122} stroke="#1B1716" strokeWidth={3} />
          <line x1={90} y1={122} x2={78} y2={144} stroke="#1B1716" strokeWidth={3} />
          <line x1={90} y1={122} x2={102} y2={144} stroke="#1B1716" strokeWidth={3} />
        </svg>
      </PolaroidCard>
      <PolaroidCard x={488} y={338} rot={3} caption="Tự pha ly cà phê sáng" revealAt={42} bg="#EFE2CC">
        <svg width={212} height={184} viewBox="0 0 212 184">
          <rect x={34} y={128} width={144} height={8} fill="#9C7854" stroke="#1B1716" strokeWidth={2.5} />
          <rect x={82} y={86} width={44} height={42} rx={6} fill="#F6F2E8" stroke="#1B1716" strokeWidth={3} />
          <path d="M126,96 Q142,106 126,118" fill="none" stroke="#1B1716" strokeWidth={3} />
          <path d={`M96,76 Q${102 + w(2)},62 96,50 M112,76 Q${118 + w(3)},62 112,50`} fill="none" stroke="#1B1716" strokeWidth={2.5} />
        </svg>
      </PolaroidCard>
      <PolaroidCard x={862} y={314} rot={-3} caption="Đi bộ ngắm nắng chiều" revealAt={72} bg="#F4D8B2">
        <svg width={212} height={184} viewBox="0 0 212 184">
          <circle cx={158} cy={46} r={22} fill="#FFF0C2" stroke="#1B1716" strokeWidth={2.5} />
          <line x1={12} y1={146} x2={200} y2={146} stroke="#1B1716" strokeWidth={3} />
          <circle cx={96 + w(4)} cy={78} r={20} fill="#F6F2E8" stroke="#1B1716" strokeWidth={3} />
          <line x1={96} y1={98} x2={96} y2={126} stroke="#1B1716" strokeWidth={3} />
          <line x1={96} y1={126} x2={78} y2={145} stroke="#1B1716" strokeWidth={3} />
          <line x1={96} y1={126} x2={116} y2={145} stroke="#1B1716" strokeWidth={3} />
        </svg>
      </PolaroidCard>
    </AbsoluteFill>
  );
};

// Shot 21 — Bright Sunlit Park Side-Profile Stroll (Showcasing v2.2 Slender Walk & Forward L-Feet!)
const S21: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const xPos = interpolate(u, [0, 1], [-1.0, 3.2]);
  const brightParkLook = { ...sunsetParkLook, ...LING_BRIGHT, exposure: 1.15, ambient: 0.26, vignette: 0.24 };
  const strollPose = {
    ...walkPose(t * 1.18),
    rElbow: [0.16, 0.78, 0.16] as [number, number, number],
    rWrist: [0.14, 0.88, 0.34] as [number, number, number],
  };
  return (
    <Stage look={brightParkLook} quality={q} dur={dur} focus={5.0}
      cam={{ from: [-0.8, 1.32, 5.05], to: [2.4, 1.32, 5.05], lookFrom: [-0.6, 0.98, 0], lookTo: [2.6, 0.98, 0], fov: 42, sway: 0.14 }}>
      <SunsetParkWalkSet time={t} u={u} />
      <group position={[xPos, 0.03, 0.45]}>
        <OrganicStickman3D pos={[0, 0, 0]} rotY={Math.PI * 0.28} face={FACES.warmSmile} pose={strollPose} time={t} headColor="#FAF6EE" />
        {/* Warm takeaway tea cup held gently while strolling */}
        <Cyl r={0.042} r2={0.052} h={0.14} pos={[0.26, 0.92, 0.24]} color="#EFE6D6" />
      </group>
    </Stage>
  );
};

// Shot 22 — 23:05 Cobalt Bedroom: Smiling Peacefully, Placing Phone Face-Down & Clicking Lamp Off
const S22: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const placed = u >= 0.44;
  const lamp = interpolate(u, [0.64, 0.74], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.warmSmile },
    { at: 0.46, face: FACES.peaceful, snap: 0.08 },
  ], u);
  const pose = samplePoseTimeline([
    { at: 0.0, pose: { ...POSES.idle, rElbow: [0.22, 0.84, 0.18], rWrist: [0.16, 0.98, 0.34] } },
    { at: 0.44, pose: { ...POSES.idle, rElbow: [0.22, 0.80, 0.22], rWrist: [0.20, 0.86, 0.44] }, snap: 0.14 },
    { at: 0.68, pose: POSES.idle, snap: 0.14 },
  ], u);
  return (
    <AbsoluteFill>
      <Stage look={phoneFaceDownLook(lamp)} quality={q} dur={dur} focus={2.6}
        cam={{ from: [-0.25, 1.48, 2.55], to: [-0.05, 1.42, 2.20], lookFrom: [0.15, 1.15, -0.55], fov: 44, sway: 0.14 }}>
        <PhoneFaceDownSet lamp={lamp} placed={placed} time={t} />
        <OrganicStickman3D pos={[-0.22, 0, -0.15]} rotY={0.28} face={face} pose={pose} time={t} headColor="#F6EFE2" />
      </Stage>
      {placed && u < 0.66 ? <SoundRings cx={740} cy={460} count={2} maxR={210} speed={0.9} opacity={0.72} /> : null}
    </AbsoluteFill>
  );
};

// Shot 23 — 07:15 Sunlit Morning Balcony: Joyful Full-Body Wake Stretch Under Bright Blue Sky!
const S23: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline([
    { at: 0.0, face: FACES.warmSmile },
    { at: 0.36, face: FACES.happyArc, snap: 0.07 },
  ], u);
  const pose = addHeadPop(samplePoseTimeline([
    { at: 0.0, pose: POSES.idle },
    { at: 0.36, pose: POSES.wakeStretch, snap: 0.16 },
  ], u), beatPop(u, 0.36), -0.08);
  return (
    <Stage look={morningBalconyLook} quality={q} dur={dur} focus={4.3}
      cam={{ from: [-0.85, 1.44, 4.35], to: [0.65, 1.48, 3.85], lookFrom: [0, 1.18, -0.5], fov: 44, sway: 0.16 }}>
      <MorningSunBalconySet time={t} />
      <OrganicStickman3D pos={[0, 0, -0.45]} rotY={0.12} face={face} pose={pose} time={t} headColor="#FAF7F0" />
    </Stage>
  );
};

// Shot 24 — Warm Morning Gouache Ending Card
const S24: React.FC = () => (
  <AbsoluteFill>
    <WatercolorPaper base="#EBE0CA" dark="#C6B494" light="#FAF4E6" seed={77} />
    <ThesisWord
      word="NGỦ NGOAN NHÉ"
      small="Đừng dùng sức khỏe của ngày mai để trả thù cho sự mệt mỏi hôm nay — hãy dành cho mình một góc tự do ngay khi trời còn sáng."
      x={108} y={244} size={96} color="#1A1715" revealAt={6}
    />
    <Letterbox amount={0.10} bottomText="HẾT" />
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// MULTI-BEAT SUBTITLES SYNCED WITH ZEROTTS VOICEOVER PER SHOT
// ---------------------------------------------------------------------------
const SHOT_SUBS20: Array<Array<{ from: number; text: string }>> = [
  [
    { from: 0.0, text: "1 giờ 58 phút sáng. Hai mí mắt bạn đã nặng như đeo chì..." },
    { from: 0.50, text: "...đầu gục xuống gối một lần, rồi lại tự giật mình mở mắt lướt tiếp." },
  ],
  [
    { from: 0.0, text: "Bạn chẳng xem gì quá quan trọng — chỉ lướt hết video này sang bài viết khác..." },
    { from: 0.52, text: "...cho đến khi màn hình báo: còn 4 tiếng 48 phút nữa là reo chuông." },
  ],
  [{ from: 0.0, text: "" }],
  [
    { from: 0.0, text: "7 giờ sáng hôm sau, đứng trước gương với đôi mắt cay xè..." },
    { from: 0.48, text: "...bạn thề chắc nịch: tối nay nhất định 10 giờ lên giường đi ngủ!" },
  ],
  [
    { from: 0.0, text: "Nhưng kỳ lạ thay, cứ đúng 11 giờ đêm khi đèn phòng vừa tắt..." },
    { from: 0.52, text: "...cơ thể mệt nhoài cả ngày bỗng dưng tỉnh táo một cách khó hiểu." },
  ],
  [
    { from: 0.0, text: "Giữa căn phòng tối, ánh sáng nhỏ xíu từ màn hình điện thoại..." },
    { from: 0.50, text: "...giống như một đống lửa trại tí hon mà bạn chẳng nỡ thổi tắt." },
  ],
  [
    { from: 0.0, text: "Hãy thử tua lại 16 tiếng ban ngày xem chuyện gì đã xảy ra." },
    { from: 0.44, text: "Từ 7 giờ rưỡi sáng, bạn bị ném vào dòng người hối hả — không được dừng lại." },
  ],
  [
    { from: 0.0, text: "8 tiếng ở văn phòng: hộp thư đến quyết định bạn phải nghĩ gì..." },
    { from: 0.50, text: "...mỗi tiếng 'ting' vang lên, một mảnh thời gian lại bị người khác cắt đi." },
  ],
  [
    { from: 0.0, text: "Ra khỏi bàn làm việc, bạn vẫn phải khoác lên bộ mặt lịch sự, cười đúng lúc..." },
    { from: 0.54, text: "...ngay cả khi bên trong bạn đã cạn sạch pin từ trưa." },
  ],
  [
    { from: 0.0, text: "8 tiếng cho công ty, 2 tiếng kẹt xe, thêm vài tiếng cho những vai diễn xã giao." },
    { from: 0.50, text: "Cả ngày 24 tiếng, bạn chỉ là người làm thuê cho lịch trình của người khác." },
  ],
  [
    { from: 0.0, text: "Trên chuyến tàu về nhà lúc hoàng hôn, đứng lắc lư giữa khoang chật kín người..." },
    { from: 0.50, text: "...nhìn nắng tắt dần mà thấy một ngày trôi tuột khỏi tay." },
  ],
  [
    { from: 0.0, text: "Về gần nhà vẫn chưa xong: tạt siêu thị, dọn dẹp, trả lời nốt tin nhắn tồn..." },
    { from: 0.52, text: "...đến tận 11 giờ đêm, danh sách 'việc phải làm' mới chịu buông tha bạn." },
  ],
  [
    { from: 0.0, text: "Nếu coi 24 tiếng là một chiếc bánh tròn, toàn bộ ban ngày đã bị xẻ sạch..." },
    { from: 0.50, text: "...chỉ còn đúng một khe hở tí hon từ 11 giờ đêm đến 2 giờ sáng." },
  ],
  [
    { from: 0.0, text: "Khi ổ khóa cửa xoay cái 'tách' lúc 11 giờ đêm, cả thế giới ngoài kia dừng lại." },
    { from: 0.50, text: "Không còn ai gọi tên bạn, không còn ai chấm điểm bạn nữa." },
  ],
  [{ from: 0.0, text: "" }],
  [
    { from: 0.0, text: "Từ 12 giờ đến 2 giờ sáng là vương quốc tự do duy nhất của người trưởng thành." },
    { from: 0.50, text: "Xem phim nhảm cũng được, ăn mì nóng cũng được — miễn là do chính bạn chọn." },
  ],
  [
    { from: 0.0, text: "Nhưng cuộc trả thù nào cũng có cái giá phải trả." },
    { from: 0.45, text: "Càng níu kéo ban đêm, cái bóng của buổi sáng ngày mai lại càng đổ ập xuống to hơn." },
  ],
  [
    { from: 0.0, text: "Đến 2 rưỡi sáng, thật ra bạn chẳng còn thấy vui nữa." },
    { from: 0.44, text: "Bạn thức chỉ vì sợ hễ nhắm mắt lại — sáng mai và chuỗi mệt mỏi sẽ ập tới ngay." },
  ],
  [
    { from: 0.0, text: "Thức khuya bù cho hôm nay → sáng mai kiệt sức → ban ngày càng mất kiểm soát..." },
    { from: 0.50, text: "...rồi tối mai lại thức khuya hơn nữa. Một vòng lặp tự bào mòn chính mình." },
  ],
  [
    { from: 0.0, text: "Để cai thức khuya, thứ bạn cần không phải là tự mắng mình thiếu kỷ luật..." },
    { from: 0.50, text: "...mà là trả lại cho bản thân vài mảnh tự do nhỏ xíu ngay giữa ban ngày." },
  ],
  [
    { from: 0.0, text: "Chỉ cần 20 phút buổi chiều đi bộ qua công viên, không xem điện thoại..." },
    { from: 0.50, text: "...để bộ não biết rằng mình không cần đợi đến nửa đêm mới được sống cho mình." },
  ],
  [
    { from: 0.0, text: "Khi ban ngày đã có một góc nhỏ thuộc về bạn..." },
    { from: 0.46, text: "...đến 11 giờ đêm bạn sẽ đặt điện thoại xuống rất nhẹ nhàng, không còn tiếc nuối." },
  ],
  [
    { from: 0.0, text: "Và phần thưởng lớn nhất không phải là một giấc ngủ đúng giờ..." },
    { from: 0.48, text: "...mà là cảm giác bước ra ban công sáng mai, thấy cả ngày mới thực sự chờ mình." },
  ],
  [{ from: 0.0, text: "" }],
];

const getSub20 = (i: number, u: number) => {
  const list = SHOT_SUBS20[i] ?? [];
  let out = "";
  for (const item of list) if (u >= item.from) out = item.text;
  return out;
};

const Shot20: React.FC<{ i: number; dur: number; q: RenderQuality; captions: boolean }> = ({ i, dur, q, captions }) => {
  const { u } = useShot(dur);
  const sub = getSub20(i, u);
  const renderBody = () => {
    switch (i) {
      case 0: return <S01 q={q} dur={dur} />;
      case 1: return <S02 q={q} dur={dur} />;
      case 2: return <S03 />;
      case 3: return <S04 q={q} dur={dur} />;
      case 4: return <S05 q={q} dur={dur} />;
      case 5: return <S06 q={q} dur={dur} />;
      case 6: return <S07 q={q} dur={dur} />;
      case 7: return <S08 q={q} dur={dur} />;
      case 8: return <S09 q={q} dur={dur} />;
      case 9: return <S10 q={q} dur={dur} />;
      case 10: return <S11 q={q} dur={dur} />;
      case 11: return <S12 q={q} dur={dur} />;
      case 12: return <S13 q={q} dur={dur} />;
      case 13: return <S14 q={q} dur={dur} />;
      case 14: return <S15 />;
      case 15: return <S16 q={q} dur={dur} />;
      case 16: return <S17 q={q} dur={dur} />;
      case 17: return <S18 q={q} dur={dur} />;
      case 18: return <S19 q={q} dur={dur} />;
      case 19: return <S20 />;
      case 20: return <S21 q={q} dur={dur} />;
      case 21: return <S22 q={q} dur={dur} />;
      case 22: return <S23 q={q} dur={dur} />;
      default: return <S24 />;
    }
  };
  return (
    <AbsoluteFill>
      <OnTwos step={2}>{renderBody()}</OnTwos>
      {captions && sub ? <LingSubtitle text={sub} /> : null}
    </AbsoluteFill>
  );
};

export const Episode20: React.FC<Ep20Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans20(fps);
  return (
    <AbsoluteFill style={{ background: "#0E0E10" }}>
      {/* Pure ZeroTTS 2.zip Voiceover — NO background music per user request */}
      <Audio src={staticFile("ep20/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <Shot20 i={i} dur={sp.dur} q={quality} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence20: React.FC<{ quality?: RenderQuality }> = ({ quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spans = shotSpans20(fps);
  const i = Math.min(spans.length - 1, frame);
  const dur = spans[i]?.dur ?? 180;
  const pick = Math.round(dur * 0.62);
  return <Freeze key={i} frame={pick}><Shot20 i={i} dur={dur} q={quality} captions /></Freeze>;
};
