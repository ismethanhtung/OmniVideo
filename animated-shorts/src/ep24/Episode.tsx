// EP24 — "Trì hoãn đôi khi không phải lười biếng — mà chỉ là bạn đang đứng tại chỗ để thở"
// 100% ORIGINAL 24-Scene Flagship Masterpiece built on Engine v2.5 (ZERO recycled layouts from ep22/ep23!)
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
  addHeadPop,
  addTalkGesture,
} from "../engine/ling/poseRig";
import {
  LingSubtitle,
  Letterbox,
  RainOverlay,
  SoundRings,
  WatercolorPaper,
  SplitEditorialCard,
  MinimalSilhouetteCard,
  PiPEditorialFrame,
  GhostWatermarkTitle,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import {
  treadmillLoftLook,
  overheatDeskLook,
  stairwellLook,
  stickyWallLook,
  nightBusLook,
  TreadmillVoidRoomSet,
  OverheatingCpuDeskSet,
  StairwellLandingPauseSet,
  StickyNoteAvalancheWallSet,
  RainyBusWindowSeatSet,
} from "./setsAct1";
import {
  kettleStoveLook,
  underwaterLook,
  batteryMonolithLook,
  uphillSlopeLook,
  BoilingKettleStoveSet,
  UnderwaterFloatingBedroomSet,
  GiantBatteryDrainRoomSet,
  HeavyBackpackHillSlopeSet,
} from "./setsAct2";
import {
  fuseBoxLook,
  libraryNookLook,
  greenhouseLook,
  crosswalkLook,
  mistyPierLook,
  breezeWindowLook,
  CircuitBreakerFuseBoxSet,
  OldLibraryReadingNookSet,
  BotanicalGreenhouseSet,
  CrosswalkRedLightPauseSet,
  WoodenPierMistyLakeSet,
  OpenWindowBreezeCurtainSet,
} from "./setsAct3";
import {
  sunbeamLook,
  coffeeBarLook,
  footbridgeLook,
  hilltopCraneLook,
  SunbeamDustMacroSet,
  CoffeePourDripStationSet,
  ParkFootbridgeWalkSet,
  HilltopOverlookCitySunsetSet,
} from "./setsAct4";
import { shotSpans24 } from "./spans";

export interface Episode24Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step = fps > 15 ? 2 : 1;
  const t = steppedTime(frame, fps, step);
  const u = Math.min(1, Math.max(0, frame / Math.max(1, dur - 1)));
  return { frame, t, u, fps };
};

