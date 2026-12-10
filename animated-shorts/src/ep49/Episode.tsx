// EP49 — "Kịch bản “Bận rộn giả tạo”: Từ bao giờ việc trông có vẻ kiệt sức lại trở thành món trang sức khoe địa vị của người hiện đại?"
// (Performative Busyness, Status Signaling via Exhaustion & Bullshit Jobs · David Graeber & Silvia Bellezza — Engine v3.1 Auteur Flagship)
// - >= 650 total lines & >= 530 substantive code lines per setsAct1..4.tsx (2,746 LOC total!)
// - 11 Multi-Waypoint Continuous Camera (`cam.waypoints`) & 6 Multi-Beat `choreographPath` + 6 Locked `<CarriedProp>` Shots
// - 6 Surreal Psychological Mindscapes featuring `MarionetteStrings3D` (Theatrical Marionette Cross-Bar Office Stage,
//   Velvet-Roped Exhaustion Jewelry Museum, Paper-Shredder Snow & Clockwork Treadmill, Mirror-Water Hollow Suit Hall,
//   Cathartic Severing Marionette Strings Stage `cutProgress` 0->1, Firefly River Pier & Motionless Clockwork Horizon)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (marionette-office-theater, exhaustion-status-badge, unplugged-clock-exit)
// - Zero Hats (hair, ponytail, bowtie, glasses & 3D woven scarf), Zero Furniture/Desk Body Clipping, 18 v3.0 FACES, 21/21 withGloom(l, 0.92), Voice-Only.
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
  corporateDollhouseNightLook,
  espressoPrinterAlcoveLook,
  lateNightElevatorLobbyLook,
  marionetteOfficeTheaterLook,
  openPlanSideEyeStandoffLook,
  CorporateCurtainWallDollhouseCraneSet,
  EspressoAndPrinterAlcoveBadgeWallSet,
  LateNightElevatorLobbyBriefcaseCheckSet,
  OpenPlanBlankMonitorSideEyeStandoffSet,
  SurrealMarionetteCrossbarOfficeStageSet,
} from "./setsAct1";
import {
  exhaustionJewelryMuseumLook,
  historicalVsModernBusySplitLook,
  midnightSubwayPlatformLook,
  morningBoardroomSlideTheaterLook,
  BoardroomEmptySlideTheaterSet,
  HistoricalLeisureTerraceVsModernCubicleSplitSet,
  MidnightSubwayPlatformBriefcaseCrowdSet,
  SurrealExhaustionJewelryMuseumGallerySet,
} from "./setsAct2";
import {
  cobaltScheduledEmailBedroomLook,
  rainySundayCafeSidewalkLook,
  severingMarionetteStringsLook,
  sundaySilenceRestGuiltLook,
  surrealClockworkPaperSnowLook,
  surrealMirrorWardrobeLook,
  CobaltBedroomScheduledEmailDeskSet,
  QuietSundayLivingRoomRestGuiltSet,
  RainySundayCafeLaptopUmbrellaSet,
  SurrealClockworkPaperSnowWheelSet,
  SurrealMirrorMaskWardrobeHallSet,
  SurrealSeveringMarionetteStringsStageSet,
} from "./setsAct3";
import {
  craneFinaleRiverPromenadeLook,
  macroRiverPierTwilightLook,
  sixPmGoldenOfficeExitLook,
  sunsetPlazaThresholdBreezeLook,
  surrealFireflyStoppedClockPierLook,
  warmNoodleStallUnhurriedLook,
  CraneFinaleTwilightRiverPierVsDistantTowerSet,
  MacroTwilightRiverPierPresenceSet,
  SixPmSharpLaptopCloseDepartureSet,
  SunsetBuildingThresholdIntoGoldenBreezeSet,
  SurrealFireflyRiverClockworkStoppedPierSet,
  WarmEveningNoodleStallUnhurriedSupperSet,
} from "./setsAct4";
import { shotSpans49 } from "./spans";

