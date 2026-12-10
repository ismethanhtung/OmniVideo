// EP22 — "Tại sao đôi khi phải 'mất đi một thứ rất quan trọng', con người mới thực sự tỉnh giấc?"
// Flagship 24-scene Masterpiece built on Engine v2.5 (5.mp4 craft + v2.4 pure-black linear ink & melancholic moods)
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type RenderQuality } from "../engine/Stage";
import { Box } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import {
  POSES,
  walkPose,
  samplePoseTimeline,
  addHeadPop,
  addTalkGesture,
} from "../engine/ling/poseRig";
import {
  LingSubtitle,
  Letterbox,
  RainOverlay,
  WhiteFlash,
  WatercolorPaper,
  SplitEditorialCard,
  MinimalSilhouetteCard,
  PiPEditorialFrame,
  GhostWatermarkTitle,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { SpeechRibbon3D } from "../engine/ling/decor3d";
import {
  warmKitchenLook,
  duskStreetLook,
  subwayLook,
  povPhoneLook,
  WarmDinnerKitchenSet,
  DuskApartmentStreetSet,
  SubwayCarriageSet,
  PovUnreadPhoneSet,
  NightLoneWindowStreetSet,
} from "./setsAct1";
import {
  topDownTableLook,
  rainyLaundromatLook,
  lowAngleAlleyLook,
  wallGapLook,
  wideRiverLampLook,
  TopDownEmptyTableSet,
  RainyLaundromatPorchSet,
  LowAngleLoomingAlleySet,
  ChiaroscuroAlleyWallSet,
  LonelyRiversideLampSet,
} from "./setsAct2";
import {
  museumGalleryLook,
  mirrorHallwayLook,
  hourglassSquareLook,
  classroomLook,
  duskCourtLook,
  TakenForGrantedMuseumSet,
  LongMirrorHallwaySet,
  GiantHourglassSquareSet,
  ChalkboardClassroomSet,
  DuskBasketballCourtSet,
  SunsetAwakeningMacroSet,
} from "./setsAct3";
import {
  goldenFenceLook,
  warmPorchLook,
  goldenRiverLook,
  craneFinaleLook,
  GoldenFenceApartmentSet,
  WarmPorchLanternTeaSet,
  GoldenRiverAvenueSet,
  CraneCourtAvenueFinaleSet,
} from "./setsAct4";
import { lonelyNightRoomLook, melancholyAlleyLook } from "../engine/ling/moods";
import { shotSpans22 } from "./spans";

export interface Episode22Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = fps > 15 ? 2 : 1;
  const t = steppedTime(frame, fps, step);
  const u = Math.min(1, Math.max(0, frame / Math.max(1, dur - 1)));
  return { frame, t, u };
};

const beatPop = (u: number, at: number, width = 0.08) => {
  if (u < at || u > at + width) return 0;
  return Math.sin(((u - at) / width) * Math.PI);
};

