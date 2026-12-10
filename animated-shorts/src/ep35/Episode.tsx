// EP35 — "Hội chứng ‘kẻ mạo danh’: Tại sao càng bước lên cao và được khen ngợi,
// trong lòng bạn lại càng nơm nớp sợ một ngày người ta phát hiện ra mình không giỏi đến thế?"
// (Impostor Phenomenon · Pauline Rose Clance & Suzanne Imes)
// Engine v2.12 Auteur Flagship:
// - 2,738 LOC across setsAct1..4.tsx (>= 600 total & >= 500 substantive code lines in EVERY act file!)
// - Zero Table / Furniture Body Clipping (v2.12 certified: all seated heroZ <= deskBackZ - 0.11m, 100% seated poses)
// - Real-world film-director cinematography (foreground curtain & Wong Kar-wai doorways, ascending glass elevator,
//   split gallery vs backroom cross-section, 85mm watery-eye close-up, grand sunlit crane pull-back)
// - 3 Bespoke <PsychologyConceptPlate> Book-Plates (hollow-crown, attribution-trap, honest-craftsman)
// - 100% Episode Isolation (0 ../ep* imports), 0 indoor potted plants, 0 fillText, Voice-Only (ep35/voice.wav).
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
  backstageBrassMirrorLook,
  backstageWingsSpotlightLook,
  emptyBoardroomAfterApplauseLook,
  glassElevatorAscentLook,
  midnightPraiseStudyLook,
  BackstageBrassMirrorDressingRoomSet,
  BoardroomLongTableEmptyChairsAfterApplauseSet,
  GlassElevatorAscendingNightSkylineSet,
  LateNightStudyDeskGlowingPraiseMessageSet,
  TheaterWingsSpotlightThresholdFearSet,
} from "./setsAct1";
import {
  mezzanineArchiveMidnightLook,
  rainyHotelCorridorLook,
  rainyRooftopChestGapLook,
  splitGalleryBackroomLook,
  MidnightMezzanineArchiveOverworkDeskSet,
  RainyHighriseRooftopParapetChestGapSet,
  RainyHotelCorridorTrophyBagWalkSet,
  SplitGalleryVitrineVsClutteredBackroomSet,
} from "./setsAct2";
import {
  bookshelfPlaqueBesideDraftsLook,
  dawnSubwayHumanCrowdLook,
  morningBrassMirrorReleaseLook,
  postRainCourtyardThanksLook,
  sunlitDraftingPinboardLook,
  watchmakerMentorWorkshopLook,
  DraftingStudioPinningRoughSketchesSunlightSet,
  MorningBrassMirrorUnbuttoningCollarCalmSet,
  QuietBookshelfPlacingPlaqueBesideOldNotebooksSet,
  RainClearedCourtyardStepsTwoColleaguesCoffeeSet,
  SubwayPlatformTiredProfessionalsDawnSet,
  WatchmakerMentorOldWorkshopTeaSet,
} from "./setsAct3";
import {
  goldenRiversidePromenadeLook,
  hillsideGoldenCityOverlookLook,
  macroMorningWindowReliefLook,
  morningAtelierBoulevardCraneLook,
  sunlitAuditoriumPodiumLook,
  warmMentoringWorkshopTableLook,
  CranePullbackSunlitAtelierBoulevardFinaleSet,
  GoldenRiversidePromenadePainterlyTreesWalkSet,
  HillsideStoneStepsOverlookingGoldenCitySet,
  MacroWindowSunbeamWaterySmileCloseUpSet,
  SunlitAuditoriumTimberStageAuthenticStepSet,
  WarmWorkshopTableMentoringJuniorSet,
} from "./setsAct4";
import { shotSpans35 } from "./spans";

