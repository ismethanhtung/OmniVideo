// EP42 — "Sự tàn nhẫn êm ái của những cuộc ‘rời đi trong tâm tưởng’: Khi hai người vẫn ngồi ăn chung một mâm cơm,
// ngủ chung một mái nhà, nhưng một người đã thu dọn hành lý trong lòng từ rất lâu rồi."
// (Quiet Quitting in Relationships, Emotional Detachment & Pre-Grieved Departure — Engine v3.0 Auteur Flagship)
// - >= 620 total lines & >= 520 substantive code lines per setsAct1..4.tsx (2,741 LOC total!)
// - 11 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 6 Multi-Beat `choreographPath` + 100% Locked `<CarriedProp>` Shots
// - 6 Surreal Psychological Mindscapes (Diverging Wall Shadows, Splitting Mirror-Sea Dinner Rafts, Soundproof Glass Wall,
//   Inner Suitcase Pier of Dimming Frames, Unravelled Bridge Clockwork Hall, Mirror-Sea Twilight Train)
// - 3 Pre-Built Living Animated <PsychologyConceptPlate> Book-Plates (diverging-dinner-shadows, invisible-glass-wall, packed-inner-suitcase)
// - Zero Hats (hair, ponytail, glasses & 3D woven scarf), Zero Furniture/Table Body Clipping, 17 v3.0 Micro-Acting FACES, 21/21 withGloom(l, 0.92), Voice-Only.
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality, type V3 } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import {
  CARRY_UPPER,
  POSES,
  addHeadPop,
  addTalkGesture,
  choreographPath,
  samplePoseTimeline,
  walkAlongPath,
} from "../engine/ling/poseRig";
import {
  CarriedProp,
  DomeUmbrellaProp,
  SpeechRibbon3D,
  SuitcaseProp,
} from "../engine/ling/decor3d";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  SoundRings,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { withGloom } from "../engine/ling/moods";
import {
  divergingWallShadowDiningLook,
  midnightFridgeKitchenLook,
  politeKitchenTeaArchLook,
  warmSilentDiningHallwayLook,
  windyNightBalconyLaundryLook,
  HallwayArchwayToLongSilentDinnerTableSet,
  MidnightRefrigeratorGlowSeparatedMugsKitchenSet,
  PoliteKitchenDoorwayTeaTrayDeliverySet,
  SurrealDivergingWallShadowsDinnerSet,
  WindyNightApartmentBalconyOppositeLaundrySet,
} from "./setsAct1";
import {
  afternoonClosetSortingLook,
  politeSilentLivingSofaLook,
  soundproofGlassBedroomLook,
  splittingGlacierMirrorSeaLook,
  PoliteSilentEveningLivingRoomSofaSet,
  QuietAfternoonClosetSortingArchiveSet,
  SurrealSoundproofGlassWallBedroomSet,
  SurrealSplittingGlacierDinnerTableSet,
} from "./setsAct2";
import {
  dawnStairwellSuitcaseExitLook,
  flashbackDoorSlitMonitorLook,
  overcastMorningKeyTableLook,
  rainySoloUmbrellaCurbLook,
  surrealSuitcasePierLook,
  surrealUnravellingBridgeLook,
  DawnApartmentStairwellSuitcaseExitSet,
  FlashbackMidnightDoorSlitAndMonitorDeskSet,
  OvercastMorningKeyOnDiningTableSet,
  RainyEveningSidewalkSoloUmbrellaStopSet,
  SurrealInnerSuitcaseMemoryPierSet,
  SurrealUnravellingBridgeClockworkHallSet,
} from "./setsAct3";
import {
  autumnNightNoodleStallLook,
  duskWarmWindowsBoulevardFinaleLook,
  halfEmptyGenkanAfternoonLook,
  macroGoldenWindowPresenceLook,
  sunsetParkBridgeCatharsisLook,
  surrealMirrorSeaTrainLook,
  AutumnNightStreetNoodleCartReflectionSet,
  AutumnSunsetParkFootbridgeLettingGoSet,
  CraneFinaleWarmEveningWindowsBoulevardSet,
  HalfEmptyGenkanSingleSlipperBookshelfSet,
  MacroGoldenWindowPresenceAwakeningSet,
  SurrealTwilightTrainAcrossMirrorSeaSet,
} from "./setsAct4";
import { shotSpans42 } from "./spans";

export interface Episode42Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const AN_HEAD = "#EBE4D7";
const HA_HEAD = "#EFE8DC";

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

/** Soft hand-crafted 3D woven neck scarf parented cleanly to character locomotion state (zero hats needed!) */
const WovenScarfAccessory: React.FC<{
  pos: V3;
  rotY: number;
  rootY?: number;
  scarfColor: string;
}> = ({ pos, rotY, rootY = 0, scarfColor }) => (
  <group position={[pos[0], pos[1] + rootY, pos[2]]} rotation={[0, rotY, 0]}>
    <mesh position={[0, 0.91, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.068, 0.024, 8, 20]} />
      <meshStandardMaterial color={scarfColor} roughness={0.9} />
    </mesh>
    <Box size={[0.048, 0.22, 0.022]} pos={[0.036, 0.78, 0.065]} rot={[0.08, 0, -0.08]} color={scarfColor} />
  </group>
);

