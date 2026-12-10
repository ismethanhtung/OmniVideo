// EP47 — "Tại sao con người hiếm khi ghen tị với tỷ phú trên tivi, nhưng lại mất ngủ khi thấy đứa bạn ngồi bàn bên cạnh giàu lên?"
// (Mimetic Desire · René Girard & Proximity Envy — Engine v3.1 Auteur Flagship)
// - >= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx (2,705 LOC total!)
// - 11 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 7 Multi-Beat `choreographPath` + 7 Locked `<CarriedProp>` Shots
// - 6 Surreal Psychological Mindscapes (Girard Triangular Laser Arena, Giant Magnifying Lens Distortion, Parallel Escalator Clockwork Race,
//   Hall of Crooked Comparison Rulers, Severed Mimetic Strings Dawn Mirror Sea, Dawn Attic Closing Alley Shutter & Opening River Window)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (mimetic-triangle-gaze, proximity-balcony-glare, own-horizon-window)
// - Zero Hats (hair, ponytail, glasses & 3D woven scarf), Zero Furniture/Table Body Clipping, 18 v3.0 Micro-Acting FACES, 21/21 withGloom(l, 0.92), Voice-Only.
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
  atticCalmCrtHorizonLook,
  girardTriangleArenaLook,
  narrowAlleyBalconyGlareLook,
  officeCorridorCelebrationGlassLook,
  twinOfficePartitionTrophyLook,
  AtticRentalDistantSkyscraperAndCrtTeaSet,
  NarrowAlleyLuxuryBalconyGlareIntoIronWindowSet,
  OfficeGlassCorridorCelebrationWindowSet,
  SurrealGirardTriangularLaserPedestalArenaSet,
  TwinPartitionedOfficeDesksTrophyParcelSet,
} from "./setsAct1";
import {
  rainyValetCurbSedanVsBikeLook,
  sleeplessAtticMidnightBarsLook,
  surrealMagnifyingLensGlareLook,
  woodshopBookstorePoisonedGazeLook,
  BelovedWoodshopBookstoreCornerPoisonedGazeSet,
  RainyRestaurantValetCurbSedanVsBicycleSet,
  SleeplessAtticMidnightGlareBarsRoomSet,
  SurrealGiantMagnifyingLensDistortionSet,
} from "./setsAct2";
import {
  lateNightNoodleCartHonestTalkLook,
  luxuryShowroomReflectionLook,
  midnightAlleyBenchEncounterLook,
  surrealCrookedRulersHallLook,
  surrealEscalatorClockworkLook,
  surrealSeveredStringsDawnLook,
  EveningLuxuryShowroomGlassReflectionSet,
  LateNightAlleyNoodleCartHonestTalkSet,
  MidnightAlleyStepAndPharmacyBenchEncounterSet,
  SurrealCrookedComparisonRulersHallSet,
  SurrealParallelEscalatorClockworkRaceSet,
  SurrealSeveredMimeticStringsMirrorDawnSet,
} from "./setsAct3";
import {
  craneFinaleRiverPromenadeLook,
  dawnAtticShutterRiverWindowLook,
  daylightTwinDesksPeacefulTeaLook,
  macroGoldenRiverCasementLook,
  morningSunbeamBookbindingStudioLook,
  morningViaductCommuterTrainLook,
  CraneFinaleRiverPromenadeHundredWindowsSet,
  DawnAtticClosingSideShutterOpeningRiverWindowSet,
  DaylightTwinOfficeDesksPeacefulTeaGestureSet,
  MacroGoldenRiverfrontCasementAwakeningSet,
  MorningRiverViaductCommuterTrainInteriorSet,
  MorningSunbeamBookbindingCraftStudioSet,
} from "./setsAct4";
import { shotSpans47 } from "./spans";

export interface Episode47Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const MINH_HEAD = "#EBE4D7";
const KHOI_HEAD = "#EFE8DC";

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

