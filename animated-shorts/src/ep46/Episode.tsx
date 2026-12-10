// EP46 — "Chiếc nhẫn tàng hình của Plato: Nếu ngày mai mọi camera tắt hết và không ai biết bạn là ai,
// bạn có chắc mình vẫn là người tốt?"
// (The Ring of Gyges · Plato · Panopticon Surveillance vs. Post-Conventional Moral Autonomy — Engine v3.1 Auteur Flagship)
// - >= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx (2,821 LOC total across 4 bespoke acts!)
// - 11 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 7 Multi-Beat `choreographPath` + 8 100% Locked `<CarriedProp>` Shots
// - 6 Surreal Psychological Mindscapes (Detaching Hallway Shadow Self, Darkened Panopticon Over Mirror Sea,
//   Courtroom of Empty Witness Benches & Floating Mirrors, Split-Stone Tug-of-War Under Giant Brass Ring,
//   Subterranean Vault Lit by Inner Lantern & Fireflies, Dawn Mirror-Sea Train With Reunited Grounded Shadow)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (gyges-invisible-ring, panopticon-dark-switch, inner-compass-lantern)
// - Zero Hats (hair, glasses & 3D woven scarf), Zero Furniture/Table Body Clipping, 18 v3.0 Micro-Acting FACES, 21/21 withGloom(l, 0.92), Voice-Only.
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
  antiqueCuriosityRingLook,
  daylightWatchedCrosswalkLook,
  dimHallwayDetachingShadowLook,
  midnightBlackoutBoulevardLook,
  subwayTurnstileConcourseLook,
  AntiqueCuriosityCabinetBrassRingMoonlightSet,
  DaylightWatchedCrosswalkAndCornerKioskSet,
  DimHallwayDetachingShadowUnlatchedDoorsSet,
  MidnightBoulevardTransformerBlackoutCascadeSet,
  SubwayTurnstileConcourseAndConvexCamerasSet,
} from "./setsAct1";
import {
  blackoutCrossroadOpportunistsLook,
  surrealDarkenedPanopticonLook,
  unattendedBlackoutCashDrawerLook,
  wetAlleyDroppedWalletLook,
  BlackoutCrossroadBrokenDisplayAndOpportunistsSet,
  SurrealDarkenedPanopticonMirrorSeaSet,
  UnattendedBlackoutConvenienceCashDrawerSet,
  WetCobblestoneAlleyDroppedWalletDeadCameraSet,
} from "./setsAct2";
import {
  blackoutCandleStudyDeskLook,
  childhoodGrandfatherWorkbenchLook,
  preDawnBlackoutStairwellLook,
  surrealEmptyCourtroomLook,
  surrealSplitSelfCausewayLook,
  surrealSubterraneanLanternVaultLook,
  BlackoutCandlelitStudyDeskFoundWalletSet,
  ChildhoodGrandfatherWatchWorkbenchNoCamerasSet,
  PreDawnBlackoutStairwellHonestErrandSet,
  SurrealEmptyWitnessCourtroomFloatingMirrorsSet,
  SurrealSplitSelfTugOfWarMirrorCausewaySet,
  SurrealSubterraneanVaultInnerLanternSet,
} from "./setsAct3";
import {
  dawnNoodleCartPowerReturnLook,
  macroMorningClearConscienceLook,
  morningBoulevardCraneFinaleLook,
  morningRiverbankParapetLook,
  preDawnStoopWalletReturnLook,
  surrealDawnReunitedShadowLook,
  CraneFinaleRebootedMorningBoulevardIntegritySet,
  DawnStreetNoodleCartPowerFlickerReturnSet,
  MacroMorningWindowClearConscienceSet,
  MorningRiverbankStoneParapetAndGinkgoWalkSet,
  PreDawnShopfrontStoopWalletReturnBeforeRebootSet,
  SurrealDawnMirrorWaterReunitedShadowSet,
} from "./setsAct4";
import { shotSpans46 } from "./spans";

