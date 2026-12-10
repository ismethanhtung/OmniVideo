// EP48 — "Nghịch lý ‘Người tốt nổi giận’: Tại sao một người hiền lành suốt 10 năm chỉ cần từ chối 1 lần sẽ lập tức bị coi là kẻ xấu,
// còn kẻ xấu chỉ cần tử tế 1 lần lại được tung hô như thánh nhân?"
// (Expectation Anchoring & Gain-Loss Asymmetry · Elliot Aronson — Engine v3.1 Auteur Flagship)
// - >= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx (2,744 LOC total!)
// - 12 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 8 Multi-Beat `choreographPath` + 8 Locked `<CarriedProp>` Shots
// - 7 Surreal Psychological & Symbolic Spaces (Monumental 99-Bricks Scale, Human-Plank Footbridge, Twin Contrast Scales,
//   99 Porcelain Teacup Gallery, Equilibrium Scale Boardwalk, Sunlit Carpenter Brass-Latch Threshold, Dawn Mirror-Water Train)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (ninety-nine-white-bricks, villain-single-candle, healthy-thorn-boundary)
// - Zero Hats (hair, ponytail, glasses, bowtie & 3D woven scarf), Zero Furniture/Table Body Clipping, 18 v3.0 FACES, 21/21 withGloom(l, 0.92), Voice-Only.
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
  lateNightMailroomCopierLook,
  overtimePantryTrayLook,
  rainyCourtyardMovingStepsLook,
  rainyPorchRefusalColdLook,
  surrealBricksScaleAbyssLook,
  LateNightOfficePhotocopyMailroomSet,
  OvertimePantryTeaCorridorSet,
  RainyCourtyardFeverishRefusalTurnColdSet,
  RainyCourtyardMovingDayWetStepsSet,
  SurrealNinetyNineBricksScaleAbyssSet,
} from "./setsAct1";
import {
  courtyardBanquetCandleApplauseLook,
  feverishMidnightKitchenLook,
  loungeSingleCandlePedestalLook,
  surrealHumanFootbridgeLook,
  CourtyardBanquetHarshCharacterApplauseSet,
  FeverishMidnightKitchenThermometerSet,
  LoungeCorridorSingleCandlePedestalWalkSet,
  SurrealHumanPlankFootbridgeChasmSet,
} from "./setsAct2";
import {
  childhoodHomeworkDeskLook,
  duskOfficeCalmRefusalLook,
  rainyAlleyWetShoulderLook,
  sunsetCorridorOnTimeExitLook,
  surrealPorcelainGalleryLook,
  surrealTwinScalesContrastLook,
  ChildhoodHomeworkDeskReportCardMemorySet,
  DuskOfficeCorridorWalkingOutOnTimeSet,
  QuietEveningOfficeDeskDecliningOvertimeSet,
  RainyAlleySharedUmbrellaWetShoulderSet,
  SurrealPorcelainTeacupGallerySet,
  SurrealTwinMonumentalScalesContrastSet,
} from "./setsAct3";
import {
  autumnNoodleStallHonestFriendLook,
  macroMorningBrassLatchLook,
  morningCarpenterThresholdLook,
  morningThresholdBoulevardFinaleLook,
  surrealDawnMirrorTrainLook,
  surrealEquilibriumBoardwalkLook,
  AutumnEveningNoodleCartHonestFriendSet,
  CraneFinaleMorningCourtyardBoulevardSet,
  MacroMorningDoorwayBrassLatchSmileSet,
  MorningCarpenterWorkshopThresholdDoorwaySet,
  SurrealMirrorDawnTrainHonestPassengersSet,
  SurrealUnlatchedBalanceScaleEquilibriumSet,
} from "./setsAct4";
import { shotSpans48 } from "./spans";

