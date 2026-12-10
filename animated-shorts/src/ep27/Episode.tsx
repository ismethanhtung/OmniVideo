// EP27 — "Tại sao càng lớn, ta lại càng khó kết thêm một người bạn thật sự?"
// Engine v2.8: 21/24 Pure Full-Screen 3D Visual Cinema Shots (ZERO text props, ZERO PiP/Split/Watermark clutter!)
// + ONLY Shots 3, 9, 12 as Museum-Grade Horizontal <PsychologyConceptPlate> Terminology Plates!
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, LAYER_FX, type Look, type RenderQuality } from "../engine/Stage";
import { Box } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, addTalkGesture, addHeadPop, walkAlongPath } from "../engine/ling/poseRig";
import {
  LingSubtitle,
  RainOverlay,
  WhiteFlash,
  PsychologyConceptPlate,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  elevatorLobbyLook,
  cocktailRooftopLook,
  childhoodGateLook,
  contactsBedroomLook,
  supermarketCheckoutLook,
  OfficeElevatorPoliteSilenceSet,
  NetworkingCocktailRooftopSet,
  ChildhoodSchoolgatePopsicleSet,
  PhoneContactsScrollBedroomSet,
  SupermarketSingleBasketCheckoutSet,
} from "./setsAct1";
import {
  calendarWallLook,
  shellsPlazaLook,
  escalatorsAtriumLook,
  tiredSofaLook,
  CalendarTetrisWallSet,
  PorcupineShellsPlazaSet,
  DivergingEscalatorsAtriumSet,
  LowBatterySofaCancelTextSet,
} from "./setsAct2";
import {
  badmintonHallLook,
  rainyAwningLook,
  mailboxLampLook,
  trainCarriageLook,
  bookCourtyardLook,
  smallHotpotLook,
  BadmintonNeighborhoodCourtSet,
  RainyAwningTwoStrangersCoffeeSet,
  PostcardMailboxLampSet,
  TrainCarriageWindowSeatsSet,
  BookshopCafeCourtyardSet,
  TwoChairsSmallHotpotTableSet,
} from "./setsAct3";
import {
  macroAcrossTableLook,
  fridgeKitchenLook,
  riversideAutumnLook,
  nightHillTwoChairsLook,
  noodleShopCraneLook,
  MacroWarmGazeAcrossTableSet,
  OldPhotoStripFridgeKitchenSet,
  AutumnRiversideTwoFriendsWalkSet,
  CampfireTwoChairsNightHillSet,
  DuskAlleyWarmNoodleShopCraneSet,
  LoneWarmFriendshipWindowFinaleSet,
} from "./setsAct4";
import { shotSpans27 } from "./spans";