export interface Episode46Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const KHAI_HEAD = "#EBE4D7";
const ELDER_HEAD = "#EFE8DC";
const SHADOW_HEAD = "#323844";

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
    { at: 0, text: "Giữa ngã tư vắng lặng không một bóng xe qua, ta vẫn dừng ngay ngắn sau vạch sơn trắng" },
    { at: 0.48, text: "chỉ vì trên cột đèn kia có một chấm đỏ camera đang âm thầm chớp sáng." },
  ],
  [
    { at: 0, text: "Qua dãy cửa xoay tàu điện ngầm mỗi sáng, ai cũng xếp hàng lịch thiệp và mỉm cười đúng mực" },
    { at: 0.50, text: "dưới những tấm gương cầu lồi không bao giờ chớp mắt." },
  ],
  [
    { at: 0, text: "Hai nghìn bốn trăm năm trước, triết gia Plato từng đặt ra phép thử chiếc nhẫn tàng hình của Gyges:" },
    { at: 0.48, text: "khi trở nên vô hình trước mọi sự trừng phạt, liệu còn ai giữ nổi lòng ngay thẳng?" },
  ],
  [
    { at: 0, text: "Dưới lớp kính tiệm đồ cổ lúc chiều buông, chiếc nhẫn đồng khắc rãnh nằm im như một câu hỏi lạnh người:" },
    { at: 0.50, text: "ta tử tế vì yêu điều thiện, hay chỉ vì sợ bị bắt gặp?" },
  ],
  [
    { at: 0, text: "Rồi một đêm trạm biến áp cuối phố bỗng chập điện tắt phụt," },
    { at: 0.44, text: "hàng trăm ngọn đèn đường lẫn mọi mắt đỏ camera trên cả đại lộ đồng loạt chìm vào bóng tối câm lặng." },
  ],
  [
    { at: 0, text: "Trong hành lang chung cư không còn ai ghi hình, chiếc bóng đen dưới gót chân bỗng tự tách mình đứng dậy," },
    { at: 0.50, text: "rón rén vươn tay về phía những nắm đấm cửa đồng quên khóa." },
  ],
  [
    { at: 0, text: "Trước quầy tiệm vắng chủ giữa cơn mất điện, ngăn kéo tiền cơ khí bật hé dưới ánh trăng lạnh" },
    { at: 0.50, text: "trong khi ống kính trên trần nhà chỉ còn là một khối sắt mù lòa." },
  ],
  [
    { at: 0, text: "Nơi con hẻm đá cuội ướt mưa không một nhân chứng, chiếc ví da dày cùng chùm chìa khóa đồng ai đánh rơi" },
    { at: 0.50, text: "nằm sát vũng nước như một lời mời gọi không để lại dấu vết." },
  ],
  [
    { at: 0, text: "Xã hội học gọi đô thị hiện đại là nhà tù toàn cảnh:" },
    { at: 0.46, text: "khi tháp canh luôn sáng đèn, người ta nhầm tưởng nỗi sợ biên bản và tai tiếng chính là lương tâm của mình." },
  ],
  [
    { at: 0, text: "Nhưng ngay khoảnh khắc ngọn đèn trên đỉnh tháp canh tắt lịm giữa mặt biển gương," },
    { at: 0.48, text: "những chiếc mặt nạ ngoan hiền lập tức tuột khỏi gương mặt để lộ khoảng trống hoang mang." },
  ],
  [
    { at: 0, text: "Giữa ngã tư tối đen khi có những bóng người vội vã nẫng đi món đồ không thuộc về mình," },
    { at: 0.50, text: "bàn tay ôm thùng hàng rơi bỗng run lên trước ranh giới mong manh nhất của nhân cách." },
  ],
  [
    { at: 0, text: "Tâm lý học đạo đức gọi tầng trưởng thành cao nhất là ngọn đèn tự trị:" },
    { at: 0.48, text: "thứ ánh sáng tự thắp lên từ lồng ngực khi mọi quan tòa bên ngoài đều đã ngủ say." },
  ],
  [
    { at: 0, text: "Bước vào phiên tòa tâm tưởng không một bóng thẩm phán hay nhân chứng trên dãy ghế gỗ," },
    { at: 0.50, text: "ta chợt hiểu vẫn còn một cặp mắt không bao giờ tắt điện: ánh mắt của chính mình trong gương." },
  ],
  [
    { at: 0, text: "Trên con đê đá chia đôi miền sáng tối, phần con người bằng giấy ấm đã đứng chắn trước chiếc bóng đen" },
    { at: 0.52, text: "đang thì thầm rằng cứ lấy đi, sáng mai chẳng ai biết đâu." },
  ],
  [
    { at: 0, text: "Ký ức bỗng lùi về căn gác nhỏ hai mươi năm trước, nơi người ông cặm cụi lắp đủ từng bánh răng khuất sâu" },
    { at: 0.52, text: "trong vỏ đồng hồ dù khách hàng không bao giờ mở nắp kiểm tra." },
  ],
  [
    { at: 0, text: "Hai giờ rưỡi sáng bên ngọn nến sáp ong cháy lặng lẽ, anh tháo chiếc nhẫn đồng đặt xuống mặt bàn gỗ," },
    { at: 0.50, text: "vuốt phẳng từng tờ tiền ẩm mưa rồi khép nguyên vẹn chiếc ví da lại." },
  ],
  [
    { at: 0, text: "Đi qua hầm vòm đá ngầm tăm tối không một bóng đèn công cộng," },
    { at: 0.48, text: "chính chiếc đèn lồng nhỏ cầm nơi tay và nhịp đập ấm trong ngực đã đánh thức đàn đom đóm dẫn đường." },
  ],
  [
    { at: 0, text: "Bậc cầu thang đá mài lúc bốn giờ sáng vẫn chìm trong màn cúp điện," },
    { at: 0.50, text: "nhưng từng bước chân ôm chiếc ví đi tìm người đánh mất lại nhẹ tênh không một chút lén lút." },
  ],
  [
    { at: 0, text: "Trước thềm cửa hiệu mờ sương khi chiếc camera trên cột vẫn tắt ngúm," },
    { at: 0.48, text: "đôi tay trao lại chiếc ví và chùm chìa khóa cho ông lão đang run rẩy rọi đèn pin tìm kiếm." },
  ],
  [
    { at: 0, text: "Mãi đến khi hai người đã ngồi nâng chén trà nóng bên xe mì đầu ngõ," },
    { at: 0.52, text: "ánh đèn đường và chấm đỏ camera sau lưng mới khẽ nhấp nháy khởi động lại sau đêm dài." },
  ],
  [
    { at: 0, text: "Như chuyến tàu bình minh lướt qua mặt nước gương phủ đầy cánh hoa bay," },
    { at: 0.50, text: "chiếc bóng đen hôm nào nay đã nằm hiền hòa ngay dưới gót giày, không còn tách rời hay trốn chạy." },
  ],
  [
    { at: 0, text: "Đứng tựa lan can đá nhìn lá ngân hạnh vàng trôi xuôi dòng sông sớm," },
    { at: 0.48, text: "ta mới thấu sự tự do lớn nhất không phải là làm điều xấu mà không bị bắt, mà là chẳng có gì phải giấu." },
  ],
  [
    { at: 0, text: "Tia nắng đầu ngày xuyên qua khung cửa kính chạm lên khóe mắt trong veo nhắc ta rằng:" },
    { at: 0.50, text: "danh dự là thứ người khác nhìn thấy, còn phẩm giá là thứ còn lại khi đèn đã tắt." },
  ],
  [
    { at: 0, text: "Giữa đại lộ rực nắng khi hàng nghìn ống kính lại tiếp tục quay, có một người bước đi thật thẳng lưng —" },
    { at: 0.52, text: "không phải vì sợ ai đang nhìn, mà vì anh biết rõ mình là ai." },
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

/** Shot 01 — Multi-Waypoint CCTV-to-Curb Descent + `choreographPath` + Locked `rightHandSuitcase` `<CarriedProp>` */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.54, 0, -0.46], pose: POSES.standHoldSuitcaseRight },
      { at: 0.54, pos: [-0.14, 0, -0.46], pose: POSES.standHoldSuitcaseRight },
      { at: 0.80, pos: [-0.12, 0, -0.46], rotY: 0.34, pose: POSES.standHoldSuitcaseRight },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.52, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.78, face: FACES.forcedFine, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(daylightWatchedCrosswalkLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [1.82, 2.34, 3.12], look: [-0.36, 1.18, -0.48], fov: 50 },
          { at: 0.50, pos: [0.84, 1.54, 2.74], look: [-0.18, 1.16, -0.48], fov: 48 },
          { at: 1.0, pos: [0.20, 1.42, 2.34], look: [-0.12, 1.22, -0.48], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <DaylightWatchedCrosswalkAndCornerKioskSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={addHeadPop(loc.pose, beatPop(u, 0.52), -0.05)}
        time={t}
        blinkSeed={4601}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp pos={[0, 0, 0]} color="#6E503B" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 02 — Subway Turnstile Concourse: Multi-Waypoint Glide + `choreographPath` + Locked `rightHandMug` `<CarriedProp>` */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [0.0, 0, -1.58], pose: POSES.idle },
      { at: 0.62, pos: [0.04, 0, -0.18], pose: POSES.idle },
      { at: 0.86, pos: [0.22, 0, -0.06], rotY: -0.26, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.50, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.80, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(subwayTurnstileConcourseLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.36, 1.54, 3.12], look: [-0.14, 1.18, -1.32], fov: 49 },
          { at: 0.52, pos: [-0.46, 1.46, 2.38], look: [0.06, 1.16, -0.48], fov: 47 },
          { at: 1.0, pos: [0.22, 1.42, 2.04], look: [0.20, 1.16, -0.10], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <SubwayTurnstileConcourseAndConvexCamerasSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4602}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.044} r2={0.054} h={0.13} pos={[0, 0, 0]} color="#DFD6C6" />
        <Cyl r={0.056} h={0.022} pos={[0, 0.068, 0]} color="#485260" />
        <Cyl r={0.051} h={0.05} pos={[0, -0.005, 0]} color="#8C6D52" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 03 — Psychology & Moral Philosophy Book-Plate #1: The Ring of Gyges (`gyges-invisible-ring`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TRIẾT HỌC ĐẠO ĐỨC & TÂM LÝ HỌC HÀNH VI"
    title="CHIẾC NHẪN TÀNG HÌNH CỦA GYGES"
    term="The Ring of Gyges · Plato (Republic, Book II)"
    definition="Thí nghiệm tư tưởng hai nghìn bốn trăm năm tuổi của Plato: khi người chăn cừu Gyges xoay mặt nhẫn đồng vào lòng bàn tay để trở nên vô hình trước mọi ánh nhìn lẫn trừng phạt, lớp áo công dân gương mẫu lập tức bị thử thách tận gốc rễ."
    motif="gyges-invisible-ring"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 04 — Moonlit Antique Curiosity Cabinet & Glinting Brass Ring of Gyges (Zero Vitrine Clipping!) */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.78, face: FACES.guardedSideEye, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Vitrine table at [0, 0, -0.78], d=0.66 (back edge -1.11) -> Khải sits at z=-1.24 (13cm clear!), pure seated poses only!
  const pose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitRepairPrecision },
          { at: 0.52, pose: POSES.sitStudyDesk, snap: 0.12 },
        ],
        u
      ),
      t,
      0.20
    ),
    beatPop(u, 0.48),
    0.04
  );
  return (
    <Stage
      look={G(antiqueCuriosityRingLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.22, 1.48, 2.42], look: [-0.12, 1.06, -0.92], fov: 48 },
          { at: 0.50, pos: [-0.38, 1.34, 1.88], look: [0.0, 1.02, -0.96], fov: 46 },
          { at: 1.0, pos: [0.16, 1.28, 1.56], look: [0.0, 1.00, -0.98], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <AntiqueCuriosityCabinetBrassRingMoonlightSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.24]}
        rotY={0.04}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4604}
      />
    </Stage>
  );
};