export interface Episode49Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const MINH_HEAD = "#EBE4D7";
const LINH_HEAD = "#EFE8DC";
const KHAI_HEAD = "#E6DFD2";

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
    { at: 0, text: "Chín giờ mười lăm phút tối, tòa cao ốc văn phòng vẫn sáng rực mười sáu ô kính" },
    { at: 0.48, text: "như một ngôi nhà búp bê không bao giờ tắt đèn giữa lòng thành phố ướt mưa." },
  ],
  [
    { at: 0, text: "Bên trong mặt sàn mở yên ắng, hàng chục bàn tay vẫn gõ phím lạch cạch trước màn hình chờ nhợt nhạt," },
    { at: 0.50, text: "trong khi đôi mắt cứ lén liếc về giá treo áo khoác xem ai dám đứng dậy về trước." },
  ],
  [
    { at: 0, text: "Xã hội học lao động gọi vở kịch ngầm ấy là sự bận rộn trình diễn:" },
    { at: 0.48, text: "khi giá trị của một người không được đo bằng thứ họ tạo ra, mà bằng vẻ ngoài căng thẳng họ trưng ra cho tập thể." },
  ],
  [
    { at: 0, text: "Trong tâm tưởng, cả dãy bàn chẳng khác nào một sân khấu tối," },
    { at: 0.48, text: "nơi những thanh gỗ chữ thập vô hình trên cao cứ giật dây cổ tay bắt họ múa may theo nhịp đồng hồ tăng ca." },
  ],
  [
    { at: 0, text: "Góc máy in và quầy pha cà phê chất chồng những vỏ cốc ba cữ đắng ngắt cùng hộp cơm nguội," },
    { at: 0.50, text: "nơi người ta trao nhau câu dạo này bận muốn kiệt sức bằng ánh mắt tự hào kỳ lạ." },
  ],
  [
    { at: 0, text: "Bước vào sảnh thang máy lúc mười giờ khuya, tay xách chiếc cặp nặng trĩu" },
    { at: 0.48, text: "mà ngón cái vẫn vuốt đi vuốt lại màn hình không có tin nhắn mới như một phản xạ sợ bị bỏ rơi." },
  ],
  [
    { at: 0, text: "Nếu ngày xưa sự nhàn tản bên tách trà chiều là thước đo của tầng lớp thượng lưu," },
    { at: 0.50, text: "thì ở thế kỷ này, vẻ mặt thiếu ngủ và lịch trình kín đặc lại soán ngôi thành biểu tượng quyền lực." },
  ],
  [
    { at: 0, text: "Giữa bảo tàng phù phiếm của đời sống hiện đại, đôi quầng thâm dưới mắt và chiếc cặp sắt khóa xích" },
    { at: 0.50, text: "được đặt trang trọng dưới lồng kính nhung đỏ chẳng khác nào món trang sức đắt giá." },
  ],
  [
    { at: 0, text: "Nghiên cứu của Silvia Bellezza chỉ ra nghịch lý tiêu dùng mới:" },
    { at: 0.46, text: "người hiện đại cố tình phô trương sự quá tải để phát đi tín hiệu rằng tôi cực kỳ khan hiếm và không thể thay thế." },
  ],
  [
    { at: 0, text: "Dưới sân ga tàu điện ngầm gần mười một giờ đêm, những bóng người bưng khay cà phê nguội đứng tựa cột gạch," },
    { at: 0.52, text: "mang theo cơn mệt mỏi giống hệt nhau trên chuyến tàu cuối." },
  ],
  [
    { at: 0, text: "Sáng hôm sau trong phòng họp kính, người ta lại bê những thùng tài liệu in màu dày cộp vào" },
    { at: 0.50, text: "chỉ để trình chiếu những biểu đồ tròn trịa mà chẳng ai còn nhớ nổi sau khi khép cửa." },
  ],
  [
    { at: 0, text: "Nhà nhân học David Graeber gọi đó là những công việc vô nghĩa bào mòn linh hồn:" },
    { at: 0.48, text: "thứ lao động buộc con người phải giả vờ bận rộn suốt tám tiếng để biện minh cho sự tồn tại của chiếc ghế." },
  ],
  [
    { at: 0, text: "Giữa cơn tuyết trắng rơi xuống từ cối xay giấy khổng lồ và những bánh răng đồng hồ quay không đích đến," },
    { at: 0.50, text: "ta càng sải bước nhanh lại càng thấy lồng ngực mình rỗng toác." },
  ],
  [
    { at: 0, text: "Có người ngồi trước ánh xanh màn hình lúc gần một giờ sáng chỉ để hẹn giờ gửi đi một bức thư vào rạng đông," },
    { at: 0.52, text: "cốt sao cho dấu thời gian chứng minh mình tận tụy hơn tất thảy." },
  ],
  [
    { at: 0, text: "Ngay cả chiều Chủ nhật mưa bay ngoài hiên phố, đi ngang ô cửa kính quán cà phê vẫn bắt gặp những tấm lưng còng rạp trên bàn phím," },
    { at: 0.54, text: "không dám cho phép mình thảnh thơi trọn một ngày." },
  ],
  [
    { at: 0, text: "Đáng sợ nhất là khoảnh khắc gấp máy tính lại trong căn phòng khách đầy nắng bụi:" },
    { at: 0.48, text: "khi tiếng thông báo im bặt, ta bỗng bồn chồn tội lỗi như một kẻ vừa đánh mất lý do để có mặt trên đời." },
  ],
  [
    { at: 0, text: "Đứng trước hàng giá gỗ treo những bộ áo khoác cứng đờ trên mặt nước gương," },
    { at: 0.48, text: "ta mới bàng hoàng hiểu ra sự tất bật bấy lâu chỉ là tấm áo giáp che đậy nỗi sợ bị nhìn thấu sự trống rỗng." },
  ],
  [
    { at: 0, text: "Chỉ khi dám ngước lên nhìn thẳng vào thanh gỗ điều khiển trên đỉnh đầu và để những sợi dây rối phán xét đứt tung thành tàn lửa ấm," },
    { at: 0.54, text: "đôi vai gồng cứng suốt nhiều năm mới thật sự hạ xuống." },
  ],
  [
    { at: 0, text: "Đúng sáu giờ chiều dưới vệt nắng hổ phách xiên qua mặt sàn văn phòng, anh bình thản khép nắp máy tính," },
    { at: 0.50, text: "ôm cuốn sổ tay nhỏ vào ngực rồi bước qua dãy bàn vẫn còn xanh xao ánh đèn." },
  ],
  [
    { at: 0, text: "Bước qua bậc thềm đá cao ốc ra vỉa hè lộng gió thu, từng chiếc lá vàng xoay nhẹ dưới chân" },
    { at: 0.50, text: "làm tòa tháp kính sau lưng bỗng thu nhỏ lại đúng bằng kích thước thật của một nơi làm việc." },
  ],
  [
    { at: 0, text: "Ngồi bên xe mì khuya bốc khói ấm, anh đặt úp chiếc điện thoại xuống góc bàn gỗ," },
    { at: 0.48, text: "lần đầu tiên sau nhiều năm nghe rõ mùi nước dùng thơm nồng thay vì tiếng chuông thúc giục." },
  ],
  [
    { at: 0, text: "Trên cầu tàu gỗ ngập đom đóm lướt qua mặt biển gương tĩnh lặng," },
    { at: 0.48, text: "những bánh răng thời gian đã thôi nghiến siết, trả lại cho đêm tối nhịp thở khoan thai của mặt nước." },
  ],
  [
    { at: 0, text: "Ngọn gió sông chiều chạm lên khóe mắt long lanh nhắc một sự thật giản dị:" },
    { at: 0.48, text: "phẩm giá của một đời người chưa bao giờ nằm ở việc trông ta kiệt sức đến mức nào trong mắt người dưng." },
  ],
  [
    { at: 0, text: "Khi thôi biến sự bận rộn thành món trang sức đi mượn," },
    { at: 0.48, text: "mỗi bước chân thong thả dọc bờ sông hoàng hôn mới thật sự thuộc về cuộc đời mà chính tay ta đang sống." },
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

/** Shot 01 — Multi-Waypoint Crane Dive Into 9:15 PM 16-Bay Corporate Glass Dollhouse */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.forcedFine, snap: 0.07 },
      { at: 0.80, face: FACES.guardedSideEye, snap: 0.06 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: hero desk at [0, 0, -1.02], d = 0.66 (back edge -1.35) -> Minh sits at z = -1.48 (13cm clear!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitGamer },
        { at: 0.58, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  return (
    <Stage
      look={G(corporateDollhouseNightLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.0, 3.85, 8.15], look: [0.0, 2.55, -1.25], fov: 52 },
          { at: 0.48, pos: [0.22, 2.02, 3.68], look: [0.0, 1.32, -1.18], fov: 49 },
          { at: 1.0, pos: [0.18, 1.58, 1.92], look: [0.0, 1.12, -1.28], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <CorporateCurtainWallDollhouseCraneSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.48]}
        rotY={0.04}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4901}
      />
    </Stage>
  );
};

