// EP23 — "Tại sao càng cố làm vừa lòng tất cả mọi người, bạn lại càng ít được tôn trọng?"
// Flagship A-to-Z 24-Scene Masterpiece built on Engine v2.5 (5.mp4 craft + v2.4 pure-black ink & melancholic moods)
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type RenderQuality } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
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
  SoundRings,
  WatercolorPaper,
  SplitEditorialCard,
  MinimalSilhouetteCard,
  PiPEditorialFrame,
  GhostWatermarkTitle,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { SpeechRibbon3D } from "../engine/ling/decor3d";
import {
  officeDuskLook,
  banquetWarmLook,
  rainyPorchLook,
  lateChatDeskLook,
  midnightBalconyLook,
  OverloadedDeskSet,
  GroupBanquetTableSet,
  RainyConveniencePorchSet,
  LateNightChatDeskSet,
  MidnightBalconyCitySet,
} from "./setsAct1";
import {
  seesawLook,
  glassCorridorLook,
  lowAngleAlley23Look,
  maskWallLook,
  GiantSeesawRoomSet,
  GlassConferenceCorridorSet,
  LowAngleDemandingAlleySet,
  ChameleonMaskWallSet,
} from "./setsAct2";
import {
  scarcityLook,
  boundaryClassLook,
  mirrorTruthLook,
  plazaCrowdLook,
  rooftopSunsetLook,
  rainyCafeLook,
  ScarcityShopfrontSet,
  BoundaryChalkboardSet,
  HallwayMirrorTruthSet,
  CrowdDodgingPlazaSet,
  RooftopChainLinkSunsetSet,
  RainyWindowCafeOtsSet,
} from "./setsAct3";
import {
  goldenWalkLook,
  equalPorchLook,
  craneRespectLook,
  CalmRefusalBokehMacroSet,
  ConfidentSunlitAvenueSet,
  EqualLanternPorchSet,
  GrandCraneRespectFinaleSet,
} from "./setsAct4";
import { melancholyAlleyLook } from "../engine/ling/moods";
import { shotSpans23 } from "./spans";

