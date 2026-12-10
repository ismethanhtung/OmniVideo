// EP26 — "Nghịch lý của sự cầu toàn: Tại sao càng muốn làm mọi thứ thật hoàn hảo, bạn lại càng không dám bắt đầu?"
// Engine v2.7: 20/20 Stages wrapped in withGloom, 0 indoor potted plants, 7 natural crowd scenes,
// 100% distance-locked locomotion via walkAlongPath & ProceduralNPC lane (ZERO walk-in-place / ZERO sliding!).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, samplePoseTimeline, addTalkGesture, addHeadPop, walkAlongPath } from "../engine/ling/poseRig";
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
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  draftingNightLook,
  atelierLook,
  bookstoreLook,
  prepBenchLook,
  museumGalleryLook,
  DraftingTableCrumpledSeaSet,
  ArtAcademyStudioClassSet,
  BookstoreSelfHelpAisleSet,
  ClockmakerPencilPrepBenchSet,
  MuseumMasterpieceGallerySet,
} from "./setsAct1";
import {
  palaceSplitLook,
  glassArmorLook,
  potteryStudioLook,
  dominoAlleyLook,
  SplitBrainPalaceVsClayHutSet,
  GlassArmorVaultSet,
  PotteryClassExperimentSet,
  DominoFirstTileAlleySet,
} from "./setsAct2";
import {
  rainyCafeLook,
  timerDeskLook,
  sculptorLoftLook,
  subwayPlatformLook,
  steppingStonesLook,
  darkroomLook,
  RainyWindowSketchbookCafeSet,
  KitchenTimerFiveMinDeskSet,
  SculptorRoughBlockStudioSet,
  SubwayPlatformSteppingTrainSet,
  SteppingStonesMistyRiverSet,
  DarkroomPhotoDevelopingSet,
} from "./setsAct3";
import {
  macroStrokeLook,
  bridgeTwilightLook,
  sketchesWallLook,
  dawnBalconyCraneLook,
  MacroFirstStrokeAtelierSet,
  TwilightRiverBridgePromenadeSet,
  HundredSketchesWallRevealSet,
  DawnBalconyOpenNotebookCraneSet,
} from "./setsAct4";
import { shotSpans26 } from "./spans";

export interface Episode26Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);

const useShot = (dur: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = steppedTime(frame, fps, fps > 15 ? 2 : 1);
  const u = Math.min(1, Math.max(0, frame / Math.max(1, dur - 1)));
  return { frame, t, u, fps };
};