/** Shot 05 — Midnight City-Wide Transformer Blackout: Multi-Waypoint Crane + `choreographPath` + Locked `rightHandUmbrella` */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.22, 0, -0.52], pose: POSES.idle },
      { at: 0.42, pos: [0.16, 0, -0.52], pose: POSES.idle },
      { at: 0.74, pos: [0.18, 0, -0.50], rotY: 0.38, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.38, face: FACES.startledRecognition, snap: 0.05 },
      { at: 0.74, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(midnightBlackoutBoulevardLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.14, 0.98, 2.88], look: [0.08, 1.22, -0.78], fov: 50 },
            { at: 0.46, pos: [-0.38, 1.48, 2.74], look: [0.32, 1.78, -1.38], fov: 50 },
            { at: 1.0, pos: [0.24, 1.50, 2.42], look: [0.16, 1.24, -0.56], fov: 47 },
          ],
          sway: 0.09,
        }}
      >
        <MidnightBoulevardTransformerBlackoutCascadeSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={KHAI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={addHeadPop(loc.pose, beatPop(u, 0.38), -0.06)}
          time={t}
          blinkSeed={4605}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.72} shaftLen={0.76} color="#486078" />
        </CarriedProp>
      </Stage>
      <RainOverlay count={48} opacity={0.24} />
      {u > 0.34 && u < 0.56 ? <SoundRings cx={64} cy={28} count={3} opacity={0.44} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 06 — Surreal Mindscape #1: Dim Apartment Corridor Where Khải's 3D Shadow Detaches & Creeps to Unlatched Brass Doorknob */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.78, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  const pose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.idle },
          { at: 0.50, pose: POSES.standReachOutHesitant, snap: 0.12 },
        ],
        u
      ),
      t,
      0.18
    ),
    beatPop(u, 0.46),
    0.05
  );
  return (
    <Stage
      look={G(dimHallwayDetachingShadowLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.52, 0.82, 2.82], look: [-0.16, 0.62, -0.64], fov: 50 },
          { at: 0.52, pos: [-0.20, 1.38, 2.52], look: [0.24, 1.08, -1.36], fov: 48 },
          { at: 1.0, pos: [0.12, 1.44, 2.24], look: [0.34, 1.14, -1.62], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <DimHallwayDetachingShadowUnlatchedDoorsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.38, 0, -0.58]}
        rotY={0.34}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4606}
      />
    </Stage>
  );
};

