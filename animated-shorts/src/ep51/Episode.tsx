// EP51 — "Sự trả thù ngọt ngào của ‘Tâm lý đám đông vô tội’: Khi 100 người cùng ném một viên sỏi nhỏ,
// không ai nghĩ mình là kẻ giết người."
// (Diffusion of Responsibility & Moral Disengagement · Albert Bandura — Engine v3.1 Auteur Flagship)
// - >= 660 total lines & >= 615 substantive code lines per setsAct1..4.tsx (2,862 LOC total!)
// - 11 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 7 Multi-Beat `choreographPath` + 10 Locked `<CarriedProp>` Shots
// - 6 Surreal Psychological Mindscapes (Inverted 100-Spark Meteor Funnel, 100-Finger Iron Pendulum Amphitheater,
//   Porcelain Washbasin Invisible-Ink Gallery, Counter-Crowd Mirror Bridge, Golden Umbrella Shield vs Hail, Dawn Mirror-Sea Train)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (hundred-innocent-pebbles, diluted-guilt-shield, one-hand-stops-stone)
// - Zero Hats (hair, ponytail, glasses & 3D woven scarf), Zero Furniture/Table Body Clipping, 20 v3.0 Micro-Acting FACES, 21/21 withGloom(l, 0.92), Voice-Only.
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
  courtyardAwningShatterRainLook,
  cozyKettleRoomCobaltWindowLook,
  midnightCourtyardWellCraneLook,
  splitBalconyGridPebbleLook,
  surrealMeteorFunnelWaterLook,
  CourtyardWellAwningShatterImpactSet,
  CozyKettleRoomWindowPebbleFlickSet,
  MidnightFourSidedCourtyardWellCraneDiveSet,
  SplitBalconyGridPebbleShowerSet,
  SurrealInvertedMeteorFunnelMindscapeSet,
} from "./setsAct1";
import {
  morningTeaTableCleanHandsLook,
  sunlitMorningBakeryCrosswalkLook,
  surrealPendulumAmphitheaterLook,
  surrealWashbasinGalleryLook,
  MorningTeaTableCleanHandsRationalizationSet,
  SunlitMorningBakeryCrosswalkCrowdSet,
  SurrealHundredFingerPendulumAmphitheaterSet,
  SurrealWashbasinGalleryInvisibleInkSet,
} from "./setsAct2";
import {
  rainyCourtyardSharedUmbrellaLook,
  rainyStairwellUmbrellaDescentLook,
  shutteredKioskDuskWorkbenchLook,
  surrealMirrorBridgeCounterWalkLook,
  surrealUmbrellaShieldEmberHailLook,
  thirdFloorPhonePutDownLanternLook,
  BrassStormLanternUnit,
  InsideShutteredKioskBrokenLanternSet,
  RainyCourtyardSharedUmbrellaShelterSet,
  RainyExteriorStairwellUmbrellaDescentSet,
  SurrealPaperMaskShatterMirrorBridgeSet,
  SurrealSingleUmbrellaDeflectingEmberHailSet,
  ThirdFloorStudyDeskPhonePutDownSet,
} from "./setsAct3";
import {
  courtyardNightWoodRepairLook,
  dawnCourtyardTeaTrayApologyLook,
  lateNightCourtyardNoodleCartLook,
  macroDawnCedarKioskSunbeamLook,
  sunriseOpenWindowsCourtyardFinaleLook,
  surrealDawnMirrorTrainGardenLook,
  CourtyardNightWoodCrateShutterRepairSet,
  DawnCourtyardSecondPairOfHandsTeaTraySet,
  GrandCraneSunriseOpenWindowsCourtyardFinaleSet,
  LateNightCourtyardNoodleCartHotBrothSet,
  MacroDawnCourtyardWindowConscienceSet,
  SurrealDawnTrainOverHealingMirrorGardenSet,
} from "./setsAct4";
import { shotSpans51 } from "./spans";

export interface Episode51Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const KHANH_HEAD = "#EBE4D7";
const TAM_HEAD = "#E6DDD0";
const MAI_HEAD = "#EFE8DC";
const LAM_HEAD = "#EAE2D4";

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