export interface Episode27Props {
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
    { at: 0, text: "Mỗi ngày đi làm, bạn gật đầu chào hàng chục người trong thang máy." },
    { at: 0.48, text: "Nhưng đến tối thứ Sáu bước ra khỏi tòa nhà — chẳng biết rủ ai đi ăn tối." },
  ],
  [
    { at: 0, text: "Trong những buổi gặp gỡ xã giao, ai cũng mỉm cười lịch sự và hỏi nhau làm nghề gì." },
    { at: 0.50, text: "Nhưng câu chuyện cứ trượt đi trên bề mặt, chẳng chạm tới điều gì thật lòng." },
  ],
  [
    { at: 0, text: "Danh bạ điện thoại ngày một dài thêm" },
    { at: 0.48, text: "nhưng số người bạn dám gọi lúc hai giờ sáng lại cứ vơi dần theo năm tháng." },
  ],
  [
    { at: 0, text: "Ngày còn nhỏ, kết bạn từng dễ đến kỳ lạ." },
    { at: 0.46, text: "Chỉ cần ngồi chung ghế đá ngoài cổng trường, bẻ đôi cây kem — hôm sau đã thành bạn thân." },
  ],
  [
    { at: 0, text: "Tình bạn tự nhiên cần ba điều kiện: gặp gỡ lặp lại, không mục đích, và dám hạ mặt nạ." },
    { at: 0.56, text: "Tuổi trưởng thành âm thầm lấy mất cả ba." },
  ],
  [
    { at: 0, text: "Ta quen dần với nhịp sống một mình: một giỏ đồ nhỏ trong siêu thị tối muộn" },
    { at: 0.50, text: "tự lo liệu mọi thứ gọn gàng để không làm phiền đến ai." },
  ],
  [
    { at: 0, text: "Bức tường đầu tiên là lịch trình: câu “hôm nào rảnh cà nhé” lặp lại suốt hai năm" },
    { at: 0.52, text: "bị chôn vùi dưới tăng ca, hóa đơn và những cuối tuần kiệt sức." },
  ],
  [
    { at: 0, text: "Bức tường thứ hai là sự phòng bị sau vài lần bị hiểu lầm hay lợi dụng." },
    { at: 0.50, text: "Người lớn bước đi trong một vòng ranh giới vô hình — lịch sự nhưng không ai chạm tới." },
  ],
  [
    { at: 0, text: "Không phải càng lớn trái tim ta càng lạnh lùng." },
    { at: 0.48, text: "Chỉ là ta đã từng tin nhầm vài lần — nên chẳng còn dám mở cửa quá nhanh." },
  ],
  [
    { at: 0, text: "Tuổi mười tám, tất cả ngồi chung một phòng học." },
    { at: 0.45, text: "Tuổi ba mươi, cuộc đời đặt mỗi người lên một chiếc thang cuốn đi về một tầng khác nhau." },
  ],
  [
    { at: 0, text: "Và đôi khi, đơn giản là ta đã quá mệt sau tám tiếng gồng mình tử tế với cả thế giới." },
    { at: 0.52, text: "Về đến sofa, năng lượng chẳng còn đủ để kể lại cuộc đời mình từ đầu cho người lạ." },
  ],
  [
    { at: 0, text: "Kết bạn khi trưởng thành khó nhất không phải ở câu xin chào" },
    { at: 0.50, text: "mà ở chỗ phải tóm tắt lại hàng chục năm vui buồn họ chưa từng đi cùng ta." },
  ],
  [
    { at: 0, text: "Nếu trường học không còn tự tạo ra sự gặp gỡ lặp lại, hãy tự giữ một nhịp cố định:" },
    { at: 0.52, text: "một sân cầu lông tối thứ Ba, một lớp học nhỏ, một góc quán quen mỗi tuần." },
  ],
  [
    { at: 0, text: "Tình bạn người lớn bắt đầu vào khoảnh khắc dưới mái hiên trú mưa" },
    { at: 0.48, text: "một người dám thở dài nói thật “dạo này mình hơi đuối” — và người kia lặng lẽ hiểu." },
  ],
  [
    { at: 0, text: "Đừng đợi phải có dịp trọng đại mới liên lạc." },
    { at: 0.46, text: "Một dòng nhắn ngắn “đi ngang đây tự nhiên nhớ cậu” là sợi chỉ giữ tình bạn không đứt." },
  ],
  [
    { at: 0, text: "Hãy dịu dàng với những người bạn chỉ đi cùng ta một chặng tàu." },
    { at: 0.50, text: "Họ xuống ga sớm hơn không làm quãng đường đã đi chung trở nên giả dối." },
  ],
  [
    { at: 0, text: "Thay vì cố làm thân với cả căn phòng" },
    { at: 0.45, text: "hãy bước chậm lại bên người khiến bạn không cần gồng lên tỏ ra thú vị." },
  ],
  [
    { at: 0, text: "Tình bạn tuổi trưởng thành không cần bàn tiệc hai mươi người ồn ào." },
    { at: 0.50, text: "Chỉ cần một chiếc bàn nhỏ bốc khói đêm khuya — ngồi im năm phút cũng chẳng ngượng ngùng." },
  ],
  [
    { at: 0, text: "Giây phút quý giá nhất khi lớn lên: ngồi đối diện một người không cần chọn lọc từng chữ" },
    { at: 0.54, text: "không sợ sự yếu đuối của mình bị đem ra đánh giá." },
  ],
  [
    { at: 0, text: "Trên cánh tủ lạnh cuối cùng chỉ còn vài tấm ảnh chụp chung đã ngả màu." },
    { at: 0.50, text: "Ít ỏi thôi — nhưng tấm nào cũng là người đã ở lại qua những mùa giông bão." },
  ],
  [
    { at: 0, text: "Chiều muộn đi bộ dọc bờ sông cạnh một người bạn như thế" },
    { at: 0.48, text: "bạn sẽ hiểu vòng tròn thu hẹp không phải mất mát — mà là sự chắt lọc của thời gian." },
  ],
  [
    { at: 0, text: "Tuổi hai mươi sợ không có mặt trong cuộc vui đông đúc." },
    { at: 0.48, text: "Tuổi ba mươi mới biết: hai chiếc ghế xếp dưới trời đêm quý hơn trăm mối xã giao." },
  ],
  [
    { at: 0, text: "Giữa thành phố hàng triệu người vội vã sau những khung cửa sắt" },
    { at: 0.50, text: "chỉ cần còn một góc sáng đèn nơi có người nghe bạn kể chuyện không đầu không cuối." },
  ],
  [
    { at: 0, text: "Trưởng thành không lấy mất tình bạn thật sự." },
    { at: 0.45, text: "Nó chỉ lọc lại những người có thể ngồi cạnh bạn trong im lặng — và một người là đủ." },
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
  const loc = walkAlongPath([0.1, 0, -1.75], [0.25, 0, 0.45], u, {
    walkEnd: 0.58,
    stopPose: POSES.slumpTired,
    faceTargetRotY: -0.15,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, mouthSmile: 0.25 } },
      { at: 0.58, face: { ...FACES.sad, gloom: 0.65, lookY: 0.22 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(elevatorLobbyLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [0.55, 1.68, 3.85], to: [0.35, 1.58, 3.35], lookFrom: [0, 1.35, -1.8], fov: 48, sway: 0.12 }}
    >
      <OfficeElevatorPoliteSilenceSet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={face} pose={loc.pose} time={t} headColor="#F2ECE2" blinkSeed={1} />
    </Stage>
  );
};