const beatPop = (u: number, at: number, span = 0.09) => {
  const d = (u - at) / span;
  return d >= 0 && d <= 1 ? Math.sin(d * Math.PI) : 0;
};

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Hai giờ sáng. Trước mặt bạn là một trang giấy trắng tinh, cây bút gọt nhọn đến lần thứ tư" },
    { at: 0.48, text: "và dưới chân là cả một sọt giấy nháp bị vò nát ngay từ dòng đầu tiên." },
  ],
  [
    { at: 0, text: "Xung quanh bạn, mọi người đã vẽ nguệch ngoạc đến bức thứ năm." },
    { at: 0.45, text: "Chỉ riêng khung tranh của bạn vẫn trắng trơn — sợ nét đầu tiên làm hỏng bức tranh trong đầu." },
  ],
  [
    { at: 0, text: "Nghịch lý tàn nhẫn nhất của sự cầu toàn:" },
    { at: 0.48, text: "càng muốn làm mọi thứ thật hoàn hảo, bạn lại càng không dám bắt đầu." },
  ],
  [
    { at: 0, text: "Ta đọc thêm sách hướng dẫn, xem thêm mười video kinh nghiệm, ghi kín ba cuốn sổ tay." },
    { at: 0.50, text: "Ta gọi đó là chuẩn bị kỹ lưỡng — nhưng thực chất là sự trì hoãn mang vỏ bọc chăm chỉ." },
  ],
  [
    { at: 0, text: "Bởi chừng nào còn đang chuẩn bị, ta vẫn giữ nguyên ảo giác an toàn rằng:" },
    { at: 0.48, text: "“Nếu mình thực sự bắt tay vào làm, chắc chắn nó sẽ rất xuất sắc.”" },
  ],
  [
    { at: 0, text: "Vấn đề bắt đầu khi con mắt thẩm mỹ quá cao, nhưng đôi tay chưa đủ giờ luyện tập." },
    { at: 0.50, text: "Bạn nhìn kiệt tác của người khác, rồi quay về chán ghét nét vẽ vụng về của chính mình." },
  ],
  [
    { at: 0, text: "Trong đầu bạn là một tòa lâu đài lộng lẫy đến từng chi tiết." },
    { at: 0.48, text: "Nhưng ngày đầu tiên đặt tay làm, thứ hiện ra chỉ là vài viên gạch méo mó." },
  ],
  [
    { at: 0, text: "Chủ nghĩa cầu toàn không phải khát vọng xuất sắc — mà là một bộ áo giáp tự vệ." },
    { at: 0.50, text: "Chưa từng hoàn thành thứ gì, thì chẳng ai có quyền phán xét khả năng thật của bạn." },
  ],
  [
    { at: 0, text: "Sự cầu toàn không bảo vệ chất lượng công việc." },
    { at: 0.48, text: "Nó chỉ đang cố bảo vệ cái tôi sợ bị tổn thương lúc vụng về." },
  ],
  [
    { at: 0, text: "Trong lớp học gốm, nhóm nặn hàng chục chiếc bình méo mó cuối kỳ lại tạo ra tác phẩm đẹp nhất." },
    { at: 0.56, text: "Còn nhóm ngồi tính toán suốt kỳ cho một chiếc bình hoàn hảo — chỉ để lại khối đất khô." },
  ],
  [
    { at: 0, text: "Người cầu toàn đứng tê liệt trước quân cờ đầu tiên, vì cố tính luôn quân cờ thứ một trăm." },
    { at: 0.52, text: "Trong khi thứ duy nhất cần chạm vào lúc này — chỉ là viên gạch ngay trước mũi giày." },
  ],
  [
    { at: 0, text: "Bạn không thể viết được chương thứ mười, nếu cứ xóa mãi câu mở đầu." },
    { at: 0.55, text: "Hãy cho phép mình làm dở." },
  ],
  [
    { at: 0, text: "Mẹo đầu tiên: hãy chủ động làm hỏng sự hoàn hảo của trang giấy trắng." },
    { at: 0.48, text: "Vẽ đại một nét nguệch ngoạc lên góc giấy — khi không còn gì để giữ gìn, đôi tay mới tự do." },
  ],
  [
    { at: 0, text: "Mẹo thứ hai: hạ tiêu chuẩn bắt đầu xuống mức thấp đến buồn cười." },
    { at: 0.48, text: "Chỉ cần vặn đồng hồ đúng năm phút — và cho phép mình làm năm phút tệ nhất trong ngày." },
  ],
  [
    { at: 0, text: "Bạn luôn có thể gọt giũa một khối đá thô, biên tập lại một trang viết dở." },
    { at: 0.52, text: "Nhưng bạn không bao giờ sửa được một trang giấy trắng." },
  ],
  [
    { at: 0, text: "Đừng đứng mãi trên sân ga chờ một chuyến tàu vắng người, hoàn hảo mọi điều kiện." },
    { at: 0.50, text: "Chuyến tàu đưa bạn đi xa nhất luôn là chuyến tàu bạn thực sự bước chân lên." },
  ],
  [
    { at: 0, text: "Sự rõ ràng không bao giờ đến trước hành động." },
    { at: 0.44, text: "Chỉ khi đặt chân lên hòn đá thứ nhất giữa làn sương, hòn đá thứ hai mới hiện ra." },
  ],
  [
    { at: 0, text: "Trong phòng tối rửa ảnh, tấm hình ban đầu luôn mờ đục." },
    { at: 0.48, text: "Nó chỉ dần sắc nét sau khi được ngâm đủ lâu trong khay thuốc." },
  ],
  [
    { at: 0, text: "Khoảnh khắc dũng cảm nhất không phải lúc trình làng một tác phẩm không tì vết." },
    { at: 0.48, text: "Mà là giây phút hít một hơi sâu, chấp nhận run rẩy, và đặt nét bút đầu tiên xuống." },
  ],
  [
    { at: 0, text: "Bức vẽ đầu tiên có thể lệch, câu chữ đầu tiên có thể vụng. Nhưng nó tồn tại." },
    { at: 0.52, text: "Và nó ấm áp hơn vạn lần một ý tưởng hoàn hảo nằm chết trong suy nghĩ." },
  ],
  [
    { at: 0, text: "Khi ngoảnh lại trên cây cầu chiều muộn, bạn sẽ thấy nhẹ nhõm lạ thường." },
    { at: 0.50, text: "Hóa ra thế giới chẳng hề sụp đổ khi bạn làm chưa trọn vẹn." },
  ],
  [
    { at: 0, text: "Bức vẽ thứ một trăm sở dĩ đẹp, vì nó đứng trên vai chín mươi chín bản nháp ngây ngô trước đó." },
    { at: 0.54, text: "Hoàn hảo không phải vạch xuất phát — nó là dấu chân để lại của người không bỏ cuộc." },
  ],
  [
    { at: 0, text: "Sáng mai thức dậy, trước cuốn sổ còn bỏ ngỏ ngoài ban công" },
    { at: 0.48, text: "bạn không cần phải xuất sắc nhất mới được quyền bắt đầu." },
  ],
  [
    { at: 0, text: "Đừng đợi đến khi sẵn sàng mới bắt đầu." },
    { at: 0.42, text: "Chính việc dám viết bản nháp đầu tiên — mới khiến bạn dần trở nên sẵn sàng." },
  ],
];