const SHOT_SUBS: Array<Array<{ at: number; text: string }>> = [
  [
    { at: 0, text: "Có những cuộc chia tay không hề có tiếng cửa đóng sầm hay bát đĩa vỡ," },
    { at: 0.48, text: "nó diễn ra ngay bên mâm cơm tối vẫn dọn đủ hai đôi đũa ngay ngắn dưới ánh đèn vàng." },
  ],
  [
    { at: 0, text: "Người ta vẫn bưng khay trà nóng từ bếp ra bàn, vẫn hỏi nhau cơm có vừa miệng không" },
    { at: 0.50, text: "bằng thứ lễ phép dịu dàng như hai người khách trọ lịch sự." },
  ],
  [
    { at: 0, text: "Tâm lý học gắn bó gọi đó là sự rút lui cảm xúc âm thầm:" },
    { at: 0.48, text: "khi thân xác vẫn ở lại trong căn nhà cũ, nhưng trái tim đã lặng lẽ nộp đơn từ chức từ lâu." },
  ],
  [
    { at: 0, text: "Nếu nhìn kỹ lên vách tường vữa ấm phía sau bữa ăn yên ắng ấy," },
    { at: 0.48, text: "hai chiếc bóng của họ đã tự đứng dậy xách vali bước về hai phía ngược nhau không còn chạm mặt." },
  ],
  [
    { at: 0, text: "Một giờ bốn mươi phút sáng nơi căn bếp chung, ánh đèn tủ lạnh hắt lên hai chiếc cốc úp ở hai ngăn riêng biệt," },
    { at: 0.52, text: "như hai hòn đảo sống cạnh nhau theo giờ hành chính." },
  ],
  [
    { at: 0, text: "Ngoài ban công lộng gió đêm, hai hàng áo sơ mi vẫn phơi chung một sợi dây thép," },
    { at: 0.50, text: "nhưng khoảng cách giữa hai tâm hồn bên hai lớp kính đã lạnh hơn cả sương khuya." },
  ],
  [
    { at: 0, text: "Giữa tâm tưởng, chiếc bàn gỗ dài bỗng nứt đôi không một tiếng động," },
    { at: 0.48, text: "biến thành hai mảng bè lặng lẽ trôi dạt xa nhau trên mặt nước gương đen phủ đầy tuyết lạnh." },
  ],
  [
    { at: 0, text: "Người vô tâm thường tưởng sự im lặng trên ghế sofa mỗi tối là bình yên," },
    { at: 0.48, text: "mà không biết khi một người thôi cằn nhằn hay giận dỗi, nghĩa là họ đã thôi hy vọng." },
  ],
  [
    { at: 0, text: "Khoa học hôn nhân gọi đó là bức tường kính cách âm:" },
    { at: 0.46, text: "hai người vẫn nhìn thấy từng cử chỉ của nhau, nhưng mọi tần số yêu thương đều bị chặn đứng ở chính giữa." },
  ],
  [
    { at: 0, text: "Trên chiếc giường chung chia đôi miền sáng tối, khoảng cách một gang tay giữa hai tấm lưng quay ngược" },
    { at: 0.52, text: "còn xa xôi hơn cả vạn dặm đường tàu chưa từng đi qua." },
  ],
  [
    { at: 0, text: "Họ xếp lại những kỷ vật cũ vào thùng giấy giữa nắng chiều lặng tờ mà mắt không còn đỏ," },
    { at: 0.50, text: "bởi mọi cuộc vật lộn đau đớn nhất đều đã đi qua trong câm lặng." },
  ],
  [
    { at: 0, text: "Đó là nỗi đau được để tang trước khi chia tay:" },
    { at: 0.46, text: "người rời đi đã tự khóc, tự băng bó và tự tập sống một mình ngay trong lúc vẫn còn mang danh nghĩa có đôi." },
  ],
  [
    { at: 0, text: "Dọc cầu tàu ký ức phủ đầy lá thu rơi, từng khung ảnh ấm áp ngày cũ cứ tắt đèn dần" },
    { at: 0.50, text: "mỗi khi họ gấp gọn thêm một niềm tin cất vào chiếc vali trong lòng." },
  ],
  [
    { at: 0, text: "Chẳng ai nhớ rằng sáu tháng trước, sau khe sáng hẹp nơi cửa phòng khép hờ lúc nửa đêm," },
    { at: 0.50, text: "đã có người ngồi ôm gối khóc nghẹn trong khi người kia vẫn mải nhìn màn hình." },
  ],
  [
    { at: 0, text: "Rồi đến một chiều mưa lạnh dưới hiên phố, họ tự bung chiếc ô sẫm màu bước đi một mình" },
    { at: 0.50, text: "mà không còn rút điện thoại nhắn câu anh có qua đón em được không." },
  ],
  [
    { at: 0, text: "Khi người ở lại giật mình đưa tay nắm lấy sợi dây kết nối dưới bánh răng thời gian," },
    { at: 0.50, text: "họ mới bàng hoàng nhận ra cây cầu chung đã mục ruỗng từ những lần thờ ơ nhỏ nhất." },
  ],
  [
    { at: 0, text: "Bởi vậy vào buổi sáng chùm chìa khóa được đặt nhẹ xuống bàn cùng câu chúng mình dừng lại nhé," },
    { at: 0.52, text: "ngày thứ ba trăm của người đi lại là ngày đầu tiên sụp đổ của người ở." },
  ],
  [
    { at: 0, text: "Tiếng bánh xe vali lăn chậm qua bậc cầu thang đá mài lúc rạng sáng nghe êm đến nhói lòng," },
    { at: 0.50, text: "không một lời oán trách, chỉ có sự dứt khoát của một trái tim đã cạn." },
  ],
  [
    { at: 0, text: "Căn hộ rộng gấp đôi ngay khoảnh khắc cánh cửa khép lại:" },
    { at: 0.46, text: "chỉ còn một đôi dép đứng lẻ nơi bậc thềm và những khoảng bụi hình chữ nhật nằm trơ trọi trên giá sách." },
  ],
  [
    { at: 0, text: "Ngồi trước bát mì bốc khói bên vỉa hè đêm thu, người ở lại mới thấm thía rằng" },
    { at: 0.48, text: "tình yêu không chết vì sấm sét, nó chết khô vì những tiếng thở dài không ai đáp lại." },
  ],
  [
    { at: 0, text: "Như chuyến tàu hoàng hôn lướt qua mặt biển gương đầy cánh hoa bay," },
    { at: 0.48, text: "có những người từng đi chung một toa rất lâu nhưng đã xuống trạm trong lòng từ nhiều ga trước." },
  ],
  [
    { at: 0, text: "Đứng trên cầu gỗ nhìn lá vàng trôi xuôi dòng nước chiều," },
    { at: 0.48, text: "ta học cách ôm lấy hộp ký ức cũ bằng lòng biết ơn thay vì oán giận sự bình thản lúc người rời bước." },
  ],
  [
    { at: 0, text: "Ánh nắng cuối ngày chạm lên khóe mắt long lanh nhắc ta một điều giản dị:" },
    { at: 0.48, text: "sự hiện diện quý giá nhất chỉ có ý nghĩa khi người thương vẫn còn đứng gõ cửa lòng mình." },
  ],
  [
    { at: 0, text: "Trước khi ai đó tự thu dọn xong hành lý trong tâm tưởng, hãy ngẩng lên khỏi những bận rộn thường ngày" },
    { at: 0.52, text: "để nhìn thật sâu vào mắt người đang ngồi đối diện bên mâm cơm tối." },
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

/** Shot 01 — Multi-Waypoint Hallway-to-Dining Reveal: From Separated Coats & Slippers Past Bookshelf Into Silent Long Dinner Table */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.54, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.58, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: tableW = 1.92 (ends at ±0.96); An & Hà sit at x = ±1.12 (16cm outside table ends!), pure seated poses only!
  const anPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.54, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  const haPose = addTalkGesture(POSES.sitTable, t + 1.4, 0.18);

  return (
    <Stage
      look={G(warmSilentDiningHallwayLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-2.45, 1.42, 3.18], look: [-2.58, 1.02, 1.18], fov: 50 },
          { at: 0.45, pos: [-0.72, 1.48, 2.54], look: [-0.24, 1.12, -0.68], fov: 48 },
          { at: 1.0, pos: [0.06, 1.46, 2.24], look: [0.0, 1.08, -0.82], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <HallwayArchwayToLongSilentDinnerTableSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.12, 0.10, -0.82]}
        rotY={Math.PI / 2}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4201}
      />
      <OrganicStickman3D
        pos={[1.12, 0.10, -0.82]}
        rotY={-Math.PI / 2}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={haPose}
        time={t}
        blinkSeed={4251}
      />
    </Stage>
  );
};