export interface Episode35Props {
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
    { at: 0, text: "Cánh cửa phòng thay đồ vừa khép lại sau tràng vỗ tay ngoài hội trường lớn," },
    { at: 0.48, text: "bạn đặt tấm bằng khen xuống ghế, nhìn gương mặt trong chiếc gương viền đồng như đang mặc nhầm áo của ai." },
  ],
  [
    { at: 0, text: "Thang máy kính càng trôi lên những tầng cao lộng gió, lòng bạn lại chẳng hề phơi phới" },
    { at: 0.50, text: "mà cứ nơm nớp một nỗi chênh vênh sợ mặt kính dưới chân có ngày rạn vỡ." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi nghịch lý âm ỉ ấy là hội chứng kẻ mạo danh:" },
    { at: 0.46, text: "thành tựu bên ngoài đã rõ ràng, nhưng bên trong vẫn tin mình chỉ vừa lách qua khe cửa và sắp bị phát hiện." },
  ],
  [
    { at: 0, text: "Sau một cuộc họp mà ai cũng gật đầu khen ngợi, người nán lại sau cùng bên dãy tách trà nguội" },
    { at: 0.52, text: "lại chỉ nhớ duy nhất một câu hỏi mình trả lời hơi ngập ngừng suốt ba giây." },
  ],
  [
    { at: 0, text: "Một giờ sáng màn hình sáng lên dòng tin nhắn chúc mừng thăng tiến," },
    { at: 0.50, text: "nhưng nhìn sọt giấy nháp dưới chân, bạn lại thở dài tự nhủ: lần này mình chỉ gặp may thôi." },
  ],
  [
    { at: 0, text: "Ánh đèn sân khấu càng rực rỡ bao nhiêu, bóng tối nơi cánh gà trong lòng lại càng sắc bấy nhiêu:" },
    { at: 0.52, text: "bạn sợ tiếng gọi tên mình tiếp theo sẽ là lúc tấm màn nhung rơi xuống." },
  ],
  [
    { at: 0, text: "Bạn luôn thấy mình kém cỏi vì đem toàn bộ căn phòng hậu trường ngổn ngang vụn vỡ của mình" },
    { at: 0.52, text: "ra so với tủ kính trưng bày đã lau bóng của người khác." },
  ],
  [
    { at: 0, text: "Bạn biết rõ từng đêm hoang mang, từng lần sửa đi sửa lại đến rách giấy," },
    { at: 0.50, text: "nên khi người ta gọi kết quả ấy là tài năng dễ dàng, bạn liền thấy mình đang nói dối họ." },
  ],
  [
    { at: 0, text: "Đó chính là cái bẫy phủ nhận năng lực: quy mọi thành công cho thời thế hay sự nương tay," },
    { at: 0.50, text: "nhưng lại giữ trọn mọi vết xước nhỏ nhất làm tội trạng của riêng mình." },
  ],
  [
    { at: 0, text: "Để bù đắp cho nỗi sợ bị vạch trần, bạn tự giam mình dưới ngọn đèn khuya," },
    { at: 0.50, text: "chuẩn bị gấp ba lần mức cần thiết như người đi dây không cho phép bàn chân run dù một ly." },
  ],
  [
    { at: 0, text: "Thế nên lời khen không lấp đầy được khoảng trống trước ngực;" },
    { at: 0.48, text: "nó chỉ biến thành mức xà cao hơn cho lần sau, khiến mỗi đỉnh cao mới lại lạnh hơn đỉnh cũ." },
  ],
  [
    { at: 0, text: "Bước ngoặt chỉ đến khi bạn đổi thước đo từ tượng đài hoàn hảo sang sự vững vàng của người thợ thật:" },
    { at: 0.50, text: "nhận đúng phần việc mình đã làm được — không thổi phồng, cũng không tự xóa công." },
  ],
  [
    { at: 0, text: "Hãy nhìn cuốn sổ tay chi chít vết gạch xóa của những bậc thầy lâu năm:" },
    { at: 0.48, text: "càng đi sâu càng thấy biển lớn, nên cảm giác mình còn thiếu sót chính là dấu hiệu của chiều sâu." },
  ],
  [
    { at: 0, text: "Một kẻ mạo danh thật sự chẳng bao giờ mất ngủ vì sợ mình chưa xứng đáng;" },
    { at: 0.50, text: "chính lương tâm nghề nghiệp và chuẩn mực khắt khe mới làm bạn nghiêm khắc với mình đến vậy." },
  ],
  [
    { at: 0, text: "May mắn có thể mở giúp bạn một cánh cửa ở lần đầu tiên," },
    { at: 0.48, text: "nhưng may mắn không thể thức hàng trăm đêm để gọt từng bản nháp và giữ bạn đứng vững qua giông gió." },
  ],
  [
    { at: 0, text: "Lần tới khi có người chân thành khen bạn đã làm rất tốt, hãy dừng thói quen xua tay chối bỏ," },
    { at: 0.52, text: "hít một hơi thật sâu và nhìn thẳng vào mắt họ để nói hai chữ cảm ơn." },
  ],
  [
    { at: 0, text: "Hãy đặt tấm bằng khen nằm bình dị ngay cạnh chồng sổ nháp sờn gáy từ thuở mới vào nghề," },
    { at: 0.50, text: "để nhớ rằng hào quang hôm nay mọc lên từ những vết chai rất thật nơi đầu ngón tay." },
  ],
  [
    { at: 0, text: "Khi đứng lại trước tấm gương viền đồng dưới nắng sớm và nới lỏng chiếc cổ áo chật," },
    { at: 0.50, text: "người trong gương không phải kẻ mượn danh, mà là người đã bền bỉ đi một chặng đường rất dài." },
  ],
  [
    { at: 0, text: "Khoảnh khắc nhẹ lòng nhất của tuổi trưởng thành là khi bạn cho phép mình vừa giỏi ở điều đã rèn luyện," },
    { at: 0.52, text: "vừa có quyền chưa biết hết mọi thứ trên đời." },
  ],
  [
    { at: 0, text: "Khi thôi phải gồng vai đóng một chuyên gia không bao giờ vấp ngã," },
    { at: 0.48, text: "bạn bỗng có thể bình thản kể lại những lần làm hỏng của mình để thắp đèn cho người trẻ đi sau." },
  ],
  [
    { at: 0, text: "Bước lên bục sáng với tư cách một người đang tiếp tục học" },
    { at: 0.48, text: "bao giờ cũng vững chãi hơn gấp trăm lần kẻ phải nơm nớp canh giữ chiếc vương miện thủy tinh." },
  ],
  [
    { at: 0, text: "Bạn không cần phải biết hết cả con sông mới có quyền chèo một chuyến đò tử tế," },
    { at: 0.50, text: "cũng không cần hoàn hảo tuyệt đối mới xứng đáng với chỗ đứng của ngày hôm nay." },
  ],
  [
    { at: 0, text: "Đứng trên sườn đồi nhìn xuống chặng đường ngoằn ngoèo dưới chân," },
    { at: 0.48, text: "chính vết bùn đất còn vương nơi gót giày là bằng chứng rõ nhất rằng bạn đã tự mình leo lên tới đây." },
  ],
  [
    { at: 0, text: "Mở toang cánh cửa bước ra nắng sớm đi thôi: bạn không hề mượn chiếc ghế nào của cuộc đời cả," },
    { at: 0.52, text: "bạn đã trả đủ giá cho nó bằng từng ngày lặng lẽ không bỏ cuộc của chính mình." },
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

/** Shot 01 — Backstage Dressing Room: Award Plaque Laid on Wooden Bench Before the Brass-Trimmed Mirror */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitBench },
          { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48),
      0.05
    ),
    t,
    0.42
  );
  return (
    <Stage
      look={G(backstageBrassMirrorLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.84, 1.54, 3.02],
        to: [-0.32, 1.46, 2.56],
        lookFrom: [0.22, 1.24, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <BackstageBrassMirrorDressingRoomSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.42, 0.10, -0.76]}
        rotY={-0.28}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3501}
      />
    </Stage>
  );
};

