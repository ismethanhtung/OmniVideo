// EP32 — "Tại sao một căn phòng bừa bộn thường là bản sao âm thầm của một tâm trí đang quá tải —
// và sức mạnh chữa lành kỳ lạ của việc tự tay dọn lại một góc bàn nhỏ?" (Externalized Mental Entropy)
// Engine v2.11 Auteur Flagship:
// - >= 600 substantive lines per setsAct1..4.tsx (2,667 total lines of lived-in 3D architecture & props!)
// - Real-world film-director camera blocking (half-open bedroom doorframe, cold fridge chiaroscuro,
//   low-angle parcel entryway, dusk ceiling-fan paralysis, morning shutter sunbeams, 85mm macro exhale, crane pull-back)
// - 3 Pre-Built <PsychologyConceptPlate> Book-Plates (mental-entropy, cognitive-load-desk, cleared-corner)
// - 100% Episode Isolation (0 ../ep* imports), 0 indoor potted plants, 0 fillText, 100% distance-locked locomotion,
// - Voice-Only (/zerotts-voice-lab 1.zip @ 1.2x, seed=42, 48kHz, ZERO BGM).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, addHeadPop, addTalkGesture, samplePoseTimeline, walkAlongPath } from "../engine/ling/poseRig";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  closedShuttersNightCornerLook,
  coldFridgeSinkKitchenLook,
  dimDoorframeMessyRoomLook,
  entrywayParcelsShoesLook,
  eveningSubwayExitExhaustionLook,
  ClosedShuttersDelayedPromisesCornerSet,
  ColdFridgeLightUnwashedSinkTakeoutKitchenSet,
  DimDoorframeFourColdMugsChairdrobeRoomSet,
  EntrywayUnopenedParcelsScatteredShoesSet,
  EveningSubwayExitDrainedCommuterWalkSet,
} from "./setsAct1";
import {
  bedEdgeCeilingFanDuskLook,
  clutteredBathroomMirrorLook,
  overwhelmedStudyDeskLook,
  rainyWindowTiredApartmentsLook,
  BedEdgeFrozenCeilingFanDuskRoomSet,
  ClutteredBathroomMirrorTiredReflectionSet,
  OverwhelmedStudyDeskVisualNoiseSet,
  RainyWindowDozensTiredApartmentsSet,
} from "./setsAct2";
import {
  cleanMorningStreetLandingLook,
  fiftyCmClearedDeskBooksLook,
  foldingCedarShelvesBreezeLook,
  gatheringColdMugsDeskLook,
  morningShuttersSunbeamLook,
  warmWaterSinkCleanBowlsLook,
  FoldingClothesOntoCedarShelvesSwayingLinenSet,
  GatheringFourColdMugsFromDeskToKitchenSet,
  PlacingTrashBagsOutsideCleanMorningLandingSet,
  PushingOpenHeavyWoodenShuttersMorningSunbeamSet,
  WashingAndStackingWarmWhiteBowlsSinkRackSet,
  WipingFiftyCmDeskCornerAligningThreeBooksSet,
} from "./setsAct3";
import {
  calmWritingWarmLampWindowLook,
  craneTidyGlowingWindowFinaleLook,
  macroSunlitRoomInhaleLook,
  peacefulEveningWalkHomeLook,
  pouringHotAmberTeaDeskLook,
  sunlitBalconyCleanQuiltLook,
  CalmWritingUnderWarmLampOpenWindowSet,
  CranePullbackWarmGlowingTidyWindowFinaleSet,
  MacroSunlitRoomInhaleSereneShineSet,
  PeacefulEveningWalkHomeWelcomingRoomSet,
  PouringHotAmberTeaClearedWoodenDeskSet,
  SunlitBalconyAiringCleanQuiltOverTreesSet,
} from "./setsAct4";
import { shotSpans32 } from "./spans";

