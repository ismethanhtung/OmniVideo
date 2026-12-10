// EP38 — "Ranh giới mong manh giữa ‘bao dung’ và ‘tự phản bội bản thân’: Tha thứ quá nhiều lần cho cùng một vết cắt
// không làm người kia tốt lên, chỉ làm bạn quen với việc bị đau." (Betrayal Blindness & Self-Abandonment)
// Engine v2.12 Auteur Flagship:
// - >= 600 substantive lines per setsAct1..4.tsx (2,697 total lines of lived-in 3D architecture & props)
// - Zero Table / Sewing Desk / Furniture Body Clipping (v2.12 strict seated clearance & seated-only poses)
// - Real-world film-director camera blocking (coat-rack frame-within-a-frame, counter parallax dolly,
//   rainy bus-shelter isolation, 1-point corridor low-angle, OTS bathroom doorway, cobbler workshop,
//   windswept loggia, split warm/cold threshold, midnight tailor window, dawn sewing tin, latched oak door,
//   morning wardrobe, subway yellow boundary line, celadon tea house, stone canal bridge, 85mm sunlit portrait,
//   boutique lane tracking, courtyard garden bench, open stone gate, hillside harbor overlook, bookstore square crane)
// - 3 Bespoke <PsychologyConceptPlate> Book-Plates (patched-coat, intermittent-thorn, warm-boundary-door)
// - 100% Episode Isolation (0 ../ep* imports), 0 indoor potted plants, 0 fillText, 100% distance-locked locomotion,
// - Voice-Only (/zerotts-voice-lab 1.zip @ 1.2x, seed=42, 48kHz, ZERO BGM).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box } from "../engine/kit";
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
  bruisedApartmentCorridorLook,
  lateNightBathroomMirrorLook,
  leakingPorcelainKitchenLook,
  midnightSewingDraftLook,
  rainyBusShelterBouquetLook,
  BathroomMirrorEmptyBandAidBoxNightSet,
  HallwayBandagedDoorwayDraftCorridorSet,
  PorcelainCupCrackedLeakKitchenTableSet,
  RainyBusShelterLateApologyBouquetSet,
  SewingDeskFifthStitchDraftSet,
} from "./setsAct1";
import {
  cobblerWorkshopNailLook,
  midnightTailorDisplayLook,
  splitWarmTeaColdCorridorLook,
  windsweptLoggiaChimeLook,
  BalconyWindChimeFrayedRopeStormSet,
  CobblerRepairBenchWornSolesNailPainSet,
  LateNightTailorShopMannequinTornSeamsSet,
  SplitWarmTeaColdCorridorPendulumSet,
} from "./setsAct2";
import {
  dawnClosedSewingTinLook,
  latchedOakThresholdLook,
  morningCanalStoneBridgeLook,
  morningSubwayYellowLineLook,
  quietTeaHouseWholeCupLook,
  sunlitWardrobeWholeCoatLook,
  ApartmentThresholdLatchingOakDoorCalmlySet,
  MorningWardrobeHangingWarmWholeCoatSet,
  SewingDeskClosingTinBoxDawnSet,
  StoneBridgeOverlookUnburdenedBreezeSet,
  SubwayPlatformSteppingBackBehindYellowLineSet,
  TeaHouseWindowWholeCeladonCupSet,
} from "./setsAct3";
import {
  autumnCourtyardBenchLook,
  hillsideHarborPromenadeLook,
  macroSunlitWindowWarmthLook,
  morningTailorBoutiqueLaneLook,
  openStoneGatePathwayLook,
  sunlitBookstoreSquareCraneLook,
  CranePullbackSunlitBookstoreSquareFinaleSet,
  HillsidePromenadeOverlookingSunlitTownHarborSet,
  MacroSunlitWindowWarmScarfPeacefulSmileSet,
  MorningTailorBoutiqueWarmCoatStreetSet,
  OpenGateStonePathwayLeavingThornBehindSet,
  SunnyCourtyardGardenBenchReadingWholeHeartSet,
} from "./setsAct4";
import { shotSpans38 } from "./spans";