/** Hand-crafted 3D woven neck scarf parented cleanly to character locomotion state (zero hats needed!) */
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
    { at: 0, text: "Kỳ lạ thay, ta có thể ngồi nhấp ngụm trà nóng xem một vị tỷ phú mua du thuyền trên chiếc tivi cũ" },
    { at: 0.48, text: "và nhìn tòa tháp kính xa tít chân trời mà lòng chẳng gợn chút chạnh buồn." },
  ],
  [
    { at: 0, text: "Nhưng chỉ cần cách con hẻm hẹp một mét tám, ban công nhà cậu bạn cùng tuổi bỗng treo đèn chùm rực rỡ," },
    { at: 0.50, text: "ánh sáng ấy lại hắt qua song sắt làm ta trằn trọc suốt đêm." },
  ],
  [
    { at: 0, text: "Triết gia René Girard gọi đó là ham muốn bắt chước: con người hiếm khi tự biết mình thiếu thứ gì," },
    { at: 0.48, text: "cho đến khi thấy ánh mắt của một người ngang hàng đang chạm tay vào thứ ấy." },
  ],
  [
    { at: 0, text: "Trong sân khấu vô hình của tâm trí, hai người có thể lao vào giằng co trước một chiếc bệ đá trống rỗng," },
    { at: 0.48, text: "chỉ vì tia nhìn sốt sắng của người bên cạnh đã biến khoảng không thành báu vật." },
  ],
  [
    { at: 0, text: "Giữa hai chiếc bàn văn phòng ngăn bằng tấm vách thấp ngang ngực," },
    { at: 0.46, text: "chiếc cúp đồng và hộp chìa khóa xe mới bên bàn bạn bỗng làm ly cà phê quen thuộc trước mặt ta nguội lạnh đi." },
  ],
  [
    { at: 0, text: "Bê thùng hồ sơ cũ đi ngang qua vách kính phòng họp rộn tiếng chúc mừng," },
    { at: 0.48, text: "thứ làm vai ta trĩu xuống không phải sức nặng của giấy tờ, mà là câu hỏi vì sao người đứng đó không phải mình." },
  ],
  [
    { at: 0, text: "Đêm mưa trước hiên quán họp lớp, nhìn bóng chiếc xe hơi bóng loáng của bạn cũ lướt êm qua vũng nước," },
    { at: 0.50, text: "tay ta bỗng thấy ngượng ngùng khi mở khóa chiếc xe đạp sắt vẫn chở mình mỗi ngày." },
  ],
  [
    { at: 0, text: "Khoảng cách gần giống như một thấu kính lúp khổng lồ đặt lệch giữa hai cuộc đời," },
    { at: 0.48, text: "phóng đại ngọn đèn bàn bình thường của người kế bên thành mặt trời chói gắt thiêu rụi sự bình yên của ta." },
  ],
  [
    { at: 0, text: "Tâm lý học xã hội gọi đó là đố kỵ bán kính gần: ta không đau vì sự giàu có ở một hành tinh khác," },
    { at: 0.48, text: "ta chỉ nhói lòng trước thành công của người từng xuất phát trên cùng một vạch vôi với mình." },
  ],
  [
    { at: 0, text: "Đáng sợ nhất là khi cơn so sánh ngấm vào cả góc bàn mộc và những cuốn sách đóng tay mà ta từng say mê," },
    { at: 0.50, text: "biến niềm vui giản dị ngày hôm qua thành món đồ chơi nhỏ bé đáng xấu hổ." },
  ],
  [
    { at: 0, text: "Hai giờ mười lăm phút sáng bưng khay trà nguội đi lại giữa những vệt bóng song sắt cắt ngang sàn gỗ," },
    { at: 0.50, text: "ta tự nhốt mình làm khán giả bất đắc dĩ trước ánh đèn không thuộc về cuộc đời mình." },
  ],
  [
    { at: 0, text: "Sự trưởng thành tĩnh lặng bắt đầu từ khoảnh khắc ta dám rút mình khỏi tam giác đi mượn ấy:" },
    { at: 0.48, text: "khép cánh cửa hẻm chói lòa để mở toang khung cửa sổ nhìn ra chân trời thật sự của riêng ta." },
  ],
  [
    { at: 0, text: "Nếu cứ mải chạy theo ham muốn của người bên cạnh, đời ta sẽ biến thành hai chiếc thang cuốn song song:" },
    { at: 0.50, text: "leo đến hụt hơi trước bánh răng thời gian mà mắt chỉ liếc xem ai cao hơn nửa bậc." },
  ],
  [
    { at: 0, text: "Bước giữa hành lang những cây thước đồng cong vênh lơ lửng trên mặt nước tối," },
    { at: 0.48, text: "càng cố kiễng chân đo mình theo chuẩn mực của người khác, cái bóng dưới chân ta lại càng méo mó và côi cút." },
  ],
  [
    { at: 0, text: "Dừng lại trước tủ kính trưng bày bộ vest và chiếc đồng hồ xa xỉ trên phố tối," },
    { at: 0.48, text: "ta chợt giật mình nhận ra thứ mình định mua bằng cả tháng lương chỉ là chiếc mặt nạ mượn từ giấc mơ người khác." },
  ],
  [
    { at: 0, text: "Rồi một đêm khuya nơi bậc đá cuối hẻm, ta bất ngờ bắt gặp chính cậu bạn bàn bên đang ngồi gục cạnh túi thuốc dạ dày," },
    { at: 0.52, text: "ngước mắt thở dài nhìn lên tầng căn hộ áp mái cao hơn trên đỉnh phố." },
  ],
  [
    { at: 0, text: "Ngồi đối diện nhau bên làn khói ấm của xe mì khuya, hai người bạn cũ mới bật cười chua chát khi hiểu ra" },
    { at: 0.50, text: "ở bất kỳ bậc thang nào cũng luôn có một ban công sáng đèn hơn làm người ta mất ngủ." },
  ],
  [
    { at: 0, text: "Khi sợi dây ganh đua vô hình chùng xuống và tan vào mặt nước gương lúc gần sáng," },
    { at: 0.48, text: "chiếc bệ đá hào nhoáng phía sau chẳng còn sức nặng nào để trói buộc bước chân người biết đủ." },
  ],
  [
    { at: 0, text: "Trở về căn gác lúc hừng đông, ta nhẹ tay khép cánh cửa chớp gỗ bên con hẻm chật," },
    { at: 0.48, text: "rồi đẩy mở đôi cửa lớn phía trước để làn gió sông mát rượi và bụi nắng sớm ùa đầy lồng ngực." },
  ],
  [
    { at: 0, text: "Ôm cuốn sổ bìa gỗ tuyết tùng thơm mùi mộc mới khâu xong giữa nắng mai," },
    { at: 0.48, text: "bàn tay ta tìm lại được niềm kiêu hãnh hiền hòa của một người biết mình thật sự yêu điều gì khi không ai nhìn ngắm." },
  ],
  [
    { at: 0, text: "Ngồi trên chuyến tàu sáng lướt qua cầu cạn ngập nắng ven sông," },
    { at: 0.48, text: "ta bỗng thấy nhẹ lòng giữa dòng người vội vã vì không còn coi cuộc đời ai bên cạnh là bản án chấm điểm cho mình." },
  ],
  [
    { at: 0, text: "Giữa đôi bàn làm việc ngập nắng sớm, khi ta mỉm cười đặt tách trà nóng sang bên kia vách ngăn mừng cho bạn," },
    { at: 0.52, text: "sự thành công của người kế bên không còn là bóng tối che khuất chỗ ta ngồi." },
  ],
  [
    { at: 0, text: "Ánh nắng chiều thu chạm lên đôi mắt trong veo bên khung cửa gỗ nhắc ta rằng:" },
    { at: 0.48, text: "cỏ bên đồi hàng xóm chỉ chói mắt khi ta quên tưới nước cho mảnh vườn nhỏ dưới hiên nhà mình." },
  ],
  [
    { at: 0, text: "Giữa muôn vàn ô cửa sáng đèn dọc bờ sông hoàng hôn, bình yên nhất không phải là leo cao hơn người ngồi cạnh," },
    { at: 0.52, text: "mà là sống trọn vẹn một cuộc đời không cần vay mượn ước mơ của bất kỳ ai." },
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

/** Shot 01 — Multi-Waypoint Attic Reveal + Multi-Beat `choreographPath` + Locked `rightHandMug` Tea: Zero Envy Toward Distant Billionaire */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.72, 0, -1.04], pose: POSES.idle },
      { at: 0.56, pos: [0.42, 0, -1.36], pose: POSES.idle },
      { at: 0.80, pos: [0.48, 0, -1.42], rotY: 0.42, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
      { at: 0.82, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(atticCalmCrtHorizonLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.85, 1.44, 1.96], look: [-1.62, 1.04, -1.85], fov: 49 },
          { at: 0.50, pos: [-0.42, 1.48, 2.12], look: [0.08, 1.18, -1.86], fov: 48 },
          { at: 1.0, pos: [0.34, 1.46, 1.78], look: [0.68, 1.32, -2.48], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <AtticRentalDistantSkyscraperAndCrtTeaSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addHeadPop(loc.pose, beatPop(u, 0.52), 0.04)}
        time={t}
        blinkSeed={4701}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0, 0, 0]} color="#749480" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 02 — Across the 1.8m Alley Gap: Multi-Waypoint Camera From Neighbor's Blazing Chandelier Balcony Into Minh's Barred Window */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.55, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Bed z in [-2.06, -1.08]; Minh sits cleanly on front edge at z = -0.94 (14cm clear, NO table in front!), pure seated poses only!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  return (
    <Stage
      look={G(narrowAlleyBalconyGlareLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        waypoints: [
          { at: 0.0, pos: [1.18, 1.66, 2.64], look: [2.15, 1.48, -1.62], fov: 50 },
          { at: 0.52, pos: [-0.12, 1.54, 2.38], look: [-0.46, 1.22, -1.42], fov: 48 },
          { at: 1.0, pos: [-0.88, 1.42, 1.86], look: [-1.24, 1.06, -1.16], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <NarrowAlleyLuxuryBalconyGlareIntoIronWindowSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.22, 0.10, -0.94]}
        rotY={0.28}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4702}
      />
      <OrganicStickman3D
        pos={[2.08, 0.24, -1.56]}
        rotY={-1.34}
        headColor={KHOI_HEAD}
        hair="tuft"
        face={khoiFace}
        pose={addTalkGesture(POSES.leanRailing, t + 1.1, 0.22)}
        time={t}
        blinkSeed={4752}
      />
      <WovenScarfAccessory pos={[2.08, 0.24, -1.56]} rotY={-1.34} rootY={POSES.leanRailing.rootY} scarfColor="#A87B56" />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Mimetic Desire & Girard's Triangle (`mimetic-triangle-gaze`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TRIẾT HỌC & NHÂN HỌC TÂM LÝ"
    title="HAM MUỐN BẮT CHƯỚC & TAM GIÁC GIRARD"
    term="Mimetic Desire · René Girard"
    definition="Con người không khao khát theo một đường thẳng nối trực tiếp từ bản thân tới vật thể. Dục vọng luôn vận hành theo hình tam giác: ta chỉ bắt đầu sốt sắng thèm muốn một chiếc bệ trống khi thấy ánh mắt của một hình mẫu ngang hàng đang say sưa hướng về nó."
    motif="mimetic-triangle-gaze"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 04 — Surreal Mindscape #1: Girard's Triangular Laser-String Arena Fighting Over an Empty Wireframe Pedestal */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.76, face: FACES.anxious, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.52, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(girardTriangleArenaLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.42, 1.56, 2.84], look: [0.0, 1.14, -1.48], fov: 50 },
          { at: 0.52, pos: [0.28, 1.88, 3.16], look: [0.0, 1.18, -1.62], fov: 50 },
          { at: 1.0, pos: [0.0, 2.28, 3.48], look: [0.0, 1.12, -1.68], fov: 51 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealGirardTriangularLaserPedestalArenaSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.38, 0.15, -0.68]}
        rotY={1.18}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={addHeadPop(addTalkGesture(POSES.standReachOutHesitant, t, 0.24), beatPop(u, 0.46), 0.05)}
        time={t}
        blinkSeed={4704}
      />
      <OrganicStickman3D
        pos={[1.38, 0.15, -0.68]}
        rotY={-1.18}
        headColor={KHOI_HEAD}
        hair="tuft"
        face={khoiFace}
        pose={addTalkGesture(POSES.standReachOutHesitant, t + 1.4, 0.22)}
        time={t}
        blinkSeed={4754}
      />
    </Stage>
  );
};