// Multi-beat concise Vietnamese subtitles synced cleanly to shot progress u
const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Có bao giờ bạn nhận ra, thứ khiến ta mù lòa nhất không phải bóng tối" },
    { at: 0.52, text: "mà là cảm giác: “chuyện này ngày mai vẫn còn đó”?" },
  ],
  [
    { at: 0, text: "Mỗi ngày ta đi ngang qua cùng một con phố" },
    { at: 0.50, text: "nghe cùng một giọng nói, nhận cùng một lời hỏi thăm quen thuộc…" },
  ],
  [
    { at: 0, text: "Vì nó xuất hiện quá đều đặn" },
    { at: 0.48, text: "não bộ lặng lẽ xếp nó vào ngăn tủ mang tên: hiển nhiên." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi đây là sự thích nghi khoái cảm:" },
    { at: 0.48, text: "điều gì ở bên ta đủ lâu, cảm xúc với nó đều dần phẳng lặng." },
  ],
  [
    { at: 0, text: "Một tin nhắn hỏi: “Hôm nay ổn không?”" },
    { at: 0.48, text: "Ta lướt qua, tự nhủ: “Tối rảnh rồi trả lời sau.”" },
  ],
  [
    { at: 0, text: "Ta tưởng thời gian là một món nợ có thể trả góp…" },
    { at: 0.52, text: "cho đến ngày chiếc ghế bên cạnh bỗng nhiên trống không." },
  ],
  [
    { at: 0, text: "Mất mát ít khi ập đến bằng một tiếng nổ lớn." },
    { at: 0.48, text: "Nó chỉ bắt đầu bằng một buổi tối không còn tiếng bước chân quen thuộc." },
  ],
  [
    { at: 0, text: "Khoảnh khắc bạn đưa tay với theo thói quen…" },
    { at: 0.52, text: "rồi chợt khựng lại giữa khoảng không." },
  ],
  [
    { at: 0, text: "Chính cái giây phút hụt hẫng đến nghẹt thở đó" },
    { at: 0.50, text: "mới lần đầu tiên đánh thức ta khỏi giấc ngủ dài." },
  ],
  [
    { at: 0, text: "Những lời định nói mà chưa kịp nói. Những cái ôm để dành cho lần sau." },
    { at: 0.52, text: "Tất cả đổ ập xuống như một bức tường không lối thoát." },
  ],
  [
    { at: 0, text: "Ta bỗng nhận ra giữa lồng ngực mình có một khoảng trống" },
    { at: 0.50, text: "mang đúng hình dáng của thứ vừa rời đi." },
  ],
  [
    { at: 0, text: "Và đau nhất không phải là nỗi buồn…" },
    { at: 0.48, text: "mà là sự trống rỗng khi hiểu ra: mình từng có nó trong tay." },
  ],
  [
    { at: 0, text: "Nhưng cũng chính trong đêm tối nhất đó, một câu hỏi vang lên:" },
    { at: 0.52, text: "tại sao con người lại khó tỉnh giấc đến thế?" },
  ],
  [
    { at: 0, text: "Vì khi đang sở hữu, ta nhìn mọi thứ qua lăng kính của thói quen" },
    { at: 0.52, text: "như đi ngang một bảo tàng mà chẳng bao giờ dừng lại đọc tên hiện vật." },
  ],
  [
    { at: 0, text: "Thứ hai, mất mát đập vỡ chiếc mặt nạ tự mãn" },
    { at: 0.50, text: "buộc ta lần đầu đứng yên và nhìn thẳng vào bản thân mình." },
  ],
  [
    { at: 0, text: "Trước khi mất đi, ta sống như thể mình còn vô hạn thời gian" },
    { at: 0.50, text: "chạy theo những cuộc đua ồn ào và lời khen xa lạ." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi đó là “cú sốc nhận thức”:" },
    { at: 0.48, text: "não bộ chỉ sắp xếp lại bảng ưu tiên khi một trụ cột thật sự sụp đổ." },
  ],
  [
    { at: 0, text: "Đau thương không phải để trừng phạt bạn." },
    { at: 0.48, text: "Nó là tiếng chuông báo thức cực lớn cắt ngang giấc mơ ngủ quên." },
  ],
  [
    { at: 0, text: "Lần đầu tiên, bạn thôi chạy trốn cảm giác của chính mình." },
    { at: 0.50, text: "Bạn thừa nhận: “Thì ra điều đó quan trọng với mình đến vậy.”" },
  ],
  [
    { at: 0, text: "Và kỳ lạ thay, khi bạn thực sự tỉnh giấc sau một lần mất mát" },
    { at: 0.50, text: "thế giới vẫn thế — nhưng ánh mắt bạn đã hoàn toàn khác." },
  ],
  [
    { at: 0, text: "Bạn bắt đầu trả lời tin nhắn ngay khi nhớ tới ai đó." },
    { at: 0.50, text: "Bạn ngồi xuống nghe trọn một câu chuyện không còn cúi mặt vào màn hình." },
  ],
  [
    { at: 0, text: "Bởi vì sau khi từng đánh mất, bạn hiểu một sự thật giản dị:" },
    { at: 0.50, text: "không có gì trên đời là mặc định sẽ ở lại mãi mãi." },
  ],
  [
    { at: 0, text: "Nếu hôm nay bên bạn vẫn còn một người lắng nghe, một nơi để trở về" },
    { at: 0.52, text: "đừng đợi đến lúc mất đi rồi mới biết mình từng hạnh phúc." },
  ],
  [
    { at: 0, text: "Đừng chờ một vết mất mát dạy ta cách tỉnh giấc." },
    { at: 0.48, text: "Hãy mở mắt ngay hôm nay, khi điều quý giá nhất vẫn ở trước mặt bạn." },
  ],
];

const getShotSub = (shotIdx: number, u: number) => {
  const list = SHOT_SUBS[shotIdx] ?? [];
  let cur = list[0]?.text ?? "";
  for (const item of list) {
    if (u >= item.at) cur = item.text;
  }
  return cur;
};

// =============================================================================================
// ACT I — CƠN NGỦ MÊ MANG TÊN "QUEN RỒI" (Shots 1–6)
// =============================================================================================

const S01: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.deadpan, lookY: 0.35 } },
      { at: 0.45, face: { ...FACES.deadpan, lookX: -0.45, lookY: -0.05 }, snap: 0.08 },
      { at: 0.65, face: { ...FACES.deadpan, lookY: 0.4 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <ZoomCutTransition dur={dur} zoomInEnd={12} maxScale={1.34} flashColor="rgba(22,26,34,0.85)">
      <Stage
        look={warmKitchenLook}
        quality={q}
        dur={dur}
        focus={2.35}
        cam={{ from: [-0.95, 1.54, 2.38], to: [-0.62, 1.48, 2.02], lookFrom: [0.52, 1.18, 0.12], fov: 44, sway: 0.14 }}
      >
        <WarmDinnerKitchenSet time={t} />
        {/* Blurred foreground OTS shoulder/head of waiting loved one (ponytail!) */}
        <OrganicStickman3D pos={[-0.65, 0.05, 0.56]} rotY={Math.PI * 0.62} isBack ponytail pose={POSES.sitTable} time={t} headColor="#B8B4AC" />
        {/* Hero scrolling phone indifferently on right third */}
        <OrganicStickman3D pos={[0.88, 0.06, 0.18]} rotY={-0.38} face={face} pose={POSES.sitHoldPhone} time={t} headColor="#ECE6DC" blinkSeed={1} />
        {/* Dim soft handheld phone (no blow-out!) */}
        <Box size={[0.04, 0.22, 0.12]} pos={[0.56, 1.06, 0.34]} rot={[0.1, 0.35, -0.2]} color="#9CBCE0" emissive="#6E96C6" emissiveIntensity={0.65} shadow={false} />
      </Stage>
    </ZoomCutTransition>
  );
};

