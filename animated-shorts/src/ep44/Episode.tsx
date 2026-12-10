// EP44 — "Nỗi đau của ‘những mối quan hệ không có lễ tang’: Không cãi vã, không lời chia tay,
// chỉ là hai người từng biết mọi chuyện nhỏ nhất của nhau bỗng trở thành hai cái tên nằm im dưới đáy danh bạ."
// (Ambiguous Loss · Pauline Boss — Engine v3.0 Auteur Flagship)
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LAYER_FX, Stage, type Look, type RenderQuality, type V3 } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import {
  CARRY_UPPER,
  POSES,
  addHeadPop,
  addTalkGesture,
  applyUpperBodyCarry,
  choreographPath,
  samplePoseTimeline,
  walkAlongPath,
} from "../engine/ling/poseRig";
import { CarriedProp, DrinkMugProp, SpeechRibbon3D } from "../engine/ling/decor3d";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { withGloom } from "../engine/ling/moods";
import {
  flashbackTwilightCabinLook,
  midnightContactRoomLook,
  sunlitBookshopAisleLook,
  sunsetTransferPlatformLook,
  surrealSunkenDraftsSeaLook,
  ElevatedSunsetTransferPlatformSet,
  FlashbackTwilightMetroCabinSharedEarbudsSet,
  MidnightBedroomBottomContactScrollSet,
  QuietBookshopSunlitEmptySideTurnSet,
  SurrealMirrorSeaSunkenDraftsArchiveSet,
} from "./setsAct1";
import {
  afternoonOfficeForcedFineLook,
  autumnGinkgoAvenueLook,
  cornerRainCafeEmptyChairLook,
  surrealClockworkSeasonsLook,
  AfternoonOfficePantryForcedFineMaskSet,
  AutumnGinkgoAvenueDriftingApartWalkSet,
  CornerCafeWindowEmptyOppositeChairSet,
  SurrealStoppedCalendarClockworkHallSet,
} from "./setsAct2";
import {
  amberDeskFarewellLetterLook,
  eveningClosetKeepsakeLook,
  quietLibraryRestingShelfLook,
  surrealChiaroscuroSeasonLook,
  surrealStarlitViaductLook,
  surrealTwilightPierLanternLook,
  AmberDeskWritingFarewellLetterSet,
  EveningClosetKeepsakeBoxUnpackingSet,
  QuietStudyShelfPlacingMemoryBoxToRestSet,
  SurrealChiaroscuroUmbrellaShadowSeasonSet,
  SurrealStarlitCloudViaductParallelTrainsSet,
  SurrealTwilightPierPaperLanternReleaseSet,
} from "./setsAct3";
import {
  dawnBalconyClosureLook,
  goldenRiverFootbridgeLook,
  grandCraneStationFinaleLook,
  macroGoldenPlatformLook,
  morningSunlitCabinRideLook,
  morningTeaStallPeaceLook,
  DawnBalconyPhoneClosureCalmBreathSet,
  GoldenRiverbankFootbridgeGinkgoBreezeSet,
  GrandCraneSunsetStationForwardDepartureFinaleSet,
  MacroGoldenPlatformGratitudePortraitSet,
  MorningSunlitMetroCabinPeacefulRideSet,
  MorningSunlitTeaStallSingleCupPeaceSet,
} from "./setsAct4";
import { shotSpans44 } from "./spans";

export interface Episode44Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const HERO_HEAD = "#EBE4D7";
const FRIEND_HEAD = "#E8DFD2";
const COLLEAGUE_HEAD = "#E3DBD0";
const SCARF_TERRACOTTA = "#B86B52";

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

/** Signature warm terracotta neck scarf locked 100% to character root & neck height */
const TerracottaNeckScarf: React.FC<{ state: { pos: V3; rotY: number; pose?: { rootY?: number } } }> = ({ state }) => (
  <CarriedProp state={state} localPos={[0, 0.945, 0.01]}>
    <Cyl r={0.105} h={0.075} pos={[0, 0, 0]} color={SCARF_TERRACOTTA} />
    <Box size={[0.062, 0.21, 0.032]} pos={[0.055, -0.11, 0.085]} rot={[0.08, 0, -0.10]} color={SCARF_TERRACOTTA} />
  </CarriedProp>
);