/** Shot 07 — Unattended Blackout Sundries Counter & Open Cash Drawer Under Dead Ceiling Camera */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Customer stands at z=-0.32 (49cm in front of counter front edge -0.81 -> ZERO counter clipping!)
  const loc = walkAlongPath([-1.18, 0, -0.22], [-0.46, 0, -0.32], u, {
    walkStart: 0.0,
    walkEnd: 0.40,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.96,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.44, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.76, face: FACES.awkwardSweat, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(unattendedBlackoutCashDrawerLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.28, 1.48, 2.68], look: [0.02, 1.08, -0.78], fov: 49 },
          { at: 0.52, pos: [-0.48, 1.38, 2.14], look: [-0.08, 1.06, -0.68], fov: 47 },
          { at: 1.0, pos: [0.12, 1.34, 1.82], look: [-0.12, 1.06, -0.62], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <UnattendedBlackoutConvenienceCashDrawerSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.22)}
        time={t}
        blinkSeed={4607}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
    </Stage>
  );
};

/** Shot 08 — Wet Cobblestone Alley Under Dead CCTV: Multi-Beat `choreographPath` Crouching Beside Dropped Wallet & Key */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.24, 0, -0.68], pose: POSES.idle },
      { at: 0.42, pos: [-0.22, 0, -0.58], pose: POSES.idle },
      { at: 0.60, pos: [-0.20, 0, -0.57], rotY: 0.52, pose: POSES.hesitateHand },
      { at: 0.86, pos: [-0.18, 0, -0.56], rotY: 0.62, pose: POSES.squatDown },
    ],
    u
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.76, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(wetAlleyDroppedWalletLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-0.92, 1.18, 2.74],
        to: [-0.24, 0.98, 2.02],
        lookFrom: [-0.06, 0.84, -0.64],
        lookTo: [0.06, 0.66, -0.56],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WetCobblestoneAlleyDroppedWalletDeadCameraSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4608}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
    </Stage>
  );
};