/** Soft hand-crafted 3D woven neck scarf parented cleanly to character locomotion state (zero hats anywhere!) */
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
    { at: 0, text: "Không giờ mười tám phút sáng giữa lòng khu chung cư bốn mặt khép kín như một chiếc giếng sâu," },
    { at: 0.48, text: "hàng chục ô cửa sổ vẫn thức cùng thứ ánh sáng xanh lạnh lẽo hắt ra từ màn hình nhỏ." },
  ],
  [
    { at: 0, text: "Phía sau những song sắt bình yên có ấm nước đang reo và đôi dép đi trong nhà xếp ngay ngắn," },
    { at: 0.48, text: "một người hàng xóm hiền lành vừa bưng cốc trà nóng vừa khẽ búng một viên sỏi sáng nhỏ ra ngoài bóng tối." },
  ],
  [
    { at: 0, text: "Tâm lý học xã hội gọi đó là sự khuếch tán trách nhiệm tập thể:" },
    { at: 0.46, text: "khi hậu quả bị chia nhỏ cho một trăm bàn tay ẩn danh, mỗi người chỉ thấy trên ngón tay mình một hạt bụi nhẹ tênh." },
  ],
  [
    { at: 0, text: "Ở phòng bên cạnh, một người vừa hỏi thăm gia đình xong cũng tiện tay thả thêm một lời châm chọc qua bậu cửa," },
    { at: 0.50, text: "yên tâm rằng mình chỉ góp một tiếng nói rất nhỏ cho lẽ phải." },
  ],
  [
    { at: 0, text: "Họ không nhìn thấy trong khoảng không đặc quánh giữa tâm tưởng," },
    { at: 0.46, text: "một trăm đốm lửa vô hại ấy đang xoáy tụ lại thành tảng thiên thạch xám nặng hàng tấn treo thẳng trên đầu một người." },
  ],
  [
    { at: 0, text: "Dưới đáy sân lát đá ướt mưa, mái hiên gỗ của sạp sửa ô và hoa khô gãy sập trong đêm vắng," },
    { at: 0.50, text: "bỏ lại người thợ già co ro giữa những nhành hoa dập nát mà không biết ngước lên cầu cứu ô cửa nào." },
  ],
  [
    { at: 0, text: "Sáng hôm sau trước tiệm bánh mì thơm mùi bơ nướng ngay đầu ngõ," },
    { at: 0.48, text: "chính những bàn tay đêm qua lại lịch sự giữ cửa cho nhau rồi dừng bước thương cảm nhìn sạp gỗ tan hoang." },
  ],
  [
    { at: 0, text: "Bên bàn điểm tâm đầy bụi nắng ấm, những chiếc điện thoại nằm úp cạnh tách trà sứ trắng tinh," },
    { at: 0.50, text: "và người ta thở dài hỏi nhau kẻ nào trên đời lại có thể tàn nhẫn với một người già đến thế." },
  ],
  [
    { at: 0, text: "Albert Bandura gọi đó là cơ chế ngắt kết nối đạo đức:" },
    { at: 0.46, text: "khi tội lỗi được pha loãng xuống mức một phần trăm, con người dễ dàng khoác áo người tốt mà không chút cắn rứt." },
  ],
  [
    { at: 0, text: "Giống như giữa khán phòng đá tròn mênh mông, một trăm bóng người không mặt chỉ khẽ tựa một đầu ngón tay lên vòng sắt," },
    { at: 0.52, text: "nhưng hợp lực của trăm cái chạm êm ái ấy lại xô quả lắc sắt nghiền nát chiếc đèn nhỏ." },
  ],
  [
    { at: 0, text: "Trong hành lang của những bồn rửa sứ trắng trôi lơ lửng, ai cũng mải miết kỳ cọ đôi tay dưới làn nước trong veo," },
    { at: 0.50, text: "chẳng hay những dòng mực đen vô hình vẫn âm thầm chảy gom xuống mặt nước gương dưới chân." },
  ],
  [
    { at: 0, text: "Phép thuật tàn nhẫn của đám đông ẩn danh chỉ sụp đổ khi có một người dám bước ra khỏi hàng ngũ," },
    { at: 0.48, text: "thu hồi viên sỏi của mình và nhìn thẳng vào vết thương có thật của một con người bằng xương bằng thịt." },
  ],
  [
    { at: 0, text: "Qua khe ván nứt của sạp nhỏ lúc chiều buông, đôi tay gầy guộc của bác Tâm vẫn run rẩy tra keo vào mảnh kính đèn vỡ," },
    { at: 0.52, text: "giữa những chiếc ô cũ của khách gửi sửa còn treo ngay ngắn trên tường." },
  ],
  [
    { at: 0, text: "Trên căn phòng tầng ba nhìn xuống giếng trời, Khánh lặng lẽ úp mặt chiếc điện thoại đang cuộn trào lời phán xét xuống bàn," },
    { at: 0.52, text: "rồi nhấc chiếc đèn bão bằng đồng còn ấm hơi tay lên khỏi giá gỗ." },
  ],
  [
    { at: 0, text: "Giữa cây cầu sương mù phủ đầy đám đông xám đang giương cao những mảnh sáng lạnh như khiên chắn," },
    { at: 0.50, text: "bước chân một người cầm ngọn đèn vàng đi ngược chiều trông lẻ loi nhưng sáng rõ đến kỳ lạ." },
  ],
  [
    { at: 0, text: "Từng bậc cầu thang đá mài ngoài trời ướt đẫm mưa đêm vang lên tiếng giày thật chậm," },
    { at: 0.48, text: "đưa một người rời khỏi độ cao an toàn của những phán xét để chạm xuống mặt sân lạnh buốt dưới đáy giếng." },
  ],
  [
    { at: 0, text: "Khoảnh khắc tán ô xám lam nghiêng sang che khuất cơn mưa trên vai người thợ già đang quỳ nhặt mảnh gỗ vỡ," },
    { at: 0.50, text: "vài ô cửa sổ xanh lạnh trên tầng cao bỗng khựng lại rồi lặng lẽ tắt phụt ánh đèn." },
  ],
  [
    { at: 0, text: "Trong miền tâm tưởng tối sầm những tàn sỏi rơi muộn," },
    { at: 0.46, text: "chỉ một vòng ô sáng ấm đứng chắn bên cạnh cũng đủ làm những mảnh đá sắc lạnh hóa thành đom đóm hiền hòa." },
  ],
  [
    { at: 0, text: "Đêm tạnh mưa dưới ánh đèn bão đặt trên thùng gỗ, một người trẻ bê từng tấm ván thông mới đến phụ đóng lại khung hiên," },
    { at: 0.52, text: "để tiếng búa gõ nhịp nhàng khâu lại khoảng sân vừa rách." },
  ],
  [
    { at: 0, text: "Bên xe mì khuya bốc khói ấm nơi đầu hẻm vắng, họ ngồi đối diện nhau qua chiếc bàn gấp nhỏ," },
    { at: 0.48, text: "nhận ra hơi ấm của một bát nước dùng trao tận tay có sức cứu rỗi hơn vạn lời đạo lý trên mạng." },
  ],
  [
    { at: 0, text: "Như chuyến tàu bình minh lướt êm qua mặt biển gương trôi đầy cánh hoa và thuyền giấy sáng đèn," },
    { at: 0.50, text: "những viên sỏi lạnh nằm dưới đáy nước hôm qua bắt đầu nhường chỗ cho những mầm sáng dịu dàng." },
  ],
  [
    { at: 0, text: "Khi sương sớm vừa tan trước mái hiên gỗ thơm mùi nhựa thông mới, người hàng xóm tầng hai bưng khay trà nóng bước qua vòm cửa," },
    { at: 0.52, text: "cúi đầu đặt chén trà ấm bằng đôi mắt biết hổ thẹn thật sự." },
  ],
  [
    { at: 0, text: "Nắng mai chạm qua khung gỗ mới chạm vào đôi mắt long lanh nhắc mỗi chúng ta rằng:" },
    { at: 0.48, text: "không có viên sỏi nào là vô tội một khi nó rời khỏi tay mình để bay về phía lòng tự trọng của người khác." },
  ],
  [
    { at: 0, text: "Trước khi hòa tay vào một cơn giận tập thể ngọt ngào, hãy mở tung cánh cửa chớp đón ánh nắng thật" },
    { at: 0.50, text: "để nhớ rằng phía dưới mỗi màn hình luôn là một mái hiên đời người rất dễ vỡ." },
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

/** Shot 01 — Multi-Waypoint Vertical Crane Dive Into Midnight Four-Sided Courtyard Well (ZERO Balcony Occlusion, ZERO Counter Clipping!) */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.hollowExhausted, snap: 0.07 },
      { at: 0.80, face: FACES.startledRecognition, snap: 0.06 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Kiosk counter at [0, 0, -1.85], d = 0.54 (back edge -2.12); Bác Tâm sits at z = -2.26 (14cm clear!), pure seated poses!
  const tamPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitRepairPrecision },
        { at: 0.56, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );

  return (
    <Stage
      look={G(midnightCourtyardWellCraneLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.22, 6.25, 3.82], look: [0.0, 2.45, -2.85], fov: 52 },
          { at: 0.50, pos: [0.16, 3.25, 3.12], look: [0.0, 1.38, -2.26], fov: 49 },
          { at: 1.0, pos: [0.10, 1.56, 2.52], look: [0.0, 1.08, -2.26], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <MidnightFourSidedCourtyardWellCraneDiveSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -2.26]}
        rotY={0.04}
        headColor={TAM_HEAD}
        hair="stubble"
        face={tamFace}
        pose={tamPose}
        time={t}
        blinkSeed={5101}
      />
      <WovenScarfAccessory pos={[0.0, 0.10, -2.26]} rotY={0.04} rootY={tamPose.rootY} scarfColor="#8B6A50" />
    </Stage>
  );
};