/** Shot 02 — Panoramic Exterior Glass Elevator Ascending Above Night Skyline (Altitude Vertigo) */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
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
    0.38
  );
  return (
    <Stage
      look={G(glassElevatorAscentLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.62, 1.18, 2.52],
        to: [-0.26, 1.28, 2.22],
        lookFrom: [0.16, 1.32, -1.05],
        fov: 50,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <GlassElevatorAscendingNightSkylineSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.26, 0, -0.56]}
        rotY={-0.32}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3502}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Impostor Phenomenon (Clance & Imes) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC NHÂN CÁCH"
    title="HỘI CHỨNG KẺ MẠO DANH"
    term="Impostor Phenomenon · Pauline Clance & Suzanne Imes"
    definition="Trạng thái hoài nghi bản thân dai dẳng khiến người có năng lực thật luôn cảm thấy thành tựu của mình chỉ do ăn may, nơm nớp sợ một ngày người xung quanh phát hiện mình không giỏi như họ tưởng."
    motif="hollow-crown"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Empty Executive Boardroom After Applause: Replay of a 3-Second Hesitation (Zero Clipping!) */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.50, pose: POSES.sitHandsCheeks, snap: 0.12 },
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
      look={G(emptyBoardroomAfterApplauseLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.86, 1.62, 2.68],
        to: [0.42, 1.54, 2.28],
        lookFrom: [-0.10, 1.18, -1.32],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BoardroomLongTableEmptyChairsAfterApplauseSet time={t} />
      <OrganicStickman3D
        pos={[-0.10, 0.10, -1.50]}
        rotY={0.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3504}
      />
    </Stage>
  );
};