const S02: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const zPos = interpolate(u, [0, 1], [-4.8, 0.4]);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.deadpan, lookY: 0.15 } },
      { at: 0.55, face: { ...FACES.calm, lookX: -0.35, mouthSmile: 0.1 }, snap: 0.07 },
      { at: 0.78, face: { ...FACES.deadpan, lookY: 0.15 }, snap: 0.07 },
    ],
    u,
  );
  return (
    <Stage
      look={duskStreetLook}
      quality={q}
      dur={dur}
      focus={4.5}
      cam={{ from: [0.6, 1.45, 4.9], to: [0.35, 1.38, 4.2], lookFrom: [-0.25, 1.15, -1.6], fov: 45, sway: 0.16 }}
    >
      <DuskApartmentStreetSet time={t} />
      {/* Hero walking indifferently down the sunlit painterly apartment avenue */}
      <OrganicStickman3D pos={[0.45, 0.02, zPos]} rotY={0.05} face={face} pose={walkPose(t * 1.15)} time={t} headColor="#EFEAE0" blinkSeed={2} />
      {/* Old friend in baseball cap waving warmly from tea stall on left */}
      <OrganicStickman3D pos={[-2.45, 0.12, -1.1]} rotY={0.85} hat="cap" face={FACES.warmSmile} pose={addTalkGesture(POSES.wave, t, 0.7)} time={t} headColor="#E4DED4" blinkSeed={22} />
    </Stage>
  );
};

const S03: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="left-bold"
    silhouette="hoop"
    title="HIỂN NHIÊN"
    whisper="Thứ luôn ở đó… nên ta quên mất cách giữ"
    bgBase="#C98278"
    bgDark="#9E5B52"
    bgLight="#DFA096"
    revealAt={5}
  />
);