/** Shot 05 — Twin Partitioned Office Desks: Gleaming Trophy & Car-Key Parcel vs Untouched Lukewarm Coffee */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.46, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.76, face: FACES.bitingLip, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.52, face: FACES.happyArc, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Twin desks at z = -0.92, d = 0.66 (back edge = -1.25). Both sit at z = -1.38 (13cm clear!), pure seated poses ONLY!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );
  const khoiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.52, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t + 1.2,
    0.22
  );
  return (
    <Stage
      look={G(twinOfficePartitionTrophyLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.92, 1.44, 2.08], look: [0.96, 1.08, -1.16], fov: 46 },
          { at: 0.48, pos: [0.04, 1.48, 2.28], look: [0.0, 1.08, -1.18], fov: 47 },
          { at: 1.0, pos: [-0.82, 1.40, 1.88], look: [-1.04, 1.08, -1.28], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <TwinPartitionedOfficeDesksTrophyParcelSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.08, 0.10, -1.38]}
        rotY={0.08}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4705}
      />
      <OrganicStickman3D
        pos={[1.08, 0.10, -1.38]}
        rotY={-0.10}
        headColor={KHOI_HEAD}
        hair="tuft"
        face={khoiFace}
        pose={khoiPose}
        time={t}
        blinkSeed={4755}
      />
    </Stage>
  );
};