/** Shot 02 — Multi-Beat `choreographPath` + Locked `<CarriedProp>` Tea Tray: Polite Roommate Courtesy Across Kitchen Archway */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.42, 0, -2.18], pose: POSES.idle },
      { at: 0.56, pos: [0.28, 0, -0.46], pose: POSES.idle },
      { at: 0.78, pos: [0.32, 0, -0.44], rotY: 0.48, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.48, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.76, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(politeKitchenTeaArchLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.95, 1.48, 1.98], look: [-0.36, 1.18, -2.05], fov: 48 },
          { at: 0.52, pos: [-0.32, 1.44, 2.08], look: [0.16, 1.14, -0.72], fov: 46 },
          { at: 1.0, pos: [0.14, 1.40, 1.84], look: [0.34, 1.14, -0.42], fov: 44 },
        ],
        sway: 0.08,
      }}
    >
      <PoliteKitchenDoorwayTeaTrayDeliverySet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addHeadPop(loc.pose, beatPop(u, 0.76), 0.04)}
        time={t}
        blinkSeed={4202}
      />
      {/* 100% Locked Hand-Carried Wooden Tea Tray with teapot & twin porcelain cups */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.38, 0.024, 0.26]} pos={[0, 0, 0]} color="#7A5C44" />
        <Box size={[0.38, 0.036, 0.018]} pos={[0, 0.018, 0.12]} color="#624936" />
        <Box size={[0.38, 0.036, 0.018]} pos={[0, 0.018, -0.12]} color="#624936" />
        <Cyl r={0.055} r2={0.045} h={0.085} pos={[-0.08, 0.052, 0]} color="#D8CFC0" />
        <Cyl r={0.032} r2={0.026} h={0.056} pos={[0.07, 0.038, -0.04]} color="#EAE3D5" />
        <Cyl r={0.032} r2={0.026} h={0.056} pos={[0.09, 0.038, 0.05]} color="#AFC0CE" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Quiet Quitting in Intimate Bonds (`diverging-dinner-shadows`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC GẮN BÓ & HÔN NHÂN"
    title="SỰ RÚT LUI CẢM XÚC ÂM THẦM"
    term="Quiet Quitting in Intimate Bonds · Emotional Withdrawal"
    definition="Trạng thái một người vẫn giữ trọn mọi nghĩa vụ sinh hoạt dưới chung mái nhà — vẫn ăn tối đúng giờ, vẫn nói năng lịch thiệp — nhưng đã lặng lẽ thu hồi toàn bộ kỳ vọng, sự tổn thương và nhu cầu được thấu hiểu để chuẩn bị cho cuộc rời đi không tiếng động."
    motif="diverging-dinner-shadows"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 04 — Surreal Mindscape #1: Couple Motionless at Dinner Table While Their 3D Wall Shadows Stand Up & Walk Away With Suitcases */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.52, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.50, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  // Pure seated poses at x = ±1.12 (16cm outside tableW = 1.92 ends ±0.96 -> ZERO clipping!)
  return (
    <Stage
      look={G(divergingWallShadowDiningLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [0.0, 1.52, 2.74],
        to: [0.0, 1.58, 3.18],
        lookFrom: [0.0, 1.24, -1.35],
        lookTo: [0.0, 1.32, -1.62],
        fov: 50,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealDivergingWallShadowsDinnerSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.12, 0.10, -0.82]}
        rotY={Math.PI / 2}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={anFace}
        pose={addTalkGesture(POSES.sitSlumpHandsDown, t, 0.15)}
        time={t}
        blinkSeed={4204}
      />
      <OrganicStickman3D
        pos={[1.12, 0.10, -0.82]}
        rotY={-Math.PI / 2}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addTalkGesture(POSES.sitTable, t + 1.8, 0.14)}
        time={t}
        blinkSeed={4254}
      />
    </Stage>
  );
};