/** Shot 02 — Multi-Waypoint Open-Plan Blank-Monitor Clatter & Furtive Side-Eye Toward the Coat Rack & Exit Door */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.44, face: FACES.guardedSideEye, snap: 0.06 },
      { at: 0.78, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  const linhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.guardedSideEye },
      { at: 0.50, face: FACES.forcedFine, snap: 0.06 },
      { at: 0.80, face: FACES.bitingLip, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: front desks at [-0.96, 0, -0.88] & [0.96, 0, -0.88], d = 0.66 (back edge -1.21) -> Minh & Linh sit at z = -1.34 (13cm clear!), pure seated poses!
  const minhPose = addHeadPop(addTalkGesture(POSES.sitGamer, t, 0.26), beatPop(u, 0.44), 0.04);
  const linhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.52, pose: POSES.sitGamer, snap: 0.10 },
      ],
      u
    ),
    t + 1.3,
    0.24
  );
  return (
    <Stage
      look={G(openPlanSideEyeStandoffLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 1.62, 2.22], look: [-0.42, 1.12, -1.28], fov: 48 },
          { at: 0.50, pos: [0.14, 1.64, 2.38], look: [0.36, 1.14, -1.32], fov: 47 },
          { at: 1.0, pos: [0.92, 1.58, 2.18], look: [1.46, 1.16, -1.36], fov: 46 },
        ],
        sway: 0.07,
      }}
    >
      <OpenPlanBlankMonitorSideEyeStandoffSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.96, 0.10, -1.34]}
        rotY={0.08}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4902}
      />
      <OrganicStickman3D
        pos={[0.96, 0.10, -1.34]}
        rotY={0.12}
        headColor={LINH_HEAD}
        hair="tuft"
        ponytail={true}
        face={linhFace}
        pose={linhPose}
        time={t}
        blinkSeed={4952}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Performative Busyness (`marionette-office-theater`) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="XÃ HỘI HỌC LAO ĐỘNG & HÀNH VI TỔ CHỨC"
    title="SÂN KHẤU CỦA SỰ BẬN RỘN TRÌNH DIỄN"
    term="Performative Busyness · Impression Management (Erving Goffman)"
    definition="Khi văn hóa công sở ngầm đánh đồng sự tận tụy với số giờ ngồi nán lại sau giờ tan tầm, nơi làm việc biến thành một nhà hát rối dây: con người dốc sức diễn vẻ mặt căng thẳng trước màn hình rỗng chỉ vì sợ trở thành người đầu tiên đứng dậy ra về."
    motif="marionette-office-theater"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Surreal Mindscape #1: Dark Theatrical Stage Where Overhead `MarionetteStrings3D` Pull an Entire Office Row's Wrists */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.numbDisconnect, snap: 0.07 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: stage top y = 0.08, desks at z = -0.88, d = 0.66 (back edge -1.21) -> all 3 workers sit at y = 0.18, z = -1.34 (13cm clear!), pure seated poses!
  return (
    <Stage
      look={G(marionetteOfficeTheaterLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.28, 1.66, 2.52], look: [0.0, 1.24, -1.12], fov: 49 },
          { at: 0.52, pos: [0.16, 2.02, 3.36], look: [0.0, 1.56, -1.12], fov: 51 },
          { at: 1.0, pos: [-0.14, 2.38, 4.12], look: [0.0, 1.78, -1.16], fov: 53 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealMarionetteCrossbarOfficeStageSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.56, 0.18, -1.34]}
        rotY={0.04}
        headColor="#9BA2AC"
        isBlank={true}
        pose={addTalkGesture(POSES.sitGamer, t + 0.5, 0.34)}
        time={t}
      />
      <OrganicStickman3D
        pos={[0.0, 0.18, -1.34]}
        rotY={0.0}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={addTalkGesture(POSES.sitGamer, t, 0.36)}
        time={t}
        blinkSeed={4904}
      />
      <OrganicStickman3D
        pos={[1.56, 0.18, -1.34]}
        rotY={-0.04}
        headColor={LINH_HEAD}
        hair="tuft"
        ponytail={true}
        face={FACES.hollowExhausted}
        pose={addTalkGesture(POSES.sitStudyDesk, t + 1.2, 0.32)}
        time={t}
        blinkSeed={4954}
      />
    </Stage>
  );
};