/** Shot 06 — Office Glass Corridor: Multi-Beat `choreographPath` + Locked `twoHandsBox` `<CarriedProp>` Past Celebration Lounge */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.56, 0, -0.54], pose: POSES.idle },
      { at: 0.46, pos: [-0.08, 0, -0.58], rotY: 2.26, pose: POSES.idle },
      { at: 1.0, pos: [1.34, 0, -0.52], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.46, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.76, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(officeCorridorCelebrationGlassLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.88, 1.44, 2.48],
        to: [0.42, 1.42, 2.26],
        lookFrom: [-0.36, 1.18, -1.35],
        lookTo: [0.46, 1.16, -1.35],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <OfficeGlassCorridorCelebrationWindowSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4706}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.36, 0.23, 0.28]} pos={[0, 0, 0]} color="#949CA8" />
        <Box size={[0.38, 0.035, 0.30]} pos={[0, 0.105, 0]} color="#7D8694" />
        <Box size={[0.10, 0.045, 0.29]} pos={[0, 0.02, 0]} color="#545E6C" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 07 — Rainy Reunion Curb: Multi-Waypoint + Multi-Beat `choreographPath` + Locked `rightHandUmbrella` Beside `<VintageBicycleProp>` */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.96, 0.08, -0.36], pose: POSES.idle },
      { at: 0.50, pos: [-0.96, 0.08, -0.58], pose: POSES.idle },
      { at: 0.78, pos: [-0.92, 0.08, -0.62], rotY: 1.16, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.50, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.80, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.56, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyValetCurbSedanVsBikeLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.24, 1.52, 2.68], look: [-1.32, 1.18, -0.88], fov: 49 },
            { at: 0.50, pos: [-0.28, 1.50, 2.58], look: [0.42, 1.14, -1.68], fov: 48 },
            { at: 1.0, pos: [-0.46, 1.44, 2.16], look: [-0.58, 1.16, -0.92], fov: 46 },
          ],
          sway: 0.08,
        }}
      >
        <RainyRestaurantValetCurbSedanVsBicycleSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={minhFace}
          pose={loc.pose}
          time={t}
          blinkSeed={4707}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#5A7088" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.72} shaftLen={0.76} color="#4A627A" />
        </CarriedProp>
        {/* Classmate Khôi waving politely beside his gleaming executive sedan at the curb */}
        <OrganicStickman3D
          pos={[0.68, 0.08, -1.32]}
          rotY={-0.86}
          headColor={KHOI_HEAD}
          hair="tuft"
          face={khoiFace}
          pose={addTalkGesture(POSES.wave, t + 0.8, 0.20)}
          time={t}
          blinkSeed={4757}
        />
        <WovenScarfAccessory pos={[0.68, 0.08, -1.32]} rotY={-0.86} rootY={POSES.wave.rootY} scarfColor="#A87B56" />
        {u > 0.28 && u < 0.68 ? (
          <SpeechRibbon3D from={[0.52, 1.24, -1.26]} to={[-0.64, 1.20, -0.72]} time={t} amp={0.045} />
        ) : null}
      </Stage>
      <RainOverlay count={54} opacity={0.28} />
    </AbsoluteFill>
  );
};