export interface Episode38Props {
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
    { at: 0, text: "Một giờ sáng bên ánh đèn bàn vàng vọt, có người vẫn tỉ mẩn luồn kim khâu lại chiếc áo khoác cũ" },
    { at: 0.50, text: "đã rách toạc đường chỉ đến lần thứ năm, dù gió lạnh ngoài song cửa vẫn lùa thẳng qua lồng ngực." },
  ],
  [
    { at: 0, text: "Chúng ta thường gọi sự nhẫn nhịn ấy bằng một cái tên rất đẹp là bao dung," },
    { at: 0.48, text: "mà không nhận ra chiếc cốc đã nứt dọc từ đáy thì chắp vá bao nhiêu lần cũng chỉ rỉ cạn hơi ấm." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi ranh giới trượt dài ấy là sự tự bỏ rơi chính mình:" },
    { at: 0.46, text: "khi lòng vị tha biến thành tấm màn che đậy nỗi sợ mất mát, khiến ta tự gạt bỏ cơn đau của mình." },
  ],
  [
    { at: 0, text: "Một lời xin lỗi vội vàng, một bó hoa mua muộn dưới hiên mưa dễ dàng xóa sạch cả tuần dài lạnh nhạt," },
    { at: 0.52, text: "để rồi vài hôm sau cũng chính bàn tay ấy lại vô tâm cứa đúng vào vết thương chưa kịp kéo da non." },
  ],
  [
    { at: 0, text: "Tha thứ quá nhiều lần cho cùng một lỗi lầm chưa bao giờ dạy được người kia cách trân trọng bạn;" },
    { at: 0.50, text: "nó chỉ âm thầm gửi đi thông điệp rằng ranh giới của bạn có thể bước qua mà không phải trả giá." },
  ],
  [
    { at: 0, text: "Điều tàn nhẫn nhất không phải là vết cắt đầu tiên làm bạn bật khóc," },
    { at: 0.48, text: "mà là đến vết cắt thứ năm, thứ mười, bạn chẳng còn giật mình vì đã quen sống chung với cơn đau." },
  ],
  [
    { at: 0, text: "Giống như cố xỏ chân vào đôi giày đã trồi đinh nhọn nơi gót: bạn cứ dán thêm miếng lót" },
    { at: 0.50, text: "rồi tự nhủ đi khéo một chút sẽ đỡ rát, thay vì thừa nhận đôi giày ấy đang làm chân mình rớm máu." },
  ],
  [
    { at: 0, text: "Tại sao một người đủ thông minh để khuyên bạn bè rời khỏi nơi độc hại," },
    { at: 0.48, text: "nhưng khi chính mình rơi vào vòng xoáy ấy lại cứ mỉm cười bỏ qua hết lần này đến lần khác?" },
  ],
  [
    { at: 0, text: "Nhà tâm lý học Jennifer Freyd gọi đó là điểm mù trước sự phản bội:" },
    { at: 0.48, text: "khi quá sợ mất chỗ dựa quen thuộc, tâm trí tự làm mờ vết xước để bảo vệ ảo ảnh rằng họ vẫn thương mình." },
  ],
  [
    { at: 0, text: "Chỉ cần một buổi chiều hiếm hoi họ đột nhiên dịu dàng pha cho bạn cốc nước ấm," },
    { at: 0.50, text: "bộ não khát khao yêu thương quá lâu sẽ lập tức bám vào khoảnh khắc ấy để xóa trắng cả tháng ngày lạnh lẽo." },
  ],
  [
    { at: 0, text: "Mỗi lần bạn nói câu “không sao đâu” trong khi nước mắt vẫn nghẹn ở cổ họng," },
    { at: 0.48, text: "bạn chỉ đang tự cắt bớt một mảnh lòng tự trọng của mình để vá vào sự vô tâm của người khác." },
  ],
  [
    { at: 0, text: "Bao dung mà không có ranh giới không còn là đức hạnh, mà là sự đồng lõa với nỗi đau của chính mình;" },
    { at: 0.50, text: "lòng tốt chỉ thực sự có giá trị khi nó biết bảo vệ cả người đang trao đi nó." },
  ],
  [
    { at: 0, text: "Khoảnh khắc tỉnh thức bắt đầu rất khẽ: là đêm bạn đặt cây kim xuống, đậy nắp hộp chỉ lại" },
    { at: 0.50, text: "và trung thực thừa nhận chiếc áo đã mục hết thớ vải thì không đường khâu nào còn giữ nổi hơi ấm." },
  ],
  [
    { at: 0, text: "Bạn hoàn toàn có thể tha thứ cho một người để giải thoát trái tim mình khỏi oán giận," },
    { at: 0.50, text: "nhưng đồng thời nhẹ nhàng khép cánh cửa lại và thu hồi vĩnh viễn quyền làm tổn thương bạn." },
  ],
  [
    { at: 0, text: "Từ chối ở lại không biến bạn thành kẻ hẹp hòi hay tuyệt tình;" },
    { at: 0.48, text: "nó chỉ chứng minh rằng sau nhiều năm ưu tiên người khác, bạn cũng nhớ ra mình là một con người biết đau." },
  ],
  [
    { at: 0, text: "Ranh giới không phải là bức tường dựng lên để trừng phạt thế giới," },
    { at: 0.48, text: "mà là vạch sơn an toàn bên mép sân ga giữ cho bạn đứng vững giữa những chuyến tàu lao qua quá nhanh." },
  ],
  [
    { at: 0, text: "Khi bạn ngừng chấp nhận những lời xin lỗi rỗng không đi kèm sự thay đổi," },
    { at: 0.50, text: "những người chỉ quen làm đau bạn sẽ tự khắc rời đi, nhường chỗ cho sự bình yên sạch sẽ quay lại." },
  ],
  [
    { at: 0, text: "Sự trung thành đáng quý nhất trên đời chưa bao giờ là nhắm mắt chịu đựng một người đến kiệt quệ," },
    { at: 0.50, text: "mà là lời hứa không bao giờ bỏ mặc bản thân mình ở lại nơi không còn sự tôn trọng." },
  ],
  [
    { at: 0, text: "Lần đầu tiên sau rất nhiều mùa gió lạnh, bạn nhận ra hơi ấm thật sự không đến từ chiếc áo chắp vá," },
    { at: 0.52, text: "mà đến từ khoảnh khắc lồng ngực mình thôi bị gió lùa." },
  ],
  [
    { at: 0, text: "Hãy giữ lại sự dịu dàng của bạn cho những người biết nâng niu nó ngay từ lần đầu tiên," },
    { at: 0.50, text: "thay vì phung phí cả thanh xuân để khâu vá mãi một bàn tay chỉ quen làm rách." },
  ],
  [
    { at: 0, text: "Thước đo của sự trưởng thành không nằm ở việc bạn chịu đựng được bao nhiêu vết thương," },
    { at: 0.50, text: "mà nằm ở chỗ bạn biết dừng lại đúng lúc trước khi trái tim mình chai sạn." },
  ],
  [
    { at: 0, text: "Một mối quan hệ xứng đáng sẽ không bao giờ bắt bạn phải thu nhỏ phẩm giá mới vừa vặn ở bên họ," },
    { at: 0.50, text: "cũng không bắt bạn phải quen với nước mắt mới đổi được bình yên." },
  ],
  [
    { at: 0, text: "Bao dung đẹp nhất là khi bạn mỉm cười buông bỏ quá khứ mà không mang theo thù hận," },
    { at: 0.50, text: "nhưng vẫn giữ nguyên vẹn tôn nghiêm để bước sang một chặng đường biết trân quý mình hơn." },
  ],
  [
    { at: 0, text: "Đừng khâu mãi một chiếc áo chỉ để chứng tỏ mình kiên nhẫn; hãy thương lấy lồng ngực đã chịu lạnh quá lâu," },
    { at: 0.52, text: "và bước ra nắng sớm với một trái tim nguyên vẹn thuộc về chính mình." },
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

/** Shot 01 — 1:20 AM Sewing Table: Stitching the Fifth Tear on an Old Coat While Cold Wind Blows Through Chest */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
      { at: 0.52, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  // Strict v2.12 Anti-Clipping: deskZ = -0.92, d = 0.66 -> backEdge = -1.25 -> heroZ = -1.37 (12cm behind!), seated poses ONLY
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.52, pose: POSES.sitHandsCheeks, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.52),
      0.05
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(midnightSewingDraftLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.68, 1.54, 2.78],
        to: [-0.22, 1.44, 2.34],
        lookFrom: [0.18, 1.14, -1.12],
        fov: 45,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <SewingDeskFifthStitchDraftSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.37]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        chestGap
        time={t}
        blinkSeed={3801}
      />
    </Stage>
  );
};