const getShotSub = (idx: number, u: number) => {
  const list = SHOT_SUBS[idx] ?? [];
  let cur = list[0]?.text ?? "";
  for (const it of list) if (u >= it.at) cur = it.text;
  return cur;
};

type ShotFC = React.FC<{ q: RenderQuality; dur: number }>;

// ============================== ACT I ==============================
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.anxious, lookY: 0.25 } },
      { at: 0.52, face: { ...FACES.gloom, lookY: 0.35 }, snap: 0.08 },
    ],
    u,
  );
  const pose = addHeadPop(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.52, pose: POSES.sitSlumpHandsDown, snap: 0.1 },
      ],
      u,
    ),
    beatPop(u, 0.52),
  );
  return (
    <Stage
      look={G(draftingNightLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{ from: [0.65, 1.72, 2.75], to: [0.42, 1.62, 2.35], lookFrom: [0.05, 1.05, -0.85], fov: 47, sway: 0.12 }}
    >
      <DraftingTableCrumpledSeaSet time={t} />
      <OrganicStickman3D pos={[-0.12, 0.11, -1.20]} rotY={0.08} face={face} pose={pose} time={t} headColor="#ECE6DC" blinkSeed={1} />
    </Stage>
  );
};

const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.45 } },
      { at: 0.45, face: { ...FACES.awkwardSweat, lookX: 0.35 }, snap: 0.07 },
    ],
    u,
  );
  return (
    <Stage
      look={G(atelierLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [-0.95, 1.78, 3.85], to: [-0.65, 1.68, 3.35], lookFrom: [0.35, 1.25, -1.2], fov: 48, sway: 0.12 }}
    >
      <ArtAcademyStudioClassSet time={t} messyCanvas={false} />
      <OrganicStickman3D
        pos={[0.18, 0, 0.72]}
        rotY={0.55}
        face={face}
        pose={addTalkGesture(POSES.hesitateHand, t, 0.45)}
        time={t}
        headColor="#F0EAE0"
        blinkSeed={2}
      />
    </Stage>
  );
};

const S03: ShotFC = () => (
  <MinimalSilhouetteCard
    variant="left-bold"
    silhouette="doorway"
    title="NHÁP SỐ 0"
    whisper="Càng cầu toàn — tay càng đông cứng"
    bgBase="#64707E"
    bgDark="#3A4452"
    bgLight="#8E9AA6"
    revealAt={4}
  />
);