/** Shot 09 — Psychology & Sociology Book-Plate #2: The Panopticon Effect (`panopticon-dark-switch`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="XÃ HỘI HỌC GIÁM SÁT & KỶ LUẬT NGOẠI SINH"
    title="NHÀ TÙ TOÀN CẢNH KHI TẮT ĐÈN CANH"
    term="The Panopticon Effect · Jeremy Bentham & Michel Foucault"
    definition="Khi tháp canh trung tâm luôn rực sáng, con người tự rèn mình thành những công dân ngoan ngoãn vì sợ bị nhìn thấy; nhưng thứ đạo đức chỉ đứng vững nhờ nỗi sợ ống kính thực chất chỉ là sự phục tùng đang chờ giờ cúp điện."
    motif="panopticon-dark-switch"
    layout="art-right"
    palette="slate"
  />
);

/** Shot 10 — Surreal Mindscape #2: Colossal Darkened Panopticon Watchtower Over Mirror Sea & Unmasked Figures */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.48, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.18), beatPop(u, 0.48), 0.05);
  return (
    <Stage
      look={G(surrealDarkenedPanopticonLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.42, 1.38, 3.64], look: [0.0, 2.08, -3.65], fov: 52 },
          { at: 0.52, pos: [-0.52, 1.72, 3.08], look: [0.0, 1.54, -2.25], fov: 50 },
          { at: 1.0, pos: [0.14, 1.54, 2.52], look: [0.0, 1.24, -1.04], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealDarkenedPanopticonMirrorSeaSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.13, -0.96]}
        rotY={0.06}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4610}
      />
    </Stage>
  );
};

/** Shot 11 — Blackout Crossroad Opportunists vs Khải Holding Rescued Parcel: `choreographPath` + Locked `twoHandsBox` */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.96, 0, -0.62], pose: POSES.idle },
      { at: 0.56, pos: [0.24, 0, -0.72], pose: POSES.idle },
      { at: 0.84, pos: [0.28, 0, -0.74], rotY: -0.28, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.48, face: FACES.gloom, snap: 0.06 },
      { at: 0.78, face: FACES.bitingLip, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(blackoutCrossroadOpportunistsLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-1.14, 1.46, 2.84],
        to: [0.30, 1.40, 2.38],
        lookFrom: [-0.36, 1.16, -0.78],
        lookTo: [0.26, 1.14, -0.74],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BlackoutCrossroadBrokenDisplayAndOpportunistsSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4611}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
      {/* 100% Locked Hand-Carried Rescued Parcel Box & Found Leather Wallet */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.34, 0.22, 0.28]} pos={[0, 0, 0]} color="#B89E7C" />
        <Box size={[0.35, 0.03, 0.29]} pos={[0, 0.095, 0]} color="#9E8464" />
        <Box size={[0.17, 0.03, 0.12]} pos={[0.02, 0.125, 0.02]} rot={[0, 0.14, 0]} color="#6E4A34" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Post-Conventional Moral Autonomy (`inner-compass-lantern`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TÂM LÝ HỌC PHÁT TRIỂN ĐẠO ĐỨC"
    title="NGỌN ĐÈN TỰ TRỊ TRONG BÓNG TỐI"
    term="Post-Conventional Moral Autonomy · Lawrence Kohlberg"
    definition="Tầng cao nhất của sự trưởng thành đạo đức không nằm ở việc tuân thủ luật lệ để đổi lấy lời khen hay né tránh biên bản, mà là chiếc la bàn tự phát sáng trong lồng ngực khi mọi quan tòa bên ngoài đều đã ngủ say."
    motif="inner-compass-lantern"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Surreal Mindscape #3: Courtroom of Empty Witness Benches & Floating Mirrors */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.quietRegret, snap: 0.06 },
      { at: 0.78, face: FACES.tenderVulnerability, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.52, pose: POSES.thinkScratch, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  return (
    <Stage
      look={G(surrealEmptyCourtroomLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.34, 1.82, 3.52], look: [0.0, 1.30, -2.05], fov: 51 },
          { at: 0.52, pos: [-0.48, 1.56, 2.72], look: [0.0, 1.18, -1.32], fov: 48 },
          { at: 1.0, pos: [0.16, 1.44, 2.16], look: [0.0, 1.14, -0.92], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealEmptyWitnessCourtroomFloatingMirrorsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.12, -0.92]}
        rotY={0.04}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4613}
      />
    </Stage>
  );
};