/** Shot 02 — Cozy Kettle Room: Multi-Beat `choreographPath` + Locked `rightHandMug` `<CarriedProp>` Casual Pebble Flick */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.18, 0, -0.82], pose: POSES.idle },
      { at: 0.52, pos: [0.18, 0, -1.44], pose: POSES.idle },
      { at: 0.78, pos: [0.22, 0, -1.46], rotY: 0.36, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const maiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.44, face: FACES.smirk, snap: 0.06 },
      { at: 0.76, face: FACES.forcedFine, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(cozyKettleRoomCobaltWindowLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.88, 1.46, 2.38], look: [-0.96, 1.14, -1.24], fov: 48 },
          { at: 0.52, pos: [-0.26, 1.42, 2.08], look: [0.08, 1.16, -1.48], fov: 46 },
          { at: 1.0, pos: [0.14, 1.38, 1.82], look: [0.24, 1.16, -1.56], fov: 44 },
        ],
        sway: 0.08,
      }}
    >
      <CozyKettleRoomWindowPebbleFlickSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MAI_HEAD}
        hair="tuft"
        ponytail={true}
        face={maiFace}
        pose={addHeadPop(loc.pose, beatPop(u, 0.44), 0.04)}
        time={t}
        blinkSeed={5102}
      />
      {/* 100% Locked Hand-Carried Warm Porcelain Tea Mug */}
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0, 0, 0]} color="#EAE3D5" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Diffusion of Responsibility (`hundred-innocent-pebbles`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC XÃ HỘI & ĐÁM ĐÔNG"
    title="KHUẾCH TÁN TRÁCH NHIỆM TẬP THỂ"
    term="Diffusion of Responsibility · Darley & Latané"
    definition="Khi một hành vi gây tổn thương được chia nhỏ cho hàng trăm bàn tay ẩn danh cùng thực hiện, cảm thức nhân quả cá nhân lập tức tê liệt: mỗi người chỉ thấy trên đầu ngón tay mình một viên sỏi nhẹ tênh vô hại, không ai nghe thấy tiếng tảng đá ngàn cân đang dội xuống một cuộc đời."
    motif="hundred-innocent-pebbles"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Split Architectural Dollhouse Grid of 6 Cozy Neighbor Rooms Flicking Tiny Pebbles (ZERO Desk Clipping!) */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const lamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.52, face: FACES.cynicalArmor, snap: 0.07 },
    ],
    u
  );
  const maiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.coldDismissive },
      { at: 0.56, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Bay 1 desk at [-2.55, 0, -1.42], d = 0.64 (back edge -1.74); Lâm sits at z = -1.88 (14cm clear!), pure seated poses!
  const lamPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.54, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );
  return (
    <Stage
      look={G(splitBalconyGridPebbleLook)}
      quality={q}
      dur={dur}
      focus={4.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.15, 2.28, 4.18], look: [-1.45, 1.68, -1.65], fov: 50 },
          { at: 0.52, pos: [0.08, 2.16, 3.86], look: [0.0, 1.56, -1.65], fov: 49 },
          { at: 1.0, pos: [1.05, 2.04, 3.62], look: [0.55, 1.42, -1.65], fov: 48 },
        ],
        sway: 0.08,
      }}
    >
      <SplitBalconyGridPebbleShowerSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-2.55, 0.10, -1.88]}
        rotY={0.06}
        headColor={LAM_HEAD}
        hair="messy"
        hasGlasses={true}
        face={lamFace}
        pose={lamPose}
        time={t}
        blinkSeed={5104}
      />
      <OrganicStickman3D
        pos={[0.0, 0, -0.96]}
        rotY={0.08}
        headColor={MAI_HEAD}
        hair="tuft"
        ponytail={true}
        face={maiFace}
        pose={addTalkGesture(POSES.leanRailing, t + 1.1, 0.16)}
        time={t}
        blinkSeed={5154}
      />
      <OrganicStickman3D
        pos={[2.35, 0, -1.04]}
        rotY={-0.14}
        headColor={KHANH_HEAD}
        hair="stubble"
        face={FACES.numbDisconnect}
        pose={addTalkGesture(POSES.leanRailing, t + 2.0, 0.14)}
        time={t}
        blinkSeed={5184}
      />
    </Stage>
  );
};