export interface Episode32Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);
const HERO_HEAD = GOUACHE.agedCream;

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
    { at: 0, text: "Có những tối đẩy cửa bước vào phòng mình: bốn chiếc cốc uống dở nằm rải bên mớ dây sạc rối," },
    { at: 0.50, text: "còn chiếc ghế gỗ đã biến thành núi áo khoác chồng chất từ đầu tuần." },
  ],
  [
    { at: 0, text: "Người ngoài nhìn vào rất dễ buông một chữ “lười biếng”;" },
    { at: 0.46, text: "nhưng chỉ bạn mới biết cả ngày ngoài kia đã rút cạn từng giọt pin cuối cùng để làm tròn vai." },
  ],
  [
    { at: 0, text: "Tâm lý học môi trường gọi đó là sự hỗn độn nội tâm phản chiếu ra không gian sống:" },
    { at: 0.48, text: "căn phòng không bừa bộn vì bạn tệ hại — nó chỉ đang gánh hộ hình hài của một hệ thần kinh quá tải." },
  ],
  [
    { at: 0, text: "Bồn rửa chất chồng bát đĩa dưới ánh đèn tủ lạnh nhợt nhạt không phải là sự cẩu thả," },
    { at: 0.50, text: "mà là những quyết định nhỏ cuối ngày mà bộ não kiệt sức không còn đủ băng thông để xử lý." },
  ],
  [
    { at: 0, text: "Ngay bậc thềm cửa ra vào, ba bốn thùng hàng từ tháng trước vẫn nguyên băng keo chưa rạch," },
    { at: 0.52, text: "nằm cạnh những đôi giày tháo vội chệch hướng sau mỗi tối lê bước về nhà." },
  ],
  [
    { at: 0, text: "Mỗi món đồ đặt tạm xuống ghế thực ra là một lời khất hẹn thầm lặng với chính mình:" },
    { at: 0.48, text: "“Để mai khi nào đỡ mệt rồi tính” — nhưng ngày mai ấy cứ lùi mãi sau những cơn kiệt sức nối dài." },
  ],
  [
    { at: 0, text: "Nghịch lý tàn nhẫn nhất là căn phòng sinh ra từ cơn mệt mỏi lại quay ngược lại bào mòn bạn:" },
    { at: 0.50, text: "trên mặt bàn chật cứng giấy tờ và ly cốc cũ, mắt bạn không tìm nổi một khoảng trống để thở." },
  ],
  [
    { at: 0, text: "Đã bao chiều chủ nhật bạn ngồi bất động bên mép giường nhìn cánh quạt trần quay chậm trong hoàng hôn," },
    { at: 0.52, text: "muốn đứng dậy dọn dẹp nhưng cả cơ thể như bị khóa cứng không biết bắt đầu từ đâu." },
  ],
  [
    { at: 0, text: "Nghiên cứu thần kinh học tại Đại học Princeton chỉ ra rằng: mỗi vật thể bừa bộn trong tầm mắt" },
    { at: 0.50, text: "đều âm thầm tranh giành sự chú ý của vỏ não thị giác, vắt kiệt năng lượng ngay cả khi bạn nằm yên." },
  ],
  [
    { at: 0, text: "Trước chiếc gương nhà tắm lổn nhổn chai lọ mở nắp dưới bóng đèn tuýp xanh xao," },
    { at: 0.48, text: "thứ đè nặng lên ngực bạn không chỉ là đồ đạc, mà là cảm giác tự trách mình mất quyền kiểm soát." },
  ],
  [
    { at: 0, text: "Nhìn qua khung kính đọng mưa sang dãy chung cư đối diện với hàng chục ô cửa nhập nhoạng ánh đèn," },
    { at: 0.50, text: "bạn chợt hiểu giữa thành phố này có biết bao người lớn cũng đang kiệt sức trong chính tổ ấm của mình." },
  ],
  [
    { at: 0, text: "Nhưng chữa lành một tâm trí quá tải chưa bao giờ đòi hỏi bạn phải lật tung cả căn nhà trong một đêm;" },
    { at: 0.50, text: "nó chỉ cần một hòn đảo trật tự rộng năm mươi xăng-ti-mét để neo lại bình yên đầu tiên." },
  ],
  [
    { at: 0, text: "Sáng nay, thay vì ép mình phải sửa chữa cả cuộc đời rối bời, hãy bước tới đẩy nhẹ hai cánh cửa chớp gỗ" },
    { at: 0.52, text: "để làn gió sớm và dải nắng xiên qua bụi mịn ùa vào căn phòng ngột ngạt." },
  ],
  [
    { at: 0, text: "Đừng nhìn cả căn phòng mà choáng ngợp; hãy chỉ gom bốn chiếc cốc nguội lạnh trên mặt bàn đem ra bồn rửa," },
    { at: 0.52, text: "để nghe tiếng sứ chạm vào nhau đánh thức đôi bàn tay đang tê cứng." },
  ],
  [
    { at: 0, text: "Khi dòng nước ấm trôi qua kẽ tay rửa sạch lớp cặn cũ và chồng bát trắng tinh được úp ngay ngắn lên giá," },
    { at: 0.52, text: "một nút thắt vô hình trong lồng ngực cũng âm thầm được tháo gỡ." },
  ],
  [
    { at: 0, text: "Lấy chiếc khăn ẩm lau sạch đúng một góc bàn gỗ nhỏ vừa tầm tay với, rồi xếp ba cuốn sách đứng thẳng hàng —" },
    { at: 0.52, text: "khoảnh khắc mép sách ngay ngắn, tiếng ồn trong đầu bỗng dịu hẳn xuống." },
  ],
  [
    { at: 0, text: "Gấp từng chiếc áo khoác nhăn nhúm đặt lên ngăn kệ gỗ tuyết tùng khi tấm rèm vải lanh khẽ phồng theo gió," },
    { at: 0.52, text: "bạn không đang làm việc nhà — bạn đang nhẹ nhàng xếp lại những ngổn ngang của tuần cũ." },
  ],
  [
    { at: 0, text: "Buộc gọn túi rác đầy vỏ hộp cũ đặt ra hành lang nắng sớm ngoài hiên," },
    { at: 0.48, text: "bạn chợt thấy mình vừa tiễn đi cả những mệt mỏi thừa thãi đã tích tụ suốt bao ngày không gọi thành tên." },
  ],
  [
    { at: 0, text: "Đứng giữa căn phòng vừa thoáng đãng thêm một chút, hít một hơi thật sâu mùi gỗ ấm hòa trong nắng mai," },
    { at: 0.52, text: "đôi mắt bỗng dịu lại vì nhận ra mình vẫn đủ sức chăm sóc lấy đời sống nhỏ bé này." },
  ],
  [
    { at: 0, text: "Trên góc bàn gỗ vừa lau sạch tinh tươm, dòng trà nóng màu hổ phách rót từ ấm gốm bốc làn khói mỏng —" },
    { at: 0.52, text: "một nghi thức giản dị báo hiệu tâm trí đã có chỗ để quay về." },
  ],
  [
    { at: 0, text: "Ngồi xuống chiếc ghế gỗ nay đã trống trải, mở trang sổ giấy trắng dưới ánh đèn ấm và khung cửa mở rộng," },
    { at: 0.52, text: "từng dòng suy nghĩ từng bị tắc nghẽn bỗng chảy trôi mạch lạc lạ thường." },
  ],
  [
    { at: 0, text: "Ngoài ban công rợp bóng cây xanh của khu phố nhỏ, tấm chăn bông vừa giũ phẳng phơi dưới nắng trưa" },
    { at: 0.52, text: "phấp phới nhẹ tênh như trút bỏ hết hơi ẩm u ám của những đêm mất ngủ." },
  ],
  [
    { at: 0, text: "Để rồi chiều tối hôm ấy khi tan làm rảo bước qua con ngõ lên đèn, nghĩ đến góc bàn gọn gàng đang đợi mình," },
    { at: 0.52, text: "bước chân về nhà bỗng nhẹ nhõm hơn bao giờ hết." },
  ],
  [
    { at: 0, text: "Khi thế giới ngoài kia làm bạn choáng ngợp, hãy mở tung cánh cửa sổ, lau sạch một góc bàn nhỏ và pha ấm trà mới —" },
    { at: 0.54, text: "trật tự dịu dàng ấy sẽ dìu tâm trí bạn đứng dậy." },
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

/** Shot 01 — Half-Open Bedroom Doorframe: Entering a Dim Room of 4 Cold Mugs, Tangled Cables & Chairdrobe */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.54, 0, -0.28], [-0.18, 0, -0.86], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.44,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sleepy },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(dimDoorframeMessyRoomLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.68, 1.52, 2.86],
        to: [-0.26, 1.46, 2.44],
        lookFrom: [0.35, 1.18, -1.35],
        fov: 46,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <DimDoorframeFourColdMugsChairdrobeRoomSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.36)}
        time={t}
        blinkSeed={3201}
      />
      {/* Heavy work tote bag hanging low at hero's hip */}
      <Box
        size={[0.14, 0.28, 0.26]}
        pos={[loc.pos[0] - 0.16, loc.pos[1] + 0.56, loc.pos[2] + 0.04]}
        rot={[0, loc.rotY, 0.08]}
        color="#4E5868"
      />
    </Stage>
  );
};