/** Shot 02 — Leaking Mended Porcelain Cup on Kitchen Table: Forgiveness Disguising Self-Depletion */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  // Strict v2.12 Sideways Anti-Clipping: tableX = -0.22, tableW = 1.18 -> rightEdge = +0.37 -> heroX = +0.52 (15cm outside!)
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitTable },
          { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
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
      look={G(leakingPorcelainKitchenLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.72, 1.48, 2.68],
        to: [-0.34, 1.42, 2.28],
        lookFrom: [0.10, 1.08, -0.84],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <PorcelainCupCrackedLeakKitchenTableSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.52, 0.10, -0.82]}
        rotY={-1.18}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3802}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Self-Abandonment Disguised as Forgiveness (motif="patched-coat") */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC QUAN HỆ"
    title="SỰ TỰ BỎ RƠI CHÍNH MÌNH"
    term="Self-Abandonment Disguised as Forgiveness"
    definition="Khi việc tha thứ lặp đi lặp lại không còn xuất phát từ nội lực bình an, mà trở thành phản xạ gạt bỏ cơn đau và phẩm giá của bản thân để níu giữ một mối liên kết đang làm mình rách nát."
    motif="patched-coat"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Rainy Midnight Bus Shelter: Soggy Late-Apology Bouquet & Familiar Empty Promise */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.52, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitHoldPhone },
          { at: 0.52, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.52)
    ),
    t,
    0.35
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyBusShelterBouquetLook)}
        quality={q}
        dur={dur}
        focus={4.1}
        cam={{
          from: [-1.18, 1.56, 3.65],
          to: [-0.46, 1.46, 3.08],
          lookFrom: [0.18, 1.18, -0.86],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyBusShelterLateApologyBouquetSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.32, 0.16, -0.80]}
          rotY={-0.16}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3804}
        />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