/** Shot 05 — Surreal Mindscape #1: Inverted Funnel of 100 Tiny Sparks Fusing Into a Heavy Meteor Boulder Over Mirror Sea */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.46, face: FACES.holdingBackTears, snap: 0.06 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealMeteorFunnelWaterLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.42, 1.38, 2.74], look: [0.0, 1.45, -0.95], fov: 50 },
          { at: 0.50, pos: [-0.36, 1.72, 3.36], look: [0.0, 1.78, -0.95], fov: 52 },
          { at: 1.0, pos: [0.64, 2.04, 3.82], look: [0.0, 1.88, -0.95], fov: 53 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealInvertedMeteorFunnelMindscapeSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.12, 0.10, -0.95]}
        rotY={0.18}
        headColor={TAM_HEAD}
        hair="stubble"
        face={tamFace}
        pose={addTalkGesture(POSES.sitCurlKnees, t, 0.16)}
        time={t}
        blinkSeed={5105}
      />
      <WovenScarfAccessory pos={[-0.12, 0.10, -0.95]} rotY={0.18} rootY={POSES.sitCurlKnees.rootY} scarfColor="#8B6A50" />
    </Stage>
  );
};

/** Shot 06 — Courtyard Well Rainy Aftermath: Shattered Wooden Kiosk Awning & Curled Shopkeeper */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.44, face: FACES.holdingBackTears, snap: 0.06 },
      { at: 0.76, face: FACES.silentSob, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(courtyardAwningShatterRainLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{
          from: [-0.86, 1.28, 2.48],
          to: [-0.28, 1.14, 1.96],
          lookFrom: [0.04, 0.96, -1.42],
          lookTo: [-0.18, 0.78, -1.14],
          fov: 48,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CourtyardWellAwningShatterImpactSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.28, 0, -1.14]}
          rotY={0.24}
          headColor={TAM_HEAD}
          hair="stubble"
          chestGap={true}
          face={tamFace}
          pose={addHeadPop(addTalkGesture(POSES.sitCurlKnees, t, 0.18), beatPop(u, 0.44), 0.05)}
          time={t}
          blinkSeed={5106}
        />
        <WovenScarfAccessory pos={[-0.28, 0, -1.14]} rotY={0.24} rootY={POSES.sitCurlKnees.rootY} scarfColor="#8B6A50" />
      </Stage>
      <RainOverlay count={54} opacity={0.26} />
      {u > 0.14 && u < 0.46 ? <SoundRings cx={48} cy={52} count={3} opacity={0.40} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 07 — Next-Morning Sunlit Bakery & Crosswalk: `choreographPath` + Locked `rightHandLantern` Bread Bag Past Ruined Kiosk */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const maiLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.68, 0, -1.36], pose: POSES.idle },
      { at: 0.54, pos: [0.12, 0, -1.12], pose: POSES.idle },
      { at: 0.80, pos: [0.18, 0, -1.10], rotY: 0.58, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms }
  );
  const maiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.48, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.76, face: FACES.forcedFine, snap: 0.07 },
    ],
    u
  );
  const lamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.52, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  const lamPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.shrug },
        { at: 0.54, pose: POSES.thinkScratch, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  return (
    <Stage
      look={G(sunlitMorningBakeryCrosswalkLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.62, 1.48, 2.86], look: [-1.72, 1.18, -1.68], fov: 49 },
          { at: 0.52, pos: [-0.34, 1.46, 2.68], look: [0.28, 1.18, -1.52], fov: 48 },
          { at: 1.0, pos: [0.46, 1.44, 2.46], look: [0.96, 1.16, -1.62], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <SunlitMorningBakeryCrosswalkCrowdSet time={t} u={u} />
      <OrganicStickman3D
        pos={maiLoc.pos}
        rotY={maiLoc.rotY}
        headColor={MAI_HEAD}
        hair="tuft"
        ponytail={true}
        face={maiFace}
        pose={maiLoc.pose}
        time={t}
        blinkSeed={5107}
      />
      {/* 100% Locked Hand-Carried Warm Kraft-Paper Bakery Bag With Golden Baguettes */}
      <CarriedProp state={maiLoc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <Box size={[0.14, 0.22, 0.11]} pos={[0, 0.02, 0]} color="#C8AC84" />
        <Cyl r={0.026} h={0.18} pos={[-0.02, 0.15, 0]} rot={[0, 0, 0.16]} color="#D69C54" />
        <Cyl r={0.024} h={0.16} pos={[0.03, 0.14, 0.01]} rot={[0, 0, -0.14]} color="#C88A46" />
      </CarriedProp>
      <OrganicStickman3D
        pos={[0.92, 0, -1.18]}
        rotY={0.34}
        headColor={LAM_HEAD}
        hair="messy"
        hasGlasses={true}
        face={lamFace}
        pose={lamPose}
        time={t}
        blinkSeed={5157}
      />
    </Stage>
  );
};

/** Shot 08 — Morning Breakfast Table: Face-Down Phones & Clean Porcelain Teacups ("Ai Mà Ác Thế Nhỉ?") — ZERO Table Clipping! */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const lamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.46, face: FACES.defensiveSnap, snap: 0.06 },
      { at: 0.76, face: FACES.forcedFine, snap: 0.07 },
    ],
    u
  );
  const maiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.52, face: FACES.coldDismissive, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Table at [0, 0, -0.86], w = 1.56, d = 0.68 (x in [-0.78, +0.78], z in [-1.20, -0.52])
  // Lâm sits at z = -1.34 (14cm behind -1.20!), Mai sits at x = +0.92 (14cm outside +0.78!), 100% pure seated poses!
  const lamPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  const maiPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.54, pose: POSES.sitHandsCheeks, snap: 0.12 },
      ],
      u
    ),
    t + 1.2,
    0.18
  );
  return (
    <Stage
      look={G(morningTeaTableCleanHandsLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [-0.54, 1.48, 2.34],
        to: [0.28, 1.42, 1.98],
        lookFrom: [0.08, 1.08, -0.92],
        lookTo: [0.16, 1.06, -0.88],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MorningTeaTableCleanHandsRationalizationSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.32, 0.10, -1.34]}
        rotY={0.08}
        headColor={LAM_HEAD}
        hair="messy"
        hasGlasses={true}
        face={lamFace}
        pose={lamPose}
        time={t}
        blinkSeed={5108}
      />
      <OrganicStickman3D
        pos={[0.92, 0.10, -0.86]}
        rotY={-Math.PI / 2}
        headColor={MAI_HEAD}
        hair="tuft"
        ponytail={true}
        face={maiFace}
        pose={maiPose}
        time={t}
        blinkSeed={5158}
      />
      {u > 0.24 && u < 0.68 ? (
        <SpeechRibbon3D from={[-0.22, 1.18, -1.16]} to={[0.66, 1.14, -0.86]} time={t} amp={0.045} />
      ) : null}
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Moral Disengagement (`diluted-guilt-shield`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC ĐẠO ĐỨC · ALBERT BANDURA"
    title="CƠ CHẾ NGẮT KẾT NỐI ĐẠO ĐỨC"
    term="Moral Disengagement & Diluted Guilt · Albert Bandura"
    definition="Con người hiếm khi làm điều tàn nhẫn nếu phải tự nhận mình là kẻ ác; nhưng khi trách nhiệm được pha loãng xuống một phần trăm và bọc trong danh nghĩa nhắc nhở vì lẽ phải, những người hiền lành nhất vẫn có thể ra đòn rồi mỉm cười uống trà sáng với lương tâm phẳng lặng."
    motif="diluted-guilt-shield"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Surreal Mindscape #2: Circular Amphitheater of 100 Blank Figures Resting One Finger on a Giant Iron Pendulum */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khanhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealPendulumAmphitheaterLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.56, 2.58, 3.92], look: [0.0, 1.34, -0.95], fov: 52 },
          { at: 0.52, pos: [-0.42, 1.88, 3.22], look: [0.12, 1.16, -0.95], fov: 49 },
          { at: 1.0, pos: [0.38, 1.48, 2.68], look: [0.24, 1.06, -0.95], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealHundredFingerPendulumAmphitheaterSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.42, 0.14, 0.56]}
        rotY={2.48}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khanhFace}
        pose={addTalkGesture(POSES.standReachOutHesitant, t, 0.20)}
        time={t}
        blinkSeed={5110}
      />
    </Stage>
  );
};