/** Shot 05 — 01:40 AM Midnight Kitchen: Multi-Waypoint Frame-Within-a-Frame + Locked `rightHandMug` `<CarriedProp>` */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.88, 0, -0.52], pose: POSES.idle },
      { at: 0.50, pos: [0.46, 0, -1.36], pose: POSES.idle },
      { at: 0.78, pos: [0.50, 0, -1.38], rotY: 0.62, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.54, face: FACES.bitingLip, snap: 0.07 },
      { at: 0.80, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(midnightFridgeKitchenLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.62, 1.44, 2.72], look: [-0.12, 1.18, -1.65], fov: 48 },
          { at: 0.48, pos: [-0.14, 1.42, 2.18], look: [0.34, 1.16, -1.78], fov: 46 },
          { at: 1.0, pos: [0.08, 1.38, 1.88], look: [0.58, 1.14, -1.68], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <MidnightRefrigeratorGlowSeparatedMugsKitchenSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4205}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0, 0, 0]} color="#6B8CA8" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 06 — High-Rise Windy Night Balcony: Multi-Waypoint Glide Past Glass Partition & Opposite-Blowing Laundry */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.52, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitingLip },
      { at: 0.56, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(windyNightBalconyLaundryLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.42, 1.48, 2.48], look: [0.18, 1.24, -1.25], fov: 49 },
          { at: 0.52, pos: [0.34, 1.44, 1.62], look: [0.46, 1.22, -1.48], fov: 47 },
          { at: 1.0, pos: [0.56, 1.40, 1.12], look: [0.64, 1.18, -1.68], fov: 45 },
        ],
        sway: 0.09,
      }}
    >
      <WindyNightApartmentBalconyOppositeLaundrySet time={t} u={u} />
      {/* An standing indoors behind the left fixed glass balcony pane */}
      <OrganicStickman3D
        pos={[-1.02, 0, 0.72]}
        rotY={0.34}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={anFace}
        pose={addTalkGesture(POSES.standReachOutHesitant, t, 0.20)}
        time={t}
        blinkSeed={4206}
      />
      {/* Hà out on the windy night balcony leaning on the iron railing */}
      <OrganicStickman3D
        pos={[0.72, 0, -1.42]}
        rotY={-2.75}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addTalkGesture(POSES.leanRailing, t + 1.1, 0.22)}
        time={t}
        blinkSeed={4256}
      />
      <WovenScarfAccessory pos={[0.72, 0, -1.42]} rotY={-2.75} rootY={POSES.leanRailing.rootY} scarfColor="#B48264" />
    </Stage>
  );
};