/** Shot 14 — Surreal Mindscape #4: Split-Body Tug-of-War Between Paper-Ivory Khải & His Ink-Black Shadow Self */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.defensiveSnap },
      { at: 0.48, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.78, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  const shadowFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.52, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );
  const khaiPose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.standReachOutHesitant },
          { at: 0.54, pose: POSES.standCrossArmsCold, snap: 0.12 },
        ],
        u
      ),
      t,
      0.22
    ),
    beatPop(u, 0.48),
    0.05
  );
  const shadowPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.54, pose: POSES.shrug, snap: 0.12 },
      ],
      u
    ),
    t + 1.3,
    0.22
  );
  return (
    <Stage
      look={G(surrealSplitSelfCausewayLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.68, 1.54, 2.96],
        to: [0.12, 1.44, 2.42],
        lookFrom: [0.0, 1.16, -0.86],
        lookTo: [0.0, 1.14, -0.86],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealSplitSelfTugOfWarMirrorCausewaySet time={t} u={u} />
      {/* Paper-Ivory Real Khải standing guard on the warm ochre stone slab */}
      <OrganicStickman3D
        pos={[-0.64, 0.14, -0.86]}
        rotY={1.18}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khaiFace}
        pose={khaiPose}
        time={t}
        blinkSeed={4614}
      />
      {/* Ink-Slate Shadow Self whispering temptation across the fracture altar */}
      <OrganicStickman3D
        pos={[0.64, 0.14, -0.86]}
        rotY={-1.18}
        headColor={SHADOW_HEAD}
        hair="parted"
        face={shadowFace}
        pose={shadowPose}
        time={t}
        blinkSeed={4664}
      />
      {u > 0.16 && u < 0.62 ? (
        <SpeechRibbon3D from={[0.44, 1.24, -0.86]} to={[-0.22, 1.18, -0.86]} time={t} amp={0.048} />
      ) : null}
    </Stage>
  );
};

/** Shot 15 — Nostalgic Flashback 20 Years Ago: Grandfather Repairing Hidden Watch Gears by Oil Lamp (Zero Workbench Clipping!) */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const elderFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sereneAcceptance },
      { at: 0.52, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const youngKhaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.50, face: FACES.wistfulNostalgia, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Workbench at [0, 0, -0.92], d=0.66 (back edge -1.25) -> Grandfather & Young Khải sit at z=-1.38 (13cm clear!), pure seated poses!
  const youngPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitHandsCheeks },
        { at: 0.52, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t + 1.1,
    0.18
  );
  return (
    <Stage
      look={G(childhoodGrandfatherWorkbenchLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-0.64, 1.44, 2.34],
        to: [0.18, 1.34, 1.88],
        lookFrom: [0.02, 1.04, -1.04],
        lookTo: [0.04, 1.00, -1.08],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <ChildhoodGrandfatherWatchWorkbenchNoCamerasSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.36, 0.10, -1.38]}
        rotY={0.08}
        headColor={ELDER_HEAD}
        hair="stubble"
        hasGlasses={true}
        face={elderFace}
        pose={addTalkGesture(POSES.sitRepairPrecision, t, 0.18)}
        time={t}
        blinkSeed={4615}
      />
      <OrganicStickman3D
        pos={[0.42, 0.08, -1.38]}
        rotY={-0.16}
        scale={0.78}
        headColor={KHAI_HEAD}
        hair="tuft"
        face={youngKhaiFace}
        pose={youngPose}
        time={t}
        blinkSeed={4665}
      />
    </Stage>
  );
};

/** Shot 16 — 02:30 AM Blackout Candlelit Study Desk: Removing the Brass Ring & Closing the Found Wallet Intact (Zero Desk Clipping!) */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.46, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Study desk at [0.18, 0, -0.88], d=0.66 (back edge -1.21) -> Khải sits at z=-1.34 (13cm clear!), pure seated poses!
  const pose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.50, pose: POSES.sitHandsCheeks, snap: 0.12 },
        ],
        u
      ),
      t,
      0.20
    ),
    beatPop(u, 0.46),
    0.04
  );
  return (
    <Stage
      look={G(blackoutCandleStudyDeskLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        from: [-0.46, 1.42, 2.18],
        to: [0.24, 1.32, 1.72],
        lookFrom: [0.16, 1.02, -0.98],
        lookTo: [0.18, 0.98, -0.98],
        fov: 45,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <BlackoutCandlelitStudyDeskFoundWalletSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.34]}
        rotY={0.02}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4616}
      />
    </Stage>
  );
};