export interface Episode48Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const KHOI_HEAD = "#EBE4D7";
const VU_HEAD = "#E4DDD0";
const LINH_HEAD = "#EFE8DC";
const DUC_HEAD = "#E7E0D3";
const MAI_HEAD = "#ECE5D8";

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
    { at: 0, text: "Mười giờ bốn mươi lăm phút đêm nơi phòng văn thư vắng lặng," },
    { at: 0.48, text: "người hiền lành nhất vẫn lặng lẽ ôm chồng hồ sơ nặng trĩu giùm những đồng nghiệp đã ra về tự lúc nào." },
  ],
  [
    { at: 0, text: "Họ bưng từng khay trà nóng đi qua dãy bàn làm việc, gật đầu nhận lấy mọi phần việc không tên" },
    { at: 0.50, text: "bằng nụ cười nhẫn nại đến mức chẳng ai còn nhớ nói lời cảm ơn." },
  ],
  [
    { at: 0, text: "Tâm lý học nhận thức gọi đó là hiệu ứng neo kỳ vọng:" },
    { at: 0.46, text: "khi lòng tốt lặp lại đủ lâu không điều kiện, chín mươi chín lần hy sinh sẽ bị hạ cấp thành nghĩa vụ mặc định." },
  ],
  [
    { at: 0, text: "Trên cán cân vô hình của lòng người, chín mươi chín viên gạch trắng xếp ròng rã suốt mười năm" },
    { at: 0.50, text: "bỗng chốc nhẹ bẫng trước sức nặng của một viên sỏi đen duy nhất." },
  ],
  [
    { at: 0, text: "Những chiều mưa dầm chuyển nhà nơi sân khu tập thể," },
    { at: 0.46, text: "vẫn là đôi vai gầy ấy một mình khiêng từng thùng giấy ướt sũng bước lên bậc tam cấp trơn trượt không than thở." },
  ],
  [
    { at: 0, text: "Thế nhưng chỉ một buổi tối đang sốt cao mà khẽ lắc đầu xin khất một thùng đồ cuối," },
    { at: 0.50, text: "ba ánh mắt xung quanh lập tức lạnh đi như thể vừa bắt gặp một kẻ phản bội." },
  ],
  [
    { at: 0, text: "Khi bạn tự khom lưng làm nhịp cầu gỗ cho người khác bước qua quá lâu," },
    { at: 0.48, text: "cái ngày sống lưng bạn mỏi nhừ cũng là ngày họ trách cây cầu sao bỗng dưng gập ghềnh." },
  ],
  [
    { at: 0, text: "Một giờ mười lăm phút sáng bên kệ bếp hẹp, vỉ thuốc hạ sốt nằm cạnh chiếc điện thoại tối đen" },
    { at: 0.52, text: "không một tin nhắn hỏi thăm từ những người mình từng hết lòng." },
  ],
  [
    { at: 0, text: "Elliot Aronson lý giải nghịch lý này qua thuyết bất đối xứng được mất:" },
    { at: 0.48, text: "con người không đo tổng lượng tử tế, mà chỉ chấm điểm độ dốc thay đổi so với kỳ vọng." },
  ],
  [
    { at: 0, text: "Giữa sân tiệc treo đèn vàng ấm áp, một kẻ vốn lạnh lùng ích kỷ chỉ cần tiện tay đưa một chiếc đèn nhỏ" },
    { at: 0.52, text: "đã được cả đám đông vây quanh tán dương như bậc thánh nhân." },
  ],
  [
    { at: 0, text: "Người luôn ở mức không chỉ cần nhích lên một vạch đã thành tia sáng quý giá," },
    { at: 0.48, text: "còn người luôn cho đi một trăm chỉ cần lùi xuống chín mươi đã mang tội vô tình." },
  ],
  [
    { at: 0, text: "Sự lương thiện không có ranh giới chưa bao giờ đổi lại được sự trân trọng;" },
    { at: 0.48, text: "nó chỉ vô tình huấn luyện người xung quanh coi thời gian của bạn là tài sản miễn phí." },
  ],
  [
    { at: 0, text: "Hai bàn cân khổng lồ soi bóng xuống mặt nước gương phơi bày một sự thật chua chát:" },
    { at: 0.48, text: "lòng tốt quá dễ dãi sẽ tự làm mất giá, còn sự hiếm hoi lại được đúc thành vàng." },
  ],
  [
    { at: 0, text: "Cơn sợ làm phật lòng ấy thường bắt rễ từ chiếc bàn học thuở nhỏ," },
    { at: 0.48, text: "nơi đứa trẻ hiểu chuyện chỉ được yêu thương khi biết giấu đi mệt mỏi và luôn vâng lời." },
  ],
  [
    { at: 0, text: "Lớn lên, ta cứ nghiêng mãi tán ô về phía người đi cạnh giữa con hẻm mưa chiều," },
    { at: 0.50, text: "để rồi một bên vai áo mình ướt lạnh từ lúc nào mà chẳng một ai quay lại nhìn." },
  ],
  [
    { at: 0, text: "Trong căn phòng trưng bày chín mươi chín chiếc chén sứ nguyên vẹn," },
    { at: 0.48, text: "người đời lại chỉ chụm đầu chỉ trỏ vào đúng một vết rạn nhỏ nơi chiếc chén thứ một trăm." },
  ],
  [
    { at: 0, text: "Chiều hôm ấy dưới nắng tà buông qua khung kính văn phòng," },
    { at: 0.46, text: "lần đầu tiên anh khép cuốn sổ lại và điềm tĩnh nói lời từ chối mà lòng không còn run lên vì áy náy." },
  ],
  [
    { at: 0, text: "Bước dọc hành lang nhuộm ánh hoàng hôn với chiếc cặp gỗ quen thuộc trên tay," },
    { at: 0.50, text: "anh chợt hiểu buông một gánh nặng vô lý xuống nhẹ nhõm hơn mình từng tưởng." },
  ],
  [
    { at: 0, text: "Khi ta tự bước khỏi bàn cân phán xét của người khác," },
    { at: 0.46, text: "những thanh sắt nặng nề trong tâm tưởng tự khắc trả lại thăng bằng trên mặt nước chiều yên ả." },
  ],
  [
    { at: 0, text: "Bên quán mì đêm thu bốc khói, chỉ còn lại vài người bạn thật lòng ngồi đối diện:" },
    { at: 0.50, text: "hóa ra chữ không đúng lúc chính là tấm lưới lọc sạch những mối quan hệ thực dụng." },
  ],
  [
    { at: 0, text: "Trong xưởng mộc ngập nắng sớm, anh đứng thẳng người lắp một chiếc chốt đồng ấm áp lên khung cửa gỗ," },
    { at: 0.52, text: "trả lại cho lòng tốt của mình một ngưỡng cửa tự trọng." },
  ],
  [
    { at: 0, text: "Như đoàn tàu bình minh lướt qua mặt hồ gương lấp lánh," },
    { at: 0.46, text: "ai chỉ yêu sự tiện lợi nơi ta sẽ tự xuống trạm, chỉ người trân quý con người thật của ta mới ở lại." },
  ],
  [
    { at: 0, text: "Ánh nắng đầu ngày chạm lên khóe mắt trong veo bên khung cửa mở:" },
    { at: 0.48, text: "lòng tốt đẹp nhất không phải là tấm thảm chùi chân, mà là ngọn đèn biết giữ lửa cho riêng mình." },
  ],
  [
    { at: 0, text: "Hãy cứ giữ trái tim ấm áp giữa phố dài nắng mới," },
    { at: 0.46, text: "nhưng nhớ dành cho lòng tốt một chiếc chốt cửa để sự tử tế của bạn luôn được trao đi trong tư thế ngẩng đầu." },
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

/** Shot 01 — 22:45 Office Photocopy & Mailroom: Multi-Waypoint Glide + `choreographPath` + Locked `twoHandsBox` Archive Carton */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.18, 0, -1.68], pose: POSES.idle },
      { at: 0.58, pos: [0.28, 0, -0.84], pose: POSES.idle },
      { at: 0.82, pos: [0.31, 0, -0.83], rotY: 1.05, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.50, face: FACES.hollowExhausted, snap: 0.07 },
      { at: 0.78, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  const linhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.happyArc },
      { at: 0.54, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const ducFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.smirk },
      { at: 0.56, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(lateNightMailroomCopierLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.45, 1.46, 2.86], look: [-0.85, 1.12, -1.65], fov: 49 },
          { at: 0.48, pos: [-0.36, 1.44, 2.42], look: [0.24, 1.10, -0.96], fov: 47 },
          { at: 1.0, pos: [0.18, 1.40, 2.12], look: [0.78, 1.08, -0.82], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <LateNightOfficePhotocopyMailroomSet time={t} u={u} />
      <OrganicStickman3D
        pos={khoiLoc.pos}
        rotY={khoiLoc.rotY}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khoiFace}
        pose={addHeadPop(khoiLoc.pose, beatPop(u, 0.78), 0.04)}
        time={t}
        blinkSeed={4801}
      />
      {/* 100% Locked Hand-Carried Heavy Double-Stacked Archive Carton */}
      <CarriedProp state={khoiLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.38, 0.24, 0.30]} pos={[0, 0, 0]} color="#B69C7A" />
        <Box size={[0.40, 0.036, 0.32]} pos={[0, 0.11, 0]} color="#9A8060" />
        <Box size={[0.06, 0.245, 0.306]} pos={[-0.10, 0, 0]} color="#D8C8B0" />
        <Box size={[0.06, 0.245, 0.306]} pos={[0.10, 0, 0]} color="#D8C8B0" />
        <Box size={[0.32, 0.14, 0.24]} pos={[0, 0.19, -0.01]} rot={[0, 0.08, 0]} color="#5C748C" />
      </CarriedProp>

      {/* Coworkers chatting casually under warm hallway light without lifting a finger */}
      <OrganicStickman3D
        pos={[1.66, 0, -0.96]}
        rotY={0.74}
        headColor={LINH_HEAD}
        hair="tuft"
        ponytail={true}
        face={linhFace}
        pose={addTalkGesture(POSES.standElbowsOut, t + 0.8, 0.24)}
        time={t}
        blinkSeed={4851}
      />
      <OrganicStickman3D
        pos={[2.14, 0, -0.66]}
        rotY={-1.85}
        headColor={DUC_HEAD}
        hair="stubble"
        face={ducFace}
        pose={addTalkGesture(POSES.wave, t + 1.4, 0.22)}
        time={t}
        blinkSeed={4861}
      />
      {u > 0.16 && u < 0.72 ? (
        <SpeechRibbon3D from={[1.76, 1.22, -0.90]} to={[2.06, 1.24, -0.72]} time={t} amp={0.048} />
      ) : null}
    </Stage>
  );
};