const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.warmSmile, sweat: 0.4, lookX: -0.45 } },
      { at: 0.5, face: { ...FACES.awkwardSweat, lookX: -0.35 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(cocktailRooftopLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{ from: [0.95, 1.72, 3.75], to: [0.72, 1.64, 3.25], lookFrom: [-0.25, 1.32, -1.6], fov: 49, sway: 0.12 }}
    >
      <NetworkingCocktailRooftopSet time={t} />
      <OrganicStickman3D
        pos={[1.32, 0, -0.25]}
        rotY={-0.38}
        face={face}
        pose={POSES.standElbowsOut}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={2}
      />
    </Stage>
  );
};

// CONCEPT PLATE 01 (Scene 3 — Authoritative Sociology/Psychology Term)
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC XÃ HỘI"
    title="CÔ ĐƠN GIỮA ĐÁM ĐÔNG"
    term="Perceived Social Isolation"
    definition="Trạng thái kết nối bề mặt với rất nhiều người mỗi ngày, nhưng thiếu vắng hoàn toàn một không gian đủ tin cậy để bộc lộ con người thật."
    motif="crowd-island"
    layout="art-left"
    palette="slate"
  />
);

const S04: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(childhoodGateLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{ from: [0.45, 1.48, 2.85], to: [0.22, 1.42, 2.45], lookFrom: [-0.22, 0.98, -1.2], fov: 47, sway: 0.11 }}
    >
      <ChildhoodSchoolgatePopsicleSet time={t} />
    </Stage>
  );
};