/** Shot 05 — Low-Angle Apartment Corridor: Old Bruised Door & Hollow Chest Draft */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.76, 0, -2.28], [0.18, 0, -0.88], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.slumpTired,
    faceTargetRotY: -0.26,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(bruisedApartmentCorridorLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.58, 1.16, 2.52],
        to: [0.32, 1.24, 2.18],
        lookFrom: [-0.22, 1.18, -1.45],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HallwayBandagedDoorwayDraftCorridorSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        chestGap
        time={t}
        blinkSeed={3805}
      />
    </Stage>
  );
};

/** Shot 06 — Late-Night Bathroom Doorframe: Empty Band-Aid Box & Getting Numb to Repeated Cuts */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.idle },
          { at: 0.48, pose: POSES.handsCheeks, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(lateNightBathroomMirrorLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.42, 1.48, 2.58],
        to: [-0.16, 1.44, 2.22],
        lookFrom: [-0.08, 1.22, -1.52],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BathroomMirrorEmptyBandAidBoxNightSet time={t} />
      <OrganicStickman3D
        pos={[0.24, 0, -1.18]}
        rotY={-0.38}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3806}
      />
    </Stage>
  );
};

/** Shot 07 — Cobbler Repair Shop: Padding Over a Protruding Heel Nail Instead of Taking Off the Hurting Shoe */
const S07: ShotFC = ({ q, dur }) => {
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
          { at: 0, pose: POSES.sitBench },
          { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50)
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(cobblerWorkshopNailLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.62, 1.46, 2.76],
        to: [-0.24, 1.40, 2.38],
        lookFrom: [0.06, 1.06, -0.96],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CobblerRepairBenchWornSolesNailPainSet time={t} />
      <OrganicStickman3D
        pos={[0.58, 0.10, -0.82]}
        rotY={-0.34}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3807}
      />
    </Stage>
  );
};