/** Reusable leather commuter messenger bag locked cleanly to CARRY_UPPER.rightHandSuitcase.anchor */
const MessengerBagMesh: React.FC<{ color?: string }> = ({ color = "#6C4F3A" }) => (
  <group>
    <Box size={[0.12, 0.28, 0.38]} pos={[0, 0.04, 0]} color={color} />
    <Box size={[0.13, 0.14, 0.39]} pos={[0, 0.12, 0]} color="#5A402E" />
    <Cyl r={0.011} h={0.12} pos={[0, 0.21, 0]} rot={[Math.PI / 2, 0, 0]} color="#3E2C20" />
  </group>
);

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Chiều muộn nơi sân ga trung chuyển lộng gió, hai chuyến tàu điện lướt ngược chiều nhau trong ánh hoàng hôn hổ phách;" },
    { at: 0.46, text: "qua ô kính thoáng qua bóng lưng quen quàng khăn màu đất nung khiến tim bạn khựng lại." },
  ],
  [
    { at: 0, text: "Một giờ mười lăm phút sáng trong căn phòng tắt đèn, ngón tay bạn cuộn mãi xuống tận đáy danh bạ," },
    { at: 0.48, text: "dừng thật lâu trên một cái tên từng gọi mỗi ngày nhưng không còn đủ lý do để bấm máy." },
  ],
  [
    { at: 0, text: "Nhà tâm lý học Pauline Boss gọi đó là nỗi mất mát mơ hồ: người ấy vẫn sống dưới cùng một bầu trời thành phố," },
    { at: 0.48, text: "nhưng sợi dây đi vào đời sống của nhau đã đứt tự lúc nào không một lời từ biệt." },
  ],
  [
    { at: 0, text: "Đã từng có một mùa chiều tà trên chính tuyến tàu này, hai người ngồi sát vai chia nhau một cặp tai nghe dây trắng," },
    { at: 0.50, text: "chuyện vụn vặt đến mấy cũng kể nhau nghe từ trạm đầu tới trạm cuối." },
  ],
  [
    { at: 0, text: "Thế nên chiều nay giữa hiệu sách cũ ngập bụi nắng, bắt gặp một dòng chữ buồn cười, bạn vẫn theo phản xạ ôm sách quay sang định rủ rỉ khoe," },
    { at: 0.48, text: "rồi nụ cười chợt tắt trước khoảng lối đi trống không." },
  ],
  [
    { at: 0, text: "Sâu dưới mặt nước tâm tưởng phẳng lặng là cả một bến cảng của những dòng tin nhắn soạn xong rồi xóa:" },
    { at: 0.50, text: "mỗi câu hỏi thăm ngập ngừng hóa thành một chiếc thuyền giấy nằm im không bến đỗ." },
  ],
  [
    { at: 0, text: "Ngồi bên khung kính quán cà phê góc phố mưa bay, tay bạn vẫn vô thức đẩy lọ đường về phía chiếc ghế gỗ bỏ trống đối diện," },
    { at: 0.50, text: "bởi trí nhớ cơ thể luôn chậm chân hơn sự phai nhạt của lòng người." },
  ],
  [
    { at: 0, text: "Không hề có tiếng đóng sầm cửa hay một lời nặng nhẹ; tất cả chỉ khép lại sau buổi chiều thu ngân hạnh rụng vàng," },
    { at: 0.48, text: "với câu hẹn hôm nào rảnh ngồi nhé mà chẳng ai biết đó là lần gặp cuối." },
  ],
  [
    { at: 0, text: "Xã hội học về tang chế gọi đây là nỗi đau không có lễ tang: vì không có biến cố chính danh, ta không được phép gục khóc," },
    { at: 0.50, text: "đành ôm một vết xước lơ lửng không biết đặt xuống chỗ nào." },
  ],
  [
    { at: 0, text: "Trong đại sảnh ký ức nơi những bánh răng đồng hồ vẫn quay đều nhịp tuổi tác," },
    { at: 0.48, text: "chỉ riêng mùa năm ấy giữa hai người là đứng khựng lại bên cây cầu gãy nhịp lơ lửng giữa hư không." },
  ],
  [
    { at: 0, text: "Giữa văn phòng buổi chiều bộn bề, bạn vẫn bưng cốc cà phê mỉm cười bảo mình ổn khi đồng nghiệp hỏi thăm," },
    { at: 0.50, text: "bởi người trưởng thành nào đâu thể xin nghỉ phép chỉ vì một tình bạn vừa lặng lẽ tắt." },
  ],
  [
    { at: 0, text: "Khi cuộc đời không trao cho cuộc chia xa một nghi thức khép màn, cách dịu dàng nhất để tự cứu mình" },
    { at: 0.48, text: "là tự tay cử hành một lễ tiễn đưa thầm lặng, trả người về đúng ngăn đẹp nhất của quá khứ." },
  ],
  [
    { at: 0, text: "Ngước nhìn hai chuyến tàu sáng đèn trôi ngược hướng giữa biển mây đêm đầy sao," },
    { at: 0.50, text: "ta dần hiểu có những người không phản bội ta, chỉ là lộ trình trưởng thành đã rẽ họ sang một đường ray khác." },
  ],
  [
    { at: 0, text: "Chiều cuối tuần mở ngăn tủ gỗ bế chiếc hộp giấy cũ ra tấm thảm ấm," },
    { at: 0.48, text: "bạn chạm nhẹ vào xấp cuống vé tàu phai mực và chiếc khăn choàng đất nung từng mượn nhau qua một mùa gió lạnh." },
  ],
  [
    { at: 0, text: "Nhìn hai chiếc bóng từng nép chung dưới mái hiên giông bão in trên vách tường vôi nắng quái," },
    { at: 0.50, text: "bạn thôi chất vấn vì sao họ rời đi, để biết ơn vì năm tháng chênh vênh nhất đã không phải đứng một mình." },
  ],
  [
    { at: 0, text: "Dưới ánh đèn bàn chụp xanh trầm tĩnh, bạn viết chậm lên trang giấy kem những lời chưa kịp nói —" },
    { at: 0.50, text: "không phải để gửi đi đòi một hồi âm, mà để gấp thành chiếc thuyền nhỏ gói trọn lòng biết ơn." },
  ],
  [
    { at: 0, text: "Buộc gọn sợi dây gai quanh chiếc hộp kỷ vật rồi đặt ngay ngắn lên ngăn kệ gỗ ấm áp," },
    { at: 0.50, text: "bạn không còn giận dỗi xóa sạch dấu vết, cũng chẳng còn thấp thỏm đợi tiếng chuông lúc nửa đêm." },
  ],
  [
    { at: 0, text: "Bước ra đầu cầu tàu gỗ giữa hồ gương chập tối, bạn khẽ nâng chiếc đèn thuyền giấy đặt xuống mặt nước lặng," },
    { at: 0.50, text: "nhìn đốm sáng vàng ấm trôi xa cùng muôn tàn lửa nhẹ bay lên trời đêm." },
  ],
  [
    { at: 0, text: "Sáng sớm ngoài ban công ngập gió bình minh, bạn mở lại cái tên dưới đáy danh bạ lần cuối, khẽ mỉm cười tắt màn hình:" },
    { at: 0.52, text: "không cần bấm xóa, chỉ là lồng ngực đã thôi nhói lên khi nhìn thấy." },
  ],
  [
    { at: 0, text: "Ghé quầy trà nhỏ đầu phố trong nắng mai trong vắt, bạn thong thả bê khay gỗ với đúng một tách trà nóng cho riêng mình," },
    { at: 0.50, text: "thấy chỗ ngồi một người giờ đây thanh thản chứ không còn khuyết thiếu." },
  ],
  [
    { at: 0, text: "Ngồi trên toa tàu ban mai lướt qua những vòm cây xanh nắng, trang sách mở yên trên đầu gối," },
    { at: 0.50, text: "ánh mắt bạn đã có thể ngắm nhìn thành phố trôi qua mà không còn giật mình tìm một bóng hình cũ." },
  ],
  [
    { at: 0, text: "Dừng chân trên nhịp cầu gỗ bắc qua con kênh rợp lá ngân hạnh vàng trôi xuôi dòng nước biếc," },
    { at: 0.50, text: "bạn hiểu rằng một mối duyên đi trọn sứ mệnh của một mùa cũng đã là một mối duyên trọn vẹn." },
  ],
  [
    { at: 0, text: "Giữa làn bụi nắng vàng chiều dịu ngọt trên sân ga, đôi mắt ánh lên giọt long lanh nhẹ nhõm cùng nụ cười bình thản:" },
    { at: 0.52, text: "điều gì từng thật lòng, dẫu khép lại không tiếng động, vẫn mãi sưởi ấm đời ta." },
  ],
  [
    { at: 0, text: "Khi cánh cửa chuyến tàu phía trước mở rộng trong ráng chiều rực rỡ, bạn khoác túi bước lên hành trình mới của riêng mình —" },
    { at: 0.52, text: "chúc người ở đường ray bên kia một đời bình an, dù chẳng còn chung lối." },
  ],
];