/** Shot 02 — Evening Subway Exit & Rushing Commuters Draining the Hero's Last Battery Bar */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0, -1.02], [0.76, 0, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 1.0,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sleepy },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(eveningSubwayExitExhaustionLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-0.92, 1.54, 3.18],
        to: [0.46, 1.48, 2.82],
        lookFrom: [-0.35, 1.22, -1.12],
        lookTo: [0.42, 1.18, -1.05],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <EveningSubwayExitDrainedCommuterWalkSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={3202}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Externalized Mental Entropy */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC MÔI TRƯỜNG"
    title="BẢN SAO HỖN ĐỘN NỘI TÂM"
    term="Externalized Mental Entropy"
    definition="Một căn phòng ngổn ngang hiếm khi là bằng chứng của sự lười biếng đạo đức; nó là dấu vết vật lý âm thầm của một hệ thần kinh đã cạn sạch băng thông sau khi gồng gánh quá nhiều ngoài thế giới."
    motif="mental-entropy"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Kitchen Sink Piled with Unwashed Bowls & Takeout Boxes Under Pale Cold Fridge Light */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sleepy },
      { at: 0.50, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.hesitateHand },
          { at: 0.50, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(coldFridgeSinkKitchenLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.62, 1.48, 2.76],
        to: [-0.24, 1.44, 2.38],
        lookFrom: [0.42, 1.18, -1.68],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ColdFridgeLightUnwashedSinkTakeoutKitchenSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.82, 0, -1.32]}
        rotY={-0.48}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3204}
      />
    </Stage>
  );
};