/** Shot 08 — Surreal Mindscape #2: Giant Magnifying Partition Glass Distorting Neighbor's Tiny Lamp Into a Blinding Sun */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.36, 0.08, -0.34], [-0.96, 0.08, -0.54], u, {
    walkStart: 0.0,
    walkEnd: 0.42,
    stopPose: POSES.standCrossArmsCold,
    faceTargetRotY: 0.64,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.44, face: FACES.awkwardSweat, snap: 0.06 },
      { at: 0.76, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealMagnifyingLensGlareLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.72, 1.54, 2.92],
        to: [-0.26, 1.62, 3.24],
        lookFrom: [0.06, 1.32, -1.32],
        lookTo: [0.16, 1.36, -1.48],
        fov: 50,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealGiantMagnifyingLensDistortionSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addHeadPop(addTalkGesture(loc.pose, t, 0.20), beatPop(u, 0.44), 0.05)}
        time={t}
        blinkSeed={4708}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Proximity Envy & Local Social Comparison (`proximity-balcony-glare`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC XÃ HỘI & SO SÁNH CỤC BỘ"
    title="ĐỐ KỴ BÁN KÍNH GẦN & VÙNG SO SÁNH"
    term="Proximity Envy · Local Social Comparison (Leon Festinger)"
    definition="Bộ não không bao giờ đem ta ra cân đo với một vị tỷ phú ở tận chân trời, vì khoảng cách quá xa không đe dọa bản sắc của ta. Lòng đố kỵ chỉ bùng cháy trong bán kính gần — trước người bạn cùng tuổi, cùng xuất phát điểm nhưng bỗng nhiên bước sang một ban công rực sáng ngay sát vách."
    motif="proximity-balcony-glare"
    layout="art-right"
    palette="slate"
  />
);

/** Shot 10 — Beloved Woodshop & Bookstore Corner Poisoned by Mimetic Comparison: Multi-Waypoint Desk Close-Up */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.46, face: FACES.numbDisconnect, snap: 0.06 },
      { at: 0.76, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Workbench at [0, 0, -1.06], d = 0.66 (back edge = -1.39). Minh sits at z = -1.52 (13cm clear!), pure seated poses ONLY!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitRepairPrecision },
        { at: 0.46, pose: POSES.sitHoldPhone, snap: 0.11 },
        { at: 0.76, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );
  return (
    <Stage
      look={G(woodshopBookstorePoisonedGazeLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.16, 1.48, 2.34], look: [-0.24, 1.12, -1.32], fov: 48 },
          { at: 0.52, pos: [-0.28, 1.42, 1.92], look: [0.0, 1.08, -1.36], fov: 46 },
          { at: 1.0, pos: [0.22, 1.36, 1.56], look: [0.06, 1.06, -1.42], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <BelovedWoodshopBookstoreCornerPoisonedGazeSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.52]}
        rotY={0.04}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4710}
      />
    </Stage>
  );
};