const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookY: -0.25 } },
      { at: 0.5, face: { ...FACES.deadpan, gloom: 0.65, sweat: 0.4 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(bookstoreLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{ from: [0.35, 1.65, 3.95], to: [0.15, 1.58, 3.45], lookFrom: [0, 1.28, -2.5], fov: 48, sway: 0.13 }}
    >
      <BookstoreSelfHelpAisleSet time={t} />
      <OrganicStickman3D pos={[0.12, 0, 0.55]} rotY={-0.12} face={face} pose={POSES.holdBoulder} time={t} headColor="#F0EAE0" blinkSeed={4} />
      {/* Towering stack of 6 "How-To" books held in hero's arms */}
      {[0, 1, 2, 3, 4, 5].map((b) => (
        <Box
          key={b}
          size={[0.34, 0.065, 0.26]}
          pos={[0.08 + ((b % 2) - 0.5) * 0.02, 0.86 + b * 0.068, 0.88]}
          rot={[0, (b - 2.5) * 0.06, 0]}
          color={[GOUACHE.slateBlue, GOUACHE.mutedOchre, GOUACHE.fadedBrick, GOUACHE.dustySage, GOUACHE.agedCream, "#6E5A74"][b]}
        />
      ))}
    </Stage>
  );
};

const S05: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <PiPEditorialFrame
      tag="Cái bẫy tâm lý"
      title="Ngụy trang mang tên Chuẩn Bị"
      sub="Chừng nào chưa đặt bút xuống giấy, ta vẫn được giữ ảo giác rằng tác phẩm của mình sẽ hoàn hảo."
      shrinkAt={Math.round(dur * 0.22)}
    >
      <Stage
        look={G(prepBenchLook)}
        quality={q}
        dur={dur}
        focus={3.1}
        cam={{ from: [0.55, 1.62, 2.55], to: [0.35, 1.55, 2.2], lookFrom: [0.15, 1.28, -1.1], fov: 47, sway: 0.1 }}
      >
        <ClockmakerPencilPrepBenchSet time={t} />
        <OrganicStickman3D
          pos={[-0.18, 0.11, -1.24]}
          rotY={0.14}
          face={{ ...FACES.deadpan, lookX: 0.3, lookY: 0.15 }}
          pose={addTalkGesture(POSES.sitStudyDesk, t, 0.75)}
          time={t}
          headColor="#ECE6DC"
          blinkSeed={5}
        />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Distance-locked gallery walk -> clean stop at u=0.56 facing masterpiece & 3/4 camera (ZERO walk-in-place!)
  const loc = walkAlongPath([2.15, 0, -0.65], [0.38, 0, -0.78], u, {
    walkEnd: 0.56,
    stopPose: POSES.slumpTired,
    faceTargetRotY: -0.42,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookY: -0.35 } },
      { at: 0.56, face: { ...FACES.sad, gloom: 0.7, lookY: -0.35 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(museumGalleryLook)}
      quality={q}
      dur={dur}
      focus={4.2}
      cam={{ from: [1.45, 1.68, 3.65], to: [1.05, 1.62, 3.15], lookFrom: [-0.15, 1.75, -2.8], fov: 49, sway: 0.12 }}
    >
      <MuseumMasterpieceGallerySet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={face} pose={loc.pose} time={t} headColor="#F2ECE2" blinkSeed={6} />
    </Stage>
  );
};