/** Shot 11 — Surreal Mindscape #3: Porcelain Washbasin Gallery Where 100 Hands Scrub Invisible Ink */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.0, 0.03, -2.48], [0.0, 0.03, -0.78], u, {
    walkStart: 0.0,
    walkEnd: 0.68,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.16,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.44, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.74, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealWashbasinGalleryLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.08, 1.54, 2.64],
        to: [-0.14, 1.44, 1.94],
        lookFrom: [0.0, 1.16, -2.45],
        lookTo: [0.0, 1.12, -1.35],
        fov: 48,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealWashbasinGalleryInvisibleInkSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
        time={t}
        blinkSeed={5111}
      />
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Deindividuation Reversal & Moral Agency (`one-hand-stops-stone`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TÂM LÝ HỌC NHÂN CÁCH & TỈNH THỨC"
    title="DŨNG KHÍ BƯỚC RA KHỎI BẦY ĐÀN ẨN DANH"
    term="Deindividuation Reversal · Moral Agency"
    definition="Đám đông chỉ giữ được ảo giác vô tội chừng nào mọi ô cửa còn ẩn sau cùng một màu sáng lạnh; chỉ cần một cá nhân dám úp màn hình xuống, cầm ngọn đèn thật bước xuống đứng cạnh người bị dồn vào chân tường, cơn say nhân danh công lý sẽ lập tức sững lại trước một gương mặt thật."
    motif="one-hand-stops-stone"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Frame-Within-a-Frame Inside Bác Tâm's Shuttered Kiosk: Trembling Hands Gluing the Broken Lantern (ZERO Clipping!) */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.holdingBackTears, snap: 0.06 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Workbench at [0.16, 0, -0.92], d = 0.64 (back edge -1.24); Bác Tâm sits at z = -1.38 (14cm clear!), pure seated poses!
  const tamPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitRepairPrecision },
        { at: 0.52, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        { at: 0.80, pose: POSES.sitHandsCheeks, snap: 0.12 },
      ],
      u
    ),
    t,
    0.18
  );
  return (
    <Stage
      look={G(shutteredKioskDuskWorkbenchLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.28, 1.40, 1.98],
        to: [-0.08, 1.34, 1.58],
        lookFrom: [0.16, 1.06, -1.16],
        lookTo: [0.16, 1.04, -1.28],
        fov: 45,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <InsideShutteredKioskBrokenLanternSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.16, 0.10, -1.38]}
        rotY={0.05}
        headColor={TAM_HEAD}
        hair="stubble"
        face={tamFace}
        pose={tamPose}
        time={t}
        blinkSeed={5113}
      />
      <WovenScarfAccessory pos={[0.16, 0.10, -1.38]} rotY={0.05} rootY={tamPose.rootY} scarfColor="#8B6A50" />
    </Stage>
  );
};