/** Shot 02 — Late-Evening Office Pantry: Multi-Waypoint Glide + `choreographPath` + Locked `twoHandsTray` Tea Service */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-2.12, 0, -2.02], pose: POSES.idle },
      { at: 0.44, pos: [-1.82, 0, -0.88], pose: POSES.idle },
      { at: 0.80, pos: [-0.58, 0, -0.84], pose: POSES.idle },
      { at: 1.0, pos: [-0.54, 0, -0.84], rotY: 1.38, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.52, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.80, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  const ducFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.56, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Break table at [0.52, 0, -0.92], w=1.16 (right edge +1.10); Đức sits at x=+1.26 (16cm outside!), pure seated pose!
  const ducPose = addTalkGesture(POSES.sitHoldPhone, t + 1.1, 0.16);

  return (
    <Stage
      look={G(overtimePantryTrayLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.72, 1.46, 2.28], look: [-2.05, 1.14, -1.95], fov: 48 },
          { at: 0.52, pos: [-0.62, 1.42, 2.18], look: [-0.82, 1.12, -0.92], fov: 46 },
          { at: 1.0, pos: [0.08, 1.38, 2.04], look: [0.26, 1.10, -0.88], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <OvertimePantryTeaCorridorSet time={t} u={u} />
      <OrganicStickman3D
        pos={khoiLoc.pos}
        rotY={khoiLoc.rotY}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khoiFace}
        pose={khoiLoc.pose}
        time={t}
        blinkSeed={4802}
      />
      {/* 100% Locked Wooden Pantry Serving Tray with Teapot & 3 Ceramic Mugs */}
      <CarriedProp state={khoiLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.38, 0.024, 0.26]} pos={[0, 0, 0]} color="#785A42" />
        <Box size={[0.38, 0.036, 0.018]} pos={[0, 0.018, 0.12]} color="#5E4634" />
        <Box size={[0.38, 0.036, 0.018]} pos={[0, 0.018, -0.12]} color="#5E4634" />
        <Cyl r={0.056} r2={0.046} h={0.088} pos={[-0.09, 0.054, 0]} color="#D8CFC0" />
        <Cyl r={0.032} r2={0.028} h={0.058} pos={[0.04, 0.038, -0.05]} color="#EAE3D5" />
        <Cyl r={0.032} r2={0.028} h={0.058} pos={[0.11, 0.038, 0.04]} color="#6E8CA6" />
        <Cyl r={0.032} r2={0.028} h={0.058} pos={[0.02, 0.038, 0.06]} color="#B66A58" />
      </CarriedProp>

      <OrganicStickman3D
        pos={[1.26, 0.10, -0.92]}
        rotY={-Math.PI / 2}
        headColor={DUC_HEAD}
        hair="stubble"
        face={ducFace}
        pose={ducPose}
        time={t}
        blinkSeed={4862}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Expectation Anchoring & 99 White Bricks (`ninety-nine-white-bricks`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC NHẬN THỨC & KỲ VỌNG XÃ HỘI"
    title="HIỆU ỨNG NEO KỲ VỌNG & 99 VIÊN GẠCH TRẮNG"
    term="Expectation Anchoring & Baseline Adaptation · Helson & Kahneman"
    definition="Khi sự tử tế lặp lại đủ lâu mà không có điều kiện, não bộ người nhận tự động hạ cấp lòng tốt từ một món quà xuống thành nghĩa vụ mặc định: chín mươi chín lần hy sinh chỉ lát thành mặt đất dưới chân họ, còn một lần từ chối duy nhất lại hóa thành tảng đá ngáng đường."
    motif="ninety-nine-white-bricks"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Surreal Mindscape #1: Monumental Balance Scale Over Mirror Abyss (99 White Bricks Outweighed By 1 Black Pebble) */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.lonelyAche, snap: 0.07 },
      { at: 0.78, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.idle },
          { at: 0.48, pose: POSES.standReachOutHesitant, snap: 0.12 },
        ],
        u
      ),
      t,
      0.20
    ),
    beatPop(u, 0.48),
    0.05
  );

  return (
    <Stage
      look={G(surrealBricksScaleAbyssLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.62, 1.62, 3.38],
        to: [-0.22, 1.52, 2.86],
        lookFrom: [-0.28, 1.22, -1.42],
        lookTo: [-0.14, 1.18, -1.56],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealNinetyNineBricksScaleAbyssSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.58, 0.14, -0.46]}
        rotY={0.86}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4804}
      />
    </Stage>
  );
};