// ============================== ACT II ==============================
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.warmSmile, lookX: -0.55, shine: 0.6 } },
      { at: 0.46, face: { ...FACES.shocked, lookX: 0.55 }, snap: 0.06 },
      { at: 0.68, face: { ...FACES.gloom, lookX: 0.45 }, snap: 0.08 },
    ],
    u,
  );
  const pose = addHeadPop(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.48, pose: POSES.shrug, snap: 0.09 },
      ],
      u,
    ),
    beatPop(u, 0.48),
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(palaceSplitLook)}
        quality={q}
        dur={dur}
        focus={4.5}
        cam={{ from: [0, 1.72, 4.45], to: [0, 1.62, 3.95], lookFrom: [0, 1.32, -1.5], fov: 50, sway: 0.1 }}
      >
        <SplitBrainPalaceVsClayHutSet time={t} />
        <OrganicStickman3D pos={[0, 0, -0.35]} rotY={0} face={face} pose={pose} time={t} headColor="#F0EAE0" blinkSeed={7} />
      </Stage>
      <Letterbox amount={0.14} topText="Khoảng cách giữa thẩm mỹ trong đầu và đôi tay ngày đầu tiên" />
    </AbsoluteFill>
  );
};

const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.awkwardSweat, lookX: -0.5 } },
      { at: 0.5, face: { ...FACES.awkwardSweat, lookX: 0.5, gloom: 0.7 }, snap: 0.07 },
    ],
    u,
  );
  return (
    <Stage
      look={G(glassArmorLook)}
      quality={q}
      dur={dur}
      focus={4.1}
      cam={{ from: [0.45, 1.68, 3.65], to: [0.15, 1.58, 3.15], lookFrom: [0, 1.28, -0.6], fov: 48, sway: 0.12 }}
    >
      <GlassArmorVaultSet time={t} />
      <OrganicStickman3D pos={[0, 0.25, -0.6]} rotY={0} face={face} pose={POSES.handsCheeks} time={t} headColor="#ECE6DC" blinkSeed={8} />
    </Stage>
  );
};

const S09: ShotFC = () => (
  <MinimalSilhouetteCard
    variant="vertical-right"
    silhouette="fedora"
    title="ÁO GIÁP"
    whisper="Cầu toàn không phải khao khát xuất sắc — mà là nỗi sợ bị nhìn thấy lúc vụng về"
    bgBase="#56626A"
    bgDark="#323C44"
    bgLight="#829098"
    revealAt={4}
  />
);

const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.5 } },
      { at: 0.52, face: { ...FACES.deadpan, gloom: 0.75, lookY: 0.25 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(potteryStudioLook)}
      quality={q}
      dur={dur}
      focus={4.6}
      cam={{ from: [1.55, 2.58, 3.85], to: [1.25, 2.42, 3.35], lookFrom: [-0.25, 1.15, -1.6], fov: 48, sway: 0.11 }}
    >
      <PotteryClassExperimentSet time={t} />
      <OrganicStickman3D pos={[2.05, 0.11, -1.38]} rotY={-0.18} face={face} pose={POSES.sitSlumpHandsDown} time={t} headColor="#F0EAE0" blinkSeed={10} />
    </Stage>
  );
};

const S11: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(dominoAlleyLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [-1.35, 1.15, 3.25], to: [-1.05, 1.08, 2.75], lookFrom: [-0.05, 1.42, -3.2], fov: 54, sway: 0.12 }}
    >
      <DominoFirstTileAlleySet time={t} />
      <OrganicStickman3D
        pos={[-0.78, 0, -0.18]}
        rotY={-0.12}
        face={{ ...FACES.anxious, lookX: 0.42, lookY: -0.35 }}
        pose={addTalkGesture(POSES.hesitateHand, t, 0.4)}
        time={t}
        headColor="#F0EAE0"
        blinkSeed={11}
      />
    </Stage>
  );
};

const S12: ShotFC = () => (
  <MinimalSilhouetteCard
    variant="crimson-stamps"
    silhouette="bench"
    title="LÀM DỞ"
    stamps={["NHÁP", "THÔ"]}
    whisper="Không ai viết được chương mười khi cứ xóa mãi câu đầu tiên"
    bgBase="#9E3C30"
    bgDark="#682018"
    bgLight="#BC5648"
    revealAt={4}
  />
);