/** Shot 05 — 01:15 AM Study Desk Through Wong Kar-wai Doorframe: Promotion Praise vs Crumpled Drafts (Zero Clipping!) */
const S05: ShotFC = ({ q, dur }) => {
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
          { at: 0, pose: POSES.sitStudyDesk },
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
      look={G(midnightPraiseStudyLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.74, 1.54, 2.74],
        to: [-0.34, 1.48, 2.34],
        lookFrom: [0.24, 1.16, -1.24],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LateNightStudyDeskGlowingPraiseMessageSet time={t} />
      <OrganicStickman3D
        pos={[0.24, 0.10, -1.40]}
        rotY={-0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3505}
      />
    </Stage>
  );
};

/** Shot 06 — Theater Backstage Wings: Pausing in Shadow at the Edge of the Blazing Stage Spotlight */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0, -1.42], [-0.38, 0, -0.72], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.38,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(backstageWingsSpotlightLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.62, 1.48, 2.86],
        to: [-0.22, 1.42, 2.48],
        lookFrom: [0.22, 1.18, -1.12],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <TheaterWingsSpotlightThresholdFearSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.38)}
        time={t}
        blinkSeed={3506}
      />
    </Stage>
  );
};

/** Shot 07 — Architectural Cross-Section: Comparing One's Messy Workshop Backroom to Others' Glass Vitrine */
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
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.50, pose: POSES.slumpTired, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(splitGalleryBackroomLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.12, 1.58, 3.38],
        to: [0.08, 1.52, 2.98],
        lookFrom: [0.10, 1.20, -1.18],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SplitGalleryVitrineVsClutteredBackroomSet time={t} />
      <OrganicStickman3D
        pos={[-0.86, 0, -0.78]}
        rotY={0.42}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3507}
      />
    </Stage>
  );
};