const beatPop = (u: number, at: number, width = 0.08) => {
  if (u < at || u > at + width) return 0;
  return Math.sin(((u - at) / width) * Math.PI);
};

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Có những ngày bạn nhìn danh sách việc cần làm, biết rõ phải bắt đầu ngay" },
    { at: 0.50, text: "nhưng cơ thể lại đóng băng đứng yên bên cạnh cuộc đua." },
  ],
  [
    { at: 0, text: "Màn hình vẫn sáng, con trỏ vẫn nhấp nháy" },
    { at: 0.48, text: "nhưng trong đầu có hàng chục cửa sổ cảnh báo kêu réo cùng một lúc." },
  ],
  [
    { at: 0, text: "Và bạn vội vàng dán lên trán mình một nhãn mác thật khắc nghiệt:" },
    { at: 0.50, text: "“Chắc tại mình lười biếng, chắc tại mình thiếu kỷ luật.”" },
  ],
  [
    { at: 0, text: "Khi leo bộ lên tầng năm mà hụt hơi, bạn tựa vào chiếu nghỉ cầu thang." },
    { at: 0.52, text: "Chẳng ai gọi khoảnh khắc đứng thở đó là lười biếng cả." },
  ],
  [
    { at: 0, text: "Phần lớn sự trì hoãn không phải vấn đề quản lý thời gian" },
    { at: 0.50, text: "mà là vấn đề quản lý cảm xúc khi tâm trí đã quá tải." },
  ],
  [
    { at: 0, text: "Ngồi trên chuyến xe buýt đêm mưa, tựa trán vào mặt kính lạnh" },
    { at: 0.50, text: "bạn nhận ra mình đã chạy suốt nhiều tháng chưa từng thật sự nghỉ một ngày." },
  ],
  [
    { at: 0, text: "Khi bên trong bạn đã sôi sùng sục như chiếc ấm nước trên bếp lửa" },
    { at: 0.50, text: "sự bất động bên ngoài thực chất là tiếng còi báo động thầm lặng." },
  ],
  [
    { at: 0, text: "Có những lúc trì hoãn giống như đang chìm dưới đáy một căn phòng đầy nước:" },
    { at: 0.52, text: "bạn thấy mọi thứ chuyển động, chỉ riêng mình cần một ngụm không khí." },
  ],
  [
    { at: 0, text: "Người ngoài nhìn vào tưởng bạn đang rảnh rỗi nằm yên" },
    { at: 0.50, text: "nhưng bên trong đầu bạn đang chạy hàng trăm cây số một giờ vì lo âu." },
  ],
  [
    { at: 0, text: "Điện thoại còn 1% pin sẽ tự giảm độ sáng và từ chối mở ứng dụng nặng." },
    { at: 0.52, text: "Con người cũng vậy — nhưng ta lại ép mình chạy tiếp bằng sự tự trách." },
  ],
  [
    { at: 0, text: "Bởi vì trên lưng bạn đang cõng một chiếc ba lô khổng lồ đầy kỳ vọng" },
    { at: 0.50, text: "nỗi sợ làm chưa đủ tốt và hàng đống áp lực chưa từng đặt xuống." },
  ],
  [
    { at: 0, text: "Cạn pin không phải là tội lỗi." },
    { at: 0.45, text: "Đó chỉ là dấu hiệu bạn đã cố quá lâu mà quên cách sạc lại cho mình." },
  ],
  [
    { at: 0, text: "Trong mỗi con người đều có một chiếc cầu dao bảo vệ." },
    { at: 0.48, text: "Khi áp lực vượt ngưỡng, cầu dao tự ngắt để tâm hồn bạn không cháy rụi." },
  ],
  [
    { at: 0, text: "Người lười biếng thấy vui vẻ khi không phải làm gì." },
    { at: 0.48, text: "Còn người kiệt sức nằm yên nhưng trong lòng vẫn cắn rứt từng giây." },
  ],
  [
    { at: 0, text: "Nghịch lý là một kiểu nghỉ ngơi đầy cảm giác tội lỗi không giúp bạn hồi phục." },
    { at: 0.52, text: "Bạn vừa không làm được việc, vừa không thật sự được nghỉ." },
  ],
  [
    { at: 0, text: "Giống như khi đứng trước một ngã tư đèn đỏ giữa phố chiều:" },
    { at: 0.48, text: "bạn dừng lại không phải vì bỏ cuộc — mà để đi tiếp an toàn." },
  ],
  [
    { at: 0, text: "Đứng tại chỗ để thở một nhịp không làm bạn tụt hậu so với thế giới." },
    { at: 0.50, text: "Thứ kéo bạn xuống là cơn giận dữ khi bạn liên tục mắng nhiếc chính mình." },
  ],
  [
    { at: 0, text: "Đôi khi cách nhanh nhất để thoát khỏi trì hoãn không phải là ép làm ngay" },
    { at: 0.52, text: "mà là khép nắp máy lại, mở cửa sổ ra, và thừa nhận: “Hôm nay mình mệt rồi.”" },
  ],
  [
    { at: 0, text: "Hãy hít vào một hơi thật chậm, để lồng ngực được giãn ra" },
    { at: 0.50, text: "để những sợi dây căng cứng trong đầu có quyền buông lỏng vài phút." },
  ],
  [
    { at: 0, text: "Tự pha cho mình một ly cà phê ấm, nhìn ánh nắng đi qua kẽ rèm" },
    { at: 0.50, text: "cho phép bản thân nghỉ ngơi trọn vẹn mà không kèm lời tự trách nào." },
  ],
  [
    { at: 0, text: "Kỳ lạ lắm, khi bạn thôi đánh nhau với chính mình và đặt chiếc ba lô xuống" },
    { at: 0.52, text: "đôi chân bạn bỗng nhẹ tênh và tự muốn bước tiếp." },
  ],
  [
    { at: 0, text: "Quay lại bàn làm việc, không cần giải quyết cả ngọn núi ngay lập tức" },
    { at: 0.50, text: "bạn chỉ cần mở một trang giấy trắng và viết xuống dòng đầu tiên." },
  ],
  [
    { at: 0, text: "Cuộc đời là một hành trình đường dài, không phải cú chạy nước rút." },
    { at: 0.50, text: "Ai rồi cũng cần những khoảng lặng đứng yên để hít thở thật sâu." },
  ],
  [
    { at: 0, text: "Nếu hôm nay bạn đang hơi chững lại, đừng vội gọi mình là lười biếng." },
    { at: 0.50, text: "Biết đâu, bạn chỉ đang đứng tại chỗ để thở cho chặng đường phía trước." },
  ],
];