// Pure Full-Screen 3D Scene (no PiP text panel, no floating text board!)
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookY: 0.25 } },
      { at: 0.5, face: { ...FACES.sad, lookY: 0.3, gloom: 0.6 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(contactsBedroomLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0.35, 1.62, 2.75], to: [0.12, 1.52, 2.32], lookFrom: [-0.15, 1.18, -1.1], fov: 47, sway: 0.11 }}
    >
      <PhoneContactsScrollBedroomSet time={t} />
      <OrganicStickman3D
        pos={[-0.72, 0.16, -0.68]}
        rotY={0.18}
        face={face}
        pose={POSES.sitHoldPhone}
        time={t}
        headColor="#ECE6DC"
        blinkSeed={5}
      />
    </Stage>
  );
};

const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([1.95, 0, -0.68], [0.72, 0, -0.15], u, {
    walkEnd: 0.58,
    stopPose: POSES.holdBoulder,
    faceTargetRotY: -0.45,
  });
  return (
    <Stage
      look={G(supermarketCheckoutLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{ from: [1.35, 1.68, 3.65], to: [1.05, 1.60, 3.15], lookFrom: [0.05, 1.32, -1.8], fov: 49, sway: 0.12 }}
    >
      <SupermarketSingleBasketCheckoutSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.deadpan, lookY: 0.15 }}
        pose={loc.pose}
        time={t}
        headColor="#F0EAE0"
        blinkSeed={6}
      />
      <group position={[loc.pos[0] + Math.sin(loc.rotY) * 0.32, 0.82, loc.pos[2] + Math.cos(loc.rotY) * 0.32]} rotation={[0, loc.rotY, 0]}>
        <Box size={[0.32, 0.16, 0.24]} pos={[0, 0, 0]} color={GOUACHE.slateBlue} />
        <Box size={[0.16, 0.08, 0.14]} pos={[0, 0.08, 0]} color={GOUACHE.agedCream} />
      </group>
    </Stage>
  );
};

// ============================== ACT II ==============================
// Pure Visual Clockwork-Stone Wall (ZERO text blocks, ZERO Letterbox text!)
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: 0.45 } },
      { at: 0.5, face: { ...FACES.sad, gloom: 0.65, lookY: 0.25 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(calendarWallLook)}
      quality={q}
      dur={dur}
      focus={4.4}
      cam={{ from: [0, 1.68, 4.35], to: [0, 1.58, 3.85], lookFrom: [0, 1.35, -0.85], fov: 50, sway: 0.1 }}
    >
      <CalendarTetrisWallSet time={t} />
      <OrganicStickman3D pos={[-1.85, 0.10, -0.45]} rotY={0.45} face={face} pose={POSES.sitHoldPhone} time={t} headColor="#F0EAE0" blinkSeed={7} />
      <OrganicStickman3D
        pos={[1.85, 0, -0.45]}
        rotY={-0.45}
        hasGlasses
        face={{ ...FACES.sad, lookX: -0.4 }}
        pose={POSES.slumpTired}
        time={t + 0.5}
        headColor="#EAE2D4"
        blinkSeed={71}
      />
    </Stage>
  );
};

const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.85, 0, -3.2], [0.25, 0, 0.35], u, { phaseOffset: 0.18 });
  return (
    <Stage
      look={G(shellsPlazaLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{ from: [-0.85, 1.95, 3.95], to: [-0.55, 1.82, 3.45], lookFrom: [0.1, 1.15, -2.2], fov: 49, sway: 0.12 }}
    >
      <PorcupineShellsPlazaSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.deadpan, gloom: 0.6 }}
        pose={loc.pose}
        chestGap
        time={t}
        headColor="#F4EFE6"
        blinkSeed={8}
      />
      <mesh position={[loc.pos[0], 0.026, loc.pos[2]]} rotation={[-Math.PI / 2, 0, 0]} layers={LAYER_FX}>
        <ringGeometry args={[0.65, 0.71, 28]} />
        <meshBasicMaterial color="#E6C288" transparent opacity={0.62} />
      </mesh>
    </Stage>
  );
};