export interface Episode23Props {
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

// Concise, natural multi-beat Vietnamese subtitles (27px Vietnamese-safe sans)
const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Có một nghịch lý rất lạ trong cách con người đối xử với nhau:" },
    { at: 0.48, text: "người lúc nào cũng gật đầu nhận thiệt lại là người đầu tiên bị xem nhẹ." },
  ],
  [
    { at: 0, text: "Ở bàn tiệc, bạn lặng lẽ rót trà cho từng người vì sợ ai đó thấy thiếu…" },
    { at: 0.50, text: "nhưng đến lúc rôm rả nhất, chẳng mấy ai nhớ quay sang hỏi ý kiến bạn." },
  ],
  [
    { at: 0, text: "Bạn tưởng sự dễ tính sẽ đổi lấy thiện cảm…" },
    { at: 0.48, text: "nhưng khi bạn không bao giờ từ chối, lời đồng ý dần mất sạch giá trị." },
  ],
  [
    { at: 0, text: "Trời mưa, bạn đưa chiếc ô duy nhất của mình cho người khác" },
    { at: 0.50, text: "rồi đứng ướt dưới mái hiên chỉ vì sợ một câu từ chối làm họ phật lòng." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi đó là hội chứng chiều lòng người khác:" },
    { at: 0.48, text: "đặt cảm xúc của cả thế giới lên trên sự mệt mỏi của chính mình." },
  ],
  [
    { at: 0, text: "Và khoảnh khắc cay đắng nhất là khi chính bạn kiệt sức" },
    { at: 0.50, text: "nhìn danh bạ hàng trăm cái tên, nhưng không dám gọi cho một ai." },
  ],
  [
    { at: 0, text: "Một mối quan hệ mất cân bằng không bao giờ tạo ra sự biết ơn." },
    { at: 0.50, text: "Nó chỉ tạo thói quen: bạn luôn phải nhường, còn họ luôn có quyền nhận." },
  ],
  [
    { at: 0, text: "99 lần bạn giúp, họ coi đó là đương nhiên." },
    { at: 0.48, text: "Chỉ cần một lần duy nhất bạn mệt và lắc đầu, bạn lập tức thành người ích kỷ." },
  ],
  [
    { at: 0, text: "Bạn tưởng mình đang giữ hòa khí…" },
    { at: 0.48, text: "thực ra bạn đang từng ngày tự tay xóa sạch ranh giới của chính mình." },
  ],
  [
    { at: 0, text: "Càng sợ mất lòng, bạn càng thu mình bé xíu trước kỳ vọng xung quanh" },
    { at: 0.52, text: "để mặc họ đặt yêu cầu lên vai mà chẳng cần hỏi bạn có ổn không." },
  ],
  [
    { at: 0, text: "Mỗi ngày bạn đeo một chiếc mặt nạ khác nhau để làm vừa mắt từng người" },
    { at: 0.52, text: "đến mức chính bạn cũng quên mất gương mặt thật của mình trông thế nào." },
  ],
  [
    { at: 0, text: "Một người không có ranh giới" },
    { at: 0.48, text: "thì chẳng ai biết đâu là giới hạn cần phải tôn trọng." },
  ],
  [
    { at: 0, text: "Sự tôn trọng vốn gắn liền với giá trị và sự khan hiếm." },
    { at: 0.48, text: "Thứ cho đi quá dễ dàng không điều kiện sẽ bị não bộ xếp vào nhóm rẻ tiền." },
  ],
  [
    { at: 0, text: "Lòng tốt thật sự luôn đi kèm quyền lựa chọn." },
    { at: 0.48, text: "Còn lấy lòng chỉ là giao dịch ngầm: đổi sự nhẫn nhịn để mong không bị ghét." },
  ],
  [
    { at: 0, text: "Người xung quanh tinh ý hơn bạn tưởng — họ thấy sự gượng gạo sau nụ cười đó." },
    { at: 0.52, text: "Họ có thể thích sự tiện lợi của bạn, nhưng rất khó để nể trọng bạn." },
  ],
  [
    { at: 0, text: "Bạn cố né tránh mọi ánh nhìn khó chịu giữa đám đông" },
    { at: 0.50, text: "nhưng càng nhún nhường, người ta càng bước qua không gian của bạn." },
  ],
  [
    { at: 0, text: "Sự thật phũ phàng là: thế giới này đối xử với bạn" },
    { at: 0.48, text: "theo đúng cách mà bạn dạy họ cách đối xử với chính mình." },
  ],
  [
    { at: 0, text: "Nếu chính bạn còn coi thời gian và cảm xúc của mình là thứ tùy tiện gạt đi" },
    { at: 0.52, text: "thì thật khó để đòi hỏi người khác phải nâng niu chúng." },
  ],
  [
    { at: 0, text: "Bước ngoặt bắt đầu vào khoảnh khắc bạn hít một hơi thật sâu" },
    { at: 0.50, text: "nhìn thẳng vào mắt người đối diện, và nói ra chữ “không” đầu tiên thật điềm tĩnh." },
  ],
  [
    { at: 0, text: "Không cần gắt gỏng, không cần xin lỗi rối rít: “Hôm nay mình không làm giúp được.”" },
    { at: 0.54, text: "Và kỳ lạ thay, người ta bắt đầu dừng lại và lắng nghe bạn." },
  ],
  [
    { at: 0, text: "Sẽ có vài người khó chịu khi bạn không còn dễ sai bảo như trước." },
    { at: 0.50, text: "Nhưng người rời đi vì bạn có ranh giới, vốn chưa bao giờ tôn trọng bạn." },
  ],
  [
    { at: 0, text: "Đổi lại, những người ở lại sẽ ngồi xuống ngang hàng với bạn" },
    { at: 0.50, text: "nơi lòng tốt được trân trọng như món quà chứ không phải nghĩa vụ." },
  ],
  [
    { at: 0, text: "Sự tử tế đẹp nhất không phải là hy sinh đến cạn kiệt để ai cũng hài lòng" },
    { at: 0.52, text: "mà là tử tế trong khi vẫn biết giữ lấy lòng tự trọng của chính mình." },
  ],
  [
    { at: 0, text: "Bạn không sinh ra để làm vừa lòng cả thế giới." },
    { at: 0.48, text: "Hãy tử tế nhưng có ranh giới — vì sự tôn trọng thật sự luôn bắt đầu từ bạn." },
  ],
];