const getShotSub = (idx: number, u: number) => {
  const list = SHOT_SUBS[idx] ?? [];
  let cur = list[0]?.text ?? "";
  for (const item of list) if (u >= item.at) cur = item.text;
  return cur;
};

// =============================================================================================
// ACT I — ÁN OAN MANG TÊN "LƯỜI BIẾNG" (Shots 1–6)
// =============================================================================================

const S01: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.deadpan, lookX: 0.4 } },
      { at: 0.55, face: { ...FACES.gloom, lookX: 0.3, mouthSmile: -0.2 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={treadmillLoftLook}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [-0.35, 1.52, 3.85], to: [0.05, 1.44, 3.35], lookFrom: [0.0, 1.15, -0.4], fov: 45, sway: 0.14 }}
    >
      <TreadmillVoidRoomSet time={t} />
      {/* Hero standing frozen beside the running 999km treadmill */}
      <OrganicStickman3D pos={[-0.92, 0.0, -0.15]} rotY={0.35} face={face} pose={POSES.slumpTired} time={t} headColor="#F0EAE0" blinkSeed={1} />
    </Stage>
  );
};

const S02: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.55, face: { ...FACES.gloom, sweat: 0.85, mouthWave: 0.65 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={overheatDeskLook}
      quality={q}
      dur={dur}
      focus={2.5}
      cam={{ from: [0.0, 1.48, 2.35], to: [0.0, 1.42, 1.98], lookFrom: [0.0, 1.25, -0.65], fov: 46, sway: 0.14 }}
    >
      <OverheatingCpuDeskSet time={t} />
      <OrganicStickman3D pos={[0.0, 0.06, -1.05]} rotY={0.0} face={face} pose={POSES.handsCheeks} time={t} headColor="#EFEAE0" blinkSeed={2} />
    </Stage>
  );
};

const S03: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="left-bold"
    silhouette="bench"
    title="ĐỨNG IM"
    whisper="Không phải bạn không muốn đi — mà là đôi chân không còn sức nhấc lên"
    bgBase="#6E8294"
    bgDark="#46596B"
    bgLight="#98AAB9"
    revealAt={4}
  />
);

const S04: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={stairwellLook}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{ from: [0.25, 2.35, 3.65], to: [-0.1, 2.05, 3.05], lookFrom: [-0.2, 1.12, -0.9], fov: 48, sway: 0.14 }}
    >
      <StairwellLandingPauseSet time={t} />
      {/* Hero pausing halfway up the Floor 5 concrete stairwell landing catching their breath */}
      <OrganicStickman3D pos={[-0.35, 0.0, -0.95]} rotY={0.18} face={{ ...FACES.sad, sweat: 0.55 }} pose={POSES.leanRailing} time={t} headColor="#F0EAE0" blinkSeed={4} />
    </Stage>
  );
};

const S05: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <PiPEditorialFrame
      tag="Tâm lý học cảm xúc"
      title="Trì hoãn vì quá tải"
      sub="Không phải vấn đề quản lý thời gian — mà là tâm trí đang tự vệ trước áp lực."
      shrinkAt={Math.round(dur * 0.22)}
    >
      <Stage
        look={stickyWallLook}
        quality={q}
        dur={dur}
        focus={2.5}
        cam={{ from: [0.0, 1.52, 2.15], to: [0.0, 1.46, 1.82], lookFrom: [0.0, 1.25, -1.2], fov: 46, sway: 0.14 }}
      >
        <StickyNoteAvalancheWallSet time={t} />
        <OrganicStickman3D pos={[-0.08, 0.04, -0.42]} rotY={0.08} face={{ ...FACES.gloom, sweat: 0.5 }} pose={POSES.sitSlumpHandsDown} time={t} headColor="#EFEAE0" blinkSeed={5} />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S06: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={nightBusLook}
        quality={q}
        dur={dur}
        focus={2.2}
        cam={{ from: [0.55, 1.48, 1.75], to: [0.25, 1.44, 1.45], lookFrom: [-0.05, 1.22, -0.95], fov: 45, sway: 0.22 }}
      >
        <RainyBusWindowSeatSet time={t} />
        {/* Hero resting peacefully/wearily on the rainy night city bus seat */}
        <OrganicStickman3D pos={[0.15, 0.14, -0.82]} rotY={0.28} face={{ ...FACES.sleepy, eyeOpen: 0.28, mouthSmile: -0.15 }} pose={POSES.sitSlumpHandsDown} time={t} headColor="#ECE6DC" blinkSeed={6} />
      </Stage>
      <RainOverlay count={56} opacity={0.24} />
    </AbsoluteFill>
  );
};