/** Shot 07 — Surreal Mindscape #2: Long Wooden Dinner Table Splitting Silently Into Two Drifting Rafts Across Dark Mirror Sea */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const drift = 0.16 + u * 0.96;
  const leftRaftX = -0.46 - drift;
  const rightRaftX = 0.46 + drift;
  const bobL = Math.sin(t * 1.5) * 0.018;
  const bobR = Math.sin(t * 1.4 + 1.4) * 0.018;

  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.52, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );

  // Pure seated poses on the outer chairs (`leftRaftX - 0.66` & `rightRaftX + 0.66`, 20cm outside half-table edges -> ZERO clipping!)
  return (
    <Stage
      look={G(splittingGlacierMirrorSeaLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.0, 1.48, 2.38], look: [0.0, 1.06, -0.82], fov: 48 },
          { at: 0.50, pos: [0.08, 1.82, 3.16], look: [0.0, 1.02, -0.88], fov: 50 },
          { at: 1.0, pos: [-0.12, 2.24, 3.92], look: [0.0, 0.98, -0.96], fov: 52 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealSplittingGlacierDinnerTableSet time={t} u={u} leftRaftX={leftRaftX} rightRaftX={rightRaftX} />
      <OrganicStickman3D
        pos={[leftRaftX - 0.66, 0.16 + bobL, -0.82]}
        rotY={Math.PI / 2}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={anFace}
        pose={addTalkGesture(POSES.sitTable, t, 0.22)}
        time={t}
        blinkSeed={4207}
      />
      <OrganicStickman3D
        pos={[rightRaftX + 0.66, 0.16 + bobR, -0.82]}
        rotY={-Math.PI / 2}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addTalkGesture(POSES.sitBackToBack, t + 1.2, 0.18)}
        time={t}
        blinkSeed={4257}
      />
    </Stage>
  );
};

/** Shot 08 — Polite Silent Living Room Sofa: Zero Arguments Because Hope Has Already Been Cancelled (`chestGap={true}`) */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.48, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.76, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.52, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  // Pure seated poses on opposite ends of sofa (`z = -1.24`, coffee table at `z = -0.26` -> 76cm legroom, ZERO clipping!)
  const anPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  return (
    <Stage
      look={G(politeSilentLivingSofaLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.24, 1.44, 2.28], look: [0.0, 0.98, -1.24], fov: 48 },
          { at: 0.54, pos: [0.76, 1.38, 1.72], look: [-0.32, 0.98, -1.24], fov: 46 },
          { at: 1.0, pos: [1.08, 1.34, 1.42], look: [-0.62, 0.98, -1.24], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <PoliteSilentEveningLivingRoomSofaSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.78, 0.10, -1.24]}
        rotY={0.14}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4208}
      />
      <OrganicStickman3D
        pos={[0.78, 0.10, -1.24]}
        rotY={-0.22}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addTalkGesture(POSES.sitBackToBack, t + 1.5, 0.16)}
        time={t}
        blinkSeed={4258}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Emotional Detachment & Stonewalling (`invisible-glass-wall`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC GIAO TIẾP & KẾT NỐI"
    title="BỨC TƯỜNG KÍNH CÁCH ÂM GIỮA HAI NGƯỜI"
    term="Emotional Detachment & Stonewalling · John Gottman"
    definition="Khi những tín hiệu kết nối nhỏ bé liên tục bị bỏ lơi, hệ thần kinh tự dựng lên một vách kính trong suốt để tự vệ: hai người vẫn nhìn thấy nhau rõ mồn một ở khoảng cách một sải tay, nhưng không một lời yêu thương hay trách móc nào còn vang qua nổi bên kia."
    motif="invisible-glass-wall"
    layout="art-right"
    palette="slate"
  />
);

/** Shot 10 — Surreal Mindscape #3: Soundproof Glass Partition Rising Right Through the Shared Bedroom */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.tenderVulnerability },
      { at: 0.50, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.52, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Left bed x in [-1.88, -0.78] -> An sits on inner edge at x=-0.70 facing glass (rotY=PI/2), pure seated poses!
  // Right bed z in [-1.82, -0.28] -> Hà sits on front edge at z=-0.20 turned away (rotY=0.28), pure seated poses!
  const anPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.48, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  return (
    <Stage
      look={G(soundproofGlassBedroomLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.0, 1.56, 2.58],
        to: [0.06, 1.48, 2.18],
        lookFrom: [0.0, 1.06, -1.02],
        lookTo: [0.0, 1.04, -0.92],
        fov: 49,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealSoundproofGlassWallBedroomSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.70, 0.10, -0.98]}
        rotY={Math.PI / 2}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4210}
      />
      <OrganicStickman3D
        pos={[1.32, 0.10, -0.20]}
        rotY={0.28}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addTalkGesture(POSES.sitBackToBack, t + 1.3, 0.16)}
        time={t}
        blinkSeed={4260}
      />
    </Stage>
  );
};