const getShotSub = (idx: number, u: number) => {
  const list = SHOT_SUBS[idx] ?? [];
  let cur = list[0]?.text ?? "";
  for (const item of list) if (u >= item.at) cur = item.text;
  return cur;
};

// =============================================================================================
// ACT I — CÁI BẪY "NGƯỜI TỐT DỄ TÍNH" (Shots 1–6)
// =============================================================================================

const S01: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.awkwardSweat, mouthSmile: 0.5, mouthWave: 0.35 } },
      { at: 0.55, face: { ...FACES.awkwardSweat, gloom: 0.55, mouthSmile: 0.25 }, snap: 0.08 },
    ],
    u,
  );
  const dropY = interpolate(u, [0.15, 0.45], [1.95, 1.48], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Stage
      look={officeDuskLook}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0.35, 1.56, 3.15], to: [-0.08, 1.48, 2.72], lookFrom: [0.0, 1.18, -0.3], fov: 45, sway: 0.14 }}
    >
      <OverloadedDeskSet time={t} u={u} />
      {/* Hero forced-smiling behind desk (100% unobstructed face & arms!) beneath towering piles */}
      <OrganicStickman3D pos={[0.02, 0.06, -0.52]} rotY={0.04} face={face} pose={POSES.sitStudyDesk} time={t} headColor="#F0EAE0" blinkSeed={1} />
      {/* Coworker leaning in from left dropping one more folder stack onto hero's desk */}
      <OrganicStickman3D pos={[-1.45, 0.0, 0.25]} rotY={0.72} isBlank headColor="#989EA6" pose={POSES.patBack} time={t} />
      <Box size={[0.45, 0.08, 0.34]} pos={[-0.95, dropY, -0.05]} rot={[0, 0.12, 0]} color="#9E4E42" />
    </Stage>
  );
};

const S02: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.35, mouthSmile: 0.2 } },
      { at: 0.55, face: { ...FACES.sad, lookX: -0.2, gloom: 0.45 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={banquetWarmLook}
      quality={q}
      dur={dur}
      focus={4.2}
      cam={{ from: [0.25, 2.85, 4.15], to: [0.0, 2.55, 3.55], lookFrom: [0.0, 1.0, -0.3], fov: 46, sway: 0.14 }}
    >
      <GroupBanquetTableSet time={t} />
      {/* Hero seated quietly at front-right edge pouring tea while 6 coworkers laugh ignoring them */}
      <OrganicStickman3D pos={[1.38, 0.04, 1.42]} rotY={-2.35} face={face} pose={POSES.sitTable} time={t} headColor="#F4EFE6" blinkSeed={2} />
    </Stage>
  );
};

const S03: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="left-bold"
    silhouette="bench"
    title="DỄ TÍNH"
    whisper="Khi bạn không bao giờ từ chối — lời đồng ý dần mất sạch giá trị"
    bgBase="#C98278"
    bgDark="#9E5B52"
    bgLight="#DFA096"
    revealAt={4}
  />
);