// =============================================================================================
// ACT II — BÊN TRONG LỒNG NGỰC CỦA NGƯỜI ĐANG TRÌ HOÃN (Shots 7–12)
// =============================================================================================

const S07: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={kettleStoveLook}
        quality={q}
        dur={dur}
        focus={2.6}
        cam={{ from: [0.85, 1.72, 2.25], to: [0.55, 1.62, 1.85], lookFrom: [-0.15, 1.25, -0.85], fov: 45, sway: 0.12 }}
      >
        <BoilingKettleStoveSet time={t} />
        {/* Hero staring silently at the whistling boiling copper kettle */}
        <OrganicStickman3D pos={[0.72, 0.0, -0.25]} rotY={-0.65} face={{ ...FACES.deadpan, gloom: 0.55 }} pose={POSES.idle} time={t} headColor="#EFEAE0" blinkSeed={7} />
      </Stage>
      <Letterbox amount={0.16} topText="Bên ngoài bất động — bên trong đã sôi đến giới hạn" />
    </AbsoluteFill>
  );
};

const S08: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={underwaterLook}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [0.0, 1.62, 3.85], to: [0.0, 1.48, 3.25], lookFrom: [0, 1.15, -0.6], fov: 46, sway: 0.20 }}
    >
      <UnderwaterFloatingBedroomSet time={t} />
      {/* Hero sitting cross-legged on submerged floor looking up toward the light surface */}
      <OrganicStickman3D pos={[0, 0.0, -0.45]} rotY={0.04} face={{ ...FACES.sad, lookY: -0.45, shine: 0.7 }} pose={POSES.squatDown} time={t} headColor="#DCF0F4" blinkSeed={8} />
    </Stage>
  );
};

const S09: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="vertical-right"
    silhouette="doorway"
    title="NGHẼN THỞ"
    whisper="Bên ngoài tưởng bạn rảnh rỗi — bên trong đầu bạn đang chạy 100 km/h"
    bgBase="#56687A"
    bgDark="#2D3D4E"
    bgLight="#8498AA"
    revealAt={4}
  />
);

const S10: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={batteryMonolithLook}
      quality={q}
      dur={dur}
      focus={4.1}
      cam={{ from: [0.15, 1.65, 4.35], to: [0.0, 1.55, 3.75], lookFrom: [0, 1.45, -1.6], fov: 48, sway: 0.14 }}
    >
      <GiantBatteryDrainRoomSet time={t} />
      {/* Exhausted tiny hero sitting in front of the HUGE pulsing red 1% Battery Monolith */}
      <OrganicStickman3D pos={[0.0, 0.0, -0.15]} rotY={0.06} face={{ ...FACES.gloom, eyeOpen: 0.35 }} pose={POSES.sitSlumpHandsDown} time={t} headColor="#ECE6DC" blinkSeed={10} />
    </Stage>
  );
};