/** Shot 05 — Rainy Apartment Courtyard Moving Day: Multi-Waypoint Crane + `choreographPath` Up Wet Steps + Locked `twoHandsBox` */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.64, 0.0, 0.48], pose: POSES.idle },
      { at: 0.30, pos: [-0.40, 0.0, 0.12], pose: POSES.idle },
      { at: 0.78, pos: [-0.38, 0.48, -1.46], pose: POSES.idle },
      { at: 1.0, pos: [-0.36, 0.48, -1.49], rotY: 2.18, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.forcedFine, snap: 0.07 },
      { at: 0.82, face: FACES.bitingLip, snap: 0.07 },
    ],
    u
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyCourtyardMovingStepsLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.18, 1.18, 3.12], look: [-0.52, 0.96, 0.12], fov: 50 },
            { at: 0.52, pos: [-0.54, 1.54, 2.48], look: [-0.36, 1.28, -1.05], fov: 48 },
            { at: 1.0, pos: [0.12, 1.72, 1.96], look: [0.16, 1.42, -1.85], fov: 47 },
          ],
          sway: 0.08,
        }}
      >
        <RainyCourtyardMovingDayWetStepsSet time={t} u={u} />
        <OrganicStickman3D
          pos={khoiLoc.pos}
          rotY={khoiLoc.rotY}
          headColor={KHOI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={khoiFace}
          pose={khoiLoc.pose}
          time={t}
          blinkSeed={4805}
        />
        <WovenScarfAccessory pos={khoiLoc.pos} rotY={khoiLoc.rotY} rootY={khoiLoc.pose.rootY} scarfColor="#5B7086" />
        {/* 100% Locked Rain-Dampened Moving Carton Carried Up the Concrete Steps */}
        <CarriedProp state={khoiLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
          <Box size={[0.40, 0.26, 0.32]} pos={[0, 0, 0]} color="#A88E6C" />
          <Box size={[0.42, 0.036, 0.34]} pos={[0, 0.12, 0]} color="#8E7454" />
          <Box size={[0.41, 0.04, 0.04]} pos={[0, 0.02, 0.15]} color="#546E86" />
        </CarriedProp>

        {/* Neighbors standing dry under porch canopy chatting casually */}
        <OrganicStickman3D
          pos={[0.96, 0.48, -2.24]}
          rotY={0.48}
          headColor={LINH_HEAD}
          hair="tuft"
          ponytail={true}
          face={FACES.warmSmile}
          pose={addTalkGesture(POSES.idle, t + 0.6, 0.20)}
          time={t}
          blinkSeed={4855}
        />
        <OrganicStickman3D
          pos={[1.48, 0.48, -2.12]}
          rotY={-0.96}
          headColor={MAI_HEAD}
          ponytail={true}
          hasGlasses={true}
          face={FACES.calm}
          pose={addTalkGesture(POSES.standElbowsOut, t + 1.3, 0.18)}
          time={t}
          blinkSeed={4875}
        />
      </Stage>
      <RainOverlay count={58} opacity={0.28} />
    </AbsoluteFill>
  );
};

/** Shot 06 — The ONE Feverish Refusal: Khôi Declines One Final Crate & Three Surrounding Figures Turn Cold & Accusatory */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.78, 0, -1.88], pose: POSES.idle },
      { at: 0.42, pos: [-0.58, 0, -1.04], pose: POSES.hesitateHand },
      { at: 0.78, pos: [-0.56, 0, -1.02], rotY: 0.98, pose: POSES.slumpTired },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.42, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.72, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  const linhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.40, face: FACES.defensiveSnap, snap: 0.05 },
      { at: 0.72, face: FACES.coldDismissive, snap: 0.06 },
    ],
    u
  );
  const ducFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.42, face: FACES.guardedSideEye, snap: 0.05 },
      { at: 0.74, face: FACES.cynicalArmor, snap: 0.06 },
    ],
    u
  );
  const maiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.44, face: FACES.coldDismissive, snap: 0.06 },
    ],
    u
  );
  const coldPoseA = samplePoseTimeline(
    [
      { at: 0, pose: POSES.idle },
      { at: 0.42, pose: POSES.standCrossArmsCold, snap: 0.10 },
    ],
    u
  );
  const coldPoseB = samplePoseTimeline(
    [
      { at: 0, pose: POSES.idle },
      { at: 0.44, pose: POSES.standElbowsOut, snap: 0.10 },
    ],
    u
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyPorchRefusalColdLook)}
        quality={q}
        dur={dur}
        focus={2.9}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.28, 1.48, 2.56], look: [0.18, 1.12, -0.92], fov: 49 },
            { at: 0.50, pos: [0.22, 1.42, 2.14], look: [-0.24, 1.12, -0.96], fov: 47 },
            { at: 1.0, pos: [0.54, 1.36, 1.76], look: [-0.68, 1.12, -1.02], fov: 45 },
          ],
          sway: 0.07,
        }}
      >
        <RainyCourtyardFeverishRefusalTurnColdSet time={t} u={u} />
        <OrganicStickman3D
          pos={khoiLoc.pos}
          rotY={khoiLoc.rotY}
          headColor={KHOI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={khoiFace}
          pose={addHeadPop(addTalkGesture(khoiLoc.pose, t, 0.18), beatPop(u, 0.42), 0.05)}
          time={t}
          blinkSeed={4806}
        />
        <WovenScarfAccessory pos={khoiLoc.pos} rotY={khoiLoc.rotY} rootY={khoiLoc.pose.rootY} scarfColor="#5B7086" />

        {/* Three surrounding figures abruptly stepping back & crossing arms with cold accusatory stares */}
        <OrganicStickman3D
          pos={[0.92, 0, -0.96]}
          rotY={-1.32}
          headColor={LINH_HEAD}
          hair="tuft"
          ponytail={true}
          face={linhFace}
          pose={addHeadPop(coldPoseA, beatPop(u, 0.40), -0.04)}
          time={t}
          blinkSeed={4856}
        />
        <OrganicStickman3D
          pos={[1.34, 0, -0.64]}
          rotY={-1.52}
          headColor={DUC_HEAD}
          hair="stubble"
          face={ducFace}
          pose={addHeadPop(coldPoseB, beatPop(u, 0.42), -0.04)}
          time={t}
          blinkSeed={4866}
        />
        <OrganicStickman3D
          pos={[1.54, 0, -1.26]}
          rotY={-1.08}
          headColor={MAI_HEAD}
          ponytail={true}
          hasGlasses={true}
          face={maiFace}
          pose={coldPoseA}
          time={t}
          blinkSeed={4876}
        />
      </Stage>
      <RainOverlay count={46} opacity={0.22} />
      {u > 0.38 && u < 0.68 ? <SoundRings cx={42} cy={46} count={3} opacity={0.40} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 07 — Surreal Mindscape #2: Wooden Plank Footbridge Strapped to Khôi's Kneeling Back Over Misty Mirror Chasm */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.bitingLip, snap: 0.07 },
      { at: 0.78, face: FACES.silentSob, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.kneelPackSuitcase, t, 0.16);

  return (
    <Stage
      look={G(surrealHumanFootbridgeLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.36, 1.56, 2.94], look: [0.0, 0.92, -0.92], fov: 50 },
          { at: 0.50, pos: [-0.18, 1.38, 2.46], look: [0.0, 0.84, -0.92], fov: 48 },
          { at: 1.0, pos: [0.84, 1.32, 2.28], look: [-0.08, 0.82, -0.92], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealHumanPlankFootbridgeChasmSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.14, -0.92]}
        rotY={0.14}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4807}
      />
    </Stage>
  );
};