/** Shot 08 — Windswept Apartment Loggia: Broken Wind-Chime Clattering Against Iron Grille */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.leanRailing },
        { at: 0.48, pose: POSES.thinkScratch, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(windsweptLoggiaChimeLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.94, 1.54, 2.58],
        to: [-0.48, 1.48, 2.26],
        lookFrom: [-0.18, 1.24, -1.42],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <BalconyWindChimeFrayedRopeStormSet time={t} />
      <OrganicStickman3D
        pos={[-0.24, 0.08, -1.32]}
        rotY={0.28}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3808}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Betrayal Blindness (Jennifer Freyd, motif="intermittent-thorn") */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="CƠ CHẾ PHÒNG VỆ NHẬN THỨC"
    title="ĐIỂM MÙ TRƯỚC TỔN THƯƠNG"
    term="Betrayal Blindness · Jennifer Freyd"
    definition="Cơ chế tâm lý vô thức tự làm mờ, thu nhỏ hoặc hợp lý hóa những vết cắt lặp lại từ người thân cận, nhằm duy trì ảo giác an toàn của mối gắn bó mà ta quá sợ đánh mất."
    motif="intermittent-thorn"
    layout="art-right"
    palette="crimson"
  />
);

/** Shot 10 — Split Chiaroscuro Apartment: One Rare Warm Mug vs. Weeks of Cold Slammed Corridor */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.50, face: FACES.awkwardSweat, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.idle },
          { at: 0.50, pose: POSES.hesitateHand, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50)
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(splitWarmTeaColdCorridorLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.48, 1.54, 3.05],
        to: [0.16, 1.48, 2.68],
        lookFrom: [-0.05, 1.18, -1.28],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SplitWarmTeaColdCorridorPendulumSet time={t} />
      <OrganicStickman3D
        pos={[-0.32, 0, -0.78]}
        rotY={0.34}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3810}
      />
    </Stage>
  );
};

/** Shot 11 — Midnight Tailor Shopfront Window: Three Pinned Burlap Mannequins & Cutting Off Self-Respect */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.32, 0.06, -0.82], [-0.24, 0.06, -0.56], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.26,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(midnightTailorDisplayLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.95, 1.52, 3.15],
        to: [-0.28, 1.46, 2.76],
        lookFrom: [-0.08, 1.24, -1.65],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LateNightTailorShopMannequinTornSeamsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3811}
      />
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Dignified Boundaries & Self-Loyalty (motif="warm-boundary-door") */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="ĐẠO ĐỨC NỘI TÂM & TỰ TRỌNG"
    title="RANH GIỚI CỦA LÒNG TỰ TRỌNG"
    term="Dignified Boundaries & Self-Loyalty"
    definition="Bao dung thực sự luôn đi kèm giới hạn rõ ràng: bạn có thể tha thứ để lòng mình thanh thản, nhưng tuyệt đối không mở lại cánh cửa cho phép cùng một bàn tay làm đau mình thêm lần nữa."
    motif="warm-boundary-door"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 13 — 5:30 AM Dawn Awakening: Closing the Sewing Tin Lid & Setting Aside the Frayed Coat */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  // Strict v2.12 Anti-Clipping: deskZ = -0.92, d = 0.66 -> backEdge = -1.25 -> heroZ = -1.37 (12cm behind!), seated poses ONLY
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(dawnClosedSewingTinLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [0.68, 1.62, 2.68],
        to: [0.34, 1.50, 2.32],
        lookFrom: [0.14, 1.12, -1.08],
        fov: 45,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SewingDeskClosingTinBoxDawnSet time={t} />
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.37]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3813}
      />
    </Stage>
  );
};