/** Shot 05 — 9:40 PM Espresso & Printer Alcove: Multi-Beat `choreographPath` + Locked `rightHandMug` `<CarriedProp>` */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.24, 0, -0.86], pose: POSES.idle },
      { at: 0.54, pos: [0.12, 0, -0.94], pose: POSES.idle },
      { at: 0.78, pos: [0.16, 0, -0.94], rotY: 1.08, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandMug.arms }
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.forcedFine, snap: 0.06 },
      { at: 0.80, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  const khaiFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.54, face: FACES.forcedFine, snap: 0.06 },
    ],
    u
  );
  return (
    <Stage
      look={G(espressoPrinterAlcoveLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.74, 1.46, 2.46],
        to: [0.18, 1.42, 2.12],
        lookFrom: [-0.18, 1.18, -1.36],
        lookTo: [0.46, 1.16, -1.36],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <EspressoAndPrinterAlcoveBadgeWallSet time={t} u={u} />
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={addHeadPop(minhLoc.pose, beatPop(u, 0.54), 0.04)}
        time={t}
        blinkSeed={4905}
      />
      {/* 100% Locked Hand-Carried Triple-Shot Ceramic Espresso Mug */}
      <CarriedProp state={minhLoc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <Cyl r={0.052} r2={0.058} h={0.12} pos={[0, 0, 0]} color="#6B8CA8" />
        <Cyl r={0.054} r2={0.054} h={0.015} pos={[0, 0.055, 0]} color="#4A382C" />
      </CarriedProp>

      {/* Team Lead Khải Standing Proudly Beside the Cup Pyramid Wearing Exhaustion Like a Trophy */}
      <OrganicStickman3D
        pos={[1.14, 0, -1.02]}
        rotY={-0.96}
        headColor={KHAI_HEAD}
        hair="stubble"
        bowtie={true}
        face={khaiFace}
        pose={addTalkGesture(POSES.standCrossArmsCold, t + 0.8, 0.22)}
        time={t}
        blinkSeed={4975}
      />
      {u > 0.54 && u < 0.88 ? (
        <SpeechRibbon3D from={[0.98, 1.24, -1.00]} to={[0.32, 1.18, -0.95]} time={t} amp={0.042} />
      ) : null}
    </Stage>
  );
};

/** Shot 06 — 10:15 PM Elevator Lobby: Multi-Waypoint + Multi-Beat `choreographPath` + Locked `rightHandSuitcase` `<CarriedProp>` */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-2.18, 0, -0.88], pose: POSES.standHoldSuitcaseRight },
      { at: 0.54, pos: [-0.62, 0, -1.36], pose: POSES.standHoldSuitcaseRight },
      { at: 0.80, pos: [-0.58, 0, -1.38], rotY: 0.18, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.54, face: FACES.numbDisconnect, snap: 0.07 },
      { at: 0.80, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(lateNightElevatorLobbyLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.14, 1.48, 2.52], look: [-1.26, 1.18, -1.52], fov: 49 },
          { at: 0.52, pos: [-0.24, 1.44, 2.18], look: [-0.28, 1.16, -1.68], fov: 47 },
          { at: 1.0, pos: [0.16, 1.40, 1.88], look: [-0.46, 1.14, -1.48], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <LateNightElevatorLobbyBriefcaseCheckSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4906}
      />
      <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp pos={[0, 0, 0]} color="#684C38" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 07 — Multi-Waypoint Architectural Split Glide: Past Aristocratic Leisure Terrace vs Modern Overtime Cubicle Cage */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.52, face: FACES.hollowExhausted, snap: 0.07 },
      { at: 0.80, face: FACES.bitingLip, snap: 0.06 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Left figure sits on open garden bench [-1.38, 0.10, -1.04] (94cm clear of side table -2.32!);
  // Right Minh sits at [1.36, 0.10, -1.34] behind cubicle desk [1.36, 0, -0.88], d = 0.66 (back -1.21 -> 13cm clear!), pure seated poses only!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitGamer },
        { at: 0.56, pose: POSES.sitHandsCheeks, snap: 0.12 },
      ],
      u
    ),
    t,
    0.22
  );
  return (
    <Stage
      look={G(historicalVsModernBusySplitLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.62, 1.54, 2.44], look: [-1.68, 1.08, -1.04], fov: 48 },
          { at: 0.48, pos: [-0.08, 1.62, 2.62], look: [0.0, 1.12, -1.16], fov: 49 },
          { at: 1.0, pos: [1.26, 1.60, 2.08], look: [1.36, 1.10, -1.24], fov: 46 },
        ],
        sway: 0.07,
      }}
    >
      <HistoricalLeisureTerraceVsModernCubicleSplitSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.38, 0.10, -1.04]}
        rotY={-0.18}
        headColor="#F0E8DA"
        hair="tuft"
        bowtie={true}
        face={FACES.sereneAcceptance}
        pose={addTalkGesture(POSES.sitBench, t + 0.6, 0.16)}
        time={t}
        blinkSeed={4957}
      />
      <OrganicStickman3D
        pos={[1.36, 0.10, -1.34]}
        rotY={-0.06}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4907}
      />
    </Stage>
  );
};