/** Shot 08 — 01:15 AM Solitary Fever Kitchen: Multi-Waypoint Push-In + `choreographPath` + Locked `rightHandMug` Medicine Cup */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.18, 0, -1.82], pose: POSES.idle },
      { at: 0.54, pos: [0.02, 0, -1.16], pose: POSES.idle },
      { at: 0.80, pos: [0.04, 0, -1.15], rotY: 0.42, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.50, face: FACES.lonelyAche, snap: 0.07 },
      { at: 0.78, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(feverishMidnightKitchenLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.24, 1.44, 2.68], look: [-0.62, 1.16, -1.82], fov: 48 },
          { at: 0.50, pos: [-0.42, 1.40, 2.16], look: [0.18, 1.12, -1.24], fov: 46 },
          { at: 1.0, pos: [-0.06, 1.36, 1.82], look: [0.36, 1.08, -1.14], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <FeverishMidnightKitchenThermometerSet time={t} u={u} />
      <OrganicStickman3D
        pos={khoiLoc.pos}
        rotY={khoiLoc.rotY}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={khoiLoc.pose}
        time={t}
        blinkSeed={4808}
      />
      <CarriedProp state={khoiLoc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0, 0, 0]} color="#748CA2" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Gain-Loss Asymmetry (`villain-single-candle`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC XÃ HỘI & ĐÁNH GIÁ ĐẠO ĐỨC"
    title="BẤT ĐỐI XỨNG ĐƯỢC – MẤT TRONG TÌNH CẢM"
    term="Gain-Loss Theory of Attraction · Elliot Aronson (1965)"
    definition="Con người hiếm khi chấm điểm nhau bằng tổng lượng tử tế suốt nhiều năm, mà bị thu hút bởi độ dốc thay đổi so với kỳ vọng ban đầu: kẻ luôn lạnh nhạt chỉ cần đưa một que diêm đã được tung hô như vị cứu tinh, còn người luôn ấm áp chỉ cần mỏi mệt một chiều đã mang tội vô tình."
    motif="villain-single-candle"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — String-Lit Courtyard Banquet Contrast: Aloof Vũ Hands Over ONE Tiny Candle & Everyone Applauds Warmly */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const vuLoc = walkAlongPath([0.32, 0.08, -1.12], [0.46, 0.08, -0.96], u, {
    walkStart: 0.0,
    walkEnd: 0.34,
    stopPose: POSES.idle,
    faceTargetRotY: 0.42,
    upperBodyPose: CARRY_UPPER.rightHandLantern.arms,
  });
  const vuFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.48, face: FACES.smirk, snap: 0.06 },
    ],
    u
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.50, face: FACES.numbDisconnect, snap: 0.07 },
      { at: 0.80, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(courtyardBanquetCandleApplauseLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.88, 1.52, 3.04],
        to: [0.16, 1.46, 2.68],
        lookFrom: [-0.42, 1.14, -0.82],
        lookTo: [0.54, 1.14, -0.92],
        fov: 49,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CourtyardBanquetHarshCharacterApplauseSet time={t} u={u} />
      {/* Khôi standing unseen in the cool brick archway shadow on far left */}
      <OrganicStickman3D
        pos={[-2.08, 0, -0.46]}
        rotY={1.18}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khoiFace}
        pose={addTalkGesture(POSES.idle, t, 0.14)}
        time={t}
        blinkSeed={4810}
      />

      {/* Aloof, habitually harsh Vũ casually holding out 1 tiny brass candle on the sunlit dais */}
      <OrganicStickman3D
        pos={vuLoc.pos}
        rotY={vuLoc.rotY}
        headColor={VU_HEAD}
        hair="messy"
        bowtie={true}
        face={vuFace}
        pose={vuLoc.pose}
        time={t}
        blinkSeed={4830}
      />
      <CarriedProp state={vuLoc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <Cyl r={0.048} r2={0.040} h={0.08} pos={[0, 0, 0]} color="#C8A25C" />
        <Cyl r={0.018} h={0.07} pos={[0, 0.06, 0]} color="#F6EFE0" />
        <mesh position={[0, 0.11, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.028, 10, 8]} />
          <meshBasicMaterial color="#FFF3BC" />
        </mesh>
      </CarriedProp>

      {/* Crowd encircling Vũ with glowing admiration & swooning applause */}
      <OrganicStickman3D
        pos={[1.18, 0.08, -0.78]}
        rotY={-1.15}
        headColor={LINH_HEAD}
        hair="tuft"
        ponytail={true}
        face={FACES.gleeful}
        pose={addTalkGesture(POSES.handsCheeks, t + 0.5, 0.24)}
        time={t}
        blinkSeed={4857}
      />
      <OrganicStickman3D
        pos={[1.54, 0.08, -1.18]}
        rotY={-0.82}
        headColor={DUC_HEAD}
        hair="stubble"
        face={FACES.happyArc}
        pose={addTalkGesture(POSES.wave, t + 1.1, 0.26)}
        time={t}
        blinkSeed={4867}
      />
      <OrganicStickman3D
        pos={[-0.14, 0.08, -1.36]}
        rotY={0.78}
        headColor={MAI_HEAD}
        ponytail={true}
        hasGlasses={true}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.handsCheeks, t + 1.6, 0.20)}
        time={t}
        blinkSeed={4877}
      />
    </Stage>
  );
};