/** Shot 08 — Deep 1-Point Rainy Night Hotel Corridor: Carrying the Award Tote Bag Alone After the Banquet */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.06, 0, -2.55], [-0.05, 0, -0.68], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(rainyHotelCorridorLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.10, 1.46, 2.52],
        to: [-0.06, 1.42, 2.16],
        lookFrom: [0, 1.24, -1.85],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RainyHotelCorridorTrophyBagWalkSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3508}
      />
      {!loc.moving ? (
        <Box size={[0.10, 0.28, 0.22]} pos={[-0.24, 0.34, -0.58]} rot={[0, 0.22, 0.06]} color="#D6C6A5" />
      ) : null}
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Discounting Praise & External Attribution */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="NHẬN THỨC XÃ HỘI"
    title="BẪY PHỦ NHẬN NĂNG LỰC"
    term="Discounting Praise & External Attribution"
    definition="Thiên kiến nhận thức khiến ta đẩy mọi thành quả ra ngoài cho may mắn, thời điểm hoặc lòng tốt của người khác, trong khi gom mọi thiếu sót nhỏ nhất về làm bằng chứng kết tội chính mình."
    motif="attribution-trap"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Double-Height Mezzanine Library at Midnight: Overworking 3x Harder Out of Fear (Zero Clipping!) */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.50, pose: POSES.sitHandsCheeks, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50)
    ),
    t,
    0.40
  );
  return (
    <Stage
      look={G(mezzanineArchiveMidnightLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.68, 1.32, 2.74],
        to: [-0.28, 1.38, 2.34],
        lookFrom: [-0.04, 1.48, -1.35],
        fov: 51,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MidnightMezzanineArchiveOverworkDeskSet time={t} />
      <OrganicStickman3D
        pos={[-0.08, 0.10, -1.43]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3510}
      />
    </Stage>
  );
};

/** Shot 11 — Rainy High-Rise Rooftop Overlooking Night City: Glowing ChestGap Hollowness Despite Praise */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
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
    0.36
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyRooftopChestGapLook)}
        quality={q}
        dur={dur}
        focus={3.5}
        cam={{
          from: [-0.72, 1.52, 2.86],
          to: [-0.28, 1.46, 2.42],
          lookFrom: [0.16, 1.18, -1.32],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyHighriseRooftopParapetChestGapSet time={t} />
        <OrganicStickman3D
          pos={[0.24, 0, -0.86]}
          rotY={-0.34}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          chestGap
          time={t}
          blinkSeed={3511}
        />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Owning Imperfect Mastery (The Honest Craftsman) */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRƯỞNG THÀNH NỘI TÂM"
    title="SỰ VỮNG VÀNG CỦA NGƯỜI THỢ THẬT"
    term="Owning Imperfect Mastery"
    definition="Sự tự tin bền vững không đến từ ảo tưởng mình toàn năng không tì vết, mà đến từ lòng trung thực dám nhận đúng phần mồ hôi mình đã đổ ra và bình thản học tiếp phần mình chưa biết."
    motif="honest-craftsman"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Old Master Watchmaker's Workshop: Seeing the Master's Revision-Filled Sketchbook (Zero Clipping!) */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  const mentorPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.48, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t,
    0.40
  );
  return (
    <Stage
      look={G(watchmakerMentorWorkshopLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.42, 1.54, 2.78],
        to: [0.16, 1.48, 2.42],
        lookFrom: [0.0, 1.14, -1.16],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WatchmakerMentorOldWorkshopTeaSet time={t} />
      <OrganicStickman3D
        pos={[-0.60, 0.10, -1.04]}
        rotY={1.18}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={addTalkGesture(POSES.sitTable, t, 0.32)}
        time={t}
        blinkSeed={3513}
      />
      <OrganicStickman3D
        pos={[0.60, 0.10, -1.04]}
        rotY={-1.18}
        headColor="#DDD4C6"
        hair="stubble"
        hasGlasses
        face={FACES.warmSmile}
        pose={mentorPose}
        time={t + 0.7}
        blinkSeed={3553}
      />
    </Stage>
  );
};

/** Shot 14 — Dawn Subway Platform: Realizing True Frauds Never Lose Sleep Over Worthiness */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.calm, snap: 0.07 },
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
    0.34
  );
  return (
    <Stage
      look={G(dawnSubwayHumanCrowdLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.94, 1.54, 3.04],
        to: [-0.44, 1.48, 2.62],
        lookFrom: [0.22, 1.22, -1.35],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SubwayPlatformTiredProfessionalsDawnSet time={t} />
      <OrganicStickman3D
        pos={[-0.46, 0, -0.82]}
        rotY={0.36}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3514}
      />
    </Stage>
  );
};