/** Shot 08 — Surreal Mindscape #2: Multi-Waypoint Museum Gallery Showcasing Heavy Chained Briefcases & Eye-Bag Masks Like Jewelry */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.74, 0.04, 0.28], [0.08, 0.04, -0.82], u, {
    walkStart: 0.0,
    walkEnd: 0.56,
    stopPose: POSES.idle,
    faceTargetRotY: -2.96,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.cynicalArmor },
      { at: 0.52, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.80, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(exhaustionJewelryMuseumLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.62, 1.56, 2.48], look: [-0.24, 1.24, -1.85], fov: 50 },
          { at: 0.52, pos: [0.32, 1.52, 1.88], look: [0.0, 1.26, -2.18], fov: 48 },
          { at: 1.0, pos: [0.68, 1.46, 1.38], look: [-0.08, 1.26, -2.28], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealExhaustionJewelryMuseumGallerySet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
        time={t}
        blinkSeed={4908}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Exhaustion as Status Symbol (`exhaustion-status-badge`) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC TIÊU DÙNG & ĐỊA VỊ XÃ HỘI"
    title="KIỆT SỨC NHƯ MỘT MÓN TRANG SỨC ĐỊA VỊ"
    term="Conspicuous Consumption of Busyness · Silvia Bellezza (Columbia)"
    definition="Trong nền kinh tế tri thức, sự bận rộn đã thay thế hàng xa xỉ để trở thành tín hiệu khoe địa vị tinh vi nhất: người ta mang quầng thâm thiếu ngủ và lịch họp dày đặc ra trưng bày như bằng chứng rằng mình khan hiếm, đắt giá và không thể thay thế."
    motif="exhaustion-status-badge"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — 10:50 PM Subway Platform: Multi-Beat `choreographPath` + Locked `twoHandsTray` `<CarriedProp>` Coffee Carrier */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const linhLoc = choreographPath(
    [
      { at: 0.0, pos: [1.54, 0, -0.46], pose: POSES.standElbowsOut },
      { at: 0.56, pos: [0.16, 0, -0.72], pose: POSES.standElbowsOut },
      { at: 0.80, pos: [0.12, 0, -0.74], rotY: -1.18, pose: POSES.standElbowsOut },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const linhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.54, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.numbDisconnect },
      { at: 0.52, face: FACES.empatheticListen, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Minh sits on open platform bench at [-0.86, 0.10, -0.94] (zero table in front!), pure seated poses!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.52, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  return (
    <Stage
      look={G(midnightSubwayPlatformLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.46, 1.48, 2.58],
        to: [-0.24, 1.42, 2.18],
        lookFrom: [0.18, 1.14, -1.35],
        lookTo: [-0.36, 1.12, -1.25],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MidnightSubwayPlatformBriefcaseCrowdSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.86, 0.10, -0.94]}
        rotY={0.28}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4910}
      />
      <OrganicStickman3D
        pos={linhLoc.pos}
        rotY={linhLoc.rotY}
        headColor={LINH_HEAD}
        hair="tuft"
        ponytail={true}
        face={linhFace}
        pose={linhLoc.pose}
        time={t}
        blinkSeed={4960}
      />
      {/* 100% Locked Hand-Carried Cardboard Coffee Cup Carrier Tray */}
      <CarriedProp state={linhLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.32, 0.045, 0.20]} pos={[0, 0, 0]} color="#B69C7C" />
        <Cyl r={0.042} r2={0.032} h={0.11} pos={[-0.08, 0.068, 0]} color="#EAE2D4" />
        <Cyl r={0.044} r2={0.044} h={0.016} pos={[-0.08, 0.125, 0]} color="#4E4238" />
        <Cyl r={0.042} r2={0.032} h={0.11} pos={[0.08, 0.068, 0]} color="#C89E74" />
        <Cyl r={0.044} r2={0.044} h={0.016} pos={[0.08, 0.125, 0]} color="#4E4238" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 11 — Glass Boardroom Empty Slide Theater: Multi-Beat `choreographPath` + Locked `twoHandsBox` `<CarriedProp>` */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Foreground walk aisle `z in [0.16, 0.30]` is >95cm clear in front of conference table (`z = -1.18, d = 0.72` -> front `-0.82`)!
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.72, 0, 0.26], pose: POSES.standElbowsOut },
      { at: 0.56, pos: [0.34, 0, 0.18], pose: POSES.standElbowsOut },
      { at: 0.80, pos: [0.38, 0, 0.16], rotY: 2.65, pose: POSES.standElbowsOut },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms }
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.forcedFine },
      { at: 0.54, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: conference table at [0, 0, -1.18], w = 2.48 (ends ±1.24) -> Linh sits at x = -1.42 (18cm outside left end!), pure seated pose!
  return (
    <Stage
      look={G(morningBoardroomSlideTheaterLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.84, 1.54, 2.74],
        to: [0.22, 1.48, 2.42],
        lookFrom: [-0.22, 1.18, -1.42],
        lookTo: [0.46, 1.22, -1.68],
        fov: 48,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <BoardroomEmptySlideTheaterSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.42, 0.10, -1.18]}
        rotY={Math.PI / 2}
        headColor={LINH_HEAD}
        hair="tuft"
        ponytail={true}
        face={FACES.hollowExhausted}
        pose={addTalkGesture(POSES.sitTable, t + 0.7, 0.16)}
        time={t}
        blinkSeed={4961}
      />
      <OrganicStickman3D
        pos={[1.64, 0, -2.38]}
        rotY={-0.38}
        headColor={KHAI_HEAD}
        hair="stubble"
        bowtie={true}
        face={FACES.coldDismissive}
        pose={addTalkGesture(POSES.standElbowsOut, t, 0.28)}
        time={t}
        blinkSeed={4971}
      />
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhLoc.pose}
        time={t}
        blinkSeed={4911}
      />
      {/* 100% Locked Hand-Carried Archive Box of Meaningless Color-Printed Slide Decks */}
      <CarriedProp state={minhLoc} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.36, 0.22, 0.28]} pos={[0, 0, 0]} color="#C4AE8E" />
        <Box size={[0.38, 0.032, 0.30]} pos={[0, 0.10, 0]} color="#B29A78" />
        <Box size={[0.26, 0.04, 0.20]} pos={[0, 0.13, 0]} rot={[0, 0.08, 0]} color="#F2ECE0" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Bullshit Jobs & Reclaiming Real Work (`unplugged-clock-exit`) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="NHÂN HỌC LAO ĐỘNG HIỆN ĐẠI"
    title="NHỮNG CÔNG VIỆC VÔ NGHĨA BÀO MÒN LINH HỒN"
    term="Bullshit Jobs & Spiritual Violence · David Graeber"
    definition="Không gì hủy hoại phẩm giá con người êm ái hơn việc phải tiêu tốn cả tuổi xuân để sản xuất những báo cáo không ai đọc và diễn tròn vai quá tải suốt tám tiếng mỗi ngày, cho tới khi ta quên mất cảm giác tạo ra một điều có thật."
    motif="unplugged-clock-exit"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Surreal Mindscape #3: Multi-Waypoint `SurrealClockworkGears` Treadmill & Paper-Shredder Confetti Snow (`chestGap={true}`) */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.36, 0.03, -0.85], [0.78, 0.03, -0.85], u, {
    walkStart: 0.0,
    walkEnd: 0.88,
    stopPose: POSES.slumpTired,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.48, face: FACES.holdingBackTears, snap: 0.07 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealClockworkPaperSnowLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.94, 1.62, 2.86], look: [-0.62, 1.24, -1.15], fov: 50 },
          { at: 0.50, pos: [0.16, 1.54, 2.42], look: [-0.08, 1.20, -1.25], fov: 48 },
          { at: 1.0, pos: [0.68, 1.48, 1.98], look: [0.42, 1.16, -1.12], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealClockworkPaperSnowWheelSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4913}
      />
    </Stage>
  );
};