const S04: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const walkerX = interpolate(u, [0, 1], [0.15, 2.55]);
  return (
    <AbsoluteFill>
      <Stage
        look={rainyPorchLook}
        quality={q}
        dur={dur}
        focus={3.9}
        cam={{ from: [-0.4, 1.52, 4.25], to: [0.1, 1.46, 3.75], lookFrom: [-0.2, 1.15, -0.6], fov: 45, sway: 0.14 }}
      >
        <RainyConveniencePorchSet time={t} />
        {/* Hero shivering soaked under awning without umbrella */}
        <OrganicStickman3D pos={[-1.05, 0.0, -0.85]} rotY={0.28} face={{ ...FACES.sad, gloom: 0.65, lookX: 0.45 }} pose={POSES.slumpTired} time={t} headColor="#ECE8E0" blinkSeed={4} />
        {/* Acquaintance walking away comfortably under hero's warm yellow umbrella! */}
        <group position={[walkerX, 0, 0.35]}>
          <OrganicStickman3D pos={[0, 0, 0]} rotY={Math.PI * 0.48} isBlank headColor="#9AA0A8" pose={walkPose(t * 1.15)} time={t} />
          <Cyl r={0.015} r2={0.015} h={1.05} pos={[0.16, 1.42, 0.06]} color="#202024" />
          <mesh position={[0.16, 1.92, 0.06]} layers={0}>
            <sphereGeometry args={[0.62, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.46]} />
            <meshToonMaterial color="#D8A84E" />
          </mesh>
        </group>
      </Stage>
      <RainOverlay count={72} opacity={0.28} />
    </AbsoluteFill>
  );
};

const S05: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <PiPEditorialFrame
      tag="Tâm lý học giao tiếp"
      title="Hội chứng chiều lòng"
      sub="Đặt sự hài lòng của cả thế giới lên trên giới hạn chịu đựng của chính mình."
      shrinkAt={Math.round(dur * 0.22)}
    >
      <Stage
        look={lateChatDeskLook}
        quality={q}
        dur={dur}
        focus={2.5}
        cam={{ from: [-0.45, 1.52, 2.15], to: [-0.25, 1.46, 1.85], lookFrom: [0.1, 1.18, -0.75], fov: 45, sway: 0.14 }}
      >
        <LateNightChatDeskSet time={t} />
        <OrganicStickman3D pos={[-0.38, 0.04, -0.08]} rotY={0.42} face={{ ...FACES.awkwardSweat, gloom: 0.5 }} pose={POSES.sitStudyDesk} time={t} headColor="#ECE6DC" blinkSeed={5} />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S06: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={midnightBalconyLook}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{ from: [0.75, 1.48, 2.55], to: [0.42, 1.44, 2.15], lookFrom: [-0.15, 1.18, -1.2], fov: 46, sway: 0.14 }}
    >
      <MidnightBalconyCitySet time={t} />
      {/* Hero alone on balcony scrolling empty inbox when THEY need help */}
      <OrganicStickman3D pos={[-0.18, 0.02, -0.68]} rotY={0.24} face={{ ...FACES.gloom, tears: 0.35 }} pose={POSES.sitHoldPhone} time={t} headColor="#ECE6DC" blinkSeed={6} />
      <Box size={[0.04, 0.22, 0.12]} pos={[0.02, 1.05, -0.35]} rot={[0.1, -0.25, -0.15]} color="#9CBCE0" emissive="#6E96C6" emissiveIntensity={0.65} shadow={false} />
    </Stage>
  );
};

// =============================================================================================
// ACT II — NGHỊCH LÝ TÀN NHẪN: CÀNG NHƯỜNG, CÀNG BỊ XEM NHẸ (Shots 7–12)
// =============================================================================================

const S07: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={seesawLook}
        quality={q}
        dur={dur}
        focus={6.1}
        cam={{ from: [0.0, 1.85, 6.25], to: [0.15, 1.75, 5.75], lookFrom: [0.15, 1.42, 0], fov: 48, sway: 0.14 }}
      >
        <GiantSeesawRoomSet time={t} />
        {/* Strained tiny hero holding up the crushed low left end of the giant seesaw */}
        <OrganicStickman3D pos={[-2.25, 0.0, 0.08]} rotY={0.32} face={{ ...FACES.awkwardSweat, sweat: 1.0 }} pose={POSES.holdBoulder} time={t} headColor="#F2ECE2" blinkSeed={7} />
      </Stage>
      <Letterbox amount={0.16} topText="Bạn luôn nhường — họ luôn có quyền nhận" />
    </AbsoluteFill>
  );
};