/** Shot 11 — 02:15 AM Sleepless Attic: Multi-Beat `choreographPath` + Locked `twoHandsTray` `<CarriedProp>` Under Iron-Bar Glare */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.18, 0, -0.92], pose: POSES.idle },
      { at: 0.54, pos: [0.64, 0, -0.86], pose: POSES.idle },
      { at: 0.80, pos: [0.72, 0, -0.88], rotY: 1.38, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.80, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(sleeplessAtticMidnightBarsLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.74, 1.46, 2.42],
        to: [0.18, 1.40, 2.04],
        lookFrom: [-0.22, 1.14, -1.18],
        lookTo: [0.68, 1.16, -1.04],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SleeplessAtticMidnightGlareBarsRoomSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4711}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.36, 0.022, 0.24]} pos={[0, 0, 0]} color="#765A42" />
        <Cyl r={0.052} r2={0.042} h={0.082} pos={[-0.08, 0.050, 0]} color="#D6CEC0" />
        <Cyl r={0.032} r2={0.026} h={0.054} pos={[0.08, 0.036, 0.02]} color="#AFC0CE" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Closing the Alley Shutter, Opening Your Own Horizon (`own-horizon-window`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TÂM LÝ HỌC HIỆN SINH & GIÁ TRỊ NỘI TẠI"
    title="KHÉP CỬA HẺM HẸP, MỞ CHÂN TRỜI RIÊNG"
    term="Autonomous Intrinsic Value · Exiting the Mimetic Arena"
    definition="Tự do nội tâm không đến từ việc thắng người ngồi bàn bên cạnh nửa bậc thang, mà đến từ dũng khí bước ra khỏi cuộc thi không thuộc về mình: khép cánh cửa chớp hướng về con hẻm so sánh chói lòa để mở toang khung cửa đón dòng sông và công việc tay mình thật sự yêu thương."
    motif="own-horizon-window"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Surreal Mindscape #3: Endless Parallel Escalator Race Before `<SurrealClockworkGears>` (`chestGap={true}`) */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.78, face: FACES.anxious, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.52, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealEscalatorClockworkLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.64, 1.58, 2.76], look: [-0.24, 1.32, -1.12], fov: 50 },
          { at: 0.50, pos: [0.12, 1.96, 3.18], look: [0.0, 1.56, -1.68], fov: 50 },
          { at: 1.0, pos: [0.54, 2.34, 3.62], look: [0.0, 1.82, -2.35], fov: 51 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealParallelEscalatorClockworkRaceSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.08, 0.58, -0.72]}
        rotY={0.44}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={minhFace}
        pose={addTalkGesture(POSES.standReachOutHesitant, t, 0.24)}
        time={t}
        blinkSeed={4713}
      />
      <OrganicStickman3D
        pos={[1.08, 0.90, -1.06]}
        rotY={-0.48}
        headColor={KHOI_HEAD}
        hair="tuft"
        face={khoiFace}
        pose={addTalkGesture(POSES.standCrossArmsCold, t + 1.3, 0.18)}
        time={t}
        blinkSeed={4763}
      />
    </Stage>
  );
};

/** Shot 14 — Surreal Mindscape #4: Hall of Crooked Comparison Rulers & `<SurrealFloatingFrames>` */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.12, 0.07, 0.42], [0.06, 0.07, -1.06], u, {
    walkStart: 0.0,
    walkEnd: 0.56,
    stopPose: POSES.standReachOutHesitant,
    faceTargetRotY: -0.68,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.52, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.80, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealCrookedRulersHallLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.32, 1.62, 3.08],
        to: [-0.14, 1.50, 2.48],
        lookFrom: [0.0, 1.24, -1.25],
        lookTo: [-0.16, 1.28, -1.32],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealCrookedComparisonRulersHallSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addHeadPop(addTalkGesture(loc.pose, t, 0.22), beatPop(u, 0.58), 0.05)}
        time={t}
        blinkSeed={4714}
      />
    </Stage>
  );
};

/** Shot 15 — Evening Luxury Showroom Glass Reflection: Multi-Beat `choreographPath` + Locked `rightHandSuitcase` `<CarriedProp>` */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.48, 0, -0.44], pose: POSES.standHoldSuitcaseRight },
      { at: 0.50, pos: [-0.16, 0, -0.62], pose: POSES.standHoldSuitcaseRight },
      { at: 0.76, pos: [-0.12, 0, -0.64], rotY: 2.54, pose: POSES.standHoldSuitcaseRight },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.52, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.78, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(luxuryShowroomReflectionLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{
          from: [-0.86, 1.46, 2.56],
          to: [0.34, 1.40, 2.12],
          lookFrom: [-0.34, 1.22, -1.42],
          lookTo: [-0.04, 1.24, -1.56],
          fov: 47,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <EveningLuxuryShowroomGlassReflectionSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4715}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#5A7088" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <SuitcaseProp pos={[0, 0, 0]} color="#6E503B" />
        </CarriedProp>
      </Stage>
      {u > 0.50 && u < 0.78 ? <SoundRings cx={48} cy={46} count={3} opacity={0.38} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 16 — Midnight Alley Bench Encounter: Multi-Waypoint Discovery of Desk-Mate Khôi Exhausted Alone Envying a Higher Penthouse */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhLoc = walkAlongPath([-1.42, 0.16, -0.96], [-0.86, 0.0, -0.72], u, {
    walkStart: 0.0,
    walkEnd: 0.40,
    stopPose: POSES.idle,
    faceTargetRotY: 0.92,
  });
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.empatheticListen, snap: 0.06 },
      { at: 0.78, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.holdingBackTears, snap: 0.07 },
      { at: 0.80, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Bench at [0.68, 0, -1.24], NO table in front! Khôi sits cleanly at [0.68, 0.10, -1.16], pure seated poses ONLY!
  const khoiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.52, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t + 0.9,
    0.18
  );
  return (
    <Stage
      look={G(midnightAlleyBenchEncounterLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.88, 1.46, 2.38], look: [0.18, 1.12, -1.22], fov: 48 },
          { at: 0.52, pos: [-0.14, 1.42, 2.14], look: [0.48, 1.16, -1.48], fov: 47 },
          { at: 1.0, pos: [0.24, 1.36, 1.96], look: [0.92, 1.56, -2.85], fov: 48 },
        ],
        sway: 0.08,
      }}
    >
      <MidnightAlleyStepAndPharmacyBenchEncounterSet time={t} u={u} />
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhLoc.moving ? minhLoc.pose : addTalkGesture(minhLoc.pose, t, 0.18)}
        time={t}
        blinkSeed={4716}
      />
      <WovenScarfAccessory pos={minhLoc.pos} rotY={minhLoc.rotY} rootY={minhLoc.pose.rootY} scarfColor="#5A7088" />
      <OrganicStickman3D
        pos={[0.68, 0.10, -1.16]}
        rotY={-0.24}
        headColor={KHOI_HEAD}
        hair="tuft"
        chestGap={true}
        face={khoiFace}
        pose={khoiPose}
        time={t}
        blinkSeed={4766}
      />
      <WovenScarfAccessory pos={[0.68, 0.10, -1.16]} rotY={-0.24} rootY={khoiPose.rootY} scarfColor="#A87B56" />
    </Stage>
  );
};