// CONCEPT PLATE 02 (Scene 9 — Horizontal Classical Book Plate, ZERO vertical broken letters!)
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="CƠ CHẾ PHÒNG VỆ TÂM LÝ"
    title="TÌNH THẾ CON NHÍM"
    term="The Hedgehog's Dilemma · Schopenhauer"
    definition="Càng khao khát xích lại gần để tìm hơi ấm, người trưởng thành càng dựng lớp vỏ khoảng cách vì sợ lặp lại những vết xước cũ."
    motif="thorn-shell"
    layout="art-right"
    palette="ochre"
  />
);

const S10: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(escalatorsAtriumLook)}
      quality={q}
      dur={dur}
      focus={4.6}
      cam={{ from: [0, 1.95, 4.65], to: [0, 1.85, 4.05], lookFrom: [0, 2.05, -5.2], fov: 53, sway: 0.11 }}
    >
      <DivergingEscalatorsAtriumSet time={t} />
      <OrganicStickman3D
        pos={[-1.08, 0, 0.35]}
        rotY={0.25}
        face={{ ...FACES.sad, lookX: 0.3, lookY: -0.35 }}
        pose={POSES.idle}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={10}
      />
    </Stage>
  );
};

const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sleepy, gloom: 0.6 } },
      { at: 0.5, face: { ...FACES.sad, lookY: 0.3, gloom: 0.75 }, snap: 0.08 },
    ],
    u,
  );
  const pose = addHeadPop(POSES.sitSlumpHandsDown, beatPop(u, 0.5));
  return (
    <Stage
      look={G(tiredSofaLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{ from: [0.55, 1.58, 2.75], to: [0.35, 1.50, 2.35], lookFrom: [-0.05, 1.08, -0.95], fov: 47, sway: 0.1 }}
    >
      <LowBatterySofaCancelTextSet time={t} />
      <OrganicStickman3D pos={[-0.45, 0.11, -1.05]} rotY={0.18} face={face} pose={pose} time={t} headColor="#ECE6DC" blinkSeed={11} />
    </Stage>
  );
};

// CONCEPT PLATE 03 (Scene 12 — Authoritative Developmental Psychology Term)
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TÂM LÝ HỌC PHÁT TRIỂN"
    title="KHOẢNG TRỐNG ĐỒNG HÀNH"
    term="Shared-Context Deficit"
    definition="Tình bạn thuở nhỏ lớn lên tự nhiên qua ký ức chung; kết bạn tuổi trưởng thành đòi hỏi năng lượng để tóm tắt lại cả một quãng đời chưa từng đi cùng nhau."
    motif="unshared-timeline"
    layout="art-left"
    palette="crimson"
  />
);

// ============================== ACT III ==============================
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: 0.35 } },
      { at: 0.48, face: { ...FACES.warmSmile, blush: 0.25 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={G(badmintonHallLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{ from: [0.35, 1.68, 3.25], to: [0.15, 1.58, 2.82], lookFrom: [0, 1.15, -1.6], fov: 48, sway: 0.11 }}
    >
      <BadmintonNeighborhoodCourtSet time={t} />
      <OrganicStickman3D
        pos={[-0.42, 0.11, -0.55]}
        rotY={0.28}
        face={face}
        pose={addTalkGesture(POSES.sitBench, t * 1.2, 0.75)}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={13}
      />
    </Stage>
  );
};

const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.awkwardSweat, lookX: 0.3 } },
      { at: 0.5, face: { ...FACES.gentleClosed, mouthSmile: 0.42 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyAwningLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{ from: [0.45, 1.62, 2.65], to: [0.22, 1.54, 2.25], lookFrom: [0.05, 1.25, -1.65], fov: 47, sway: 0.12 }}
      >
        <RainyAwningTwoStrangersCoffeeSet time={t} />
        <OrganicStickman3D
          pos={[-0.48, 0.10, -1.55]}
          rotY={0.35}
          face={face}
          pose={addTalkGesture(POSES.standElbowsOut, t * 1.1, 0.7)}
          time={t}
          headColor="#F2ECE2"
          blinkSeed={14}
        />
      </Stage>
      <RainOverlay count={48} opacity={0.20} />
    </AbsoluteFill>
  );
};