const S08: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sad, lookX: 0.45 } },
      { at: 0.52, face: { ...FACES.gloom, lookY: 0.25 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={glassCorridorLook}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{ from: [-1.15, 1.54, 2.95], to: [-0.88, 1.50, 2.62], lookFrom: [0.05, 1.24, -1.8], fov: 46, sway: 0.14 }}
    >
      <GlassConferenceCorridorSet time={t} />
      {/* Hero standing left out in shadowed corridor outside glowing glass conference room */}
      <OrganicStickman3D pos={[-0.72, 0.0, -0.08]} rotY={0.42} face={face} pose={POSES.slumpTired} time={t} headColor="#ECE6DC" blinkSeed={8} />
    </Stage>
  );
};

const S09: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="vertical-right"
    silhouette="doorway"
    title="RẠN NỨT"
    whisper="Bạn tưởng mình giữ hòa khí — thực ra bạn đang xóa sạch ranh giới"
    bgBase="#687B8C"
    bgDark="#394957"
    bgLight="#98AAB9"
    revealAt={4}
  />
);

const S10: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.gloom, lookX: -0.35 } },
      { at: 0.45, face: { ...FACES.gloom, lookX: 0.35, mouthWave: 0.5 }, snap: 0.07 },
      { at: 0.72, face: { ...FACES.gloom, lookY: 0.30, mouthSmile: -0.35 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={lowAngleAlley23Look}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0, 0.72, 3.65], to: [0, 0.66, 3.22], lookFrom: [0, 1.55, -1.8], fov: 64, sway: 0.15 }}
    >
      <LowAngleDemandingAlleySet time={t} />
      <OrganicStickman3D pos={[0, 0.0, 0.55]} rotY={0} scale={0.96} face={face} pose={POSES.slumpTired} time={t} headColor="#F2EFE8" blinkSeed={10} />
    </Stage>
  );
};

const S11: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sad, shine: 0.85, tears: 0.4 } },
      { at: 0.60, face: { ...FACES.gentleClosed, tears: 0.45, mouthSmile: -0.25 }, snap: 0.10 },
    ],
    u,
  );
  return (
    <ZoomCutTransition dur={dur} zoomInEnd={8} maxScale={1.30} flashColor="rgba(255,244,226,0.88)">
      <Stage
        look={maskWallLook}
        quality={q}
        dur={dur}
        focus={2.3}
        cam={{ from: [0.1, 1.38, 2.45], to: [0.0, 1.24, 1.98], lookFrom: [0, 1.25, -0.6], fov: 45, sway: 0.14 }}
      >
        <ChameleonMaskWallSet time={t} />
        <OrganicStickman3D pos={[0, 0, -0.32]} rotY={0.04} face={face} pose={POSES.handsCheeks} chestGap time={t} headColor="#F0EAE0" blinkSeed={11} />
      </Stage>
    </ZoomCutTransition>
  );
};

const S12: React.FC<{ q: RenderQuality; dur: number }> = () => (
  <MinimalSilhouetteCard
    variant="crimson-stamps"
    silhouette="fedora"
    title="MẤT MÌNH"
    stamps={["MẤT", "MÌNH"]}
    whisper="Không có ranh giới — chẳng ai biết đâu là giới hạn cần tôn trọng"
    bgBase="#B43D2C"
    bgDark="#7E2216"
    bgLight="#D45A45"
    revealAt={4}
  />
);

// =============================================================================================
// ACT III — GIẢI PHẪU TÂM LÝ: VÌ SAO SỰ DỄ DÃI MẤT ĐI TÔN TRỌNG? (Shots 13–18)
// =============================================================================================

const S13: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.45 } },
      { at: 0.50, face: { ...FACES.shocked, eyeOpen: 0.96, mouthOpen: 0.2, lookX: 0.45 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={scarcityLook}
      quality={q}
      dur={dur}
      focus={4.1}
      cam={{ from: [0.0, 1.85, 4.15], to: [0.0, 1.65, 3.45], lookFrom: [0, 1.25, -1.8], fov: 46, sway: 0.14 }}
    >
      <ScarcityShopfrontSet time={t} />
      <OrganicStickman3D pos={[0, 0, 0.25]} rotY={0.04} face={face} pose={POSES.thinkScratch} time={t} headColor="#F0EAE0" blinkSeed={13} />
    </Stage>
  );
};