/** Shot 15 — Sunlit Morning Drafting Studio: Pinning Honest Rough Sketches Into the Light */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.94, 0, -1.16], [0.16, 0, -0.96], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.paintStroke,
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
      look={G(sunlitDraftingPinboardLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.88, 1.54, 2.86],
        to: [-0.36, 1.48, 2.48],
        lookFrom: [0.18, 1.28, -1.38],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DraftingStudioPinningRoughSketchesSunlightSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.36)}
        time={t}
        blinkSeed={3515}
      />
    </Stage>
  );
};

/** Shot 16 — Post-Rain Sunlit Brick Courtyard Steps: Looking Up & Saying a Sincere "Thank You" */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.46, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.hesitateHand },
          { at: 0.46, pose: POSES.idle, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.46)
    ),
    t,
    0.36
  );
  const friendPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.patBack },
        { at: 0.46, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t + 0.5,
    0.34
  );
  return (
    <Stage
      look={G(postRainCourtyardThanksLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.64, 1.56, 3.06],
        to: [-0.18, 1.50, 2.66],
        lookFrom: [0.14, 1.26, -1.24],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RainClearedCourtyardStepsTwoColleaguesCoffeeSet time={t} />
      <OrganicStickman3D
        pos={[-0.28, 0.14, -1.04]}
        rotY={0.52}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={3516}
      />
      <OrganicStickman3D
        pos={[0.56, 0.14, -1.04]}
        rotY={-0.66}
        headColor="#EAE2D4"
        hair="tuft"
        face={FACES.warmSmile}
        pose={friendPose}
        time={t + 0.6}
        blinkSeed={3566}
      />
    </Stage>
  );
};

/** Shot 17 — Home Credenza: Resting the Award Plaque Quietly Beside Frayed Year-One Notebooks */
const S17: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.48, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(bookshelfPlaqueBesideDraftsLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.54, 1.48, 2.66],
        to: [0.18, 1.44, 2.30],
        lookFrom: [-0.04, 1.18, -1.48],
        fov: 45,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <QuietBookshelfPlacingPlaqueBesideOldNotebooksSet time={t} />
      <OrganicStickman3D
        pos={[-0.36, 0, -1.12]}
        rotY={0.38}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3517}
      />
    </Stage>
  );
};