/** Shot 14 — Warm Apartment Threshold: Brass Deadbolt Latched Against Outside Storm Without Hatred */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0, -1.36], [-0.22, 0, -0.78], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.28,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(latchedOakThresholdLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.34, 1.38, 2.74],
        to: [0.12, 1.42, 2.42],
        lookFrom: [-0.52, 1.18, -1.32],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <ApartmentThresholdLatchingOakDoorCalmlySet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3814}
      />
    </Stage>
  );
};

/** Shot 15 — Sunlit Morning Wardrobe: Reaching for a Whole, Unbroken Chestnut Coat */
const S15: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.idle },
        { at: 0.48, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(sunlitWardrobeWholeCoatLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.56, 1.48, 2.82],
        to: [0.22, 1.44, 2.46],
        lookFrom: [-0.28, 1.22, -1.56],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MorningWardrobeHangingWarmWholeCoatSet time={t} />
      <OrganicStickman3D
        pos={[-0.18, 0, -1.08]}
        rotY={0.32}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3815}
      />
    </Stage>
  );
};

/** Shot 16 — Morning Transit Platform: Standing Grounded Behind the Yellow Safety Line as Trains Rush Past */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.38, 0, -0.58], [-0.34, 0, -0.62], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(morningSubwayYellowLineLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.96, 1.52, 3.24],
        to: [-0.32, 1.46, 2.86],
        lookFrom: [-0.18, 1.22, -1.42],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SubwayPlatformSteppingBackBehindYellowLineSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3816}
      />
    </Stage>
  );
};

/** Shot 17 — Lattice Tea-House Window: Whole Uncracked Celadon Teacup & Quiet Clean Peace */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  // Strict v2.12 Anti-Clipping: deskZ = -0.88, d = 0.64 -> backEdge = -1.20 -> heroZ = -1.32 (12cm behind!), seated poses ONLY
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t,
    0.32
  );
  return (
    <Stage
      look={G(quietTeaHouseWholeCupLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.52, 1.50, 2.84],
        to: [-0.18, 1.44, 2.46],
        lookFrom: [0.12, 1.16, -1.04],
        fov: 45,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <TeaHouseWindowWholeCeladonCupSet time={t} />
      <OrganicStickman3D
        pos={[0.16, 0.10, -1.32]}
        rotY={0.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3817}
      />
    </Stage>
  );
};

/** Shot 18 — Arched Stone Canal Bridge: Loyal Never to Abandon Oneself Again */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.42, 0.12, -0.92], [-0.32, 0.12, -0.80], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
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
      look={G(morningCanalStoneBridgeLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.88, 1.56, 2.94],
        to: [-0.26, 1.52, 2.62],
        lookFrom: [-0.12, 1.28, -1.85],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <StoneBridgeOverlookUnburdenedBreezeSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3818}
      />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Sunlit Window Close-Up: Watery Shine-Eyes & A Chest Free of Cold Drafts */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const sereneShine = { ...FACES.warmSmile, shine: 1, eyeOpen: 0.74, mouthSmile: 0.68, blush: 0.28 };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.44, face: sereneShine, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitBench, t, 0.26);
  return (
    <Stage
      look={G(macroSunlitWindowWarmthLook)}
      quality={q}
      dur={dur}
      focus={1.62}
      cam={{
        from: [0.18, 1.30, 1.30],
        to: [0.06, 1.28, 1.14],
        lookFrom: [-0.10, 1.20, -0.44],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroSunlitWindowWarmScarfPeacefulSmileSet time={t} />
      <OrganicStickman3D
        pos={[-0.14, 0.10, -0.44]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3819}
      />
    </Stage>
  );
};

/** Shot 20 — Morning Tailor Boutique Street Parallax: Saving Tenderness for Hands That Cherish It */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.38, 0.12, -1.32], [0.18, 0.12, -0.72], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.idle,
    faceTargetRotY: 0.30,
  });
  return (
    <Stage
      look={G(morningTailorBoutiqueLaneLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-1.14, 1.56, 3.18],
        to: [0.46, 1.50, 2.92],
        lookFrom: [-0.48, 1.26, -1.36],
        lookTo: [0.16, 1.26, -1.08],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningTailorBoutiqueWarmCoatStreetSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3820}
      />
    </Stage>
  );
};