const S14: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: { ...FACES.warmSmile, lookX: 0.35, mouthSmile: 0.35 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={boundaryClassLook}
      quality={q}
      dur={dur}
      focus={4.4}
      cam={{ from: [-0.25, 1.85, 3.35], to: [0.18, 1.78, 2.65], lookFrom: [0.15, 1.85, -2.8], fov: 48, sway: 0.14 }}
    >
      <BoundaryChalkboardSet time={t} />
      <OrganicStickman3D
        pos={[-0.15, 0.22, -2.18]}
        rotY={0.08}
        hasGlasses
        bowtie
        face={face}
        pose={addTalkGesture(POSES.standElbowsOut, t, 0.75)}
        time={t}
        headColor="#EFEAE0"
        blinkSeed={14}
      />
    </Stage>
  );
};

const S15: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <PiPEditorialFrame vertical title="Tiện lợi ≠ Tôn trọng" sub="Sự tử tế không đi kèm lòng tự trọng dễ bị coi là nghĩa vụ" shrinkAt={Math.round(dur * 0.22)}>
      <Stage
        look={mirrorTruthLook}
        quality={q}
        dur={dur}
        focus={2.5}
        cam={{ from: [-0.82, 1.48, 1.55], to: [-0.62, 1.46, 1.22], lookFrom: [0.22, 1.32, -1.8], fov: 45, sway: 0.14 }}
      >
        <HallwayMirrorTruthSet time={t} />
        <OrganicStickman3D pos={[-0.78, 0.02, -0.18]} rotY={Math.PI - 0.34} isBack hat="fedora" pose={POSES.idle} time={t} headColor="#C8C2B6" />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S16: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.anxious, lookX: -0.4 } },
      { at: 0.48, face: { ...FACES.awkwardSweat, lookX: 0.4 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={plazaCrowdLook}
      quality={q}
      dur={dur}
      focus={4.5}
      cam={{ from: [0.25, 2.55, 4.3], to: [0.0, 2.28, 3.6], lookFrom: [0, 1.35, -3.2], fov: 48, sway: 0.16 }}
    >
      <CrowdDodgingPlazaSet time={t} />
      <OrganicStickman3D pos={[-0.18, 0, -0.45]} rotY={0.06} face={face} pose={POSES.shrug} time={t} headColor="#F6F3EC" blinkSeed={16} />
    </Stage>
  );
};

const S17: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={rooftopSunsetLook}
        quality={q}
        dur={dur}
        focus={4.4}
        cam={{ from: [-1.4, 2.05, 3.65], to: [-0.6, 1.85, 3.15], lookFrom: [0.2, 1.25, -2.0], fov: 46, sway: 0.14 }}
      >
        <RooftopChainLinkSunsetSet time={t} />
        <OrganicStickman3D pos={[0.25, 0.0, -1.25]} rotY={Math.PI - 0.2} isBack pose={POSES.leanRailing} time={t} headColor="#ECE6DC" />
      </Stage>
      <GhostWatermarkTitle small="Sự thật phũ phàng" main="BẠN DẠY HỌ CÁCH ĐỐI XỬ VỚI MÌNH" y={25} revealAt={8} />
    </AbsoluteFill>
  );
};

const S18: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.awkwardSweat, lookX: -0.35 } },
      { at: 0.55, face: { ...FACES.deadpan, browAngle: 0.15, mouthSmile: -0.05 }, snap: 0.09 },
      { at: 0.80, face: { ...FACES.calm, mouthSmile: 0.05 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <AbsoluteFill>
      <Stage
        look={rainyCafeLook}
        quality={q}
        dur={dur}
        focus={2.25}
        cam={{ from: [-0.88, 1.48, 2.28], to: [-0.62, 1.44, 1.98], lookFrom: [0.45, 1.18, 0.0], fov: 44, sway: 0.14 }}
      >
        <RainyWindowCafeOtsSet time={t} />
        {/* Blurred foreground acquaintance leaning in asking an unreasonable favor */}
        <OrganicStickman3D pos={[-0.62, 0.04, 0.62]} rotY={Math.PI * 0.68} isBack pose={POSES.sitTable} time={t} headColor="#9CA2AA" />
        {/* Hero shifting from nervous sweat to calm quiet resolve */}
        <OrganicStickman3D pos={[0.72, 0.04, 0.02]} rotY={-0.38} face={face} pose={POSES.sitTable} time={t} headColor="#F0EAE0" blinkSeed={18} />
      </Stage>
      <RainOverlay count={48} opacity={0.18} />
    </AbsoluteFill>
  );
};