const S04: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.55, face: { ...FACES.sleepy, eyeOpen: 0.34, mouthSmile: -0.05 }, snap: 0.10 },
    ],
    u,
  );
  return (
    <PiPEditorialFrame
      tag="Tâm lý học hành vi"
      title="Thích nghi cảm giác"
      sub="Bất cứ điều gì ở bên ta đủ lâu, cảm xúc với nó đều dần lắng xuống như tiếng ồn nền."
      shrinkAt={Math.round(dur * 0.22)}
    >
      <Stage
        look={subwayLook}
        quality={q}
        dur={dur}
        focus={2.9}
        cam={{ from: [0.1, 1.48, 2.35], to: [-0.08, 1.44, 1.95], lookFrom: [0, 1.25, -2.5], fov: 46, sway: 0.25 }}
      >
        <SubwayCarriageSet time={t} />
        <OrganicStickman3D pos={[-0.08, 0.02, -0.75]} rotY={0.08} face={face} pose={POSES.idle} time={t} headColor="#ECE8E0" blinkSeed={4} />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S05: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  return (
    <Stage
      look={povPhoneLook}
      quality={q}
      dur={dur}
      focus={1.55}
      cam={{ from: [0, 1.68, 0.46], to: [0, 1.52, 0.36], lookFrom: [0, 0.06, 0.10], fov: 44, sway: 0.12 }}
    >
      <PovUnreadPhoneSet time={t} u={u} />
    </Stage>
  );
};

const S06: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const look = { ...lonelyNightRoomLook, exposure: 0.90, bloom: 0.54, vignette: 0.62, focus: 5.2, aperture: 0.22 };
  return (
    <Stage
      look={look}
      quality={q}
      dur={dur}
      focus={5.2}
      cam={{ from: [0, 2.05, 3.35], to: [0, 1.95, 2.85], lookFrom: [0, 1.85, -2.6], fov: 46, sway: 0.14 }}
    >
      <NightLoneWindowStreetSet time={t} />
      {/* Tiny solitary stickman sitting inside the lone lit window staring at the empty left chair */}
      <OrganicStickman3D pos={[0.45, 1.12, -2.78]} rotY={-Math.PI * 0.45} scale={0.62} face={FACES.sad} pose={POSES.sitSlumpHandsDown} time={t} headColor="#EDE5D8" blinkSeed={6} />
    </Stage>
  );
};

// =============================================================================================
// ACT II — KHOẢNH KHẮC ĐÁNH MẤT & TIẾNG VỠ CỦA SỰ IM LẶNG (Shots 7–13)
// =============================================================================================

const S07: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const gone = u >= 0.48;
  const flashFrame = Math.round(dur * 0.48);
  return (
    <AbsoluteFill>
      <Stage
        look={topDownTableLook}
        quality={q}
        dur={dur}
        focus={2.7}
        cam={{ from: [0, 3.45, 0.25], to: [0, 3.25, 0.22], lookFrom: [0, 0.78, 0], fov: 46, sway: 0.10 }}
      >
        <TopDownEmptyTableSet time={t} u={u} />
        <OrganicStickman3D
          pos={[1.25, 0.02, 0.06]}
          rotY={-Math.PI / 2}
          face={gone ? FACES.sad : FACES.calm}
          pose={gone ? POSES.slumpTired : POSES.sitTable}
          time={t}
          headColor="#EAE4DA"
          blinkSeed={7}
        />
      </Stage>
      <WhiteFlash at={flashFrame} dur={12} peak={0.72} color="#DCE6F4" />
      <Letterbox amount={0.18} topText="Vẫn là căn phòng cũ — nhưng âm thanh đã không còn ở đây" />
    </AbsoluteFill>
  );
};

const S08: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.45 } },
      { at: 0.35, face: { ...FACES.shocked, lookX: -0.55 }, snap: 0.07 },
      { at: 0.62, face: { ...FACES.awkwardSweat, gloom: 0.75, lookX: -0.35 }, snap: 0.09 },
    ],
    u,
  );
  const pose = addHeadPop(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.40, pose: POSES.sitSlumpHandsDown, snap: 0.14 },
      ],
      u,
    ),
    beatPop(u, 0.35),
  );
  return (
    <AbsoluteFill>
      <Stage
        look={rainyLaundromatLook}
        quality={q}
        dur={dur}
        focus={2.25}
        cam={{ from: [-0.35, 1.42, 2.55], to: [-0.15, 1.38, 2.22], lookFrom: [0.22, 1.12, -0.3], fov: 44, sway: 0.16 }}
      >
        <RainyLaundromatPorchSet time={t} />
        <OrganicStickman3D pos={[0.42, 0.14, 0.22]} rotY={-0.18} face={face} pose={pose} time={t} headColor="#ECE8E0" blinkSeed={8} />
      </Stage>
      <RainOverlay count={60} opacity={0.26} />
    </AbsoluteFill>
  );
};

