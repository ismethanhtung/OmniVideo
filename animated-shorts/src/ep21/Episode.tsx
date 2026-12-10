// ep21 — "Authentic 1.mp4–4.mp4 Melancholic Mood & Cinematography Calibration" (Engine v2.4)
// Proves restoration of the signature "hơi đượm đượm buồn" (poetic melancholic) visual soul
// while keeping ALL v2.2/v2.3 gains: slender L-feet, natural walkPose, dense adult sets & procedural props!
import React from "react";
import { AbsoluteFill, Freeze, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { RenderQuality, Stage, LAYER_FX } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, walkPose } from "../engine/ling/poseRig";
import { LingSubtitle, RainOverlay } from "../engine/ling/fx2d";
import {
  melancholyAlleyLook, lonelyNightRoomLook, rainyDuskStreetLook, mutedOfficeLook, LING_CINEMA,
} from "../engine/ling/moods";
import { SunsetAlleySet } from "../shared/ep17Sets";
import { LaundromatNightSet } from "../shared/ep18SetsAct3";
import { NightRiversideSet } from "../shared/ep18SetsAct4";
import { CobaltBedroomClockSet } from "../shared/ep20SetsAct1";
import { PuppetOfficeSet } from "../shared/ep20SetsAct2";

export const DURS21 = [110, 110, 110, 110, 110, 110] as const;
export const totalFrames21 = () => DURS21.reduce((a, b) => a + b, 0);

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, t: frame / fps, u: Math.min(1, frame / Math.max(1, dur - 1)) };
};

// Shot 1 — Exact 4.mp4 @11s: Vast Dark Apartment Facade with ONE Lonely Warm Lit Window Cutout Blooming in the Night!
const LonelyFacadeSet: React.FC<{ time: number }> = ({ time }) => (
  <group>
    {/* Split facade into 4 panels around the center window cutout [x:-0.92..0.92, y:1.05..2.55] so interior is 100% visible! */}
    <Box size={[7.2, 11, 0.36]} pos={[-4.52, 2.5, -1.52]} color="#343D4E" />
    <Box size={[7.2, 11, 0.36]} pos={[4.52, 2.5, -1.52]} color="#343D4E" />
    <Box size={[1.88, 3.2, 0.36]} pos={[0, -0.55, -1.52]} color="#343D4E" />
    <Box size={[1.88, 4.5, 0.36]} pos={[0, 4.80, -1.52]} color="#343D4E" />
    {/* Repeating grid of unlit dark windows + outdoor AC boxes surrounding the 1 glowing room */}
    {[-4.2, -2.1, 0, 2.1, 4.2].map((x) =>
      [-0.4, 1.8, 4.0].map((y) => {
        if (x === 0 && y === 1.8) return null;
        return (
          <group key={`${x}_${y}`} position={[x, y, -1.32]}>
            <mesh layers={LAYER_FX}><planeGeometry args={[1.35, 1.25]} /><meshBasicMaterial color="#1F2735" /></mesh>
            <Box size={[1.42, 0.06, 0.08]} pos={[0, -0.64, 0.04]} color="#485264" />
            <Box size={[0.38, 0.28, 0.24]} pos={[0.92, -0.35, 0.08]} color="#4E586A" />
          </group>
        );
      })
    )}
    {/* Center ONE warm illuminated recessed room box (exact 4.mp4 @11s!) */}
    <group position={[0, 1.8, -1.34]}>
      <Box size={[2.2, 1.8, 0.14]} pos={[0, 0, -1.25]} color="#E6C292" />
      <mesh position={[0, 0, -1.16]} layers={LAYER_FX}><planeGeometry args={[2.0, 1.6]} /><meshBasicMaterial color="#F4D3A4" /></mesh>
      <Box size={[2.2, 0.12, 1.3]} pos={[0, -0.78, -0.62]} color="#9E7E5E" />
      <Box size={[2.2, 0.12, 1.3]} pos={[0, 0.78, -0.62]} color="#D4B284" />
      {/* Tiny warm lamp + desk + monitor + pinned notes + lonely stickman inside the window! */}
      <Cyl r={0.09} r2={0.055} h={0.18} pos={[-0.62, -0.22, -0.45]} color="#FFF4CE" emissive="#FFD284" emissiveIntensity={1.6} />
      <Cyl r={0.018} h={0.42} pos={[-0.62, -0.52, -0.45]} color="#3A3430" />
      <Box size={[0.88, 0.06, 0.36]} pos={[0.28, -0.34, -0.45]} color="#6E523C" />
      <Box size={[0.42, 0.30, 0.04]} pos={[0.42, -0.14, -0.56]} color="#242832" />
      <OrganicStickman3D pos={[-0.08, -0.68, -0.52]} scale={0.48} face={FACES.sad} pose={POSES.sitStudyDesk} time={time} headColor="#F5EFE2" contactShadow={false} />
      {/* Window frame mullions */}
      <Box size={[1.88, 0.07, 0.12]} pos={[0, 0.76, 0.02]} color="#252B36" />
      <Box size={[1.88, 0.07, 0.12]} pos={[0, -0.76, 0.02]} color="#252B36" />
      <Box size={[0.07, 1.56, 0.12]} pos={[-0.91, 0, 0.02]} color="#252B36" />
      <Box size={[0.07, 1.56, 0.12]} pos={[0.91, 0, 0.02]} color="#252B36" />
      <pointLight position={[0, 0.15, -0.15]} color="#FFCE82" intensity={4.8} distance={5.5} decay={1.8} />
    </group>
  </group>
);