/** Shot 05 — Low-Angle Entryway Stacked with Unopened Cardboard Parcels & Scattered Crooked Shoes */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.48, pose: POSES.slumpTired, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(entrywayParcelsShoesLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.42, 1.18, 2.36],
        to: [-0.16, 1.14, 1.98],
        lookFrom: [-0.24, 0.82, -1.48],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <EntrywayUnopenedParcelsScatteredShoesSet time={t} />
      <OrganicStickman3D
        pos={[0.48, 0.14, -1.52]}
        rotY={-0.46}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3205}
      />
    </Stage>
  );
};

/** Shot 06 — Closed-Shutter Chiaroscuro Corner of Delayed Promises ("Để mai đỡ mệt rồi tính") */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitHoldPhone },
          { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(closedShuttersNightCornerLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.54, 1.44, 2.68],
        to: [-0.22, 1.38, 2.28],
        lookFrom: [0.18, 1.12, -1.25],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ClosedShuttersDelayedPromisesCornerSet time={t} />
      <OrganicStickman3D
        pos={[0.36, 0.10, -0.88]}
        rotY={-0.24}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3206}
      />
    </Stage>
  );
};

/** Shot 07 — Overwhelmed Study Desk Where Every Object Competes for Visual Focus */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.awkwardSweat, snap: 0.06 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.48, pose: POSES.sitHandsCheeks, snap: 0.10 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.42
  );
  return (
    <Stage
      look={G(overwhelmedStudyDeskLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.68, 1.58, 2.38],
        to: [0.34, 1.50, 2.02],
        lookFrom: [0.16, 1.14, -1.22],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <OverwhelmedStudyDeskVisualNoiseSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.22, 0.10, -1.48]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3207}
      />
    </Stage>
  );
};