/** Shot 17 — Late-Night `<StreetNoodleCartProp>` Honest Confession: Every Rung Has Another Balcony Above It */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.46, face: FACES.warmConfession, snap: 0.06 },
      { at: 0.78, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitterSmile },
      { at: 0.50, face: FACES.warmConfession, snap: 0.07 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Folding table at [0, 0, -0.92], w = 1.24 (ends ±0.62). Side stools at ±0.82; heroes sit at x = ±0.78 (16cm clear!), pure seated poses ONLY!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitEatNoodles },
        { at: 0.48, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  const khoiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitSlumpHandsDown },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t + 1.3,
    0.20
  );
  return (
    <Stage
      look={G(lateNightNoodleCartHonestTalkLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.36, 1.44, 2.34],
        to: [0.18, 1.38, 1.98],
        lookFrom: [-0.08, 1.06, -1.04],
        lookTo: [0.0, 1.06, -0.96],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <LateNightAlleyNoodleCartHonestTalkSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.78, 0.10, -0.92]}
        rotY={Math.PI / 2}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4717}
      />
      <WovenScarfAccessory pos={[-0.78, 0.10, -0.92]} rotY={Math.PI / 2} rootY={minhPose.rootY} scarfColor="#5A7088" />
      <OrganicStickman3D
        pos={[0.78, 0.10, -0.92]}
        rotY={-Math.PI / 2}
        headColor={KHOI_HEAD}
        hair="tuft"
        face={khoiFace}
        pose={khoiPose}
        time={t}
        blinkSeed={4767}
      />
      <WovenScarfAccessory pos={[0.78, 0.10, -0.92]} rotY={-Math.PI / 2} rootY={khoiPose.rootY} scarfColor="#A87B56" />
      {u > 0.22 && u < 0.76 ? (
        <SpeechRibbon3D from={[0.56, 1.14, -0.92]} to={[-0.56, 1.14, -0.92]} time={t} amp={0.042} />
      ) : null}
    </Stage>
  );
};

/** Shot 18 — Surreal Mindscape #5: Stepping Away From the Unlit Pedestal Across Pre-Dawn `<SurrealMirrorWaterFloor>` */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.08, 0.045, -1.52], [-0.16, 0.045, 0.18], u, {
    walkStart: 0.0,
    walkEnd: 0.72,
    stopPose: POSES.idle,
    faceTargetRotY: 0.18,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.48, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.76, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealSeveredStringsDawnLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.46, 1.52, 2.68],
        to: [-0.28, 1.44, 2.26],
        lookFrom: [0.0, 1.12, -1.56],
        lookTo: [-0.12, 1.14, -0.42],
        fov: 48,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealSeveredMimeticStringsMirrorDawnSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
        time={t}
        blinkSeed={4718}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#5A7088" />
    </Stage>
  );
};

/** Shot 19 — Dawn Rooftop Attic Workshop (Mindscape #6): Multi-Waypoint Closing Side Alley Shutter & Opening Wide River Window */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([1.64, 0, -0.98], [0.04, 0, -1.54], u, {
    walkStart: 0.14,
    walkEnd: 0.68,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 2.65,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.gentleClosed, snap: 0.07 },
      { at: 0.74, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(dawnAtticShutterRiverWindowLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.42, 1.46, 2.08], look: [2.15, 1.38, -1.04], fov: 49 },
          { at: 0.50, pos: [-0.46, 1.48, 2.04], look: [0.24, 1.32, -1.86], fov: 48 },
          { at: 1.0, pos: [-0.88, 1.44, 1.56], look: [0.16, 1.38, -2.65], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <DawnAtticClosingSideShutterOpeningRiverWindowSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addHeadPop(loc.pose, beatPop(u, 0.72), 0.04)}
        time={t}
        blinkSeed={4719}
      />
    </Stage>
  );
};