/** Shot 11 — Quiet Late-Afternoon Closet Sorting: Multi-Beat `choreographPath` + Locked `twoHandsBox` `<CarriedProp>` */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.12, 0, -1.16], pose: POSES.idle },
      { at: 0.56, pos: [0.36, 0, -0.82], pose: POSES.idle },
      { at: 0.80, pos: [0.40, 0, -0.80], rotY: 0.34, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(afternoonClosetSortingLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.46, 1.46, 2.52], look: [-0.88, 1.18, -1.48], fov: 48 },
          { at: 0.54, pos: [0.08, 1.42, 2.16], look: [0.12, 1.12, -1.12], fov: 46 },
          { at: 1.0, pos: [0.36, 1.38, 1.92], look: [0.36, 1.10, -0.86], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <QuietAfternoonClosetSortingArchiveSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4211}
      />
      {/* 100% Locked Hand-Carried Archive Keepsake Box */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.34, 0.22, 0.28]} pos={[0, 0, 0]} color="#C4AE8E" />
        <Box size={[0.36, 0.035, 0.30]} pos={[0, 0.10, 0]} color="#B29A78" />
        <Box size={[0.08, 0.04, 0.29]} pos={[0, 0.02, 0]} color="#8C7456" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Pre-Grieved Departure (`packed-inner-suitcase`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TÂM LÝ HỌC CHIA LY & ĐỂ TANG CẢM XÚC"
    title="NỖI ĐAU ĐƯỢC ĐỂ TANG TRƯỚC KHI CHIA TAY"
    term="Pre-Grieved Departure · Walkaway Partner Syndrome"
    definition="Người rời đi bằng vẻ mặt bình thản nhất không phải người cạn tình trong một sớm một chiều; họ đã âm thầm khóc cạn, tự khâu vết thương và gấp gọn từng hy vọng vào chiếc vali nội tâm suốt nhiều tháng trời trước khi nói lời tạm biệt."
    motif="packed-inner-suitcase"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Surreal Mindscape #4: Twilight Memory Pier of Dimming Frames & Kneeling Over Open Inner Suitcase */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.quietRegret, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.kneelPackSuitcase, t, 0.26);
  return (
    <Stage
      look={G(surrealSuitcasePierLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 1.76, 2.86], look: [0.0, 1.24, -2.65], fov: 50 },
          { at: 0.52, pos: [-0.56, 1.38, 2.04], look: [0.0, 0.92, -1.18], fov: 47 },
          { at: 1.0, pos: [-0.24, 1.16, 1.58], look: [0.0, 0.76, -0.68], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealInnerSuitcaseMemoryPierSet time={t} u={u} />
      {/* Hà kneeling on the pier (`y = 0.15`) behind the open suitcase (`z = -0.48`), folding memories calmly */}
      <OrganicStickman3D
        pos={[0.0, 0.15, -0.96]}
        rotY={0.04}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4213}
      />
    </Stage>
  );
};

/** Shot 14 — Flashback Six Months Ago: Silent Tears Behind the Narrow Doorway Light Slit vs Absorbed Monitor Glow */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.silentSob },
      { at: 0.52, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: foreground desk at [0.92, 0, -0.86], d=0.66 (back edge -1.19) -> An sits at z=-1.31 (12cm clear!), pure seated poses!
  const anPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitGamer },
        { at: 0.54, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );
  return (
    <Stage
      look={G(flashbackDoorSlitMonitorLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.18, 1.38, 1.88],
        to: [-0.46, 1.30, 1.46],
        lookFrom: [-0.28, 1.02, -1.85],
        lookTo: [-0.72, 0.88, -2.35],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <FlashbackMidnightDoorSlitAndMonitorDeskSet time={t} u={u} />
      {/* Hà curled hugging her knees on the floor inside the warm light slit (`[-1.18, 0, -2.68]`) */}
      <OrganicStickman3D
        pos={[-1.18, 0, -2.68]}
        rotY={0.28}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addTalkGesture(POSES.sitCurlKnees, t, 0.16)}
        time={t}
        blinkSeed={4214}
      />
      {/* An absorbed in monitor light at the foreground right desk, oblivious */}
      <OrganicStickman3D
        pos={[0.92, 0.10, -1.31]}
        rotY={0.04}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={FACES.deadpan}
        pose={anPose}
        time={t}
        blinkSeed={4264}
      />
    </Stage>
  );
};

/** Shot 15 — Rainy Evening Curbside: Multi-Beat `choreographPath` + Locked `rightHandUmbrella` `<CarriedProp>` */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.42, 0, -0.32], pose: POSES.idle },
      { at: 0.32, pos: [-0.52, 0, -0.28], rotY: 0.42, pose: POSES.idle },
      { at: 1.0, pos: [1.26, 0, -0.34], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.34, face: FACES.coldDismissive, snap: 0.06 },
      { at: 0.72, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainySoloUmbrellaCurbLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.82, 1.46, 2.94],
          to: [0.34, 1.44, 2.68],
          lookFrom: [-0.36, 1.18, -0.45],
          lookTo: [0.58, 1.18, -0.45],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainyEveningSidewalkSoloUmbrellaStopSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HA_HEAD}
          hair="tuft"
          ponytail={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4215}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#B48264" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.72} shaftLen={0.76} color="#465E76" />
        </CarriedProp>
      </Stage>
      <RainOverlay count={56} opacity={0.28} />
    </AbsoluteFill>
  );
};