/** Shot 17 — Surreal Mindscape #5: Subterranean Stone Vault + `choreographPath` + Locked `rightHandLantern` `<CarriedProp>` */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [0.0, 0.06, -2.42], pose: POSES.idle },
      { at: 0.72, pos: [0.04, 0.06, -0.48], pose: POSES.idle },
      { at: 1.0, pos: [0.06, 0.06, -0.46], rotY: 0.14, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.lonelyAche },
      { at: 0.48, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealSubterraneanLanternVaultLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.82, 1.62, 3.32], look: [-0.08, 1.18, -2.05], fov: 50 },
          { at: 0.50, pos: [-0.24, 1.46, 2.54], look: [0.0, 1.14, -1.02], fov: 48 },
          { at: 1.0, pos: [0.22, 1.38, 2.02], look: [0.04, 1.12, -0.46], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealSubterraneanVaultInnerLanternSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4617}
      />
      {/* 100% Locked Hand-Carried Warm Brass & Amber Glass Inner-Compass Lantern */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <mesh position={[0, 0.12, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.042, 0.006, 8, 18, Math.PI]} />
          <meshStandardMaterial color="#C8A25C" roughness={0.5} />
        </mesh>
        <Cyl r={0.052} r2={0.068} h={0.03} pos={[0, 0.08, 0]} color="#8C6E42" />
        <Cyl r={0.056} r2={0.052} h={0.14} pos={[0, 0.0, 0]} color="#FFE3A2" />
        <Cyl r={0.066} r2={0.066} h={0.025} pos={[0, -0.08, 0]} color="#8C6E42" />
        <mesh position={[0, 0.0, 0]} layers={LAYER_FX}>
          <sphereGeometry args={[0.16, 12, 10]} />
          <meshBasicMaterial color="#FFD68A" transparent opacity={0.32} depthWrite={false} />
        </mesh>
        <pointLight position={[0, 0.02, 0.08]} color="#FFD282" intensity={2.4} distance={4.5} decay={1.8} />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 18 — 04:00 AM Pre-Dawn Blackout Stairwell Descent: `choreographPath` + Locked `hugKeepsakeToChest` `<CarriedProp>` */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.52, 0.64, -1.36], pose: POSES.idle },
      { at: 0.44, pos: [0.64, 0.0, -1.36], pose: POSES.idle },
      { at: 0.74, pos: [0.18, 0.0, -2.18], pose: POSES.idle },
      { at: 1.0, pos: [0.04, 0.0, -3.15], pose: POSES.idle },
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
      look={G(preDawnBlackoutStairwellLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.72, 1.66, 2.72],
        to: [0.18, 1.44, 2.16],
        lookFrom: [-0.24, 1.26, -1.48],
        lookTo: [0.06, 1.12, -2.35],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <PreDawnBlackoutStairwellHonestErrandSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4618}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
      <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Box size={[0.22, 0.13, 0.16]} pos={[0, 0, 0]} color="#EAE2D4" />
        <Box size={[0.18, 0.03, 0.12]} pos={[0, 0.075, 0]} color="#6E4A34" />
        <Box size={[0.05, 0.008, 0.016]} pos={[0.04, 0.092, 0.02]} color="#DFBA6A" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 19 — Pre-Dawn Shuttered Stoop: Multi-Waypoint + Locked `twoHandsTray` Returning Wallet & Key Before Cameras Reboot! */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiLoc = walkAlongPath([1.06, 0, -0.64], [-0.36, 0, -0.64], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: -1.46,
    upperBodyPose: CARRY_UPPER.twoHandsTray.arms,
  });
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmConfession },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const elderFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.44, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.74, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  // Elder stands at x = -1.42 (|otsX| >= 1.35 -> NEVER blocks center frame!)
  const elderPose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.slumpTired },
          { at: 0.46, pose: POSES.standReachOutHesitant, snap: 0.12 },
        ],
        u
      ),
      t + 0.9,
      0.22
    ),
    beatPop(u, 0.44),
    0.05
  );
  return (
    <Stage
      look={G(preDawnStoopWalletReturnLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.96, 1.48, 2.76], look: [-0.24, 1.14, -0.68], fov: 49 },
          { at: 0.52, pos: [-0.32, 1.42, 2.46], look: [-0.46, 1.14, -0.64], fov: 47 },
          { at: 1.0, pos: [0.22, 1.38, 2.18], look: [-0.58, 1.12, -0.62], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <PreDawnShopfrontStoopWalletReturnBeforeRebootSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.42, 0, -0.58]}
        rotY={1.42}
        headColor={ELDER_HEAD}
        hair="stubble"
        hasGlasses={true}
        face={elderFace}
        pose={elderPose}
        time={t}
        blinkSeed={4619}
      />
      <WovenScarfAccessory pos={[-1.42, 0, -0.58]} rotY={1.42} rootY={elderPose.rootY} scarfColor="#8C6A52" />

      <OrganicStickman3D
        pos={khaiLoc.pos}
        rotY={khaiLoc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khaiFace}
        pose={khaiLoc.pose}
        time={t}
        blinkSeed={4669}
      />
      <WovenScarfAccessory pos={khaiLoc.pos} rotY={khaiLoc.rotY} rootY={khaiLoc.pose.rootY} scarfColor="#546A82" />
      <CarriedProp state={khaiLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.28, 0.016, 0.20]} pos={[0, 0, 0]} color="#EAE4D8" />
        <Box size={[0.19, 0.032, 0.13]} pos={[-0.02, 0.024, 0]} color="#6E4A34" />
        <Box size={[0.06, 0.008, 0.016]} pos={[0.09, 0.016, 0.03]} color="#DFBA6A" />
      </CarriedProp>
      {u > 0.44 && u < 0.84 ? (
        <SpeechRibbon3D from={[-0.56, 1.18, -0.62]} to={[-1.18, 1.16, -0.59]} time={t} amp={0.042} />
      ) : null}
    </Stage>
  );
};