/** Shot 11 — Corporate Awards Lounge: Multi-Waypoint Parallax Glide + Vũ Strolling With Locked `rightHandLantern` Past Forgotten Binders */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const vuLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.68, 0, -0.86], pose: POSES.idle },
      { at: 0.62, pos: [0.74, 0, -0.82], pose: POSES.idle },
      { at: 0.88, pos: [0.77, 0, -0.82], rotY: 1.18, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms }
  );
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.50, face: FACES.cynicalArmor, snap: 0.07 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(loungeSingleCandlePedestalLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.16, 1.44, 2.58], look: [-0.88, 1.14, -1.18], fov: 48 },
          { at: 0.52, pos: [-0.18, 1.42, 2.34], look: [0.28, 1.14, -0.92], fov: 46 },
          { at: 1.0, pos: [0.46, 1.38, 2.12], look: [0.72, 1.14, -0.86], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <LoungeCorridorSingleCandlePedestalWalkSet time={t} u={u} />
      {/* Khôi standing quietly by the left archive shelves where his 99 binders sit unnoticed */}
      <OrganicStickman3D
        pos={[-1.96, 0, -1.48]}
        rotY={0.86}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khoiFace}
        pose={addTalkGesture(POSES.idle, t, 0.16)}
        time={t}
        blinkSeed={4811}
      />

      {/* Vũ strolling across the bright center carpet carrying his single tiny candle */}
      <OrganicStickman3D
        pos={vuLoc.pos}
        rotY={vuLoc.rotY}
        headColor={VU_HEAD}
        hair="messy"
        bowtie={true}
        face={FACES.smirk}
        pose={vuLoc.pose}
        time={t}
        blinkSeed={4831}
      />
      <CarriedProp state={vuLoc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <Cyl r={0.052} r2={0.044} h={0.09} pos={[0, 0, 0]} color="#C8A25C" />
        <Cyl r={0.018} h={0.075} pos={[0, 0.065, 0]} color="#F6EFE0" />
        <mesh position={[0, 0.118, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.028, 10, 8]} />
          <meshBasicMaterial color="#FFF3BC" />
        </mesh>
      </CarriedProp>

      <OrganicStickman3D
        pos={[1.38, 0, -0.84]}
        rotY={-1.35}
        headColor={DUC_HEAD}
        hair="stubble"
        face={FACES.happyArc}
        pose={addTalkGesture(POSES.patBack, t + 0.9, 0.22)}
        time={t}
        blinkSeed={4868}
      />
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Healthy Thorn Boundary (`healthy-thorn-boundary`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TÂM LÝ HỌC RANH GIỚI & TỰ TRỌNG"
    title="LÒNG TỐT CÓ GAI & NGƯỠNG CỬA TỰ TRỌNG"
    term="Compassionate Boundaries & Self-Differentiation · Murray Bowen"
    definition="Sự lương thiện không có ranh giới sớm muộn cũng bị nhầm thành tài sản công cộng. Dám nói chữ không đúng lúc không làm hỏng một mối quan hệ tốt — nó chỉ bóc trần những mối quan hệ vốn chỉ sống nhờ sự chịu thiệt một chiều của bạn."
    motif="healthy-thorn-boundary"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Surreal Mindscape #3: Twin Monumental Balance Scales Side-by-Side Over Mirror Water */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.bitterSmile, snap: 0.07 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.50, pose: POSES.thinkScratch, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );

  return (
    <Stage
      look={G(surrealTwinScalesContrastLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [0.0, 1.72, 3.86],
        to: [0.0, 1.86, 4.38],
        lookFrom: [0.0, 1.28, -1.96],
        lookTo: [0.0, 1.34, -2.18],
        fov: 52,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealTwinMonumentalScalesContrastSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.14, -0.58]}
        rotY={2.75}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4813}
      />
    </Stage>
  );
};

/** Shot 14 — Childhood Dusk Homework Desk Flashback: Where "Always Being the Good Kid" Began */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.76, face: FACES.forcedFine, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Study desk at [0.05, 0, -0.92], d=0.66 (back edge -1.25) -> Khôi sits at z=-1.37 (12cm clear!), pure seated poses!
  const khoiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.52, pose: POSES.sitHandsCheeks, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );

  return (
    <Stage
      look={G(childhoodHomeworkDeskLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.62, 1.46, 2.48], look: [-0.48, 1.14, -1.85], fov: 48 },
          { at: 0.50, pos: [-0.22, 1.40, 2.02], look: [-0.14, 1.08, -1.42], fov: 46 },
          { at: 1.0, pos: [0.06, 1.34, 1.66], look: [0.05, 1.06, -1.32], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <ChildhoodHomeworkDeskReportCardMemorySet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.05, 0.10, -1.37]}
        rotY={0.02}
        scale={0.92}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khoiFace}
        pose={khoiPose}
        time={t}
        blinkSeed={4814}
      />
      {/* Stern adult doorway figure watching expectantly from open hallway threshold */}
      <OrganicStickman3D
        pos={[-1.68, 0, -3.55]}
        rotY={0.28}
        headColor={DUC_HEAD}
        hair="none"
        face={FACES.coldDismissive}
        pose={POSES.standCrossArmsCold}
        time={t}
        blinkSeed={4864}
      />
    </Stage>
  );
};