/** Shot 16 — Surreal Mindscape #5: Stopped Clockwork Hall & Unravelled Bridge Across Misty Chasm */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-2.12, 0.06, -0.85], [-1.32, 0.06, -0.85], u, {
    walkStart: 0.0,
    walkEnd: 0.38,
    stopPose: POSES.standReachOutHesitant,
    faceTargetRotY: Math.PI / 2,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.44, face: FACES.holdingBackTears, snap: 0.06 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(surrealUnravellingBridgeLook)}
        quality={q}
        dur={dur}
        focus={3.8}
        cam={{
          from: [-0.36, 1.66, 3.36],
          to: [-0.14, 1.54, 2.84],
          lookFrom: [-0.22, 1.24, -1.12],
          lookTo: [-0.36, 1.18, -0.96],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <SurrealUnravellingBridgeClockworkHallSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={AN_HEAD}
          hair="parted"
          hasGlasses={true}
          chestGap={true}
          face={face}
          pose={loc.moving ? loc.pose : addHeadPop(addTalkGesture(loc.pose, t, 0.24), beatPop(u, 0.44), 0.06)}
          time={t}
          blinkSeed={4216}
        />
      </Stage>
      {u > 0.40 && u < 0.72 ? <SoundRings cx={42} cy={46} count={3} opacity={0.42} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 17 — Overcast Morning Dining Table: House Key Placed on Wood — Day 300 for the Leaver, Day 1 for the Stayer */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.76, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sereneAcceptance },
      { at: 0.52, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  // Pure seated poses at x = ±1.12 (16cm outside tableW = 1.92 ends ±0.96 -> ZERO clipping!)
  return (
    <Stage
      look={G(overcastMorningKeyTableLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.08, 1.48, 2.34], look: [0.0, 1.06, -0.82], fov: 47 },
          { at: 0.50, pos: [-0.28, 1.36, 1.84], look: [0.16, 0.96, -0.82], fov: 45 },
          { at: 1.0, pos: [0.42, 1.38, 1.78], look: [-0.46, 1.06, -0.82], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <OvercastMorningKeyOnDiningTableSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.12, 0.10, -0.82]}
        rotY={Math.PI / 2}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={anFace}
        pose={addHeadPop(addTalkGesture(POSES.sitSlumpHandsDown, t, 0.18), beatPop(u, 0.46), 0.05)}
        time={t}
        blinkSeed={4217}
      />
      <OrganicStickman3D
        pos={[1.12, 0.10, -0.82]}
        rotY={-Math.PI / 2}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={addTalkGesture(POSES.sitTable, t + 1.1, 0.20)}
        time={t}
        blinkSeed={4267}
      />
      {u > 0.18 && u < 0.58 ? (
        <SpeechRibbon3D from={[0.88, 1.16, -0.82]} to={[0.08, 1.08, -0.82]} time={t} amp={0.045} />
      ) : null}
    </Stage>
  );
};

/** Shot 18 — Multi-Waypoint & Multi-Beat Dawn Stairwell Exit: Locked `rightHandSuitcase` `<CarriedProp>` While An Watches From Mezzanine */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const haLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.26, 0.86, -1.72], pose: POSES.standHoldSuitcaseRight },
      { at: 0.36, pos: [1.14, 0.0, -1.72], pose: POSES.standHoldSuitcaseRight },
      { at: 0.62, pos: [0.32, 0.0, -2.36], pose: POSES.standHoldSuitcaseRight },
      { at: 1.0, pos: [-0.08, 0.0, -4.15], pose: POSES.standHoldSuitcaseRight },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const haFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.holdingBackTears },
      { at: 0.56, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(dawnStairwellSuitcaseExitLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.62, 1.88, 1.85], look: [-0.48, 1.48, -1.68], fov: 50 },
          { at: 0.48, pos: [0.24, 1.56, 1.42], look: [0.36, 1.08, -2.06], fov: 48 },
          { at: 1.0, pos: [0.16, 1.48, 0.82], look: [-0.04, 1.14, -3.55], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <DawnApartmentStairwellSuitcaseExitSet time={t} u={u} />
      {/* An standing on the upper mezzanine landing (`y = 1.40`) leaning silently over the iron balustrade */}
      <OrganicStickman3D
        pos={[-1.68, 1.40, -1.56]}
        rotY={0.42}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={anFace}
        pose={addTalkGesture(POSES.leanRailing, t, 0.16)}
        time={t}
        blinkSeed={4218}
      />
      {/* Hà walking down the terrazzo stairs and out through the courtyard archway with locked suitcase */}
      <OrganicStickman3D
        pos={haLoc.pos}
        rotY={haLoc.rotY}
        headColor={HA_HEAD}
        hair="tuft"
        ponytail={true}
        face={haFace}
        pose={haLoc.pose}
        time={t}
        blinkSeed={4268}
      />
      <WovenScarfAccessory pos={haLoc.pos} rotY={haLoc.rotY} rootY={haLoc.pose.rootY} scarfColor="#B48264" />
      <CarriedProp state={haLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp pos={[0, 0, 0]} color="#7A5840" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 19 — The Empty Half of the Apartment: One Pair of Slippers & Rectangular Dust Gaps on the Bookshelf */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.72, 0, -0.78], [0.18, 0, -1.16], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.46,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(halfEmptyGenkanAfternoonLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.86, 1.24, 2.46],
        to: [-0.42, 1.32, 2.12],
        lookFrom: [-0.18, 1.12, -1.68],
        lookTo: [0.24, 1.14, -1.78],
        fov: 49,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <HalfEmptyGenkanSingleSlipperBookshelfSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.20)}
        time={t}
        blinkSeed={4219}
      />
    </Stage>
  );
};