// Full-Screen 3D Streetlamp & Luminous Ribbon Scene (ZERO PiP text side-panel!)
const S15: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(mailboxLampLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{ from: [-0.55, 1.68, 3.35], to: [-0.25, 1.58, 2.85], lookFrom: [0.05, 1.45, -1.85], fov: 48, sway: 0.11 }}
    >
      <PostcardMailboxLampSet time={t} />
      <OrganicStickman3D
        pos={[0.32, 0.20, -1.45]}
        rotY={-0.14}
        face={{ ...FACES.warmSmile, lookY: 0.22 }}
        pose={POSES.sitHoldPhone}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={15}
      />
    </Stage>
  );
};

const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: 0.45 } },
      { at: 0.52, face: { ...FACES.peaceful, mouthSmile: 0.45 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(trainCarriageLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{ from: [0.35, 1.55, 2.35], to: [0.18, 1.48, 2.02], lookFrom: [0.15, 1.15, -1.1], fov: 47, sway: 0.12 }}
    >
      <TrainCarriageWindowSeatsSet time={t} />
      <OrganicStickman3D pos={[-0.84, 0.11, -0.95]} rotY={0.92} face={face} pose={POSES.sitBench} time={t} headColor="#F2ECE2" blinkSeed={16} />
    </Stage>
  );
};

const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-2.15, 0, -0.88], [0.08, 0, -0.35], u, {
    walkEnd: 0.64,
    stopPose: POSES.wave,
    faceTargetRotY: 0.52,
  });
  return (
    <Stage
      look={G(bookCourtyardLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{ from: [0.65, 1.78, 3.85], to: [0.45, 1.68, 3.35], lookFrom: [0.15, 1.22, -1.6], fov: 49, sway: 0.11 }}
    >
      <BookshopCafeCourtyardSet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={FACES.warmSmile} pose={loc.pose} time={t} headColor="#F4EFE6" blinkSeed={17} />
    </Stage>
  );
};

const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, mouthSmile: 0.35 } },
      { at: 0.5, face: { ...FACES.gentleClosed, mouthSmile: 0.5 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(smallHotpotLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{ from: [0.25, 1.58, 2.45], to: [0.08, 1.50, 2.08], lookFrom: [0, 1.12, -0.88], fov: 46, sway: 0.1 }}
    >
      <TwoChairsSmallHotpotTableSet time={t} />
      <OrganicStickman3D
        pos={[-0.78, 0.11, -0.85]}
        rotY={0.62}
        face={face}
        pose={addTalkGesture(POSES.sitTable, t * 1.1, 0.65)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={18}
      />
    </Stage>
  );
};

// ============================== ACT IV ==============================
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, shine: 0.55 } },
      { at: 0.45, face: { ...FACES.warmSmile, shine: 0.8, blush: 0.28 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(macroAcrossTableLook)}
      quality={q}
      dur={dur}
      focus={1.48}
      cam={{ from: [0.12, 1.38, 1.54], to: [0.04, 1.37, 1.36], lookFrom: [0.02, 1.32, 0], fov: 44, sway: 0.09 }}
    >
      <MacroWarmGazeAcrossTableSet time={t} />
      <OrganicStickman3D pos={[0.08, 0, 0]} rotY={-0.12} face={face} pose={POSES.idle} time={t} headColor="#F4EFE6" blinkSeed={19} />
    </Stage>
  );
};

const S20: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(fridgeKitchenLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{ from: [0.35, 1.65, 2.55], to: [0.52, 1.62, 2.15], lookFrom: [0.35, 1.42, -1.45], fov: 46, sway: 0.1 }}
    >
      <OldPhotoStripFridgeKitchenSet time={t} />
      <OrganicStickman3D
        pos={[-0.22, 0, -0.98]}
        rotY={0.55}
        face={{ ...FACES.warmSmile, lookX: 0.35 }}
        pose={addTalkGesture(POSES.hesitateHand, t * 0.75, 0.35)}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={20}
      />
    </Stage>
  );
};