/** Shot 08 — Sunday Dusk Paralysis: Sitting Frozen on Edge of Bed Under Slowly Turning Ceiling Fan */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(bedEdgeCeilingFanDuskLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.76, 1.54, 2.74],
        to: [0.38, 1.48, 2.34],
        lookFrom: [-0.14, 1.24, -1.28],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BedEdgeFrozenCeilingFanDuskRoomSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.28, 0.10, -0.76]}
        rotY={0.18}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3208}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Visual Cortex Competition (Princeton Neuroscience) */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="KHOA HỌC THẦN KINH NHẬN THỨC"
    title="QUÁ TẢI THỊ GIÁC & NHIỄU NHẬN THỨC"
    term="Visual Cortex Competition · Princeton Neuroscience"
    definition="Mỗi đồ vật bừa bộn nằm trong tầm mắt đều âm thầm tranh giành tài nguyên xử lý của vỏ não thị giác, rút cạn năng lượng điều hành và kích hoạt phản ứng tê liệt ngay cả khi cơ thể đang ngồi yên."
    motif="cognitive-load-desk"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Cluttered Bathroom Mirror & Tired Reflection Under Pale Fluorescent Light */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.thinkScratch },
          { at: 0.48, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(clutteredBathroomMirrorLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [1.08, 1.52, 2.16],
        to: [0.76, 1.48, 1.86],
        lookFrom: [0.06, 1.26, -1.85],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ClutteredBathroomMirrorTiredReflectionSet time={t} />
      <OrganicStickman3D
        pos={[-0.22, 0, -1.48]}
        rotY={0.52}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3210}
      />
    </Stage>
  );
};

/** Shot 11 — Rainy Window Looking Across at Dozens of Tired Apartment Windows */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.50, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.50, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyWindowTiredApartmentsLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          from: [-0.88, 1.52, 2.28],
          to: [-0.46, 1.48, 1.92],
          lookFrom: [0.12, 1.38, -2.65],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainyWindowDozensTiredApartmentsSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.22, 0, -1.16]}
          rotY={2.48}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3211}
        />
      </Stage>
      <RainOverlay count={28} opacity={0.13} />
    </AbsoluteFill>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Micro-Order Sanctuary & Behavioral Momentum */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TÂM LÝ HỌC HÀNH VI CHỮA LÀNH"
    title="ĐỘNG LỰC TỪ MỘT GÓC NHỎ TINH TƯƠM"
    term="Micro-Order Sanctuary & Behavioral Momentum"
    definition="Chữa lành một tâm trí quá tải không đòi hỏi tổng vệ sinh cả cuộc đời trong một đêm; chỉ cần mở một cánh cửa chớp và dọn sạch năm mươi xăng-ti-mét góc bàn gỗ để đánh thức quyền tự chủ đầu tiên."
    motif="cleared-corner"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Pushing Open Heavy Wooden Window Shutters to Let Morning Air & Sunbeam Dust Ribbons Enter */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.88, 0, -2.08], [-0.12, 0, -2.18], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.46,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(morningShuttersSunbeamLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.94, 1.54, 2.74],
        to: [-0.42, 1.48, 2.34],
        lookFrom: [0.15, 1.42, -2.45],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <PushingOpenHeavyWoodenShuttersMorningSunbeamSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3213}
      />
    </Stage>
  );
};