/** Shot 14 — 00:45 AM Cobalt Bedroom Desk: Scheduling a Dawn Email Just for the Exhausted Timestamp */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.hollowExhausted },
      { at: 0.46, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.78, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: home desk at [0.86, 0, -0.88], d = 0.66 (back edge -1.21) -> Minh sits at z = -1.34 (13cm clear!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.48, pose: POSES.sitHandsCheeks, snap: 0.12 },
        { at: 0.80, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.20
  );
  return (
    <Stage
      look={G(cobaltScheduledEmailBedroomLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.24, 1.58, 2.26],
        to: [0.36, 1.54, 1.82],
        lookFrom: [0.18, 1.08, -1.32],
        lookTo: [0.68, 1.08, -1.28],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <CobaltBedroomScheduledEmailDeskSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.86, 0.10, -1.34]}
        rotY={-0.06}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4914}
      />
    </Stage>
  );
};

/** Shot 15 — Rainy Sunday Cafe Sidewalk: Multi-Beat `choreographPath` + Locked `rightHandUmbrella` `<CarriedProp>` */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [-1.56, 0, -0.26], pose: POSES.idle },
      { at: 0.46, pos: [0.22, 0, -0.24], pose: POSES.idle },
      { at: 0.74, pos: [0.28, 0, -0.25], rotY: 2.52, pose: POSES.idle },
      { at: 1.0, pos: [1.24, 0, -0.28], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms }
  );
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainySundayCafeSidewalkLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.86, 1.48, 2.86],
          to: [0.34, 1.44, 2.58],
          lookFrom: [-0.18, 1.18, -0.95],
          lookTo: [0.68, 1.18, -1.12],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainySundayCafeLaptopUmbrellaSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4915}
        />
        <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#586E84" />
        <CarriedProp state={loc} localPos={CARRY_UPPER.rightHandUmbrella.anchor}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.72} shaftLen={0.76} color="#4A627A" />
        </CarriedProp>
      </Stage>
      <RainOverlay count={54} opacity={0.26} />
    </AbsoluteFill>
  );
};