const getShotSub = (idx: number, u: number) => {
  const list = SHOT_SUBS[idx] ?? [];
  let cur = "";
  for (const item of list) {
    if (u >= item.at) cur = item.text;
  }
  return cur;
};

type ShotFC = React.FC<{ q: RenderQuality; dur: number }>;

/** Shot 01 — [WAYPOINT #1 + choreographPath + CarriedProp] Sunset Elevated Transfer Platform: Opposite Passing Trains & Fleeting Silhouette */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.45, 0, 0.88], pose: POSES.idle },
      { at: 0.42, pos: [-0.24, 0, -0.34], rotY: -2.85, pose: POSES.idle },
      { at: 0.62, pos: [-0.20, 0, -0.40], rotY: 0.42, pose: POSES.standReachOutHesitant },
      { at: 1.0, pos: [-0.20, 0, -0.40], rotY: 0.48, pose: POSES.standReachOutHesitant },
    ],
    u,
    { upperBodyPose: u < 0.48 ? CARRY_UPPER.rightHandSuitcase.arms : undefined }
  );
  const heroPose =
    u >= 0.48
      ? {
          ...addHeadPop(loc.pose, beatPop(u, 0.46), -0.05),
          lElbow: [-0.16, 0.68, 0.02] as V3,
          lWrist: [-0.18, 0.48, 0.05] as V3,
        }
      : loc.pose;
  const bagCarryState =
    u < 0.48
      ? loc
      : {
          pos: loc.pos,
          rotY: loc.rotY,
          pose: { rootY: heroPose.rootY },
        };
  const bagAnchor: V3 = u < 0.48 ? CARRY_UPPER.rightHandSuitcase.anchor : [-0.19, 0.28, 0.05];
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.calm },
      { at: 0.45, face: FACES.startledRecognition, snap: 0.05 },
      { at: 0.72, face: FACES.holdingBackTears, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(sunsetTransferPlatformLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-2.15, 1.12, 3.55], look: [-0.45, 1.32, -1.55], fov: 52 },
          { at: 0.44, pos: [-0.52, 1.48, 2.38], look: [0.22, 1.42, -2.15], fov: 48 },
          { at: 1.0, pos: [0.46, 1.42, 1.76], look: [-0.16, 1.34, -1.45], fov: 44 },
        ],
        sway: 0.08,
      }}
    >
      <ElevatedSunsetTransferPlatformSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={heroPose}
        time={t}
        blinkSeed={4401}
      />
      <CarriedProp state={bagCarryState} localPos={bagAnchor}>
        <MessengerBagMesh />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 02 — [WAYPOINT #2 + choreographPath + CarriedProp] 01:15 AM Dark Bedroom: Scrolling to the Bottom of the Contact List */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.06, 0, -1.12], pose: POSES.idle },
      { at: 0.40, pos: [-0.22, 0, -0.44], rotY: 0.08, pose: POSES.idle },
      { at: 0.56, pos: [-0.22, 0.12, -0.46], rotY: 0.06, pose: POSES.sitHoldPhone },
      { at: 1.0, pos: [-0.22, 0.12, -0.46], rotY: 0.06, pose: POSES.sitHoldPhone },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.hollowExhausted },
      { at: 0.46, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.74, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(midnightContactRoomLook)}
      quality={q}
      dur={dur}
      focus={2.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.38, 1.54, 2.55], look: [-0.62, 1.24, -1.15], fov: 48 },
          { at: 0.48, pos: [0.38, 1.38, 1.98], look: [-0.22, 1.08, -0.58], fov: 45 },
          { at: 1.0, pos: [0.22, 1.26, 1.52], look: [-0.20, 1.02, -0.46], fov: 42 },
        ],
        sway: 0.07,
      }}
    >
      <MidnightBedroomBottomContactScrollSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={addHeadPop(loc.pose, beatPop(u, 0.46), 0.06)}
        time={t}
        blinkSeed={4402}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor} localRot={[-0.55, 0, 0]}>
        <Box size={[0.075, 0.135, 0.014]} pos={[0, 0, 0]} color="#2A3240" />
        <mesh position={[0, 0, -0.009]} rotation={[0, Math.PI, 0]} layers={LAYER_FX}>
          <planeGeometry args={[0.064, 0.116]} />
          <meshBasicMaterial color="#9EC4EC" transparent opacity={0.78} />
        </mesh>
        <pointLight position={[0, 0.05, -0.08]} color="#9EC4EC" intensity={0.28} distance={1.1} decay={2} />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Ambiguous Loss (Pauline Boss) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC MẤT MÁT & GẮN BÓ"
    title="MẤT MÁT MƠ HỒ KHÔNG LỜI TỪ BIỆT"
    term="Ambiguous Loss · Pauline Boss"
    definition="Nỗi hẫng hụt day dứt nhất của tuổi trưởng thành không nằm ở những cuộc chia ly có dấu chấm hết rõ ràng, mà ở khoảnh khắc một người vẫn hiện diện nguyên vẹn trong cùng thành phố nhưng phiên bản từng thuộc về đời ta đã lặng lẽ biến mất."
    motif="passing-twilight-trains"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 04 — Flashback Pierced-Window Twilight Metro Cabin: Sharing One Pair of Wired White Earbuds */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.empatheticListen },
      { at: 0.48, face: FACES.warmSmile, snap: 0.06 },
      { at: 0.76, face: FACES.happyArc, snap: 0.06 },
    ],
    u
  );
  const friendFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmConfession },
      { at: 0.50, face: FACES.happyArc, snap: 0.06 },
    ],
    u
  );
  const heroPose = addTalkGesture(POSES.sitHoldPhone, t, 0.34);
  const friendPose = addTalkGesture(POSES.sitBench, t + 0.8, 0.38);
  const friendState = { pos: [0.42, 0.12, -1.16] as V3, rotY: -0.22, pose: friendPose };

  return (
    <Stage
      look={G(flashbackTwilightCabinLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        from: [0.56, 1.38, 1.78],
        to: [0.18, 1.34, 1.52],
        lookFrom: [-0.04, 1.16, -1.18],
        lookTo: [-0.02, 1.18, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <FlashbackTwilightMetroCabinSharedEarbudsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.46, 0.12, -1.16]}
        rotY={0.22}
        headColor={HERO_HEAD}
        hair="parted"
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4404}
      />
      <OrganicStickman3D
        pos={friendState.pos}
        rotY={friendState.rotY}
        headColor={FRIEND_HEAD}
        hair="tuft"
        ponytail={true}
        face={friendFace}
        pose={friendPose}
        time={t}
        blinkSeed={4454}
      />
      <TerracottaNeckScarf state={friendState} />
      <SpeechRibbon3D from={[-0.24, 1.24, -1.04]} to={[0.20, 1.24, -1.04]} time={t} amp={0.042} />
    </Stage>
  );
};