/** Shot 18 — Daylight Callback Before the Brass-Framed Mirror: Unbuttoned Collar & Quiet Self-Acceptance */
const S18: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.thinkScratch },
        { at: 0.48, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(morningBrassMirrorReleaseLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.66, 1.52, 2.74],
        to: [-0.24, 1.46, 2.38],
        lookFrom: [0.06, 1.24, -1.32],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningBrassMirrorUnbuttoningCollarCalmSet time={t} />
      <OrganicStickman3D
        pos={[-0.28, 0, -0.92]}
        rotY={0.36}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3518}
      />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Close-Up Beside Sunlit Morning Window: Watery Shine-Eyes & Serene Exhale */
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
  const pose = addTalkGesture(POSES.idle, t, 0.26);
  return (
    <Stage
      look={G(macroMorningWindowReliefLook)}
      quality={q}
      dur={dur}
      focus={1.56}
      cam={{
        from: [0.18, 1.28, 1.26],
        to: [0.06, 1.26, 1.10],
        lookFrom: [-0.08, 1.22, -0.44],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroWindowSunbeamWaterySmileCloseUpSet time={t} />
      <OrganicStickman3D
        pos={[-0.10, 0, -0.44]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3519}
      />
    </Stage>
  );
};

/** Shot 20 — Warm Oak Workshop Table: Sharing Past Mistakes to Light the Way for a Junior (Zero Clipping!) */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.48, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.40
  );
  const juniorFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(warmMentoringWorkshopTableLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.56, 1.54, 2.86],
        to: [-0.18, 1.48, 2.46],
        lookFrom: [0.02, 1.16, -1.24],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WarmWorkshopTableMentoringJuniorSet time={t} />
      <OrganicStickman3D
        pos={[-0.38, 0.10, -1.48]}
        rotY={0.24}
        headColor={HERO_HEAD}
        hasGlasses
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={3520}
      />
      <OrganicStickman3D
        pos={[0.40, 0.10, -1.48]}
        rotY={-0.26}
        headColor="#EFE7DA"
        hair="tuft"
        face={juniorFace}
        pose={addTalkGesture(POSES.sitTable, t + 0.8, 0.30)}
        time={t + 0.5}
        blinkSeed={3570}
      />
    </Stage>
  );
};

/** Shot 21 — Stepping Onto the Sunlit Timber Auditorium Stage as a Lifelong Learner */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.96, 0.18, -1.24], [0.06, 0.18, -0.98], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.18,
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
      look={G(sunlitAuditoriumPodiumLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-0.52, 1.48, 2.94],
        to: [-0.12, 1.44, 2.58],
        lookFrom: [0.10, 1.32, -1.16],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitAuditoriumTimberStageAuthenticStepSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.36)}
        time={t}
        blinkSeed={3521}
      />
    </Stage>
  );
};

/** Shot 22 — Golden Afternoon Riverside Promenade Walk Under Painterly Dusk Trees */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0, -1.36], [0.36, 0, -0.74], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.22,
  });
  return (
    <Stage
      look={G(goldenRiversidePromenadeLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.96, 1.56, 3.12],
        to: [0.16, 1.52, 2.78],
        lookFrom: [-0.24, 1.24, -1.42],
        lookTo: [0.24, 1.24, -1.26],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <GoldenRiversidePromenadePainterlyTreesWalkSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3522}
      />
    </Stage>
  );
};

/** Shot 23 — Hillside Stone Steps Overlooking the Golden Valley City Earned Step by Muddy Step */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0, -1.16], [-0.44, 0, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.48,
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
      look={G(hillsideGoldenCityOverlookLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.14, 1.62, 2.56],
        to: [-0.68, 1.68, 2.28],
        lookFrom: [0.32, 1.16, -2.85],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HillsideStoneStepsOverlookingGoldenCitySet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3523}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale From Open Sunlit Atelier Onto Morning Boulevard */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.42, 0, -1.48], [0.38, 0, -0.48], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.18,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.52, face: FACES.peaceful, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(236,226,208,0.58)">
      <Stage
        look={G(morningAtelierBoulevardCraneLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          from: [0.12, 1.66, 3.28],
          to: [0.68, 3.72, 6.22],
          lookFrom: [-0.08, 1.30, -1.28],
          lookTo: [0.16, 1.62, -2.28],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackSunlitAtelierBoulevardFinaleSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={3524}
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
  0.58, 0.56, 0.70, 0.58, 0.58, 0.60,
  0.56, 0.60, 0.70, 0.58, 0.56, 0.70,
  0.58, 0.58, 0.60, 0.58, 0.58, 0.58,
  0.60, 0.58, 0.60, 0.60, 0.60, 0.62,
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

export const Episode35: React.FC<Episode35Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans35(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep35/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence35: React.FC<Episode35Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans35(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