/** Shot 16 — Quiet Sunday Afternoon Living Room: Rest-Guilt & Panic When Notifications Go Silent */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitingLip },
      { at: 0.44, face: FACES.defensiveSnap, snap: 0.06 },
      { at: 0.76, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: armchair at [0, 0, -1.12] has ZERO coffee table in front (side table at x = 0.88), pure seated poses!
  const pose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitBench },
          { at: 0.46, pose: POSES.sitHandsCheeks, snap: 0.10 },
          { at: 0.78, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      t,
      0.24
    ),
    beatPop(u, 0.44),
    0.05
  );
  return (
    <Stage
      look={G(sundaySilenceRestGuiltLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.62, 1.46, 2.38],
        to: [0.18, 1.40, 2.02],
        lookFrom: [-0.08, 1.06, -1.24],
        lookTo: [0.06, 1.04, -1.12],
        fov: 47,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <QuietSundayLivingRoomRestGuiltSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.08]}
        rotY={0.08}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4916}
      />
    </Stage>
  );
};

/** Shot 17 — Surreal Mindscape #4: Multi-Waypoint Mirror-Water Hall of Hollow Business Suits & Slackening Puppet Strings */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.82, 0.02, -0.24], [-0.18, 0.02, -0.86], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.standReachOutHesitant,
    faceTargetRotY: 2.68,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.48, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.78, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealMirrorWardrobeLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.94, 1.54, 2.48], look: [-0.18, 1.18, -1.52], fov: 49 },
          { at: 0.52, pos: [-0.36, 1.44, 1.92], look: [0.08, 1.16, -1.36], fov: 47 },
          { at: 1.0, pos: [0.14, 1.38, 1.54], look: [0.06, 1.14, -1.28], fov: 45 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealMirrorMaskWardrobeHallSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        chestGap={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.20)}
        time={t}
        blinkSeed={4917}
      />
    </Stage>
  );
};

/** Shot 18 — Surreal Mindscape #5: Cathartic Golden Stage Where `MarionetteStrings3D` Parts (`cutProgress` 0 -> 1!) */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const cutProgress = Math.min(1, Math.max(0, (u - 0.14) / 0.62));
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.bitingLip },
      { at: 0.42, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.76, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  const pose = addHeadPop(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.holdStringRight },
          { at: 0.42, pose: POSES.wakeStretch, snap: 0.12 },
          { at: 0.76, pose: POSES.idle, snap: 0.14 },
        ],
        u
      ),
      t,
      0.22
    ),
    beatPop(u, 0.42),
    0.05
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(severingMarionetteStringsLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{
          from: [-0.36, 1.42, 2.48],
          to: [0.16, 1.62, 2.86],
          lookFrom: [0.0, 1.32, -0.92],
          lookTo: [0.0, 1.48, -0.92],
          fov: 49,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <SurrealSeveringMarionetteStringsStageSet time={t} u={u} cutProgress={cutProgress} />
        <OrganicStickman3D
          pos={[0.0, 0.06, -0.92]}
          rotY={0.08}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4918}
        />
      </Stage>
      {u > 0.36 && u < 0.70 ? <SoundRings cx={50} cy={38} count={3} opacity={0.42} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 19 — 6:00 PM Sharp Laptop Close & Exit: Multi-Waypoint + Multi-Beat `choreographPath` + Locked `hugKeepsakeToChest` `<CarriedProp>` */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Center aisle `x in [-1.06, 1.06]` is 2.12m wide open between flanking desk banks at x = ±1.68!
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.52, 0, -1.62], rotY: -0.25, pose: POSES.standElbowsOut },
      { at: 0.24, pos: [-0.14, 0, -1.36], pose: POSES.standElbowsOut },
      { at: 1.0, pos: [0.22, 0, 0.56], pose: POSES.standElbowsOut },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms }
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sereneAcceptance },
      { at: 0.52, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const linhFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.startledRecognition },
      { at: 0.56, face: FACES.wistfulNostalgia, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: Linh sits at [1.68, 0.10, -1.64] behind right desk [1.68, 0, -1.18], d = 0.66 (back -1.51 -> 13cm clear!), pure seated pose!
  return (
    <Stage
      look={G(sixPmGoldenOfficeExitLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.46, 1.56, 2.58], look: [-0.36, 1.16, -1.56], fov: 49 },
          { at: 0.50, pos: [0.18, 1.50, 2.34], look: [0.06, 1.16, -0.82], fov: 47 },
          { at: 1.0, pos: [0.58, 1.44, 2.12], look: [0.24, 1.16, 0.18], fov: 46 },
        ],
        sway: 0.07,
      }}
    >
      <SixPmSharpLaptopCloseDepartureSet time={t} u={u} />
      <OrganicStickman3D
        pos={[1.68, 0.10, -1.64]}
        rotY={-0.36}
        headColor={LINH_HEAD}
        hair="tuft"
        ponytail={true}
        face={linhFace}
        pose={addTalkGesture(POSES.sitTable, t + 0.6, 0.18)}
        time={t}
        blinkSeed={4969}
      />
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={minhFace}
        pose={minhLoc.pose}
        time={t}
        blinkSeed={4919}
      />
      {/* 100% Locked Hand-Carried Personal Leather Sketchbook & Brass Bookmark */}
      <CarriedProp state={minhLoc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Box size={[0.20, 0.26, 0.045]} pos={[0, 0, 0]} color="#7D583E" />
        <Box size={[0.18, 0.24, 0.036]} pos={[0.008, 0, 0]} color="#EFE8DA" />
        <Box size={[0.21, 0.025, 0.050]} pos={[0, 0.04, 0]} color="#C8A25E" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 20 — Multi-Waypoint Sunset Corporate Threshold Into Autumn Golden Breeze */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.18, 0, -2.18], [0.26, 0, 0.34], u, {
    walkStart: 0.0,
    walkEnd: 0.86,
    stopPose: POSES.idle,
    faceTargetRotY: 0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.softCatharsis },
      { at: 0.48, face: FACES.sereneAcceptance, snap: 0.07 },
      { at: 0.78, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(sunsetPlazaThresholdBreezeLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.52, 1.52, 2.28], look: [-0.14, 1.20, -2.05], fov: 48 },
          { at: 0.50, pos: [0.22, 1.48, 2.66], look: [0.08, 1.22, -0.92], fov: 49 },
          { at: 1.0, pos: [0.72, 1.58, 3.18], look: [0.18, 1.28, -0.45], fov: 50 },
        ],
        sway: 0.08,
      }}
    >
      <SunsetBuildingThresholdIntoGoldenBreezeSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4920}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#586E84" />
    </Stage>
  );
};