/** Shot 05 — [WAYPOINT #3 + choreographPath + CarriedProp] Sunlit Old Bookstore: Reflexive Turn to Share a Joke With Empty Air */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.76, 0, -0.82], pose: POSES.idle },
      { at: 0.42, pos: [-0.14, 0, -0.38], rotY: 0.12, pose: POSES.idle },
      { at: 0.56, pos: [-0.12, 0, -0.36], rotY: 0.96, pose: POSES.idle },
      { at: 1.0, pos: [-0.12, 0, -0.36], rotY: 0.88, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.48, face: FACES.startledRecognition, snap: 0.05 },
      { at: 0.68, face: FACES.bitterSmile, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(sunlitBookshopAisleLook)}
      quality={q}
      dur={dur}
      focus={2.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.42, 1.50, 2.24], look: [-0.46, 1.26, -0.88], fov: 48 },
          { at: 0.46, pos: [-0.28, 1.44, 2.18], look: [0.18, 1.24, -0.45], fov: 46 },
          { at: 1.0, pos: [0.76, 1.42, 2.38], look: [0.26, 1.22, -0.42], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <QuietBookshopSunlitEmptySideTurnSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={addHeadPop(loc.pose, beatPop(u, 0.48), 0.04)}
        time={t}
        blinkSeed={4405}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor} localRot={[0.24, 0, 0.08]}>
        <Box size={[0.22, 0.28, 0.045]} pos={[0, 0, 0]} color="#52708C" />
        <Box size={[0.20, 0.26, 0.036]} pos={[0.01, 0, 0.004]} color="#F4EEE0" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 06 — [SURREAL MINDSCAPE #1 + WAYPOINT #4 + CarriedProp] Sunken Archive of Unsent Paper-Boat Drafts on Mirror Water */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.88, 0.065, 0.48], pose: POSES.idle },
      { at: 0.54, pos: [-0.25, 0.065, -0.24], rotY: 0.32, pose: POSES.idle },
      { at: 1.0, pos: [-0.25, 0.065, -0.24], rotY: 0.36, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.56, face: FACES.quietRegret, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealSunkenDraftsSeaLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.45, 1.62, 3.35], look: [-0.35, 1.18, -1.25], fov: 50 },
          { at: 0.52, pos: [0.28, 1.48, 2.75], look: [-0.08, 1.12, -1.65], fov: 48 },
          { at: 1.0, pos: [0.92, 1.92, 3.45], look: [0.05, 1.06, -2.15], fov: 50 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealMirrorSeaSunkenDraftsArchiveSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4406}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.26, 0.055, 0.11]} pos={[0, 0.01, 0]} color="#F6F0E4" />
        <Box size={[0.11, 0.10, 0.075]} pos={[0, 0.065, 0]} rot={[0, 0, 0.78]} color="#FCF8EE" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 07 — [STRICT v2.12 ANTI-CLIPPING] Corner Rain Cafe Table: Pushing the Sugar Jar Toward an Empty Opposite Chair */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.numbDisconnect },
      { at: 0.48, face: FACES.bitterSmile, snap: 0.06 },
    ],
    u
  );
  // STRICT v2.12 ANTI-CLIPPING: table centered at z=-0.92, depth=0.66 => back edge -1.25 => heroZ=-1.38 (13cm behind!)
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0.0, pose: POSES.sitTable },
          { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.10 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.28
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(cornerRainCafeEmptyChairLook)}
        quality={q}
        dur={dur}
        focus={2.9}
        cam={{
          from: [1.18, 1.52, 1.82],
          to: [0.82, 1.44, 1.56],
          lookFrom: [-0.08, 1.04, -0.96],
          lookTo: [-0.04, 1.02, -0.94],
          fov: 46,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <CornerCafeWindowEmptyOppositeChairSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0.10, -1.38]}
          rotY={0.05}
          headColor={HERO_HEAD}
          hair="parted"
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4407}
        />
      </Stage>
      <RainOverlay count={42} opacity={0.18} />
    </AbsoluteFill>
  );
};