const S09: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="vertical-right"
    silhouette="doorway"
    title="ĐÁNH MẤT"
    whisper="Không phải mất đi mới quý — mà mất rồi ta mới chịu mở mắt"
    bgBase="#687B8C"
    bgDark="#394957"
    bgLight="#98AAB9"
    revealAt={5}
  />
);

const S10: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.gloom, lookX: -0.35 } },
      { at: 0.42, face: { ...FACES.gloom, lookX: 0.35, mouthWave: 0.45 }, snap: 0.07 },
      { at: 0.72, face: { ...FACES.gloom, lookY: 0.30, mouthSmile: -0.35 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={lowAngleAlleyLook}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0, 0.72, 3.65], to: [0, 0.66, 3.22], lookFrom: [0, 1.55, -1.8], fov: 64, sway: 0.15 }}
    >
      <LowAngleLoomingAlleySet time={t} />
      {/* Tiny vulnerable protagonist crushed between 3 looming giant grey figures (exact 5.mp4 @1:57!) */}
      <OrganicStickman3D pos={[0, 0.0, 0.55]} rotY={0} scale={0.96} face={face} pose={POSES.slumpTired} time={t} headColor="#F2EFE8" blinkSeed={10} />
    </Stage>
  );
};

const S11: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sad, shine: 0.9, tears: 0.45 } },
      { at: 0.62, face: { ...FACES.gentleClosed, tears: 0.55, mouthSmile: -0.25 }, snap: 0.12 },
    ],
    u,
  );
  return (
    <ZoomCutTransition dur={dur} zoomInEnd={12} maxScale={1.36} flashColor="rgba(255,244,226,0.92)">
      <Stage
        look={wallGapLook}
        quality={q}
        dur={dur}
        focus={1.85}
        cam={{ from: [0.12, 1.25, 1.95], to: [0.02, 1.08, 1.52], lookFrom: [0, 1.06, -0.35], fov: 44, sway: 0.14 }}
      >
        <ChiaroscuroAlleyWallSet time={t} />
        <OrganicStickman3D pos={[0, 0, -0.35]} rotY={0.04} face={face} pose={POSES.handsCheeks} chestGap time={t} headColor="#EFEAE0" blinkSeed={11} />
      </Stage>
    </ZoomCutTransition>
  );
};

const S12: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="crimson-stamps"
    silhouette="fedora"
    title="TRỐNG RỖNG"
    stamps={["TRỐNG", "RỖNG"]}
    whisper="Nỗi đau là cái giá của việc từng không biết mình đang giàu có"
    bgBase="#B43D2C"
    bgDark="#7E2216"
    bgLight="#D45A45"
    revealAt={5}
  />
);

const S13: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={wideRiverLampLook}
      quality={q}
      dur={dur}
      focus={5.6}
      cam={{ from: [0.15, 1.78, 5.65], to: [0.0, 1.65, 4.95], lookFrom: [0, 1.15, -1.2], fov: 46, sway: 0.14 }}
    >
      <LonelyRiversideLampSet time={t} />
      {/* Tiny solitary protagonist (<12% frame) slumped under single amber lamp */}
      <OrganicStickman3D pos={[-0.18, 0.14, -0.74]} rotY={0.06} face={FACES.sad} pose={POSES.sitSlumpHandsDown} time={t} headColor="#ECE4D6" blinkSeed={13} />
    </Stage>
  );
};

// =============================================================================================
// ACT III — GIẢI PHẪU TÂM LÝ: VÌ SAO PHẢI MẤT MỚI TỈNH? (Shots 14–19)
// =============================================================================================