const S11: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <ZoomCutTransition dur={dur} zoomInEnd={8} maxScale={1.28} flashColor="rgba(255,244,226,0.88)">
      <Stage
        look={uphillSlopeLook}
        quality={q}
        dur={dur}
        focus={4.2}
        cam={{ from: [0.0, 1.62, 4.45], to: [0.25, 1.55, 3.85], lookFrom: [0.0, 1.25, -0.5], fov: 46, sway: 0.14 }}
      >
        <HeavyBackpackHillSlopeSet time={t} />
        {/* Hero paused halfway up the steep slope carrying an ENORMOUS overflowing 3D backpack of expectations! */}
        <group position={[0.0, 0.05, 0.0]} rotation={[0, 0, 0.12]}>
          <OrganicStickman3D pos={[0, 0, 0]} rotY={0.42} face={{ ...FACES.awkwardSweat, sweat: 1.0 }} pose={POSES.slumpTired} time={t} headColor="#F2ECE2" blinkSeed={11} />
          {/* Oversized heavy backpack strapped behind hero's shoulders */}
          <group position={[-0.45, 0.96, -0.18]} rotation={[0, 0, 0.22]}>
            <Box size={[0.78, 0.92, 0.62]} pos={[0, 0, 0]} color="#4B5662" />
            <Box size={[0.42, 0.32, 0.38]} pos={[-0.12, 0.56, 0.05]} rot={[0.1, 0.2, 0.18]} color="#8E5548" />
            <Box size={[0.38, 0.28, 0.34]} pos={[0.20, 0.52, -0.05]} rot={[-0.1, -0.2, -0.14]} color="#A88456" />
          </group>
        </group>
      </Stage>
    </ZoomCutTransition>
  );
};

const S12: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="crimson-stamps"
    silhouette="fedora"
    title="CẠN PIN"
    stamps={["CẠN", "PIN"]}
    whisper="Cơ thể tự ngắt cầu dao — trước khi tâm hồn bạn thật sự cháy rụi"
    bgBase="#B43D2C"
    bgDark="#7E2216"
    bgLight="#D45A45"
    revealAt={4}
  />
);

// =============================================================================================
// ACT III — GIẢI MÃ: TRÌ HOÃN LÀ VAN XẢ ÁP SINH TỒN (Shots 13–18)
// =============================================================================================

const S13: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.shocked, eyeOpen: 0.95, mouthOpen: 0.18, lookY: -0.45 } },
      { at: 0.55, face: { ...FACES.calm, lookY: -0.35, mouthSmile: 0.1 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={fuseBoxLook}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0.35, 1.58, 3.05], to: [0.15, 1.68, 2.55], lookFrom: [0.0, 1.65, -1.2], fov: 46, sway: 0.14 }}
    >
      <CircuitBreakerFuseBoxSet time={t} />
      <OrganicStickman3D pos={[0.72, 0.0, -0.25]} rotY={-0.38} face={face} pose={POSES.thinkScratch} time={t} headColor="#F0EAE0" blinkSeed={13} />
    </Stage>
  );
};

const S14: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={libraryNookLook}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{ from: [0.0, 1.88, 2.65], to: [0.0, 1.72, 2.15], lookFrom: [0.0, 1.25, -0.55], fov: 46, sway: 0.12 }}
    >
      <OldLibraryReadingNookSet time={t} />
      {/* Hero wearing glasses shifted cleanly left so BOTH face & open psychology book are 100% unobstructed! */}
      <OrganicStickman3D pos={[-1.56, 0.04, -0.78]} rotY={0.48} hasGlasses face={FACES.calm} pose={POSES.sitStudyDesk} time={t} headColor="#F0EAE0" blinkSeed={14} />
    </Stage>
  );
};

const S15: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <PiPEditorialFrame vertical title="Nghỉ ngơi có tội lỗi ≠ Phục hồi" sub="Cứ tự mắng nhiếc bản thân thì nghỉ bao lâu vẫn kiệt sức" shrinkAt={Math.round(dur * 0.22)}>
      <Stage
        look={greenhouseLook}
        quality={q}
        dur={dur}
        focus={2.8}
        cam={{ from: [0.2, 1.48, 2.45], to: [0.0, 1.44, 2.1], lookFrom: [0, 1.22, -1.2], fov: 46, sway: 0.14 }}
      >
        <BotanicalGreenhouseSet time={t} />
        <OrganicStickman3D pos={[0.0, 0.02, -0.55]} rotY={0.04} face={{ ...FACES.sad, gloom: 0.45 }} pose={POSES.sitBench} time={t} headColor="#ECE6DC" blinkSeed={15} />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S16: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={crosswalkLook}
      quality={q}
      dur={dur}
      focus={4.5}
      cam={{ from: [-1.4, 1.55, 4.45], to: [-0.8, 1.48, 3.85], lookFrom: [0.4, 1.45, -3.5], fov: 46, sway: 0.14 }}
    >
      <CrosswalkRedLightPauseSet time={t} />
      {/* Hero standing peacefully at the glowing red pedestrian signal catching a breath */}
      <OrganicStickman3D pos={[-0.35, 0.14, 0.65]} rotY={0.18} face={FACES.calm} pose={POSES.idle} time={t} headColor="#F2ECE2" blinkSeed={16} />
    </Stage>
  );
};