/** Shot 08 — [WAYPOINT #5 + choreographPath + CarriedProp] Autumn Ginkgo Avenue: The Last Casual "Hôm nào rảnh ngồi nhé" */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.25, 0, -0.45], pose: POSES.idle },
      { at: 0.38, pos: [-0.42, 0, -0.42], rotY: 1.38, pose: POSES.wave },
      { at: 0.56, pos: [-0.44, 0, -0.40], rotY: 1.42, pose: POSES.idle },
      { at: 1.0, pos: [-1.42, 0, 0.52], pose: POSES.idle },
    ],
    u
  );
  const friendLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.45, 0, -0.92], pose: POSES.idle },
      { at: 0.38, pos: [0.38, 0, -0.82], rotY: -1.68, pose: POSES.wave },
      { at: 0.54, pos: [0.46, 0, -0.84], rotY: 1.15, pose: POSES.idle },
      { at: 1.0, pos: [2.45, 0, -1.58], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: u >= 0.54 ? CARRY_UPPER.rightHandSuitcase.arms : undefined }
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.44, face: FACES.forcedFine, snap: 0.06 },
      { at: 0.72, face: FACES.wistfulNostalgia, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(autumnGinkgoAvenueLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.85, 1.46, 2.65], look: [-0.42, 1.24, -0.68], fov: 48 },
          { at: 0.46, pos: [-0.08, 1.54, 2.88], look: [0.02, 1.24, -0.68], fov: 48 },
          { at: 1.0, pos: [0.35, 2.38, 4.45], look: [0.25, 1.22, -0.95], fov: 52 },
        ],
        sway: 0.08,
      }}
    >
      <AutumnGinkgoAvenueDriftingApartWalkSet time={t} u={u} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={heroFace}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={4408}
      />
      <OrganicStickman3D
        pos={friendLoc.pos}
        rotY={friendLoc.rotY}
        headColor={FRIEND_HEAD}
        hair="tuft"
        ponytail={true}
        face={FACES.warmSmile}
        pose={friendLoc.pose}
        time={t}
        blinkSeed={4458}
      />
      <TerracottaNeckScarf state={friendLoc} />
      {u >= 0.54 ? (
        <CarriedProp state={friendLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <Box size={[0.10, 0.30, 0.28]} pos={[0, 0.04, 0]} color="#DFD6C4" />
        </CarriedProp>
      ) : null}
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Disenfranchised & Unresolved Grief (Kenneth Doka) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC TANG CHẾ & XÃ HỘI"
    title="NỖI ĐAU KHÔNG CÓ NGHI THỨC KHÉP LẠI"
    term="Disenfranchised & Unresolved Grief · Kenneth Doka"
    definition="Khi một mối gắn bó sâu sắc tan đi mà không có cãi vã hay biến cố chính danh, xã hội không cấp cho ta một lễ tang để được phép đau buồn — khiến nỗi nhớ hóa thành chiếc tên chìm lặng dưới đáy danh bạ."
    motif="unburied-contact-ghost"
    layout="art-right"
    palette="slate"
  />
);

/** Shot 10 — [SURREAL MINDSCAPE #2 + WAYPOINT #6 + CarriedProp] Astronomical Clockwork Hall of Stopped Shared Seasons */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.18, 0.12, 0.36], pose: POSES.idle },
      { at: 0.50, pos: [-0.36, 0.24, -0.24], rotY: 0.78, pose: POSES.idle },
      { at: 1.0, pos: [-0.34, 0.24, -0.26], rotY: 0.84, pose: POSES.standReachOutHesitant },
    ],
    u,
    { upperBodyPose: u < 0.62 ? CARRY_UPPER.hugKeepsakeToChest.arms : undefined }
  );
  const heroPose =
    u >= 0.62
      ? {
          ...loc.pose,
          lElbow: CARRY_UPPER.hugKeepsakeToChest.arms.lElbow,
          lWrist: CARRY_UPPER.hugKeepsakeToChest.arms.lWrist,
        }
      : loc.pose;
  const watchState = { pos: loc.pos, rotY: loc.rotY, pose: { rootY: heroPose.rootY } };
  const watchAnchor: V3 = u < 0.62 ? CARRY_UPPER.hugKeepsakeToChest.anchor : [-0.06, 0.78, 0.20];
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.quietRegret },
      { at: 0.54, face: FACES.lonelyAche, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealClockworkSeasonsLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.56, 1.38, 3.25], look: [0.15, 1.65, -2.45], fov: 52 },
          { at: 0.52, pos: [-0.42, 1.56, 2.85], look: [0.35, 1.68, -2.65], fov: 50 },
          { at: 1.0, pos: [0.28, 1.72, 3.35], look: [0.42, 1.78, -2.85], fov: 52 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealStoppedCalendarClockworkHallSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        chestGap={true}
        face={face}
        pose={heroPose}
        time={t}
        blinkSeed={4410}
      />
      <CarriedProp state={watchState} localPos={watchAnchor}>
        <Cyl r={0.065} h={0.024} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#C89E5C" />
        <mesh position={[0, 0, 0.015]} layers={LAYER_FX}>
          <circleGeometry args={[0.052, 16]} />
          <meshBasicMaterial color="#FAF2E0" />
        </mesh>
      </CarriedProp>
    </Stage>
  );
};