const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = walkAlongPath([-0.35, 0, -5.4], [-0.25, 0, -0.4], u, { phaseOffset: 0.1 });
  const friendLoc = walkAlongPath([0.55, 0, -5.4], [0.65, 0, -0.4], u, { phaseOffset: 0.46 });
  return (
    <Stage
      look={G(riversideAutumnLook)}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{ from: [0.85, 1.58, 3.35], to: [0.65, 1.52, 2.85], lookFrom: [0.15, 1.28, -3.5], fov: 48, sway: 0.13 }}
    >
      <AutumnRiversideTwoFriendsWalkSet time={t} />
      <OrganicStickman3D pos={heroLoc.pos} rotY={heroLoc.rotY} face={FACES.warmSmile} pose={heroLoc.pose} time={t} headColor="#F4EFE6" blinkSeed={21} />
      <OrganicStickman3D
        pos={friendLoc.pos}
        rotY={friendLoc.rotY}
        hasGlasses
        face={FACES.happyArc}
        pose={friendLoc.pose}
        time={t + 0.35}
        headColor="#EFE8DA"
        blinkSeed={211}
      />
    </Stage>
  );
};

const S22: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(nightHillTwoChairsLook)}
        quality={q}
        dur={dur}
        focus={3.8}
        cam={{ from: [0, 1.58, 3.45], to: [0, 1.72, 4.05], lookFrom: [0, 1.15, -1.6], fov: 49, sway: 0.09 }}
      >
        <CampfireTwoChairsNightHillSet time={t} />
        <OrganicStickman3D
          pos={[-0.92, 0.11, -1.05]}
          rotY={0.38}
          face={FACES.peaceful}
          pose={addTalkGesture(POSES.sitBench, t * 0.85, 0.4)}
          time={t}
          headColor="#F2ECE2"
          blinkSeed={22}
        />
      </Stage>
      <WhiteFlash at={Math.round(dur * 0.38)} dur={10} peak={0.28} color="#FFF0D2" />
    </AbsoluteFill>
  );
};

// Full-Widescreen Crane-Up From Warm Glowing Corner Noodle/Tea Shop (ZERO side text panel!)
const S23: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(noodleShopCraneLook)}
      quality={q}
      dur={dur}
      focus={6.5}
      cam={{
        from: [0.25, 1.58, 1.45],
        to: [0.55, 3.15, 4.65],
        lookFrom: [0, 1.22, -2.4],
        lookTo: [0, 1.55, -6.5],
        fov: 48,
        fovTo: 54,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <DuskAlleyWarmNoodleShopCraneSet time={t} />
      <OrganicStickman3D
        pos={[-0.68, 0.11, -2.35]}
        rotY={0.62}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.raiseGlass, t, 0.65)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={23}
      />
    </Stage>
  );
};

// Pure-Visual Closing Shot 24: One Warm Lit Apartment Window Holding Two True Friends Amidst Vast Dark Facade!
const S24: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.14} flashColor="rgba(232,224,208,0.65)">
      <Stage
        look={G(nightHillTwoChairsLook)}
        quality={q}
        dur={dur}
        focus={6.2}
        cam={{
          from: [0.15, 2.25, 2.85],
          to: [0.35, 2.45, 4.35],
          lookFrom: [0, 2.25, -3.5],
          fov: 48,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <LoneWarmFriendshipWindowFinaleSet time={t} />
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
  0.62, 0.56, 0.70, 0.56, 0.60, 0.62,
  0.56, 0.55, 0.70, 0.56, 0.56, 0.70,
  0.56, 0.58, 0.60, 0.58, 0.58, 0.58,
  0.60, 0.58, 0.56, 0.62, 0.72, 0.62,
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

export const Episode27: React.FC<Episode27Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans27(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep27/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence27: React.FC<Episode27Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans27(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.55))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