const S14: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const zPos = interpolate(u, [0, 1], [1.4, -3.6]);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.45 } },
      { at: 0.45, face: { ...FACES.shocked, eyeOpen: 0.96, mouthOpen: 0.2, lookX: 0.45 }, snap: 0.09 },
      { at: 0.80, face: { ...FACES.sad, lookX: -0.35 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={museumGalleryLook}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{ from: [0.45, 2.25, 4.4], to: [0.15, 1.88, 2.5], lookFrom: [0, 1.25, -2.8], fov: 48, sway: 0.15 }}
    >
      <TakenForGrantedMuseumSet time={t} />
      <OrganicStickman3D pos={[0, 0, zPos]} rotY={0.04} face={face} pose={walkPose(t * 0.85)} time={t} headColor="#EFEAE0" blinkSeed={14} />
    </Stage>
  );
};

const S15: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <PiPEditorialFrame vertical title="Đập vỡ ảo giác" sub="để nhìn thấy điều thật sự quan trọng" shrinkAt={Math.round(dur * 0.22)}>
      <Stage
        look={mirrorHallwayLook}
        quality={q}
        dur={dur}
        focus={2.5}
        cam={{ from: [-0.82, 1.48, 1.55], to: [-0.62, 1.46, 1.22], lookFrom: [0.22, 1.32, -1.8], fov: 45, sway: 0.14 }}
      >
        <LongMirrorHallwaySet time={t} />
        {/* Back of fedora-wearing protagonist shifted left so reflected weary face in mirror is 100% visible! */}
        <OrganicStickman3D pos={[-0.78, 0.02, -0.18]} rotY={Math.PI - 0.34} isBack hat="fedora" pose={POSES.idle} time={t} headColor="#C8C2B6" />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S16: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.deadpan, lookY: -0.35 } },
      { at: 0.50, face: { ...FACES.anxious, lookY: -0.45, sweat: 0.6 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={hourglassSquareLook}
      quality={q}
      dur={dur}
      focus={4.5}
      cam={{ from: [0.25, 2.55, 4.3], to: [0.0, 2.28, 3.6], lookFrom: [0, 1.35, -3.2], fov: 48, sway: 0.16 }}
    >
      <GiantHourglassSquareSet time={t} />
      {/* Lone bright-cream hero stopped dead still while grey faceless crowd rushes past */}
      <OrganicStickman3D pos={[-0.18, 0, -0.45]} rotY={0.04} face={face} pose={POSES.idle} time={t} headColor="#F6F3EC" blinkSeed={16} />
    </Stage>
  );
};

const S17: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.45, face: { ...FACES.warmSmile, lookX: 0.35, mouthSmile: 0.4 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={classroomLook}
      quality={q}
      dur={dur}
      focus={4.4}
      cam={{ from: [-0.25, 1.85, 3.35], to: [0.18, 1.78, 2.65], lookFrom: [0.15, 1.85, -2.8], fov: 48, sway: 0.14 }}
    >
      <ChalkboardClassroomSet time={t} />
      {/* Teacher figure with glasses & bowtie explaining Cognitive Shock at chalkboard */}
      <OrganicStickman3D
        pos={[-0.15, 0.22, -2.18]}
        rotY={0.08}
        hasGlasses
        bowtie
        face={face}
        pose={addTalkGesture(POSES.standElbowsOut, t, 0.75)}
        time={t}
        headColor="#EFEAE0"
        blinkSeed={17}
      />
    </Stage>
  );
};

const S18: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={duskCourtLook}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{ from: [-2.6, 2.75, 4.35], to: [-1.8, 2.45, 3.65], lookFrom: [0.4, 1.15, -1.8], fov: 46, sway: 0.14 }}
      >
        <DuskBasketballCourtSet time={t} />
        <OrganicStickman3D pos={[0.22, 0.14, -1.48]} rotY={-0.12} face={FACES.sad} pose={POSES.sitBench} time={t} headColor="#ECE6DC" blinkSeed={18} />
      </Stage>
      <GhostWatermarkTitle small="Khi cơn đau đi qua" main="BẠN BẮT ĐẦU NHÌN THẤY" y={24} revealAt={14} />
    </AbsoluteFill>
  );
};