/** Shot 14 — Khánh's 3rd-Floor Room: Putting Down the Glowing Phone & Lifting the Warm Brass Lantern (`choreographPath` + `<CarriedProp>`) */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.52, 0, -0.48], pose: POSES.idle },
      { at: 0.54, pos: [0.72, 0, -0.78], pose: POSES.idle },
      { at: 0.82, pos: [0.78, 0, -0.80], rotY: 0.28, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.46, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(thirdFloorPhonePutDownLanternLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.82, 1.44, 2.18], look: [-0.46, 1.06, -1.12], fov: 47 },
          { at: 0.50, pos: [-0.08, 1.42, 2.24], look: [0.24, 1.12, -0.92], fov: 46 },
          { at: 1.0, pos: [0.46, 1.38, 1.96], look: [0.76, 1.14, -0.84], fov: 44 },
        ],
        sway: 0.07,
      }}
    >
      <ThirdFloorStudyDeskPhonePutDownSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5114}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <BrassStormLanternUnit pos={[0, -0.18, 0]} scale={0.92} lit={true} intensity={2.6} />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 15 — Surreal Mindscape #4: Walking Counter-Current With a Warm Lantern Past Grey Screen-Bearing Crowd */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([1.28, 0.11, -0.58], [-0.88, 0.11, -0.54], u, {
    walkStart: 0.0,
    walkEnd: 0.84,
    stopPose: POSES.idle,
    faceTargetRotY: -0.42,
    upperBodyPose: CARRY_UPPER.rightHandLantern.arms,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitingLip },
      { at: 0.48, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.80, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealMirrorBridgeCounterWalkLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.76, 1.48, 2.68],
        to: [-0.48, 1.42, 2.42],
        lookFrom: [0.42, 1.14, -0.84],
        lookTo: [-0.58, 1.14, -0.76],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealPaperMaskShatterMirrorBridgeSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={5115}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <BrassStormLanternUnit pos={[0, -0.18, 0]} scale={0.94} lit={true} intensity={2.9} />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 16 — Multi-Waypoint & Multi-Beat Rainy Stairwell Descent With Locked `rightHandUmbrella` `<CarriedProp>` */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.34, 0.84, -1.52], pose: POSES.idle },
      { at: 0.54, pos: [0.22, 0.0, -1.48], pose: POSES.idle },
      { at: 1.0, pos: [0.86, 0.0, -0.92], rotY: 0.36, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.52, face: FACES.empatheticListen, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyStairwellUmbrellaDescentLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.42, 1.86, 2.48], look: [-1.36, 1.54, -1.52], fov: 49 },
            { at: 0.52, pos: [-0.28, 1.54, 2.36], look: [-0.08, 1.16, -1.46], fov: 48 },
            { at: 1.0, pos: [0.48, 1.42, 2.18], look: [0.74, 1.12, -0.96], fov: 46 },
          ],
          sway: 0.08,
        }}
      >
        <RainyExteriorStairwellUmbrellaDescentSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={KHANH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={5116}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.74} shaftLen={0.78} color="#4A627A" />
        </CarriedProp>
      </Stage>
      <RainOverlay count={56} opacity={0.28} />
    </AbsoluteFill>
  );
};

/** Shot 17 — Rainy Courtyard Shared Umbrella Shelter Over Kneeling Shopkeeper While Cobalt Windows Dim Above */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khanhLoc = walkAlongPath([-1.46, 0, -0.98], [-0.14, 0, -1.02], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.62,
    upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms,
  });
  const khanhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.tenderVulnerability },
      { at: 0.50, face: FACES.empatheticListen, snap: 0.07 },
    ],
    u
  );
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.76, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyCourtyardSharedUmbrellaLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{
          from: [-0.74, 1.42, 2.46],
          to: [-0.12, 1.34, 1.98],
          lookFrom: [0.08, 1.02, -1.08],
          lookTo: [0.18, 0.98, -1.06],
          fov: 46,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainyCourtyardSharedUmbrellaShelterSet time={t} u={u} />
        <OrganicStickman3D
          pos={khanhLoc.pos}
          rotY={khanhLoc.rotY}
          headColor={KHANH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={khanhFace}
          pose={khanhLoc.pose}
          time={t}
          blinkSeed={5117}
        />
        <WovenScarfAccessory pos={khanhLoc.pos} rotY={khanhLoc.rotY} rootY={khanhLoc.pose.rootY} scarfColor="#566D84" />
        <CarriedProp state={khanhLoc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.80} shaftLen={0.78} color="#4A627A" />
        </CarriedProp>
        <OrganicStickman3D
          pos={[0.42, 0, -1.06]}
          rotY={-0.36}
          headColor={TAM_HEAD}
          hair="stubble"
          face={tamFace}
          pose={addHeadPop(addTalkGesture(POSES.kneelPackSuitcase, t, 0.16), beatPop(u, 0.48), 0.05)}
          time={t}
          blinkSeed={5167}
        />
        <WovenScarfAccessory pos={[0.42, 0, -1.06]} rotY={-0.36} rootY={POSES.kneelPackSuitcase.rootY} scarfColor="#8B6A50" />
      </Stage>
      <RainOverlay count={52} opacity={0.25} />
    </AbsoluteFill>
  );
};