/** Shot 11 — [WAYPOINT #7 + choreographPath + CarriedProp + STRICT ANTI-CLIPPING] Afternoon Office: Wearing the "I'm Fine" Mask */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const carryingMug = u < 0.54;
  // STRICT v2.12 ANTI-CLIPPING: desk centered at z=-1.04, d=0.66 => back edge -1.37 => hero walks along rear aisle z=-1.49 (12cm clear!)
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.85, 0, -1.49], pose: POSES.idle },
      { at: 0.46, pos: [0.18, 0, -1.49], rotY: -0.28, pose: POSES.idle },
      { at: 0.60, pos: [0.18, 0.10, -1.49], rotY: 0.04, pose: POSES.sitStudyDesk },
      { at: 1.0, pos: [0.18, 0.10, -1.49], rotY: 0.08, pose: POSES.sitSlumpHandsDown },
    ],
    u,
    { upperBodyPose: carryingMug ? CARRY_UPPER.rightHandMug.arms : undefined }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.calm },
      { at: 0.44, face: FACES.forcedFine, snap: 0.05 },
      { at: 0.72, face: FACES.hollowExhausted, snap: 0.06 },
    ],
    u
  );
  const coworkerPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitStudyDesk },
        { at: 0.36, pose: POSES.raiseGlass, snap: 0.10 },
        { at: 0.64, pose: POSES.sitStudyDesk, snap: 0.10 },
      ],
      u
    ),
    t,
    0.30
  );

  return (
    <Stage
      look={G(afternoonOfficeForcedFineLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.62, 1.54, 2.38], look: [-0.88, 1.22, -1.35], fov: 48 },
          { at: 0.50, pos: [-0.24, 1.48, 2.08], look: [-0.18, 1.18, -1.38], fov: 46 },
          { at: 1.0, pos: [0.64, 1.42, 1.76], look: [0.12, 1.12, -1.46], fov: 43 },
        ],
        sway: 0.07,
      }}
    >
      <AfternoonOfficePantryForcedFineMaskSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={addHeadPop(loc.pose, beatPop(u, 0.44), 0.04)}
        time={t}
        blinkSeed={4411}
      />
      {carryingMug ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor}>
          <DrinkMugProp pos={[0, -0.06, 0]} seed={4411} steam={true} time={t} />
        </CarriedProp>
      ) : null}
      <OrganicStickman3D
        pos={[-1.35, 0.10, -1.49]}
        rotY={0.26}
        headColor={COLLEAGUE_HEAD}
        hair="messy"
        hasGlasses={true}
        face={FACES.warmSmile}
        pose={coworkerPose}
        time={t}
        blinkSeed={4461}
      />
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Self-Authored Ritual of Closure */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRỊ LIỆU TỰ SỰ & CHỮA LÀNH"
    title="TỰ CỬ HÀNH MỘT LỜI TẠM BIỆT LẶNG LẼ"
    term="Self-Authored Ritual of Closure · Pauline Boss"
    definition="Khi năm tháng không kịp trao cho cuộc chia xa một cái ôm tạm biệt, sự trưởng thành dịu dàng nhất là tự mình thắp một lời tri ân cho mùa cũ, khép lại sự chờ đợi vô định và trả ký ức về một ngăn kệ bình yên."
    motif="paper-lantern-release"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — [SURREAL MINDSCAPE #3] Starlit Cloud Sea With Two Parallel Viaduct Trains Passing Without a Bridge */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.lonelyAche },
      { at: 0.46, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.76, face: FACES.wistfulNostalgia, snap: 0.06 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.leanRailing },
        { at: 0.56, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.26
  );

  return (
    <Stage
      look={G(surrealStarlitViaductLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.42, 1.72, 2.78],
        to: [-0.88, 1.96, 3.42],
        lookFrom: [-0.18, 1.48, -2.65],
        lookTo: [0.15, 1.56, -3.45],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealStarlitCloudViaductParallelTrainsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.62, 0.39, -0.86]}
        rotY={2.86}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4413}
      />
    </Stage>
  );
};

/** Shot 14 — [WAYPOINT #8 + choreographPath + CarriedProp] Opening the Closet Keepsake Box: Ticket Stubs & Borrowed Scarf */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const carryingBox = u < 0.56;
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.08, 0, -1.48], pose: POSES.idle },
      { at: 0.46, pos: [-0.28, 0, -0.68], rotY: 0.72, pose: POSES.idle },
      { at: 0.60, pos: [-0.26, 0, -0.68], rotY: 0.88, pose: POSES.kneelPackSuitcase },
      { at: 1.0, pos: [-0.26, 0, -0.68], rotY: 0.88, pose: POSES.kneelPackSuitcase },
    ],
    u,
    { upperBodyPose: carryingBox ? CARRY_UPPER.twoHandsBox.arms : undefined }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.quietRegret },
      { at: 0.52, face: FACES.wistfulNostalgia, snap: 0.06 },
      { at: 0.78, face: FACES.holdingBackTears, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(eveningClosetKeepsakeLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.52, 1.54, 2.55], look: [-0.82, 1.24, -1.45], fov: 48 },
          { at: 0.50, pos: [-0.36, 1.38, 2.12], look: [0.02, 0.96, -0.78], fov: 46 },
          { at: 1.0, pos: [0.42, 1.18, 1.66], look: [-0.04, 0.78, -0.72], fov: 43 },
        ],
        sway: 0.07,
      }}
    >
      <EveningClosetKeepsakeBoxUnpackingSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={carryingBox ? loc.pose : addTalkGesture(loc.pose, t, 0.25)}
        time={t}
        blinkSeed={4414}
      />
      {carryingBox ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
          <Box size={[0.38, 0.22, 0.28]} pos={[0, 0, 0]} color="#C6AC88" />
          <Box size={[0.40, 0.04, 0.30]} pos={[0, 0.10, 0]} color="#D4BC9A" />
        </CarriedProp>
      ) : null}
    </Stage>
  );
};

/** Shot 15 — [SURREAL MINDSCAPE #4] Chiaroscuro Sunlit Wall With Twin Storm-Shelter Silhouettes */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.96, 0, -0.52], [-0.14, 0, -0.62], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.idle,
    faceTargetRotY: 0.36,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.lonelyAche },
      { at: 0.46, face: FACES.wistfulNostalgia, snap: 0.06 },
      { at: 0.76, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealChiaroscuroSeasonLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.92, 1.46, 2.75],
        to: [-0.34, 1.42, 2.38],
        lookFrom: [0.06, 1.34, -1.85],
        lookTo: [0.16, 1.38, -1.95],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealChiaroscuroUmbrellaShadowSeasonSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.24)}
        time={t}
        blinkSeed={4415}
      />
    </Stage>
  );
};

/** Shot 16 — [WAYPOINT #9 + STRICT v2.12 ANTI-CLIPPING] Green Banker's Lamp Study Desk: Writing the Letter & Folding a Paper Boat */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // STRICT v2.12 ANTI-CLIPPING: desk centered at z=-0.98, d=0.66 => back edge -1.31 => heroZ=-1.44 (13cm clear!)
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitStudyDesk },
        { at: 0.44, pose: POSES.sitHandsCheeks, snap: 0.12 },
        { at: 0.68, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t,
    0.30
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.quietRegret },
      { at: 0.46, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.76, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(amberDeskFarewellLetterLook)}
      quality={q}
      dur={dur}
      focus={2.5}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.36, 1.56, 2.38], look: [-0.14, 1.14, -1.16], fov: 48 },
          { at: 0.48, pos: [-0.38, 1.44, 1.98], look: [-0.06, 1.12, -1.24], fov: 45 },
          { at: 1.0, pos: [0.36, 1.36, 1.66], look: [-0.04, 1.10, -1.28], fov: 42 },
        ],
        sway: 0.07,
      }}
    >
      <AmberDeskWritingFarewellLetterSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.04, 0.10, -1.44]}
        rotY={0.04}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4416}
      />
    </Stage>
  );
};