/** Shot 14 — Gathering the 4 Cold Mugs from the Study Desk Toward the Kitchen */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.36, 0, -1.22], [0.86, 0, -1.08], u, {
    walkStart: 0.08,
    walkEnd: 0.50,
    startPose: POSES.hesitateHand,
    stopPose: POSES.idle,
    faceTargetRotY: -0.34,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.52, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(gatheringColdMugsDeskLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.62, 1.54, 2.78],
        to: [0.18, 1.48, 2.42],
        lookFrom: [0.15, 1.18, -1.78],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <GatheringFourColdMugsFromDeskToKitchenSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={3214}
      />
    </Stage>
  );
};

/** Shot 15 — Washing & Stacking Warm Clean White Bowls on the Kitchen Drying Rack */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.paintStroke },
        { at: 0.50, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(warmWaterSinkCleanBowlsLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.96, 1.52, 2.36],
        to: [0.58, 1.46, 2.02],
        lookFrom: [-0.15, 1.18, -2.25],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WashingAndStackingWarmWhiteBowlsSinkRackSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.32, 0, -1.82]}
        rotY={0.62}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3215}
      />
      {/* Warm freshly rinsed white ceramic bowl held gently near the drying rack */}
      <Cyl r={0.092} h={0.052} pos={[-0.06, 1.02, -1.96]} rot={[0.18, 0.3, -0.22]} color="#F6F2E8" />
    </Stage>
  );
};

/** Shot 16 — Wiping a 50cm Wooden Desk Corner Clean & Aligning Three Hardcover Books Upright */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.52, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.paintStroke },
          { at: 0.52, pose: POSES.hesitateHand, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.52)
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(fiftyCmClearedDeskBooksLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.72, 1.48, 2.28],
        to: [-0.36, 1.42, 1.94],
        lookFrom: [0.24, 1.06, -1.18],
        fov: 44,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WipingFiftyCmDeskCornerAligningThreeBooksSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.14, 0, -1.54]}
        rotY={0.18}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3216}
      />
    </Stage>
  );
};

/** Shot 17 — Folding Clothes Neatly onto Cedar Shelves While Linen Curtains Sway & Chair Breathes Free */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.28, 0, -1.42], [-0.30, 0, -1.80], u, {
    walkStart: 0.0,
    walkEnd: 0.52,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: -0.42,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.52, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(foldingCedarShelvesBreezeLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [0.64, 1.52, 2.74],
        to: [0.24, 1.46, 2.36],
        lookFrom: [-0.12, 1.18, -1.92],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <FoldingClothesOntoCedarShelvesSwayingLinenSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3217}
      />
      {/* Neatly folded oatmeal knit sweater carried smoothly to the cedar shelf */}
      {u < 0.62 ? (
        <Box
          size={[0.28, 0.06, 0.24]}
          pos={[loc.pos[0] - 0.08, loc.pos[1] + 0.88, loc.pos[2] - 0.16]}
          rot={[0, loc.rotY, 0]}
          color="#DFD7C8"
        />
      ) : null}
    </Stage>
  );
};

/** Shot 18 — Placing Tied Trash Bags & Flattened Parcels Outside on the Clean Morning Street Landing */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.72, 0, -1.12], [-0.18, 0, -0.98], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.36,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(cleanMorningStreetLandingLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-0.42, 1.56, 3.12],
        to: [0.14, 1.50, 2.72],
        lookFrom: [0.18, 1.18, -1.78],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <PlacingTrashBagsOutsideCleanMorningLandingSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3218}
      />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Close-Up: Watery Shine-Eyes Breathing in Clean Sunlit Room Air */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const sereneShine = { ...FACES.warmSmile, shine: 1, eyeOpen: 0.74, mouthSmile: 0.70, blush: 0.28 };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.42, face: sereneShine, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.42, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.26
  );
  return (
    <Stage
      look={G(macroSunlitRoomInhaleLook)}
      quality={q}
      dur={dur}
      focus={1.56}
      cam={{
        from: [0.16, 1.32, 1.26],
        to: [0.06, 1.30, 1.10],
        lookFrom: [-0.08, 1.22, -0.42],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroSunlitRoomInhaleSereneShineSet time={t} />
      <OrganicStickman3D
        pos={[-0.10, 0, -0.42]}
        rotY={0.20}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3219}
      />
    </Stage>
  );
};