const S17: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={mistyPierLook}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{ from: [-0.45, 1.72, 4.25], to: [-0.15, 1.58, 3.45], lookFrom: [0.0, 1.15, -3.5], fov: 46, sway: 0.14 }}
      >
        <WoodenPierMistyLakeSet time={t} />
        {/* Solitary hero sitting peacefully at the end of the wooden fishing pier over the misty lake */}
        <OrganicStickman3D pos={[0.0, 0.25, -2.55]} rotY={Math.PI} isBack pose={POSES.sitBench} time={t} headColor="#EFEAE0" />
      </Stage>
      <GhostWatermarkTitle small="Một nhịp dừng cần thiết" main="ĐỨNG LẠI ĐỂ THỞ KHÔNG PHẢI THẤT BẠI" y={24} revealAt={8} />
    </AbsoluteFill>
  );
};

const S18: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: FACES.gentleClosed, snap: 0.10 },
      { at: 0.78, face: { ...FACES.calm, mouthSmile: 0.38 }, snap: 0.10 },
    ],
    u,
  );
  return (
    <Stage
      look={breezeWindowLook}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{ from: [0.35, 1.54, 2.55], to: [0.1, 1.48, 2.15], lookFrom: [0.0, 1.32, -1.5], fov: 46, sway: 0.14 }}
    >
      <OpenWindowBreezeCurtainSet time={t} />
      <OrganicStickman3D pos={[0.08, 0.0, -0.78]} rotY={0.18} face={face} pose={POSES.leanRailing} time={t} headColor="#F4EFE6" blinkSeed={18} />
    </Stage>
  );
};

// =============================================================================================
// ACT IV — KHI BẠN THẬT SỰ CHO PHÉP MÌNH THỞ MỘT NHỊP (Shots 19–24)
// =============================================================================================

const S19: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.gentleClosed, mouthSmile: 0.15 } },
      { at: 0.45, face: { ...FACES.peaceful, mouthSmile: 0.45 }, snap: 0.12 },
      { at: 0.75, face: { ...FACES.warmSmile, blush: 0.25 }, snap: 0.12 },
    ],
    u,
  );
  return (
    <AbsoluteFill>
      <Stage
        look={sunbeamLook}
        quality={q}
        dur={dur}
        focus={1.42}
        cam={{ from: [0.06, 1.38, 1.48], to: [0.0, 1.38, 1.32], lookFrom: [0, 1.34, 0], fov: 44, sway: 0.10 }}
      >
        <SunbeamDustMacroSet time={t} />
        <OrganicStickman3D pos={[0, 0, 0]} rotY={0} face={face} pose={addHeadPop(POSES.idle, beatPop(u, 0.42) * 0.6)} time={t} headColor="#F4EFE6" blinkSeed={19} />
      </Stage>
      {u > 0.35 && u < 0.78 ? <SoundRings cx={640} cy={380} count={3} maxR={240} speed={1.1} opacity={0.42} /> : null}
    </AbsoluteFill>
  );
};

const S20: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={coffeeBarLook}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{ from: [-0.25, 1.56, 2.55], to: [0.15, 1.50, 2.15], lookFrom: [0.0, 1.25, -0.55], fov: 45, sway: 0.12 }}
    >
      <CoffeePourDripStationSet time={t} />
      {/* Hero enjoying unhurried pour-over coffee in warm morning sunlight */}
      <OrganicStickman3D pos={[-0.78, 0.04, -1.08]} rotY={0.22} face={FACES.gentleClosed} pose={addTalkGesture(POSES.idle, t, 0.45)} time={t} headColor="#F4EFE6" blinkSeed={20} />
    </Stage>
  );
};

const S21: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const walkX = interpolate(u, [0, 1], [-2.2, 2.2]);
  return (
    <Stage
      look={footbridgeLook}
      quality={q}
      dur={dur}
      focus={4.5}
      cam={{ from: [-1.2, 1.62, 4.65], to: [1.2, 1.58, 4.35], lookFrom: [walkX * 0.7, 1.25, -0.2], fov: 45, sway: 0.14 }}
    >
      <ParkFootbridgeWalkSet time={t} />
      {/* Hero strolling lightly across the arched wooden park footbridge — NO heavy backpack anymore! */}
      <OrganicStickman3D pos={[walkX, 0.34, 0.0]} rotY={Math.PI * 0.24} face={FACES.warmSmile} pose={walkPose(t * 1.15)} time={t} headColor="#F4EFE6" blinkSeed={21} />
    </Stage>
  );
};