// ============================== ACT III ==============================
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const scribbleU = interpolate(u, [0.2, 0.78], [0.1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.deadpan, browAngle: 0.15 } },
      { at: 0.52, face: { ...FACES.gentleClosed, mouthSmile: 0.42 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyCafeLook)}
        quality={q}
        dur={dur}
        focus={3.5}
        cam={{ from: [0.95, 1.75, 2.85], to: [0.72, 1.65, 2.42], lookFrom: [-0.15, 1.15, -1.25], fov: 48, sway: 0.12 }}
      >
        <RainyWindowSketchbookCafeSet time={t} scribbleU={scribbleU} />
        <OrganicStickman3D
          pos={[-0.66, 0.11, -0.95]}
          rotY={0.55}
          face={face}
          pose={addTalkGesture(POSES.sitStudyDesk, t * 1.4, 0.9)}
          time={t}
          headColor="#F2ECE2"
          blinkSeed={13}
        />
      </Stage>
      <RainOverlay count={32} opacity={0.14} />
    </AbsoluteFill>
  );
};

const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: 0.35 } },
      { at: 0.5, face: { ...FACES.warmSmile, mouthSmile: 0.55 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(timerDeskLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{ from: [0.55, 1.58, 2.35], to: [0.32, 1.50, 1.98], lookFrom: [0.05, 1.12, -0.85], fov: 46, sway: 0.11 }}
    >
      <KitchenTimerFiveMinDeskSet time={t} tickU={u} />
      <OrganicStickman3D
        pos={[-0.22, 0.11, -1.24]}
        rotY={0.15}
        face={face}
        pose={addTalkGesture(POSES.sitStudyDesk, t, 0.85)}
        time={t}
        headColor="#F0EAE0"
        blinkSeed={14}
      />
    </Stage>
  );
};

const S15: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  const strike = Math.floor(t * 2.1) % 2 === 0;
  return (
    <PiPEditorialFrame
      vertical
      title="Đá thô → Hình hài"
      sub="Bạn luôn có thể gọt một khối đá thô — nhưng không thể sửa khoảng không trống rỗng"
      shrinkAt={Math.round(dur * 0.22)}
    >
      <Stage
        look={G(sculptorLoftLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{ from: [-0.85, 1.65, 3.45], to: [-0.55, 1.58, 2.98], lookFrom: [0.1, 1.25, -1.6], fov: 48, sway: 0.11 }}
      >
        <SculptorRoughBlockStudioSet time={t} />
        <OrganicStickman3D
          pos={[-0.65, 0, -1.05]}
          rotY={0.85}
          face={{ ...FACES.calm, browAngle: 0.15 }}
          pose={strike ? POSES.hammerRepairUp : POSES.hammerRepairDown}
          time={t}
          headColor="#F0EAE0"
          blinkSeed={15}
        />
      </Stage>
    </PiPEditorialFrame>
  );
};

const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Distance-locked walk toward open subway train doors -> clean stop at u=0.80
  const loc = walkAlongPath([-1.95, 0, 0.45], [0.22, 0, -0.75], u, {
    walkEnd: 0.80,
    stopPose: POSES.idle,
    faceTargetRotY: 0.35,
  });
  return (
    <Stage
      look={G(subwayPlatformLook)}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{ from: [1.55, 1.68, 3.65], to: [1.25, 1.62, 3.15], lookFrom: [0.1, 1.32, -1.6], fov: 49, sway: 0.12 }}
    >
      <SubwayPlatformSteppingTrainSet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={FACES.calm} pose={loc.pose} time={t} headColor="#F4EFE6" blinkSeed={16} />
    </Stage>
  );
};

const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Distance-locked walk across 9 slate stepping stones (y=0.16 top surface, 3/4 toward camera!)
  const loc = walkAlongPath([-2.05, 0.16, -1.55], [1.45, 0.16, 0.55], u, { phaseOffset: 0.15 });
  return (
    <AbsoluteFill>
      <Stage
        look={G(steppingStonesLook)}
        quality={q}
        dur={dur}
        focus={3.8}
        cam={{ from: [0.95, 1.92, 3.95], to: [1.35, 1.78, 3.45], lookFrom: [-0.25, 0.95, -0.55], fov: 48, sway: 0.11 }}
      >
        <SteppingStonesMistyRiverSet time={t} heroPos={loc.pos} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          face={{ ...FACES.calm, lookY: 0.18 }}
          pose={loc.pose}
          time={t}
          headColor="#F2ECE2"
          blinkSeed={17}
        />
      </Stage>
      <Letterbox amount={0.14} topText="Bước lên hòn đá thứ nhất — hòn đá thứ hai mới hiện ra" />
    </AbsoluteFill>
  );
};