// =============================================================================================
// ACT IV — NGHỆ THUẬT CỦA CHỮ "KHÔNG" ĐIỀM TĨNH & SỰ TÔN TRỌNG THẬT SỰ (Shots 19–24)
// =============================================================================================

const S19: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.gentleClosed, mouthSmile: 0.05 } },
      { at: 0.38, face: { ...FACES.calm, mouthOpen: 0.35, mouthRound: 0.6, mouthSmile: 0.15 }, snap: 0.08 },
      { at: 0.66, face: { ...FACES.calm, mouthSmile: 0.36 }, snap: 0.09 },
    ],
    u,
  );
  const look = { ...melancholyAlleyLook, exposure: 0.96, aperture: 0.44, vignette: 0.50, bloom: 0.50 };
  return (
    <AbsoluteFill>
      <Stage
        look={look}
        quality={q}
        dur={dur}
        focus={1.42}
        cam={{ from: [0.06, 1.38, 1.48], to: [0.0, 1.38, 1.32], lookFrom: [0, 1.34, 0], fov: 44, sway: 0.10 }}
      >
        <CalmRefusalBokehMacroSet time={t} />
        <OrganicStickman3D pos={[0, 0, 0]} rotY={0} face={face} pose={addHeadPop(POSES.idle, beatPop(u, 0.38))} time={t} headColor="#F4EFE6" blinkSeed={19} />
      </Stage>
      {u > 0.36 && u < 0.72 ? <SoundRings cx={640} cy={380} count={3} maxR={260} speed={1.4} opacity={0.48} /> : null}
    </AbsoluteFill>
  );
};

const S20: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Callback to Shot 1! Coworker tries to drop stack, hero calmly slides it back, coworker pauses in respect!
  const cowFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.smirk },
      { at: 0.45, face: FACES.shocked, snap: 0.07 },
      { at: 0.72, face: { ...FACES.calm, mouthSmile: 0.25 }, snap: 0.09 },
    ],
    u,
  );
  const folderX = interpolate(u, [0.35, 0.65], [-0.45, -1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Stage
      look={officeDuskLook}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0.3, 1.54, 3.1], to: [-0.05, 1.48, 2.75], lookFrom: [-0.15, 1.2, -0.2], fov: 45, sway: 0.14 }}
    >
      <OverloadedDeskSet time={t} cleanMode />
      {/* Hero calmly, politely holding their boundary behind clean desk (100% unobstructed face!) */}
      <OrganicStickman3D pos={[0.12, 0.06, -0.52]} rotY={-0.18} face={FACES.calm} pose={addTalkGesture(POSES.sitStudyDesk, t, 0.6)} time={t} headColor="#F2ECE2" blinkSeed={20} />
      {/* Coworker stepping back respectfully */}
      <OrganicStickman3D pos={[-1.42, 0.0, 0.28]} rotY={0.72} face={cowFace} pose={u > 0.55 ? POSES.idle : POSES.patBack} time={t} headColor="#C8C4BC" blinkSeed={200} />
      <Box size={[0.45, 0.08, 0.34]} pos={[folderX, 0.88, 0.12]} rot={[0, 0.08, 0]} color="#9E4E42" />
    </Stage>
  );
};