/** Shot 15 — Rainy Evening Alley: `choreographPath` + Locked `rightHandUmbrella` Tilted Until His Own Shoulder Freezes */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.52, 0.14, -0.78], pose: POSES.idle },
      { at: 0.52, pos: [0.18, 0.14, -0.76], pose: POSES.idle },
      { at: 0.80, pos: [0.21, 0.14, -0.76], rotY: 0.62, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const ducLoc = walkAlongPath([-1.28, 0.14, -0.46], [2.45, 0.14, -0.46], u, {
    walkStart: 0.0,
    walkEnd: 0.88,
    stopPose: POSES.idle,
  });
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.50, face: FACES.lonelyAche, snap: 0.06 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyAlleyWetShoulderLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          from: [-0.86, 1.48, 2.86],
          to: [0.28, 1.44, 2.54],
          lookFrom: [-0.46, 1.22, -0.72],
          lookTo: [0.42, 1.20, -0.72],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainyAlleySharedUmbrellaWetShoulderSet time={t} u={u} />
        <OrganicStickman3D
          pos={khoiLoc.pos}
          rotY={khoiLoc.rotY}
          headColor={KHOI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={khoiFace}
          pose={khoiLoc.pose}
          time={t}
          blinkSeed={4815}
        />
        <WovenScarfAccessory pos={khoiLoc.pos} rotY={khoiLoc.rotY} rootY={khoiLoc.pose.rootY} scarfColor="#5B7086" />
        <CarriedProp state={khoiLoc} localPos={CARRY_UPPER.rightHandUmbrella.anchor} localRot={[0.14, 0, -0.16]}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.74} shaftLen={0.78} color="#4A647E" />
        </CarriedProp>

        {/* Hurrying acquaintance walking right on out of the umbrella shelter without a backward glance */}
        <OrganicStickman3D
          pos={ducLoc.pos}
          rotY={ducLoc.rotY}
          headColor={DUC_HEAD}
          hair="stubble"
          face={FACES.coldDismissive}
          pose={ducLoc.pose}
          time={t}
          blinkSeed={4865}
        />
      </Stage>
      <RainOverlay count={54} opacity={0.26} />
    </AbsoluteFill>
  );
};

/** Shot 16 — Surreal Mindscape #4: Hall of 99 Intact Porcelain Teacups & One Hairline Crack */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.36, 0.08, -0.88], [-0.46, 0.08, -1.14], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.standReachOutHesitant,
    faceTargetRotY: 1.24,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.holdingBackTears },
      { at: 0.50, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealPorcelainGalleryLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.86, 1.54, 2.86], look: [-0.24, 1.12, -1.35], fov: 49 },
          { at: 0.52, pos: [-0.28, 1.44, 2.24], look: [0.16, 1.08, -1.28], fov: 47 },
          { at: 1.0, pos: [0.08, 1.36, 1.84], look: [0.14, 1.08, -1.24], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <SurrealPorcelainTeacupGallerySet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
        time={t}
        blinkSeed={4816}
      />
    </Stage>
  );
};

/** Shot 17 — 18:05 Golden-Dusk Office Desk: Calmly Closing His Notebook & Declining Unfair Overtime Without Guilt */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.empatheticListen, snap: 0.06 },
      { at: 0.76, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const ducFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.smirk },
      { at: 0.44, face: FACES.defensiveSnap, snap: 0.05 },
      { at: 0.74, face: FACES.guardedSideEye, snap: 0.06 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Work desk at [-0.36, 0, -0.88], w=1.32, d=0.66 (back edge -1.21) -> Khôi sits at z=-1.33 (12cm clear!), pure seated poses!
  const khoiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.48, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  const ducPose = samplePoseTimeline(
    [
      { at: 0, pose: POSES.standElbowsOut },
      { at: 0.46, pose: POSES.shrug, snap: 0.10 },
    ],
    u
  );

  return (
    <Stage
      look={G(duskOfficeCalmRefusalLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [0.36, 1.44, 2.38],
        to: [0.04, 1.38, 1.96],
        lookFrom: [0.06, 1.08, -0.96],
        lookTo: [-0.14, 1.08, -1.06],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <QuietEveningOfficeDeskDecliningOvertimeSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.36, 0.10, -1.33]}
        rotY={0.22}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khoiFace}
        pose={khoiPose}
        time={t}
        blinkSeed={4817}
      />
      <OrganicStickman3D
        pos={[0.86, 0, -0.78]}
        rotY={-1.18}
        headColor={DUC_HEAD}
        hair="stubble"
        face={ducFace}
        pose={addHeadPop(ducPose, beatPop(u, 0.44), 0.05)}
        time={t}
        blinkSeed={4869}
      />
      {u > 0.22 && u < 0.62 ? (
        <SpeechRibbon3D from={[-0.18, 1.14, -1.22]} to={[0.64, 1.18, -0.84]} time={t} amp={0.042} />
      ) : null}
    </Stage>
  );
};

/** Shot 18 — Sunset Elevator Corridor: Multi-Waypoint Dolly + `choreographPath` + Locked `rightHandSuitcase` Walking Out On Time */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.68, 0, -1.18], pose: POSES.standHoldSuitcaseRight },
      { at: 0.46, pos: [0.18, 0, -0.96], pose: POSES.standHoldSuitcaseRight },
      { at: 0.64, pos: [0.21, 0, -0.96], rotY: 0.65, pose: POSES.standHoldSuitcaseRight },
      { at: 1.0, pos: [1.48, 0, -0.92], pose: POSES.standHoldSuitcaseRight },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.50, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(sunsetCorridorOnTimeExitLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 1.44, 2.46], look: [-1.12, 1.16, -1.36], fov: 48 },
          { at: 0.50, pos: [0.06, 1.42, 2.28], look: [0.24, 1.14, -1.12], fov: 46 },
          { at: 1.0, pos: [0.92, 1.40, 2.12], look: [1.34, 1.14, -1.02], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <DuskOfficeCorridorWalkingOutOnTimeSet time={t} u={u} />
      <OrganicStickman3D
        pos={khoiLoc.pos}
        rotY={khoiLoc.rotY}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={khoiLoc.pose}
        time={t}
        blinkSeed={4818}
      />
      <WovenScarfAccessory pos={khoiLoc.pos} rotY={khoiLoc.rotY} rootY={khoiLoc.pose.rootY} scarfColor="#5B7086" />
      <CarriedProp state={khoiLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp pos={[0, 0, 0]} color="#7A5A42" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 19 — Surreal Mindscape #5: Stepping Off the Monumental Scale Boardwalk as the Beams Return to Calm Equilibrium */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.42, 0.095, -0.82], [-0.98, 0.095, -0.68], u, {
    walkStart: 0.0,
    walkEnd: 0.62,
    stopPose: POSES.idle,
    faceTargetRotY: -0.42,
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
      look={G(surrealEquilibriumBoardwalkLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.36, 1.56, 3.24],
        to: [-0.28, 1.48, 2.86],
        lookFrom: [0.38, 1.18, -1.56],
        lookTo: [-0.14, 1.16, -1.42],
        fov: 49,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealUnlatchedBalanceScaleEquilibriumSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
        time={t}
        blinkSeed={4819}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#5B7086" />
    </Stage>
  );
};

/** Shot 20 — Autumn Night `<StreetNoodleCartProp>`: Sharing Warm Broth With the Genuine Friend Who Stays */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmConfession },
      { at: 0.50, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.80, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const maiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.54, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Noodle table at [-0.42, 0.10, -0.78], w=1.18 (edges -1.01 & +0.17) -> seats at -1.16 & +0.32 (15cm outside!), pure seated poses!
  const khoiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitEatNoodles },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.24
  );
  const maiPose = addTalkGesture(POSES.sitTable, t + 1.2, 0.20);

  return (
    <Stage
      look={G(autumnNoodleStallHonestFriendLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.88, 1.48, 2.46],
        to: [-0.42, 1.40, 2.04],
        lookFrom: [-0.18, 1.12, -0.96],
        lookTo: [-0.38, 1.08, -0.82],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <AutumnEveningNoodleCartHonestFriendSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.16, 0.20, -0.78]}
        rotY={Math.PI / 2}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khoiFace}
        pose={khoiPose}
        time={t}
        blinkSeed={4820}
      />
      <WovenScarfAccessory pos={[-1.16, 0.20, -0.78]} rotY={Math.PI / 2} rootY={khoiPose.rootY} scarfColor="#5B7086" />

      <OrganicStickman3D
        pos={[0.32, 0.20, -0.78]}
        rotY={-Math.PI / 2}
        headColor={MAI_HEAD}
        ponytail={true}
        hasGlasses={true}
        face={maiFace}
        pose={maiPose}
        time={t}
        blinkSeed={4878}
      />
      {u > 0.20 && u < 0.72 ? (
        <SpeechRibbon3D from={[-0.92, 1.22, -0.78]} to={[0.08, 1.20, -0.78]} time={t} amp={0.044} />
      ) : null}
    </Stage>
  );
};