const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const developU = interpolate(u, [0.12, 0.85], [0.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Stage
      look={G(darkroomLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{ from: [0.58, 1.68, 2.25], to: [0.35, 1.58, 1.88], lookFrom: [0.05, 1.12, -0.68], fov: 46, sway: 0.1 }}
    >
      <DarkroomPhotoDevelopingSet time={t} developU={developU} />
      <OrganicStickman3D
        pos={[-0.25, 0, -1.23]}
        rotY={0.18}
        face={{ ...FACES.calm, lookY: 0.3, mouthSmile: 0.28 }}
        pose={POSES.leanRailing}
        time={t}
        headColor="#ECE6DC"
        blinkSeed={18}
      />
    </Stage>
  );
};

// ============================== ACT IV ==============================
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const strokeU = interpolate(u, [0.38, 0.78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.gentleClosed, browAngle: -0.2 } },
      { at: 0.42, face: { ...FACES.calm, shine: 0.75, mouthSmile: 0.38 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(macroStrokeLook)}
      quality={q}
      dur={dur}
      focus={1.45}
      cam={{ from: [0.06, 1.38, 1.52], to: [0, 1.37, 1.34], lookFrom: [0, 1.32, 0], fov: 44, sway: 0.09 }}
    >
      <MacroFirstStrokeAtelierSet time={t} strokeU={strokeU} />
      <OrganicStickman3D pos={[0, 0, 0]} rotY={0} face={face} pose={POSES.paintStroke} time={t} headColor="#F4EFE6" blinkSeed={19} />
    </Stage>
  );
};

const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, mouthSmile: 0.35 } },
      { at: 0.48, face: { ...FACES.warmSmile, shine: 0.65, blush: 0.25 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(atelierLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{ from: [-0.85, 1.72, 3.65], to: [-0.55, 1.62, 3.15], lookFrom: [0.42, 1.25, -0.6], fov: 47, sway: 0.11 }}
    >
      <ArtAcademyStudioClassSet time={t} messyCanvas />
      <OrganicStickman3D
        pos={[0.18, 0, 0.72]}
        rotY={0.26}
        face={face}
        pose={addTalkGesture(POSES.paintStroke, t * 1.3, 0.9)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={20}
      />
    </Stage>
  );
};

const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Distance-locked twilight river bridge stroll straight toward camera
  const loc = walkAlongPath([-0.55, 0, -5.6], [-0.32, 0, -0.4], u, { phaseOffset: 0.22 });
  return (
    <Stage
      look={G(bridgeTwilightLook)}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{ from: [0.85, 1.58, 3.35], to: [0.65, 1.52, 2.85], lookFrom: [-0.35, 1.28, -3.5], fov: 48, sway: 0.13 }}
    >
      <TwilightRiverBridgePromenadeSet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={FACES.warmSmile} pose={loc.pose} time={t} headColor="#F4EFE6" blinkSeed={21} />
    </Stage>
  );
};

const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.4 } },
      { at: 0.45, face: { ...FACES.warmSmile, shine: 0.7, lookX: 0.45 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(sketchesWallLook)}
        quality={q}
        dur={dur}
        focus={4.1}
        cam={{ from: [0.05, 1.72, 3.65], to: [0.45, 1.78, 4.25], lookFrom: [0.35, 1.85, -2.6], fov: 49, sway: 0.1 }}
      >
        <HundredSketchesWallRevealSet time={t} />
        <OrganicStickman3D pos={[1.25, 0, -1.55]} rotY={0.32} face={face} pose={POSES.standElbowsOut} time={t} headColor="#F2ECE2" blinkSeed={22} />
      </Stage>
      <WhiteFlash at={Math.round(dur * 0.42)} dur={10} peak={0.38} color="#FFF0D2" />
      <GhostWatermarkTitle small="99 bản nháp ngây ngô" main="#001 → #100" x={66} y={76} revealAt={Math.round(dur * 0.35)} />
    </AbsoluteFill>
  );
};