/** Shot 21 — Autumn Courtyard Garden Bench: Stopping Before the Heart Turns Calloused */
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
        { at: 0, pose: POSES.sitBench },
        { at: 0.48, pose: POSES.sitHoldPhone, snap: 0.12 },
      ],
      u
    ),
    t,
    0.30
  );
  return (
    <Stage
      look={G(autumnCourtyardBenchLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-0.64, 1.38, 2.86],
        to: [-0.26, 1.36, 2.48],
        lookFrom: [0.16, 1.12, -1.08],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SunnyCourtyardGardenBenchReadingWholeHeartSet time={t} />
      <OrganicStickman3D
        pos={[0.18, 0.10, -0.92]}
        rotY={0.18}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3821}
      />
      <Box size={[0.22, 0.025, 0.16]} pos={[0.20, 0.84, -0.60]} rot={[-0.36, 0.18, 0]} color="#8C5A44" />
    </Stage>
  );
};

/** Shot 22 — Open Stone Garden Gateway: Leaving the Dry Thorn Branch Behind Without Shrinking Dignity */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.66, 0, -2.05], [0.28, 0, -0.82], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.idle,
    faceTargetRotY: -0.26,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(openStoneGatePathwayLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.56, 1.24, 2.68],
        to: [-0.28, 1.28, 2.38],
        lookFrom: [0.06, 1.06, -1.36],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <OpenGateStonePathwayLeavingThornBehindSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3822}
      />
    </Stage>
  );
};

/** Shot 23 — Hillside Promenade Overlooking Sunlit Harbor: Forgiving Without Resentment, Walking On With Dignity */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.34, 0, -0.86], [-0.52, 0, -0.98], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.44,
  });
  return (
    <Stage
      look={G(hillsideHarborPromenadeLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.18, 1.62, 2.48],
        to: [-0.78, 1.68, 2.26],
        lookFrom: [0.38, 1.14, -3.25],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HillsidePromenadeOverlookingSunlitTownHarborSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3823}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale Over Sunlit Bookstore Square: A Whole Heart Belonging to Oneself */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.56, 0, -1.65], [0.34, 0, -0.46], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.50, face: FACES.peaceful, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(236,226,208,0.58)">
      <Stage
        look={G(sunlitBookstoreSquareCraneLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          from: [0.12, 1.68, 3.32],
          to: [0.64, 3.66, 6.22],
          lookFrom: [-0.10, 1.30, -1.28],
          lookTo: [0.14, 1.62, -2.32],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackSunlitBookstoreSquareFinaleSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={3824}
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
  0.60, 0.58, 0.70, 0.60, 0.62, 0.58,
  0.58, 0.58, 0.70, 0.58, 0.62, 0.70,
  0.60, 0.62, 0.58, 0.62, 0.60, 0.62,
  0.60, 0.62, 0.58, 0.62, 0.62, 0.64,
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

export const Episode38: React.FC<Episode38Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans38(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep38/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence38: React.FC<Episode38Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans38(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.60))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