const S21: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const walkX = interpolate(u, [0, 1], [-2.2, 2.4]);
  return (
    <Stage
      look={goldenWalkLook}
      quality={q}
      dur={dur}
      focus={4.4}
      cam={{ from: [-1.4, 1.38, 4.45], to: [1.5, 1.36, 4.25], lookFrom: [walkX * 0.75, 1.15, -0.6], fov: 44, sway: 0.14 }}
    >
      <ConfidentSunlitAvenueSet time={t} />
      {/* Hero walking tall at 3/4 profile so confident warm smile AND L-feet are both crystal-clear! */}
      <OrganicStickman3D pos={[walkX, 0.0, 0.0]} rotY={Math.PI * 0.24} face={FACES.warmSmile} pose={walkPose(t * 1.18)} time={t} headColor="#F4EFE6" blinkSeed={21} />
    </Stage>
  );
};

const S22: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={equalPorchLook}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{ from: [0.0, 1.54, 3.25], to: [0.0, 1.46, 2.75], lookFrom: [0, 1.18, -0.2], fov: 45, sway: 0.14 }}
    >
      <EqualLanternPorchSet time={t} />
      {/* Hero & ONE genuine friend sitting as EQUALS, connected by warm SpeechRibbon3D! */}
      <OrganicStickman3D pos={[-0.95, 0.08, -0.2]} rotY={0.48} face={FACES.warmSmile} pose={addTalkGesture(POSES.sitTable, t, 0.7)} time={t} headColor="#F4EFE6" blinkSeed={22} />
      <OrganicStickman3D pos={[0.95, 0.08, -0.2]} rotY={-0.48} hat="cap" face={{ ...FACES.warmSmile, lookX: -0.25 }} pose={addTalkGesture(POSES.sitTable, t + 1.4, 0.65)} time={t} headColor="#EAE4DA" blinkSeed={220} />
      <SpeechRibbon3D from={[-0.58, 1.26, -0.15]} to={[0.58, 1.26, -0.15]} time={t} amp={0.075} />
    </Stage>
  );
};

const S23: React.FC<{ q: RenderQuality; dur: number }> = ({ q, dur }) => {
  const { t } = useShot(dur);
  const splitAt = Math.round(dur * 0.48);
  return (
    <AbsoluteFill>
      <Stage
        look={craneRespectLook}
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
        <GrandCraneRespectFinaleSet time={t} />
        <OrganicStickman3D pos={[0.2, 0.14, -0.1]} rotY={Math.PI * 0.48} face={FACES.gentleClosed} pose={POSES.sitBench} time={t} headColor="#F2ECE2" blinkSeed={23} />
        <OrganicStickman3D pos={[0.2, 0.14, 0.65]} rotY={Math.PI * 0.42} hat="cap" face={FACES.warmSmile} pose={POSES.sitBench} time={t} headColor="#E8E2D8" blinkSeed={230} />
      </Stage>
      <SplitEditorialCard
        side="left"
        tag="Sự tôn trọng thật sự"
        title="BẮT ĐẦU TỪ CHỮ KHÔNG"
        sub="Tử tế đẹp nhất là tử tế khi vẫn giữ được lòng tự trọng."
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
        <WatercolorPaper base="#566B65" dark="#344641" light="#7E948D" seed={240} />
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
          <div style={{ fontFamily: serif, fontSize: 19, color: "rgba(244,238,226,0.80)", letterSpacing: 3, marginBottom: 14 }}>
            Người thật sự quý bạn — sẽ luôn tôn trọng giới hạn của bạn
          </div>
          <div style={{ fontFamily: serif, fontSize: 48, fontWeight: 900, color: "#F6F0E4", letterSpacing: 3, lineHeight: 1.2 }}>
            TỬ TẾ NHƯNG CÓ RANH GIỚI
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
  0.55, 0.55, 0.65, 0.58, 0.72, 0.55,
  0.55, 0.55, 0.65, 0.55, 0.52, 0.65,
  0.55, 0.55, 0.72, 0.58, 0.60, 0.62,
  0.50, 0.58, 0.52, 0.55, 0.78, 0.62,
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

export const Episode23: React.FC<Episode23Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans23(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep23/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence23: React.FC<Episode23Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans23(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  const freezeAt = Math.round(dur * (STILL_U[idx] ?? 0.55));
  return (
    <Freeze frame={freezeAt}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