const S23: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(dawnBalconyCraneLook)}
        quality={q}
        dur={dur}
        focus={7}
        cam={{
          from: [0.55, 1.55, 1.75],
          to: [0.85, 2.85, 4.15],
          lookFrom: [0.1, 1.18, -2.2],
          lookTo: [0.05, 1.35, -7.5],
          fov: 48,
          fovTo: 53,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <DawnBalconyOpenNotebookCraneSet time={t} />
        <OrganicStickman3D
          pos={[0.42, 0.11, -1.18]}
          rotY={0.62}
          face={FACES.warmSmile}
          pose={addTalkGesture(POSES.sitStudyDesk, t, 0.7)}
          time={t}
          headColor="#F4EFE6"
          blinkSeed={23}
        />
      </Stage>
      <SplitEditorialCard
        side="left"
        tag="Buổi sáng của trang đầu tiên"
        title="BẮT ĐẦU DỞ CÒN HƠN ĐỨNG YÊN"
        sub="Hoàn hảo chưa bao giờ là điều kiện để bắt đầu — nó chỉ đến sau khi bạn đã dám viết dòng đầu tiên."
        revealAt={Math.round(dur * 0.46)}
        widthPct={45}
      />
    </AbsoluteFill>
  );
};

const S24: ShotFC = ({ dur }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ease = 1 - Math.pow(1 - p, 3);
  const serif = "'Times New Roman','Noto Serif',Georgia,'Songti SC',serif";
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.16} flashColor="rgba(232,224,208,0.8)">
      <AbsoluteFill>
        <WatercolorPaper base="#525A62" dark="#303840" light="#747E88" seed={261} />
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
          <div style={{ fontFamily: serif, fontSize: 19, color: "rgba(236,230,218,0.82)", letterSpacing: 3, marginBottom: 14 }}>
            Đừng đợi sẵn sàng mới bắt đầu — chính việc bắt đầu mới khiến bạn sẵn sàng
          </div>
          <div style={{ fontFamily: serif, fontSize: 48, fontWeight: 900, color: "#EEE8DC", letterSpacing: 3, lineHeight: 1.2 }}>
            CỨ VIẾT BẢN NHÁP ĐẦU TIÊN ĐI
          </div>
        </div>
      </AbsoluteFill>
    </ZoomCutTransition>
  );
};

const SHOTS: ShotFC[] = [
  S01, S02, S03, S04, S05, S06,
  S07, S08, S09, S10, S11, S12,
  S13, S14, S15, S16, S17, S18,
  S19, S20, S21, S22, S23, S24,
];

const STILL_U = [
  0.58, 0.55, 0.70, 0.55, 0.72, 0.62,
  0.55, 0.55, 0.70, 0.56, 0.55, 0.68,
  0.60, 0.56, 0.72, 0.55, 0.55, 0.65,
  0.60, 0.58, 0.56, 0.62, 0.76, 0.62,
];

const ShotWithSub: React.FC<{ idx: number; q: RenderQuality; dur: number; captions: boolean }> = ({ idx, q, dur, captions }) => {
  const Comp = SHOTS[idx];
  const { fps } = useVideoConfig();
  const { u } = useShot(dur);
  const sub = getShotSub(idx, u);
  const hasLetterbox = idx === 6 || idx === 16;
  return (
    <AbsoluteFill>
      <OnTwos step={fps > 15 ? 2 : 1}>
        <Comp q={q} dur={dur} />
      </OnTwos>
      {captions && sub ? <LingSubtitle text={sub} bottom={hasLetterbox ? 12 : 28} /> : null}
    </AbsoluteFill>
  );
};

export const Episode26: React.FC<Episode26Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans26(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep26/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence26: React.FC<Episode26Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans26(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.55))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