/** Shot 21 — Sunlit Morning Carpenter Threshold Studio: Multi-Waypoint Glide + `choreographPath` + Locked `hugKeepsakeToChest` Brass Latch Box */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khoiLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.56, 0, -0.58], pose: POSES.idle },
      { at: 0.56, pos: [0.16, 0, -1.96], pose: POSES.idle },
      { at: 0.82, pos: [0.18, 0, -1.98], rotY: 2.18, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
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
      look={G(morningCarpenterThresholdLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.68, 1.46, 2.38], look: [-0.24, 1.16, -1.45], fov: 48 },
          { at: 0.52, pos: [-0.18, 1.42, 1.82], look: [0.08, 1.18, -2.18], fov: 46 },
          { at: 1.0, pos: [0.06, 1.38, 1.34], look: [0.26, 1.16, -2.42], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <MorningCarpenterWorkshopThresholdDoorwaySet time={t} u={u} />
      <OrganicStickman3D
        pos={khoiLoc.pos}
        rotY={khoiLoc.rotY}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={khoiLoc.pose}
        time={t}
        blinkSeed={4821}
      />
      {/* 100% Locked Crafted Walnut & Warm Brass Door-Latch Hardware Box */}
      <CarriedProp state={khoiLoc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Box size={[0.24, 0.14, 0.17]} pos={[0, 0, 0]} color="#7A5A42" />
        <Box size={[0.25, 0.028, 0.18]} pos={[0, 0.068, 0]} color="#644834" />
        <Box size={[0.09, 0.032, 0.024]} pos={[0, 0.042, 0.092]} color="#D6B268" />
        <Cyl r={0.012} h={0.11} pos={[0, 0.092, 0.02]} rot={[0, 0, Math.PI / 2]} color="#E0BE74" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 22 — Surreal Mindscape #6: Dawn `<CommuterTrainCar3D>` Gliding Across Golden Mirror Water */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const trainX = -1.65 + u * 3.30;
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <Stage
      look={G(surrealDawnMirrorTrainLook)}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{
        from: [-0.88, 1.60, 3.64],
        to: [0.58, 1.52, 3.24],
        lookFrom: [-0.38, 1.34, -2.05],
        lookTo: [0.44, 1.34, -2.15],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealMirrorDawnTrainHonestPassengersSet time={t} u={u} trainX={trainX} />
      <OrganicStickman3D
        pos={[-0.74, 0.08, 0.16]}
        rotY={2.84}
        headColor={KHOI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addTalkGesture(POSES.idle, t, 0.18)}
        time={t}
        blinkSeed={4822}
      />
      <WovenScarfAccessory pos={[-0.74, 0.08, 0.16]} rotY={2.84} scarfColor="#5B7086" />
    </Stage>
  );
};

/** Shot 23 — Macro Morning Doorway & Brass Latch Close-Up: Watery `shine` Eyes & Grounded Self-Respect */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.tenderVulnerability },
      { at: 0.46, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.76, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.20), beatPop(u, 0.46), 0.04);

  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroMorningBrassLatchLook)}
        quality={q}
        dur={dur}
        focus={1.55}
        cam={{
          from: [0.22, 1.34, 0.86],
          to: [0.10, 1.32, 0.68],
          lookFrom: [0.02, 1.24, -0.68],
          lookTo: [0.04, 1.25, -0.68],
          fov: 40,
          ease: "inout",
          sway: 0.05,
        }}
      >
        <MacroMorningDoorwayBrassLatchSmileSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.12}
          headColor={KHOI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4823}
        />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Crane Finale: Stepping Out Through His Own Brass-Latched Threshold Into Morning Sun */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.48, 0.10, -2.15], [0.42, 0.10, 0.45], u, {
    walkStart: 0.0,
    walkEnd: 0.86,
    stopPose: POSES.idle,
    faceTargetRotY: 0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );

  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(244,232,210,0.56)">
      <Stage
        look={G(morningThresholdBoulevardFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.42, 1.52, 2.68], look: [-0.36, 1.24, -1.65], fov: 48 },
            { at: 0.48, pos: [0.18, 2.34, 4.28], look: [0.06, 1.42, -0.95], fov: 50 },
            { at: 1.0, pos: [0.74, 3.64, 6.18], look: [0.18, 1.68, -1.85], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <CraneFinaleMorningCourtyardBoulevardSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={KHOI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4824}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#5B7086" />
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
  0.72, 0.62, 0.72, 0.64, 0.58, 0.62,
  0.60, 0.60, 0.72, 0.58, 0.58, 0.72,
  0.62, 0.58, 0.56, 0.58, 0.56, 0.54,
  0.58, 0.58, 0.60, 0.56, 0.62, 0.60,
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

export const Episode48: React.FC<Episode48Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans48(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep48/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence48: React.FC<Episode48Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans48(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