/** Shot 18 — Surreal Mindscape #5: Golden Sanctuary Umbrella Dissolving Falling Stone Shards Into Warm Fireflies */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khanhLoc = walkAlongPath([-0.26, 0.08, -1.02], [-0.10, 0.08, -1.02], u, {
    walkStart: 0.0,
    walkEnd: 0.34,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
    upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms,
  });
  const khanhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.tenderVulnerability },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.holdingBackTears },
      { at: 0.50, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(surrealUmbrellaShieldEmberHailLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.36, 1.38, 2.78],
          to: [0.08, 1.28, 2.26],
          lookFrom: [0.12, 1.18, -1.02],
          lookTo: [0.14, 1.14, -1.02],
          fov: 48,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <SurrealSingleUmbrellaDeflectingEmberHailSet time={t} u={u} />
        <OrganicStickman3D
          pos={khanhLoc.pos}
          rotY={khanhLoc.rotY}
          headColor={KHANH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={khanhFace}
          pose={khanhLoc.pose}
          time={t}
          blinkSeed={5118}
        />
        <WovenScarfAccessory pos={khanhLoc.pos} rotY={khanhLoc.rotY} rootY={khanhLoc.pose.rootY} scarfColor="#566D84" />
        <CarriedProp state={khanhLoc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.82} shaftLen={0.80} color="#C69A5B" />
        </CarriedProp>
        <OrganicStickman3D
          pos={[0.42, 0.08, -1.04]}
          rotY={-0.34}
          headColor={TAM_HEAD}
          hair="stubble"
          face={tamFace}
          pose={addTalkGesture(POSES.kneelPackSuitcase, t + 1.0, 0.16)}
          time={t}
          blinkSeed={5168}
        />
      </Stage>
      {u > 0.42 && u < 0.76 ? <SoundRings cx={51} cy={46} count={3} opacity={0.38} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 19 — Multi-Waypoint & Multi-Beat Courtyard Rebuild: Carrying Fresh Cedar Planks (`twoHandsBox` + `<CarriedProp>`) */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khanhLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.36, 0, -0.78], pose: POSES.idle },
      { at: 0.56, pos: [-0.18, 0, -1.16], pose: POSES.idle },
      { at: 0.80, pos: [-0.14, 0, -1.18], rotY: 0.72, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const khanhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.54, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitterSmile },
      { at: 0.52, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const tamPose = samplePoseTimeline(
    [
      { at: 0.0, pose: POSES.hammerRepairUp },
      { at: 0.34, pose: POSES.hammerRepairDown, snap: 0.10 },
      { at: 0.64, pose: POSES.hammerRepairUp, snap: 0.12 },
      { at: 0.88, pose: POSES.hammerRepairDown, snap: 0.10 },
    ],
    u
  );
  return (
    <Stage
      look={G(courtyardNightWoodRepairLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.96, 1.44, 2.58], look: [-0.48, 1.12, -1.16], fov: 48 },
          { at: 0.52, pos: [-0.18, 1.40, 2.26], look: [0.18, 1.14, -1.24], fov: 46 },
          { at: 1.0, pos: [0.28, 1.36, 1.98], look: [0.24, 1.12, -1.22], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <CourtyardNightWoodCrateShutterRepairSet time={t} u={u} />
      <OrganicStickman3D
        pos={khanhLoc.pos}
        rotY={khanhLoc.rotY}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khanhFace}
        pose={khanhLoc.pose}
        time={t}
        blinkSeed={5119}
      />
      {/* 100% Locked Hand-Carried Wooden Crate With Fresh Planed Cedar Planks */}
      <CarriedProp state={khanhLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.34, 0.18, 0.26]} pos={[0, 0, 0]} color="#8C6D4E" />
        <Box size={[0.52, 0.032, 0.12]} pos={[0.04, 0.11, -0.03]} rot={[0, 0.08, 0.06]} color="#D4B488" />
        <Box size={[0.48, 0.032, 0.11]} pos={[-0.02, 0.14, 0.04]} rot={[0, -0.06, -0.04]} color="#C8A67A" />
      </CarriedProp>
      <OrganicStickman3D
        pos={[0.58, 0, -1.22]}
        rotY={-0.58}
        headColor={TAM_HEAD}
        hair="stubble"
        face={tamFace}
        pose={tamPose}
        time={t}
        blinkSeed={5169}
      />
      <WovenScarfAccessory pos={[0.58, 0, -1.22]} rotY={-0.58} rootY={tamPose.rootY} scarfColor="#8B6A50" />
      {u > 0.48 && u < 0.86 ? (
        <SpeechRibbon3D from={[0.42, 1.18, -1.20]} to={[-0.04, 1.14, -1.18]} time={t} amp={0.045} />
      ) : null}
    </Stage>
  );
};

/** Shot 20 — 01:30 AM `<StreetNoodleCartProp>`: Sharing Hot Broth Across Folding Table (ZERO Table Clipping!) */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const khanhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.50, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitterSmile },
      { at: 0.52, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Folding table at [0, 0, -0.84], w = 1.24 (ends ±0.62); seated at x = ±0.78 (16cm outside!), pure seated poses!
  const khanhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitEatNoodles },
        { at: 0.52, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  const tamPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.54, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t + 1.3,
    0.20
  );
  return (
    <Stage
      look={G(lateNightCourtyardNoodleCartLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [-0.62, 1.42, 2.38],
        to: [0.14, 1.36, 1.94],
        lookFrom: [-0.18, 1.08, -0.96],
        lookTo: [0.0, 1.06, -0.84],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <LateNightCourtyardNoodleCartHotBrothSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.78, 0.10, -0.84]}
        rotY={Math.PI / 2}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khanhFace}
        pose={khanhPose}
        time={t}
        blinkSeed={5120}
      />
      <WovenScarfAccessory pos={[-0.78, 0.10, -0.84]} rotY={Math.PI / 2} rootY={khanhPose.rootY} scarfColor="#566D84" />
      <OrganicStickman3D
        pos={[0.78, 0.10, -0.84]}
        rotY={-Math.PI / 2}
        headColor={TAM_HEAD}
        hair="stubble"
        face={tamFace}
        pose={tamPose}
        time={t}
        blinkSeed={5170}
      />
      <WovenScarfAccessory pos={[0.78, 0.10, -0.84]} rotY={-Math.PI / 2} rootY={tamPose.rootY} scarfColor="#8B6A50" />
    </Stage>
  );
};

/** Shot 21 — Surreal Mindscape #6: Dawn `<CommuterTrainCar3D>` Gliding Across Mirror Sea & Sprouting Golden Buds */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const trainX = -1.65 + u * 3.3;
  const khanhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.54, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealDawnMirrorTrainGardenLook)}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{
        from: [-0.94, 1.58, 3.56],
        to: [0.58, 1.50, 3.18],
        lookFrom: [-0.46, 1.32, -2.02],
        lookTo: [0.36, 1.32, -2.12],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealDawnTrainOverHealingMirrorGardenSet time={t} u={u} trainX={trainX} />
      <OrganicStickman3D
        pos={[-0.76, 0.06, 0.12]}
        rotY={2.82}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={khanhFace}
        pose={addTalkGesture(POSES.idle, t, 0.16)}
        time={t}
        blinkSeed={5121}
      />
      <WovenScarfAccessory pos={[-0.76, 0.06, 0.12]} rotY={2.82} scarfColor="#566D84" />
      <OrganicStickman3D
        pos={[-0.16, 0.06, 0.08]}
        rotY={2.94}
        headColor={TAM_HEAD}
        hair="stubble"
        face={tamFace}
        pose={addTalkGesture(POSES.idle, t + 1.1, 0.14)}
        time={t}
        blinkSeed={5171}
      />
      <WovenScarfAccessory pos={[-0.16, 0.06, 0.08]} rotY={2.94} scarfColor="#8B6A50" />
    </Stage>
  );
};