/** Shot 17 — [WAYPOINT #10 + choreographPath + CarriedProp] Tying the Keepsake Box With Twine & Giving Memory a Quiet Resting Shelf */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const carryingBox = u < 0.68;
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.05, 0, -0.35], pose: POSES.idle },
      { at: 0.56, pos: [0.16, 0, -1.66], rotY: 2.98, pose: POSES.idle },
      { at: 0.72, pos: [0.16, 0, -1.66], rotY: 2.95, pose: POSES.hesitateHand },
      { at: 1.0, pos: [0.14, 0, -1.58], rotY: 0.22, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: carryingBox ? CARRY_UPPER.twoHandsBox.arms : undefined }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.58, face: FACES.gentleClosed, snap: 0.06 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(quietLibraryRestingShelfLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.42, 1.50, 2.38], look: [-0.42, 1.22, -1.25], fov: 48 },
          { at: 0.54, pos: [-0.32, 1.46, 2.08], look: [0.16, 1.24, -1.92], fov: 46 },
          { at: 1.0, pos: [0.48, 1.42, 1.92], look: [0.16, 1.22, -1.85], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <QuietStudyShelfPlacingMemoryBoxToRestSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4417}
      />
      {carryingBox ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
          <Box size={[0.38, 0.22, 0.28]} pos={[0, 0, 0]} color="#C6AC88" />
          <Box size={[0.40, 0.04, 0.30]} pos={[0, 0.10, 0]} color="#D4BC9A" />
          <Box size={[0.39, 0.23, 0.016]} pos={[0, 0, 0]} color="#7E6248" />
          <Box size={[0.016, 0.23, 0.29]} pos={[0, 0, 0]} color="#7E6248" />
        </CarriedProp>
      ) : null}
    </Stage>
  );
};

/** Shot 18 — [SURREAL MINDSCAPE #5 + WAYPOINT #11 + CarriedProp] Twilight Wooden Pier: Releasing the Glowing Paper Boat-Lantern */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const holdingLantern = u < 0.54;
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.48, 0.25, 1.02], pose: POSES.idle },
      { at: 0.44, pos: [-0.22, 0.25, -0.62], rotY: 0.26, pose: POSES.idle },
      { at: 0.58, pos: [-0.22, 0.25, -0.64], rotY: 0.32, pose: POSES.squatDown },
      { at: 1.0, pos: [-0.22, 0.25, -0.64], rotY: 0.34, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: holdingLantern ? CARRY_UPPER.rightHandLantern.arms : undefined }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.tenderVulnerability },
      { at: 0.52, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealTwilightPierLanternLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.36, 1.56, 3.05], look: [-0.26, 1.18, -0.85], fov: 50 },
          { at: 0.50, pos: [0.46, 1.28, 2.15], look: [-0.08, 0.94, -1.15], fov: 46 },
          { at: 1.0, pos: [0.88, 1.78, 3.12], look: [0.06, 1.08, -1.85], fov: 49 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealTwilightPierPaperLanternReleaseSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4418}
      />
      {holdingLantern ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
          <Box size={[0.26, 0.06, 0.12]} pos={[0, 0, 0]} color="#F4ECE0" />
          <Box size={[0.14, 0.16, 0.14]} pos={[0, 0.10, 0]} color="#FFE6AE" />
          <mesh position={[0, 0.12, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.18, 12, 10]} />
            <meshBasicMaterial color="#FFD68A" transparent opacity={0.34} depthWrite={false} />
          </mesh>
          <pointLight position={[0, 0.12, 0]} color="#FFD284" intensity={1.6} distance={3.2} decay={1.8} />
        </CarriedProp>
      ) : null}
    </Stage>
  );
};

/** Shot 19 — [DAWN MINDSCAPE #6 + CarriedProp] Dawn Balcony Over Awakening Rooftops: Locking the Screen Without Pain */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const holdingPhone = u < 0.56;
  const loc = walkAlongPath([-0.82, 0, -0.36], [-0.18, 0, -0.96], u, {
    walkStart: 0.0,
    walkEnd: 0.42,
    stopPose: holdingPhone ? POSES.idle : POSES.leanRailing,
    faceTargetRotY: 0.24,
    upperBodyPose: holdingPhone ? CARRY_UPPER.rightHandMug.arms : undefined,
  });
  const settledPose = holdingPhone
    ? loc.pose
    : applyUpperBodyCarry(
        samplePoseTimeline(
          [
            { at: 0.56, pose: POSES.idle },
            { at: 0.68, pose: POSES.leanRailing, snap: 0.10 },
          ],
          u
        ),
        undefined
      );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.gentleClosed, snap: 0.06 },
      { at: 0.74, face: FACES.sereneAcceptance, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(dawnBalconyClosureLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        from: [0.96, 1.54, 1.98],
        to: [0.62, 1.48, 1.72],
        lookFrom: [-0.22, 1.18, -1.25],
        lookTo: [-0.12, 1.22, -1.45],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <DawnBalconyPhoneClosureCalmBreathSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={settledPose}
        time={t}
        blinkSeed={4419}
      />
      {holdingPhone ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor} localRot={[-0.45, 0, 0]}>
          <Box size={[0.075, 0.135, 0.014]} pos={[0, 0, 0]} color="#2F3846" />
        </CarriedProp>
      ) : null}
    </Stage>
  );
};