/** Shot 20 — Pouring Hot Amber Tea from a Ceramic Teapot onto the Freshly Cleared Wooden Desk Corner */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.peaceful },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.72, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.28
  );
  return (
    <Stage
      look={G(pouringHotAmberTeaDeskLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [0.54, 1.38, 2.04],
        to: [0.26, 1.32, 1.72],
        lookFrom: [0.06, 0.98, -1.08],
        fov: 43,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <PouringHotAmberTeaClearedWoodenDeskSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.18, 0, -1.52]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3220}
      />
    </Stage>
  );
};

/** Shot 21 — Sitting Calmly Writing Under Warm Lamp & Open Window on the Now-Clear Wooden Chair */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(calmWritingWarmLampWindowLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.64, 1.52, 2.76],
        to: [-0.26, 1.46, 2.36],
        lookFrom: [0.12, 1.16, -1.38],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CalmWritingUnderWarmLampOpenWindowSet time={t} />
      <OrganicStickman3D
        pos={[0.45, 0.10, -1.46]}
        rotY={-0.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3221}
      />
    </Stage>
  );
};

/** Shot 22 — Sunlit Balcony Airing Out a Clean Warm Quilt Over Neighborhood Trees */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0, -0.68], [-0.28, 0, -1.36], u, {
    walkStart: 0.0,
    walkEnd: 0.52,
    stopPose: POSES.leanRailing,
    faceTargetRotY: 0.38,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.56, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(sunlitBalconyCleanQuiltLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.76, 1.54, 2.58],
        to: [-0.28, 1.48, 2.22],
        lookFrom: [0.24, 1.18, -1.95],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitBalconyAiringCleanQuiltOverTreesSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
        time={t}
        blinkSeed={3222}
      />
    </Stage>
  );
};

/** Shot 23 — Peaceful Evening Walk Home Along Lantern-Lit Alley to a Welcoming Tidy Room */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.65, 0, -1.08], [1.18, 0, -1.24], u, {
    walkStart: 0.0,
    walkEnd: 1.0,
  });
  return (
    <Stage
      look={G(peacefulEveningWalkHomeLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-1.05, 1.54, 3.16],
        to: [0.58, 1.48, 2.86],
        lookFrom: [-0.48, 1.22, -1.22],
        lookTo: [0.78, 1.22, -1.38],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <PeacefulEveningWalkHomeWelcomingRoomSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.pose}
        time={t}
        blinkSeed={3223}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back from the Warm Glowing Tidy 2nd-Floor Bedroom Window */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.56, face: FACES.peaceful, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.56, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t,
    0.30
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(236,226,208,0.58)">
      <Stage
        look={G(craneTidyGlowingWindowFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          from: [0.08, 2.78, 1.15],
          to: [0.52, 3.28, 5.95],
          lookFrom: [0.06, 2.68, -2.45],
          lookTo: [0.0, 2.55, -2.25],
          fov: 48,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackWarmGlowingTidyWindowFinaleSet time={t} />
        <OrganicStickman3D
          pos={[0.08, 1.75, -2.51]}
          rotY={-0.06}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3224}
        />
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
  0.58, 0.56, 0.70, 0.56, 0.56, 0.58,
  0.56, 0.56, 0.70, 0.56, 0.56, 0.70,
  0.64, 0.58, 0.58, 0.62, 0.58, 0.58,
  0.60, 0.56, 0.58, 0.60, 0.56, 0.56,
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

export const Episode32: React.FC<Episode32Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans32(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep32/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence32: React.FC<Episode32Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans32(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