const S1: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const facadeLook = { ...lonelyNightRoomLook, exposure: 0.90, vignette: 0.62, bloom: 0.56, focus: 5.6, aperture: 0.18 };
  return (
    <Stage look={facadeLook} quality={q} dur={dur} focus={5.6}
      cam={{ from: [0, 1.82, 4.9], to: [0, 1.82, 4.15], lookFrom: [0, 1.8, -1.3], fov: 44, sway: 0.12 }}>
      <LonelyFacadeSet time={t} />
    </Stage>
  );
};

// Shot 2 — Re-graded ep20 Detailed Cobalt Bedroom under LING_CINEMA (Before/After Proof!)
const S2: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const lieLeft = { ...POSES.liePhoneBed, bodyRot: [0, 0, Math.PI * 0.46] as [number, number, number] };
  return (
    <Stage look={lonelyNightRoomLook} quality={q} dur={dur} focus={3.0}
      cam={{ from: [-0.45, 1.54, 2.85], to: [-0.65, 1.46, 2.25], lookFrom: [-0.72, 1.02, -0.45], fov: 44, sway: 0.14 }}>
      <CobaltBedroomClockSet clockText="02:00" phoneGlow={0.32} />
      <OrganicStickman3D pos={[0.58, 0.88, -0.44]} rotY={0.04} face={FACES.sad} pose={lieLeft} time={t} headColor="#E4DFD6" contactShadow={false} />
      <Box size={[0.04, 0.22, 0.13]} pos={[-0.38, 1.12, 0.06]} rot={[0.15, -0.35, -0.15]} color="#A8C8EC" emissive="#82B2E8" emissiveIntensity={0.85} shadow={false} />
    </Stage>
  );
};

// Shot 3 — Re-graded ep20 Dense Puppet Office under mutedOfficeLook (Melancholic Desaturated Depth!)
const S3: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  return (
    <Stage look={mutedOfficeLook} quality={q} dur={dur} focus={2.9}
      cam={{ from: [0.25, 1.54, 2.95], to: [-0.05, 1.48, 2.55], lookFrom: [-0.15, 1.25, -0.6], fov: 45, sway: 0.16 }}>
      <PuppetOfficeSet time={t} u={u} />
      <OrganicStickman3D pos={[-0.22, 0.08, -0.22]} rotY={0.14} face={FACES.anxious} pose={POSES.sitStudyDesk} time={t} headColor="#EEEAE0" />
    </Stage>
  );
};

// Shot 4 — Over-the-Shoulder Shallow DOF Framing (ref 1.mp4 @28s + 2.mp4 @212s) in Dim Laundromat
const S4: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const otsLook = { ...mutedOfficeLook, exposure: 0.88, aperture: 0.48, vignette: 0.60, fog: "#2A3240", warm: "#E8C696", cool: "#324468" };
  return (
    <AbsoluteFill>
      <Stage look={otsLook} quality={q} dur={dur} focus={2.15}
        cam={{ from: [-0.45, 1.38, 2.15], to: [-0.25, 1.36, 1.85], lookFrom: [0.32, 1.18, -0.35], fov: 45, sway: 0.16 }}>
        <LaundromatNightSet time={t} />
        {/* Huge out-of-focus foreground silhouette head framing the left third (exact 2.mp4 @212s!) */}
        <OrganicStickman3D pos={[-0.92, -0.04, 0.88]} rotY={Math.PI * 0.72} isBack pose={POSES.idle} time={t} headColor="#B2B6BE" />
        {/* Vulnerable protagonist in sharp focus on right third */}
        <OrganicStickman3D pos={[0.42, 0.08, -0.15]} rotY={-0.16} face={FACES.anxious} pose={POSES.sitSlumpHandsDown} time={t} headColor="#EFECE4" />
      </Stage>
      <RainOverlay count={54} opacity={0.22} />
    </AbsoluteFill>
  );
};