/** Shot 22 — Misty Dawn Courtyard: Neighbor Brings Warm Tea Tray (`choreographPath` + `twoHandsTray` `<CarriedProp>`) in Quiet Remorse */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const maiLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.56, 0, -1.64], pose: POSES.idle },
      { at: 0.54, pos: [-0.26, 0, -1.16], pose: POSES.idle },
      { at: 0.80, pos: [-0.22, 0, -1.16], rotY: 0.78, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const maiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.48, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.76, face: FACES.tenderVulnerability, snap: 0.07 },
    ],
    u
  );
  const tamFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.empatheticListen },
      { at: 0.56, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(dawnCourtyardTeaTrayApologyLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.14, 1.48, 2.64], look: [-1.18, 1.16, -1.62], fov: 48 },
          { at: 0.52, pos: [-0.28, 1.44, 2.32], look: [0.06, 1.14, -1.36], fov: 46 },
          { at: 1.0, pos: [0.22, 1.38, 2.04], look: [0.18, 1.12, -1.28], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <DawnCourtyardSecondPairOfHandsTeaTraySet time={t} u={u} />
      <OrganicStickman3D
        pos={maiLoc.pos}
        rotY={maiLoc.rotY}
        headColor={MAI_HEAD}
        hair="tuft"
        ponytail={true}
        face={maiFace}
        pose={maiLoc.pose}
        time={t}
        blinkSeed={5122}
      />
      <CarriedProp state={maiLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.38, 0.024, 0.26]} pos={[0, 0, 0]} color="#7A5C44" />
        <Cyl r={0.055} r2={0.045} h={0.085} pos={[-0.08, 0.052, 0]} color="#EFE8DA" />
        <Cyl r={0.030} r2={0.024} h={0.054} pos={[0.06, 0.038, -0.05]} color="#F4EFE4" />
        <Cyl r={0.030} r2={0.024} h={0.054} pos={[0.09, 0.038, 0.04]} color="#AFC0CE" />
        <Cyl r={0.030} r2={0.024} h={0.054} pos={[0.01, 0.038, 0.06]} color="#E6D8C0" />
      </CarriedProp>
      <OrganicStickman3D
        pos={[0.64, 0, -1.28]}
        rotY={-0.76}
        headColor={TAM_HEAD}
        hair="stubble"
        face={tamFace}
        pose={addTalkGesture(POSES.idle, t, 0.18)}
        time={t}
        blinkSeed={5172}
      />
      <WovenScarfAccessory pos={[0.64, 0, -1.28]} rotY={-0.76} scarfColor="#8B6A50" />
      <OrganicStickman3D
        pos={[0.18, 0, -1.58]}
        rotY={-0.24}
        headColor={KHANH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={FACES.sereneAcceptance}
        pose={addTalkGesture(POSES.idle, t + 1.4, 0.15)}
        time={t}
        blinkSeed={5192}
      />
    </Stage>
  );
};

/** Shot 23 — Macro Morning Sunbeam Close-Up Beside Freshly Planed Cedar Post: Watery `shine` Eyes & Moral Clarity */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.quietRegret },
      { at: 0.44, face: FACES.tenderVulnerability, snap: 0.06 },
      { at: 0.76, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.18), beatPop(u, 0.44), 0.04);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroDawnCedarKioskSunbeamLook)}
        quality={q}
        dur={dur}
        focus={1.55}
        cam={{
          from: [0.22, 1.34, 0.88],
          to: [0.10, 1.32, 0.70],
          lookFrom: [-0.03, 1.24, -0.68],
          lookTo: [-0.01, 1.25, -0.68],
          fov: 40,
          ease: "inout",
          sway: 0.05,
        }}
      >
        <MacroDawnCourtyardWindowConscienceSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.12}
          headColor={KHANH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={5123}
        />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Sunrise Crane Finale: Open Courtyard Shutters & `hugKeepsakeToChest` `<CarriedProp>` */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-0.86, 0, -1.24], pose: POSES.idle },
      { at: 0.62, pos: [0.14, 0, -0.32], pose: POSES.idle },
      { at: 0.90, pos: [0.22, 0, -0.18], rotY: 0.18, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
  );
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
        look={G(sunriseOpenWindowsCourtyardFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.46, 1.52, 2.78], look: [-0.36, 1.20, -0.82], fov: 48 },
            { at: 0.48, pos: [0.18, 2.38, 4.32], look: [0.0, 1.56, -1.86], fov: 50 },
            { at: 1.0, pos: [0.64, 3.74, 6.18], look: [0.06, 1.98, -3.10], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <GrandCraneSunriseOpenWindowsCourtyardFinaleSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={KHANH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={5124}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#566D84" />
        {/* 100% Locked Hand-Carried Cedar Flower Box Keepsake Gifted From Bác Tâm's Rebuilt Kiosk */}
        <CarriedProp state={loc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
          <Box size={[0.20, 0.14, 0.16]} pos={[0, 0, 0]} color="#8C6A4E" />
          <mesh position={[-0.03, 0.10, 0]}>
            <sphereGeometry args={[0.052, 10, 8]} />
            <meshStandardMaterial color="#E2B86E" roughness={0.92} />
          </mesh>
          <mesh position={[0.04, 0.09, 0.02]}>
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshStandardMaterial color="#C87A60" roughness={0.92} />
          </mesh>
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
  0.76, 0.56, 0.72, 0.60, 0.58, 0.62,
  0.58, 0.58, 0.72, 0.58, 0.58, 0.72,
  0.58, 0.58, 0.58, 0.56, 0.58, 0.58,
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

export const Episode51: React.FC<Episode51Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans51(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep51/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence51: React.FC<Episode51Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans51(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