const S19: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sad, tears: 0.6, shine: 0.9, lookY: 0.2 } },
      { at: 0.36, face: { ...FACES.gentleClosed, tears: 0.45, mouthSmile: -0.05 }, snap: 0.10 },
      { at: 0.62, face: { ...FACES.calm, shine: 0.85, tears: 0.22, mouthSmile: 0.38 }, snap: 0.12 },
    ],
    u,
  );
  const look = { ...melancholyAlleyLook, exposure: 0.96, aperture: 0.44, vignette: 0.52, bloom: 0.50 };
  return (
    <Stage
      look={look}
      quality={q}
      dur={dur}
      focus={1.42}
      cam={{ from: [0.06, 1.38, 1.48], to: [0.0, 1.38, 1.32], lookFrom: [0, 1.34, 0], fov: 44, sway: 0.10 }}
    >
      <SunsetAwakeningMacroSet time={t} />
      <OrganicStickman3D pos={[0, 0, 0]} rotY={0} face={face} pose={POSES.idle} time={t} headColor="#F4EFE6" blinkSeed={19} />
    </Stage>
  );
};

// =============================================================================================
// ACT IV — TỈNH GIẤC THẬT SỰ: SỐNG CHẬM LẠI VỚI NHỮNG GÌ CÒN Ở ĐÂY (Shots 20–24)
// =============================================================================================

const S20: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.gentleClosed, mouthSmile: 0.2 } },
      { at: 0.45, face: { ...FACES.warmSmile, blush: 0.25 }, snap: 0.10 },
    ],
    u,
  );
  return (
    <Stage
      look={goldenFenceLook}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [-0.45, 1.42, 2.85], to: [0.22, 1.40, 2.48], lookFrom: [0.1, 1.24, -0.75], fov: 45, sway: 0.14 }}
    >
      <GoldenFenceApartmentSet time={t} />
      {/* Direct tribute to 5.mp4 @3:39 — hero sitting with glowing chestGap lifting head in warm sunlight */}
      <OrganicStickman3D pos={[0.25, 0.14, -0.52]} rotY={-0.06} face={face} pose={POSES.sitBench} chestGap time={t} headColor="#F2ECE2" blinkSeed={20} />
    </Stage>
  );
};

const S21: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={warmPorchLook}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{ from: [0.0, 1.54, 3.25], to: [0.0, 1.46, 2.75], lookFrom: [0, 1.18, -0.2], fov: 45, sway: 0.14 }}
    >
      <WarmPorchLanternTeaSet time={t} />
      <OrganicStickman3D
        pos={[-0.95, 0.08, -0.2]}
        rotY={0.48}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitTable, t, 0.7)}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={21}
      />
      <OrganicStickman3D
        pos={[0.95, 0.08, -0.2]}
        rotY={-0.48}
        hat="cap"
        face={{ ...FACES.warmSmile, lookX: -0.25 }}
        pose={addTalkGesture(POSES.sitTable, t + 1.4, 0.65)}
        time={t}
        headColor="#E8E2D8"
        blinkSeed={210}
      />
      {/* Callback to 5.mp4 @0:00 — hand-drawn speech ribbon connecting both friends! */}
      <SpeechRibbon3D from={[-0.58, 1.26, -0.15]} to={[0.58, 1.26, -0.15]} time={t} amp={0.075} />
    </Stage>
  );
};

const S22: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const f1 = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: 0.35 } },
      { at: 0.48, face: FACES.gentleClosed, snap: 0.09 },
    ],
    u,
  );
  const f2 = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.warmSmile, lookX: -0.35 } },
      { at: 0.55, face: { ...FACES.warmSmile, blush: 0.35, lookX: -0.2 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={goldenRiverLook}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0, 1.45, 3.05], to: [0, 1.42, 2.55], lookFrom: [0, 1.18, -0.75], fov: 44, sway: 0.14 }}
    >
      <GoldenRiverAvenueSet time={t} />
      {/* Both friends showing their glowing chestGap ("缺口") peacefully side-by-side (ref 5.mp4 @3:51!) */}
      <OrganicStickman3D pos={[-0.48, 0.14, -0.70]} rotY={0.14} face={f1} pose={POSES.sitBench} chestGap time={t} headColor="#F2ECE2" blinkSeed={22} />
      <OrganicStickman3D pos={[0.48, 0.14, -0.70]} rotY={-0.14} hat="cap" face={f2} pose={POSES.sitBench} chestGap time={t} headColor="#E8E2D8" blinkSeed={220} />
    </Stage>
  );
};