/** Shot 20 — [WAYPOINT #12 + choreographPath + CarriedProp] Morning Sunlit Tea Stall: Carrying a Wooden Tray With One Cup in Peace */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const carryingTray = u < 0.56;
  // Patio chair at [-0.18, 0, -0.78], round bistro table (r=0.34) at [0.58, 0, -0.78] => 76cm horizontal offset, ZERO clipping!
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.42, 0, -0.82], pose: POSES.idle },
      { at: 0.48, pos: [-0.18, 0, -0.78], rotY: 0.42, pose: POSES.idle },
      { at: 0.62, pos: [-0.18, 0.10, -0.78], rotY: 0.46, pose: POSES.sitBench },
      { at: 1.0, pos: [-0.18, 0.10, -0.78], rotY: 0.44, pose: POSES.sitBench },
    ],
    u,
    { upperBodyPose: carryingTray ? CARRY_UPPER.twoHandsTray.arms : undefined }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.calm },
      { at: 0.54, face: FACES.warmSmile, snap: 0.06 },
    ],
    u
  );

  return (
    <Stage
      look={G(morningTeaStallPeaceLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.38, 1.52, 2.78], look: [-1.15, 1.24, -1.35], fov: 48 },
          { at: 0.52, pos: [-0.22, 1.46, 2.38], look: [-0.08, 1.14, -0.95], fov: 46 },
          { at: 1.0, pos: [0.26, 1.40, 2.12], look: [0.12, 1.08, -0.82], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <MorningSunlitTeaStallSingleCupPeaceSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={carryingTray ? loc.pose : addTalkGesture(loc.pose, t, 0.26)}
        time={t}
        blinkSeed={4420}
      />
      {carryingTray ? (
        <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
          <Box size={[0.32, 0.025, 0.22]} pos={[0, 0, 0]} color="#8C6A4E" />
          <DrinkMugProp pos={[0, 0.015, 0]} seed={4420} steam={true} time={t} />
        </CarriedProp>
      ) : (
        <group position={[0.48, 0.765, -0.78]}>
          <Box size={[0.30, 0.022, 0.20]} pos={[0, 0, 0]} color="#8C6A4E" />
          <DrinkMugProp pos={[0, 0.012, 0]} seed={4420} steam={true} time={t} />
        </group>
      )}
    </Stage>
  );
};

/** Shot 21 — Morning Sunlit Pierced-Window Metro Cabin: Reading Calmly Without Searching Every Passing Window */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.calm },
      { at: 0.50, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitHoldPhone, t, 0.22);
  const seatState = { pos: [-0.36, 0.12, -1.16] as V3, rotY: 0.14, pose };

  return (
    <Stage
      look={G(morningSunlitCabinRideLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        from: [0.46, 1.38, 1.76],
        to: [0.14, 1.34, 1.54],
        lookFrom: [-0.24, 1.14, -1.16],
        lookTo: [-0.30, 1.16, -1.18],
        fov: 45,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MorningSunlitMetroCabinPeacefulRideSet time={t} u={u} />
      <OrganicStickman3D
        pos={seatState.pos}
        rotY={seatState.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4421}
      />
      <CarriedProp state={seatState} localPos={[0, 0.80, 0.30]} localRot={[-0.35, 0, 0]}>
        <Box size={[0.24, 0.18, 0.03]} pos={[0, 0, 0]} color="#FAF4E6" />
        <Box size={[0.25, 0.19, 0.015]} pos={[0, 0, -0.016]} color="#5B7892" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 22 — [POETIC WORLD PHENOMENON #7] Golden Riverbank Wooden Footbridge Under Drifting Ginkgo Leaves */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0.255, -0.38], [0.14, 0.255, -0.38], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.leanRailing,
    faceTargetRotY: 2.86,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.sereneAcceptance },
      { at: 0.54, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(goldenRiverFootbridgeLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.95, 1.62, 3.05],
        to: [0.42, 1.68, 2.88],
        lookFrom: [-0.32, 1.28, -0.68],
        lookTo: [0.08, 1.28, -0.88],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <GoldenRiverbankFootbridgeGinkgoBreezeSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.24)}
        time={t}
        blinkSeed={4422}
      />
    </Stage>
  );
};

/** Shot 23 — Macro Emotional Close-Up on Golden Sunset Platform: Glistening Gratitude & Serene Acceptance */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.tenderVulnerability },
      { at: 0.44, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.72, face: { ...FACES.sereneAcceptance, shine: 1 }, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.idle, t, 0.20);

  return (
    <Stage
      look={G(macroGoldenPlatformLook)}
      quality={q}
      dur={dur}
      focus={1.52}
      cam={{
        from: [0.22, 1.38, 1.12],
        to: [-0.08, 1.36, 0.98],
        lookFrom: [0.0, 1.30, -0.44],
        lookTo: [0.0, 1.31, -0.44],
        fov: 40,
        ease: "inout",
        sway: 0.05,
      }}
    >
      <MacroGoldenPlatformGratitudePortraitSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0, -0.44]}
        rotY={0.08}
        headColor={HERO_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4423}
      />
    </Stage>
  );
};

/** Shot 24 — [WAYPOINT #13 + choreographPath + CarriedProp] Grand Auteur Crane Finale: Boarding One's Own Forward Train Into Sunset */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.86, 0, 0.62], pose: POSES.idle },
      { at: 0.44, pos: [0.04, 0, -0.26], rotY: 0.24, pose: POSES.idle },
      { at: 0.62, pos: [0.05, 0, -0.34], rotY: -2.95, pose: POSES.idle },
      { at: 1.0, pos: [0.05, 0, -0.96], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.sereneAcceptance },
      { at: 0.52, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );

  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(242,226,204,0.56)">
      <Stage
        look={G(grandCraneStationFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [0.24, 1.48, 2.75], look: [-0.18, 1.28, -0.95], fov: 48 },
            { at: 0.48, pos: [0.56, 2.28, 4.18], look: [0.02, 1.38, -1.75], fov: 50 },
            { at: 1.0, pos: [0.92, 3.85, 6.42], look: [0.06, 1.62, -2.55], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <GrandCraneSunsetStationForwardDepartureFinaleSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          hair="parted"
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4424}
        />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <MessengerBagMesh />
        </CarriedProp>
      </Stage>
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
  0.56, 0.62, 0.70, 0.56, 0.62, 0.58,
  0.56, 0.58, 0.70, 0.58, 0.56, 0.70,
  0.56, 0.64, 0.58, 0.64, 0.60, 0.56,
  0.58, 0.58, 0.58, 0.58, 0.62, 0.56,
];

const ShotWithSub: React.FC<{ idx: number; q: RenderQuality; dur: number; captions: boolean }> = ({ idx, q, dur, captions }) => {
  const Comp = SHOTS[idx];
  const { fps } = useVideoConfig();
  const { u } = useShot(dur);
  const sub = getShotSub(idx, u);
  return (
    <AbsoluteFill>
      <OnTwos step={fps > 15 ? 2 : 1}>
        <Comp q={q} dur={dur} />
      </OnTwos>
      {captions && sub ? <LingSubtitle text={sub} bottom={28} /> : null}
    </AbsoluteFill>
  );
};

export const Episode44: React.FC<Episode44Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans44(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep44/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence44: React.FC<Episode44Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans44(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