/** Shot 21 — Warm Twilight `<StreetNoodleCartProp>`: Phone Face-Down & Unhurried Hot Broth */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.warmConfession, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  // STRICT ANTI-CLIPPING: folding diner table at [-0.68, 0, -0.70], d = 0.64 (back edge -1.02) -> Minh sits at z = -1.15 (13cm clear!), pure seated poses!
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitEatNoodles },
        { at: 0.52, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.24
  );
  return (
    <Stage
      look={G(warmNoodleStallUnhurriedLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-1.02, 1.48, 2.34],
        to: [-0.48, 1.42, 1.94],
        lookFrom: [0.18, 1.12, -1.18],
        lookTo: [-0.28, 1.08, -1.02],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WarmEveningNoodleStallUnhurriedSupperSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.68, 0.10, -1.15]}
        rotY={0.14}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4921}
      />
      <WovenScarfAccessory pos={[-0.68, 0.10, -1.15]} rotY={0.14} rootY={pose.rootY} scarfColor="#586E84" />
    </Stage>
  );
};

/** Shot 22 — Surreal Mindscape #6: Firefly Wooden Pier Over Mirror Sea & Motionless Horizon Clockwork */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.14, 0.17, 0.48], [0.06, 0.17, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 0.56,
    stopPose: POSES.leanRailing,
    faceTargetRotY: -2.88,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.wistfulNostalgia },
      { at: 0.54, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(surrealFireflyStoppedClockPierLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.94, 1.66, 3.28],
        to: [0.58, 1.54, 2.86],
        lookFrom: [-0.12, 1.26, -1.65],
        lookTo: [0.14, 1.24, -1.85],
        fov: 49,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealFireflyRiverClockworkStoppedPierSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        hasGlasses={true}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.18)}
        time={t}
        blinkSeed={4922}
      />
      <WovenScarfAccessory pos={loc.pos} rotY={loc.rotY} rootY={loc.pose.rootY} scarfColor="#586E84" />
    </Stage>
  );
};

/** Shot 23 — Macro Golden-Twilight River Pier Close-Up: Watery `shine` Eyes & Grounded Self-Worth */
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
  const pose = addHeadPop(addTalkGesture(POSES.idle, t, 0.18), beatPop(u, 0.44), 0.04);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={0} zoomInEnd={10} maxScale={1.14} flashColor="rgba(244,232,210,0.62)">
      <Stage
        look={G(macroRiverPierTwilightLook)}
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
        <MacroTwilightRiverPierPresenceSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.0, 0, -0.68]}
          rotY={0.14}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={4923}
        />
        <WovenScarfAccessory pos={[0.0, 0, -0.68]} rotY={0.14} rootY={pose.rootY} scarfColor="#586E84" />
      </Stage>
    </ZoomCutTransition>
  );
};

/** Shot 24 — Multi-Waypoint Grand Crane Pullback Finale: Unhurried Twilight Riverside Walk vs Tiny Distant Office Tower */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.42, 0, -0.44], [1.04, 0, -0.72], u, {
    walkStart: 0.0,
    walkEnd: 0.88,
    stopPose: POSES.idle,
    faceTargetRotY: 0.24,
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
        look={G(craneFinaleRiverPromenadeLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.56, 1.54, 2.78], look: [-0.74, 1.22, -0.82], fov: 48 },
            { at: 0.48, pos: [0.18, 2.28, 4.32], look: [0.06, 1.48, -1.72], fov: 50 },
            { at: 1.0, pos: [0.74, 3.58, 6.12], look: [0.24, 1.82, -2.95], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <CraneFinaleTwilightRiverPierVsDistantTowerSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          hasGlasses={true}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={4924}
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
  0.76, 0.56, 0.72, 0.62, 0.58, 0.58,
  0.64, 0.60, 0.72, 0.58, 0.58, 0.72,
  0.58, 0.56, 0.58, 0.56, 0.60, 0.62,
  0.56, 0.58, 0.58, 0.60, 0.62, 0.60,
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

export const Episode49: React.FC<Episode49Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans49(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep49/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence49: React.FC<Episode49Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans49(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