const S23: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const splitAt = Math.round(dur * 0.48);
  return (
    <AbsoluteFill>
      {/* Grand Continuous Crane-Up Aerial Sweep (exact 5.mp4 @3:56-4:06!) */}
      <Stage
        look={craneFinaleLook}
        quality={q}
        dur={dur}
        focus={7.5}
        cam={{
          from: [-0.8, 1.65, 3.4],
          to: [-1.4, 9.2, 8.2],
          lookFrom: [0.4, 1.15, -0.2],
          lookTo: [0.5, 0.4, -3.8],
          fov: 46,
          fovTo: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CraneCourtAvenueFinaleSet time={t} />
        <OrganicStickman3D pos={[0.2, 0.14, -0.1]} rotY={Math.PI * 0.48} face={FACES.gentleClosed} pose={POSES.sitBench} time={t} headColor="#F2ECE2" blinkSeed={23} />
        <OrganicStickman3D pos={[0.2, 0.14, 0.65]} rotY={Math.PI * 0.42} hat="cap" face={FACES.warmSmile} pose={POSES.sitBench} time={t} headColor="#E8E2D8" blinkSeed={230} />
      </Stage>
      <SplitEditorialCard
        side="left"
        tag="Điều quý giá nhất sau mỗi lần tỉnh giấc"
        title="TRÂN TRỌNG KHI CÒN KỊP"
        sub="Trước khi “hôm nay” trở thành “đã từng”."
        revealAt={splitAt}
        widthPct={45}
      />
    </AbsoluteFill>
  );
};

const S24: React.FC<{ q: RenderQuality; dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [10, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const serif = "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif";
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={14} zoomInEnd={0} maxScale={1.18} flashColor="rgba(246,240,228,0.85)">
      <AbsoluteFill>
        <WatercolorPaper base="#566B65" dark="#344641" light="#7E948D" seed={24} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 60,
            opacity: ease,
            transform: `translateY(${(1 - ease) * 18}px)`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: serif, fontSize: 20, color: "rgba(244,238,226,0.78)", letterSpacing: 3, marginBottom: 14 }}>
            Đừng chờ mất mát mới học cách mở mắt
          </div>
          <div style={{ fontFamily: serif, fontSize: 50, fontWeight: 900, color: "#F6F0E4", letterSpacing: 3, lineHeight: 1.18 }}>
            TỈNH GIẤC KHI CÒN CÓ THỂ
          </div>
        </div>
      </AbsoluteFill>
    </ZoomCutTransition>
  );
};

const SHOTS: Array<React.FC<{ q: RenderQuality; dur: number }>> = [
  S01, S02, S03, S04, S05, S06,
  S07, S08, S09, S10, S11, S12, S13,
  S14, S15, S16, S17, S18, S19,
  S20, S21, S22, S23, S24,
];

// Curated hero-action normalized timestamp for each shot's preview still
const STILL_U = [
  0.48, 0.55, 0.65, 0.72, 0.52, 0.55,
  0.65, 0.68, 0.65, 0.55, 0.52, 0.65, 0.55,
  0.52, 0.72, 0.58, 0.55, 0.62, 0.70,
  0.60, 0.55, 0.60, 0.78, 0.60,
];

const ShotWithSub: React.FC<{ idx: number; q: RenderQuality; dur: number; captions: boolean }> = ({
  idx,
  q,
  dur,
  captions,
}) => {
  const Comp = SHOTS[idx];
  const { fps } = useVideoConfig();
  const { u } = useShot(dur);
  const sub = getShotSub(idx, u);
  return (
    <AbsoluteFill>
      <OnTwos step={fps > 15 ? 2 : 1}>
        <Comp q={q} dur={dur} />
      </OnTwos>
      {captions && sub ? <LingSubtitle text={sub} bottom={idx === 6 ? 12 : 28} /> : null}
    </AbsoluteFill>
  );
};

export const Episode22: React.FC<Episode22Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans22(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep22/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence22: React.FC<Episode22Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans22(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  const freezeAt = Math.round(dur * (STILL_U[idx] ?? 0.55));
  return (
    <Freeze frame={freezeAt}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