/** Shot 20 — Late-Night Autumn `<StreetNoodleCartProp>`: Love Dies Not From Thunderbolts, But From Unanswered Sighs */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.warmConfession, snap: 0.07 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: folding diner table at [-0.68, 0, -0.68], d=0.66 (back edge -1.01) -> An sits at z=-1.13 (12cm clear!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitEatNoodles },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.26
  );
  return (
    <Stage
      look={G(autumnNightNoodleStallLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.98, 1.42, 2.32],
        to: [-0.52, 1.36, 1.92],
        lookFrom: [0.16, 1.12, -1.16],
        lookTo: [-0.28, 1.08, -1.04],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <AutumnNightStreetNoodleCartReflectionSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.68, 0.10, -1.13]}
        rotY={0.14}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4220}
      />
      <WovenScarfAccessory pos={[-0.68, 0.10, -1.13]} rotY={0.14} rootY={pose.rootY} scarfColor="#586E84" />
    </Stage>
  );
};

/** Shot 21 — Surreal Mindscape #6: Twilight `<CommuterTrainCar3D>` Gliding Across Starlit Mirror Sea & Memory Petals */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const trainX = -1.6 + u * 3.2;
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.54, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealMirrorSeaTrainLook)}
      quality={q}
      dur={dur}
      focus={4.1}
      cam={{
        from: [-0.92, 1.62, 3.68],
        to: [0.64, 1.54, 3.28],
        lookFrom: [-0.42, 1.36, -2.05],
        lookTo: [0.46, 1.36, -2.15],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealTwilightTrainAcrossMirrorSeaSet time={t} u={u} trainX={trainX} />
      {/* An standing quietly on the foreground shallow mirror-water platform watching the glowing train glide past */}
      <OrganicStickman3D
        pos={[-0.78, 0.02, 0.18]}
        rotY={2.86}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addTalkGesture(POSES.idle, t, 0.18)}
        time={t}
        blinkSeed={4221}
      />
      <WovenScarfAccessory pos={[-0.78, 0.02, 0.18]} rotY={2.86} scarfColor="#586E84" />
    </Stage>
  );
};

/** Shot 22 — Autumn Sunset Park Footbridge: Multi-Beat `choreographPath` + Locked `hugKeepsakeToChest` `<CarriedProp>` */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.46, 0.02, -0.62], pose: POSES.idle },
      { at: 0.48, pos: [0.12, 0.02, -0.82], pose: POSES.idle },
      { at: 0.74, pos: [0.16, 0.02, -0.86], rotY: -0.24, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(sunsetParkBridgeCatharsisLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.88, 1.48, 2.66],
        to: [0.26, 1.42, 2.22],
        lookFrom: [-0.46, 1.18, -0.92],
        lookTo: [0.14, 1.16, -1.04],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <AutumnSunsetParkFootbridgeLettingGoSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={AN_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4222}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#586E84" />
      <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Box size={[0.22, 0.15, 0.16]} pos={[0, 0, 0]} color="#7D5C44" />
        <Box size={[0.23, 0.03, 0.17]} pos={[0, 0.07, 0]} color="#664A36" />
        <Box size={[0.04, 0.04, 0.02]} pos={[0, 0.05, 0.085]} color="#D6B268" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 23 — Macro Golden-Hour Window Close-Up: Watery `shine` Eyes & Choosing Presence While Someone Still Knocks */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.44, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.74, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.20), beatPop(u, 0.44), 0.04);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroGoldenWindowPresenceLook)}
        quality={q}
        dur={dur}
        focus={1.55}
        cam={{
          from: [0.24, 1.34, 0.86],
          to: [0.12, 1.32, 0.68],
          lookFrom: [-0.04, 1.24, -0.68],
          lookTo: [-0.02, 1.25, -0.68],
          fov: 40,
          ease: "inout",
          sway: 0.05,
        }}
      >
        <MacroGoldenWindowPresenceAwakeningSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.14}
          headColor={AN_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4223}
        />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Crane Pullback Finale: Warm Evening Dinner Windows & Stepping Into an Honest Tomorrow */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.36, 0, -0.46], [0.96, 0, -0.78], u, {
    walkStart: 0.0,
    walkEnd: 0.86,
    stopPose: POSES.idle,
    faceTargetRotY: 0.24,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.46, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(244,232,210,0.56)">
      <Stage
        look={G(duskWarmWindowsBoulevardFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.52, 1.54, 2.86], look: [-0.72, 1.22, -0.82], fov: 48 },
            { at: 0.48, pos: [0.16, 2.28, 4.36], look: [0.04, 1.48, -1.68], fov: 50 },
            { at: 1.0, pos: [0.68, 3.58, 6.14], look: [0.18, 1.82, -2.85], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <CraneFinaleWarmEveningWindowsBoulevardSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={AN_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4224}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#586E84" />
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
  0.76, 0.56, 0.72, 0.62, 0.56, 0.62,
  0.60, 0.58, 0.72, 0.60, 0.56, 0.72,
  0.62, 0.58, 0.58, 0.56, 0.56, 0.52,
  0.58, 0.58, 0.56, 0.58, 0.62, 0.60,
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
      {captions && sub ? <LingSubtitle text={sub} bottom={28} /> : null}
    </AbsoluteFill>
  );
};

export const Episode42: React.FC<Episode42Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans42(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep42/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence42: React.FC<Episode42Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans42(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