// Shot 5 — Melancholic Backlit Sunset Alley Walk (ref 1.mp4 @54s + 4.mp4 @198s) — Asymmetric Lonely Framing!
const S5: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const zPos = interpolate(u, [0, 1], [-2.8, 0.2]);
  return (
    <Stage look={melancholyAlleyLook} quality={q} dur={dur} focus={4.1}
      cam={{ from: [0.45, 1.35, 4.4], to: [0.25, 1.30, 3.8], lookFrom: [-0.15, 1.12, -1.2], fov: 44, sway: 0.18 }}>
      <SunsetAlleySet />
      <OrganicStickman3D pos={[-0.35, 0, zPos]} rotY={0.08} face={sampleFaceTimeline([{ at: 0, face: FACES.deadpan }, { at: 0.55, face: FACES.sad, snap: 0.07 }], u)} pose={walkPose(t * 1.15)} time={t} headColor="#F0EAE0" />
    </Stage>
  );
};

// Shot 6 — Extreme Wide Lonely Riverside Streetlamp at Night (ref 2.mp4 @118s!)
const S6: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const wideRiverLook = { ...rainyDuskStreetLook, ...LING_CINEMA, exposure: 0.88, vignette: 0.66, bloom: 0.56, focus: 5.5, aperture: 0.26 };
  return (
    <Stage look={wideRiverLook} quality={q} dur={dur} focus={5.5}
      cam={{ from: [0.1, 1.75, 5.45], to: [0.0, 1.62, 4.75], lookFrom: [0, 1.15, -1.2], fov: 46, sway: 0.14 }}>
      <NightRiversideSet time={t} showBenchCan={false} />
      {/* Tiny solitary character under the single glowing streetlamp */}
      <OrganicStickman3D pos={[-0.22, 0.14, -0.70]} rotY={0.04} face={FACES.sad} pose={POSES.sitSlumpHandsDown} time={t} headColor="#EDE5D6" />
    </Stage>
  );
};

const SUBS21 = [
  "Một ô cửa sáng duy nhất giữa tòa nhà tối — chất cô đơn chuẩn 4.mp4 @11s",
  "Phòng ngủ ep20 sau khi hạ sáng & thêm bloom + bóng xanh: sâu lắng hơn hẳn",
  "Văn phòng ep20 dưới ánh đèn trầm mờ DOF: đượm buồn & điện ảnh thực sự",
  "Góc máy qua vai tiền cảnh mờ DOF chuẩn 1.mp4 & 2.mp4",
  "Hẻm hoàng hôn ngược sáng bloom mềm + nửa mặt bóng xanh lam chuẩn gốc",
  "Toàn cảnh xa dưới một ngọn đèn bờ sông đêm — khoảng trống tạo cảm xúc",
];

const Shot21: React.FC<{ i: number; dur: number; q: RenderQuality; captions: boolean }> = ({ i, dur, q, captions }) => {
  const bodies = [
    <S1 q={q} dur={dur} />, <S2 q={q} dur={dur} />, <S3 q={q} dur={dur} />,
    <S4 q={q} dur={dur} />, <S5 q={q} dur={dur} />, <S6 q={q} dur={dur} />,
  ];
  return (
    <AbsoluteFill>
      <OnTwos step={2}>{bodies[i]}</OnTwos>
      {captions ? <LingSubtitle text={SUBS21[i]} /> : null}
    </AbsoluteFill>
  );
};

export const Episode21: React.FC<{ captions?: boolean; quality?: RenderQuality }> = ({ captions = true, quality = "balanced" }) => {
  let off = 0;
  return (
    <AbsoluteFill style={{ background: "#0B0C0E" }}>
      {DURS21.map((d, i) => {
        const from = off;
        off += d;
        return <Sequence key={i} from={from} durationInFrames={d}><Shot21 i={i} dur={d} q={quality} captions={captions} /></Sequence>;
      })}
    </AbsoluteFill>
  );
};

export const StillsSequence21: React.FC<{ quality?: RenderQuality }> = ({ quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const i = Math.min(DURS21.length - 1, frame);
  return <Freeze key={i} frame={66}><Shot21 i={i} dur={DURS21[i]} q={quality} captions /></Freeze>;
};