const S22: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const calmDeskLook = {
    ...coffeeBarLook,
    exposure: 0.97,
    vignette: 0.46,
    bloom: 0.44,
  };
  return (
    <Stage
      look={calmDeskLook}
      quality={q}
      dur={dur}
      focus={2.5}
      cam={{ from: [0.25, 1.52, 2.35], to: [0.0, 1.46, 2.02], lookFrom: [0.0, 1.18, -0.65], fov: 45, sway: 0.12 }}
    >
      {/* Callback to Shot 2 — same desk now sunlit, clear, all warning tabs GONE, fresh open notebook! */}
      <OverheatingCpuDeskSet time={t} calmMode />
      <OrganicStickman3D pos={[0.0, 0.06, -1.08]} rotY={0.0} face={FACES.warmSmile} pose={addTalkGesture(POSES.sitStudyDesk, t, 0.5)} time={t} headColor="#F4EFE6" blinkSeed={22} />
    </Stage>
  );
};

const S23: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const splitAt = Math.round(dur * 0.46);
  return (
    <AbsoluteFill>
      {/* 100% BRAND-NEW Hilltop Park Overlook Sunset Crane-Out Finale (ZERO basketball court!) */}
      <Stage
        look={hilltopCraneLook}
        quality={q}
        dur={dur}
        focus={6.8}
        cam={{
          from: [1.6, 1.65, 2.2],
          to: [2.4, 6.4, 7.6],
          lookFrom: [1.8, 1.2, -2.2],
          lookTo: [1.2, 0.6, -9.5],
          fov: 46,
          fovTo: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <HilltopOverlookCitySunsetSet time={t} />
        <OrganicStickman3D pos={[1.8, 0.14, -2.05]} rotY={Math.PI} isBack pose={POSES.sitBench} time={t} headColor="#F2ECE2" />
      </Stage>
      <SplitEditorialCard
        side="left"
        tag="Cho phép mình thở một nhịp"
        title="ĐỂ ĐI ĐƯỢC ĐƯỜNG DÀI"
        sub="Đứng yên đôi khi là cách dịu dàng nhất để chuẩn bị bước tiếp."
        revealAt={splitAt}
        widthPct={45}
      />
    </AbsoluteFill>
  );
};

const S24: React.FC<{ q: RenderQuality; dur: number }> = ({ dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const serif = "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif";
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.16} flashColor="rgba(246,240,228,0.85)">
      <AbsoluteFill>
        <WatercolorPaper base="#566B65" dark="#344641" light="#7E948D" seed={244} />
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
            transform: `translateY(${(1 - ease) * 16}px)`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: serif, fontSize: 19, color: "rgba(244,238,226,0.82)", letterSpacing: 3, marginBottom: 14 }}>
            Đôi khi đứng yên chính là cách nhanh nhất để tiếp tục bước đi
          </div>
          <div style={{ fontFamily: serif, fontSize: 48, fontWeight: 900, color: "#F6F0E4", letterSpacing: 3, lineHeight: 1.2 }}>
            NGHỈ MỘT NHỊP — KHÔNG PHẢI BỎ CUỘC
          </div>
        </div>
      </AbsoluteFill>
    </ZoomCutTransition>
  );
};

const SHOTS: Array<React.FC<{ q: RenderQuality; dur: number }>> = [
  S01, S02, S03, S04, S05, S06,
  S07, S08, S09, S10, S11, S12,
  S13, S14, S15, S16, S17, S18,
  S19, S20, S21, S22, S23, S24,
];

const STILL_U = [
  0.55, 0.55, 0.65, 0.55, 0.72, 0.55,
  0.55, 0.55, 0.65, 0.55, 0.52, 0.65,
  0.55, 0.55, 0.72, 0.55, 0.60, 0.62,
  0.50, 0.55, 0.52, 0.55, 0.78, 0.62,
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

export const Episode24: React.FC<Episode24Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans24(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep24/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence24: React.FC<Episode24Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans24(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  const freezeAt = Math.round(dur * (STILL_U[idx] ?? 0.55));
  return (
    <Freeze frame={freezeAt}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