/** Shot 20 — Dawn `<StreetNoodleCartProp>` Shared Hot Tea as Streetlamp & CCTV Reboot Behind Them (Zero Diner Table Clipping!) */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.52, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const elderFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmConfession },
      { at: 0.56, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Diner table at [-0.56, 0, -0.72], d=0.66 (back edge -1.05) -> Both sit at z=-1.18 (13cm clear!), pure seated poses!
  const khaiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitEatNoodles },
        { at: 0.52, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  const elderPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.54, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t + 1.2,
    0.20
  );
  return (
    <Stage
      look={G(dawnNoodleCartPowerReturnLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-1.06, 1.44, 2.46],
        to: [-0.46, 1.38, 2.02],
        lookFrom: [-0.24, 1.12, -1.08],
        lookTo: [-0.42, 1.08, -1.04],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DawnStreetNoodleCartPowerFlickerReturnSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.86, 0.10, -1.18]}
        rotY={0.16}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khaiFace}
        pose={khaiPose}
        time={t}
        blinkSeed={4620}
      />
      <WovenScarfAccessory pos={[-0.86, 0.10, -1.18]} rotY={0.16} rootY={khaiPose.rootY} scarfColor="#546A82" />

      <OrganicStickman3D
        pos={[-0.24, 0.10, -1.18]}
        rotY={-0.18}
        headColor={ELDER_HEAD}
        hair="stubble"
        hasGlasses={true}
        face={elderFace}
        pose={elderPose}
        time={t}
        blinkSeed={4670}
      />
      <WovenScarfAccessory pos={[-0.24, 0.10, -1.18]} rotY={-0.18} rootY={elderPose.rootY} scarfColor="#8C6A52" />
    </Stage>
  );
};

/** Shot 21 — Surreal Mindscape #6: Dawn Train Gliding Across Mirror Sea While Khải's Shadow Walks Reunited Beneath His Feet */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const trainX = -2.2 + u * 4.4;
  const loc = walkAlongPath([-1.12, 0.09, -0.58], [0.86, 0.09, -0.58], u, {
    walkStart: 0.0,
    walkEnd: 0.84,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealDawnReunitedShadowLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.04, 1.54, 3.44],
        to: [0.64, 1.48, 3.08],
        lookFrom: [-0.42, 1.18, -1.35],
        lookTo: [0.44, 1.18, -1.45],
        fov: 49,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealDawnMirrorWaterReunitedShadowSet time={t} u={u} trainX={trainX} heroX={loc.pos[0]} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4621}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
    </Stage>
  );
};

/** Shot 22 — Morning Riverbank Stone Parapet & Falling Ginkgo Leaves: The Freedom of Having Nothing to Hide */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0, -0.72], [0.16, 0, -0.94], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.leanRailing,
    faceTargetRotY: -0.24,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.gentleClosed, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(morningRiverbankParapetLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.92, 1.48, 2.68],
        to: [0.24, 1.42, 2.22],
        lookFrom: [-0.36, 1.18, -0.96],
        lookTo: [0.14, 1.16, -1.08],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningRiverbankStoneParapetAndGinkgoWalkSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHAI_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
        time={t}
        blinkSeed={4622}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
    </Stage>
  );
};

/** Shot 23 — Macro Morning Sunbeam Window Close-Up: Reputation Is What Others See; Character Is What Remains in the Dark */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.tenderVulnerability },
      { at: 0.44, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.74, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.20), beatPop(u, 0.44), 0.04);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroMorningClearConscienceLook)}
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
        <MacroMorningWindowClearConscienceSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.14}
          headColor={KHAI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4623}
        />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Crane Pullback Finale + Locked `rightHandSuitcase`: Walking Upright Under Rebooted Cameras */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.32, 0, -0.44], [1.04, 0, -0.74], u, {
    walkStart: 0.0,
    walkEnd: 0.88,
    stopPose: POSES.standHoldSuitcaseRight,
    faceTargetRotY: 0.22,
    upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms,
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
        look={G(morningBoulevardCraneFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.56, 1.52, 2.84], look: [-0.66, 1.20, -0.64], fov: 48 },
            { at: 0.48, pos: [0.18, 2.34, 4.38], look: [0.06, 1.46, -1.58], fov: 50 },
            { at: 1.0, pos: [0.74, 3.64, 6.18], look: [0.18, 1.84, -2.85], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <CraneFinaleRebootedMorningBoulevardIntegritySet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={KHAI_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4624}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#546A82" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <SuitcaseProp pos={[0, 0, 0]} color="#6E503B" />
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
  0.62, 0.56, 0.72, 0.58, 0.52, 0.68,
  0.58, 0.76, 0.72, 0.58, 0.56, 0.72,
  0.60, 0.56, 0.56, 0.58, 0.60, 0.54,
  0.58, 0.64, 0.56, 0.58, 0.62, 0.60,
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

export const Episode46: React.FC<Episode46Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans46(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep46/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence46: React.FC<Episode46Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans46(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