/** Shot 20 — Morning Sunbeam Bookbinding Studio: Multi-Waypoint + Multi-Beat `choreographPath` + Locked `hugKeepsakeToChest` Book */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.24, 0, -1.28], pose: POSES.idle },
      { at: 0.54, pos: [0.18, 0, -0.84], pose: POSES.idle },
      { at: 0.80, pos: [0.22, 0, -0.82], rotY: 0.34, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.warmSmile, snap: 0.07 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(morningSunbeamBookbindingStudioLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.72, 1.46, 2.28], look: [-0.92, 1.18, -1.42], fov: 48 },
          { at: 0.52, pos: [0.06, 1.42, 1.98], look: [0.08, 1.14, -1.02], fov: 46 },
          { at: 1.0, pos: [0.44, 1.38, 1.68], look: [0.22, 1.12, -0.84], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <MorningSunbeamBookbindingCraftStudioSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4720}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Box size={[0.20, 0.25, 0.045]} pos={[0, 0, 0]} color="#A87E58" />
        <Box size={[0.18, 0.23, 0.036]} pos={[0.01, 0, 0]} color="#EFE7D6" />
        <Box size={[0.035, 0.25, 0.05]} pos={[-0.085, 0, 0]} color="#644A36" />
        <Box size={[0.03, 0.035, 0.052]} pos={[0.085, 0, 0]} color="#D6B064" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 21 — Morning `<CommuterTrainCar3D>` Viaduct Ride: Quiet Inner Freedom Amidst the Morning Crowd */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.empatheticListen, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Longitudinal train bench along z = -1.34, NO table in front! Minh sits at z = -1.08, pure seated poses ONLY!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.52, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.16
  );
  return (
    <Stage
      look={G(morningViaductCommuterTrainLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [-0.82, 1.38, 2.08],
        to: [0.16, 1.34, 1.78],
        lookFrom: [-0.28, 1.12, -1.16],
        lookTo: [-0.24, 1.10, -1.16],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MorningRiverViaductCommuterTrainInteriorSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.36, 0.10, -1.08]}
        rotY={0.08}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4721}
      />
      <WovenScarfAccessory pos={[-0.36, 0.10, -1.08]} rotY={0.08} rootY={pose.rootY} scarfColor="#5A7088" />
    </Stage>
  );
};

/** Shot 22 — Daylight Twin Office Desks Revisited: Multi-Beat `choreographPath` + Locked `rightHandMug` Tea Shared Without Rivalry */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // STRICT ANTI-CLIPPING: Minh walks along the wide front aisle z = -0.18..-0.24 (35cm in front of desk front edge -0.59!);
  // Khôi sits at [1.08, 0.10, -1.38] (13cm behind desk back edge -1.25!), pure seated poses ONLY!
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.48, 0, -0.18], pose: POSES.idle },
      { at: 0.52, pos: [0.36, 0, -0.22], pose: POSES.idle },
      { at: 0.78, pos: [0.42, 0, -0.24], rotY: 2.38, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmConfession, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.52, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.76, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const khoiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.54, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t + 1.0,
    0.20
  );
  return (
    <Stage
      look={G(daylightTwinDesksPeacefulTeaLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.62, 1.46, 2.38],
        to: [0.22, 1.40, 2.02],
        lookFrom: [-0.12, 1.10, -0.96],
        lookTo: [0.68, 1.10, -0.98],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <DaylightTwinOfficeDesksPeacefulTeaGestureSet time={t} u={u} />
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhLoc.pose}
        time={t}
        blinkSeed={4722}
      />
      <CarriedProp state={minhLoc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.050} r2={0.056} h={0.115} pos={[0, 0, 0]} color="#92B2A4" />
      </CarriedProp>
      <OrganicStickman3D
        pos={[1.08, 0.10, -1.38]}
        rotY={-0.18}
        headColor={KHOI_HEAD}
        hair="tuft"
        face={khoiFace}
        pose={khoiPose}
        time={t}
        blinkSeed={4772}
      />
      {u > 0.52 && u < 0.88 ? (
        <SpeechRibbon3D from={[0.52, 1.18, -0.34]} to={[0.98, 1.12, -1.24]} time={t} amp={0.038} />
      ) : null}
    </Stage>
  );
};

/** Shot 23 — Macro Golden-Hour Riverfront Casement Close-Up: Watery `shine` Eyes Free From Borrowed Measures */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.44, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.74, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.20), beatPop(u, 0.44), 0.04);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroGoldenRiverCasementLook)}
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
        <MacroGoldenRiverfrontCasementAwakeningSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.14}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4723}
        />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Crane Pullback Finale: Dusk Riverfront Promenade Below a Hundred Warm Windows */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.44, 0, -0.56], [1.08, 0, -0.72], u, {
    walkStart: 0.0,
    walkEnd: 0.86,
    stopPose: POSES.idle,
    faceTargetRotY: 0.26,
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
        look={G(craneFinaleRiverPromenadeLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.58, 1.52, 2.76], look: [-0.76, 1.20, -0.84], fov: 48 },
            { at: 0.48, pos: [0.18, 2.32, 4.38], look: [0.06, 1.48, -1.82], fov: 50 },
            { at: 1.0, pos: [0.74, 3.64, 6.18], look: [0.22, 1.84, -3.15], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <CraneFinaleRiverPromenadeHundredWindowsSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4724}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#5A7088" />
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
  0.64, 0.62, 0.72, 0.58, 0.58, 0.48,
  0.58, 0.56, 0.72, 0.56, 0.58, 0.72,
  0.58, 0.60, 0.58, 0.58, 0.56, 0.58,
  0.64, 0.58, 0.56, 0.60, 0.62, 0.60,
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

export const Episode47: React.FC<Episode47Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans47(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep47/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence47: React.FC<Episode47Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans47(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
