// EP30 — "Hội chứng ‘tiếc công’: Tại sao ta biết rõ một mối quan hệ hay một con đường đã cạn kiệt,
// nhưng vẫn cố ở lại chỉ vì tiếc những năm tháng đã bỏ ra?" (Sunk Cost Fallacy in Human Bonds)
// Engine v2.11 Auteur Flagship:
// - >= 600 substantive lines per setsAct1..4.tsx (2,648 total lines of lived-in 3D architecture & props!)
// - Real-world film-director camera blocking (Wong Kar-wai doorframe, bokeh parallax dolly, rack-focus key dish,
//   low-angle entryway, hillside coastal viaduct vista, sweeping morning crane pull-back)
// - 3 Bespoke <PsychologyConceptPlate> Book-Plates (sunk-ledger, escalation-anchor, open-departure)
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
  coldDinnerKitchenDoorLook,
  halfEmptyCinemaLook,
  midnightCubicleStacksLook,
  rainyEntrywaySingleShoesLook,
  terminalMidnightStationLook,
  CinemaBadMovieHalfEmptyHallSet,
  CrampedOfficeMidnightDeskStacksSet,
  EntrywayMismatchShoesRainUmbrellaSet,
  SmallKitchenColdTwoBowlsDoorframeSet,
  TerminalLastTrainDarkBoardSet,
} from "./setsAct1";
import {
  dryCourtyardWellLook,
  memoryBoxCorridorLook,
  rainyAutoGarageLook,
  rainyNoodleStallLook,
  AutoRepairGarageBrokenOldCarRainSet,
  CorridorOfHeavyMemoryBoxesWallSet,
  DryBrickWellPouringBucketsCourtyardSet,
  RainyNoodleShopBuyingTwoPortionsHabitSet,
} from "./setsAct2";
import {
  breezyRiverFerryLook,
  foregroundKeyBowlDoorLook,
  lateNightLaundromatLook,
  mistyBalconyDeadBranchLook,
  subwayTransferChoiceLook,
  sunlitPackingBreezeLook,
  ApartmentPackingTapeOpenWindowBreezeSet,
  BalconyDeadBonsaiClayPotMorningMistSet,
  FerryDeckCrossingWideRiverWindSet,
  KeyBowlWoodenTableClosingDoorQuietlySet,
  LaundromatLateNightSpinningDrumsSet,
  SubwayTransferConcourseChoosingOppositePlatformSet,
} from "./setsAct3";
import {
  benchTicketFootbridgeLook,
  bookshopCafeWindowLook,
  hilltopCoastalViaductLook,
  macroTrainSunriseLook,
  morningStationBoulevardCraneLook,
  sunlitBakeryAlleyLook,
  CranePullbackOpenMorningStationBoulevardFinaleSet,
  HilltopOverlookCoastalRailwaySunriseSet,
  MacroPeacefulExhaleMorningTrainWindowSet,
  MorningBookshopCafeCornerNewNotebookSet,
  SunlitAlleyBicycleRepairAndBakeryLifeSet,
  WoodenFootbridgeLeavingOldTicketOnBenchSet,
} from "./setsAct4";
import { shotSpans30 } from "./spans";

export interface Episode30Props {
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
    { at: 0, text: "Nhà ga cuối bến đã tắt bảng điện từ nửa đêm, chuyến tàu cuối cũng rời đường ray từ lâu" },
    { at: 0.50, text: "nhưng trên băng ghế lạnh, vẫn có người ngồi im ôm chặt tấm vé cũ đã sờn góc." },
  ],
  [
    { at: 0, text: "Giống lúc bạn lỡ mua vé một bộ phim dở tệ: mới ba mươi phút đã thấy nhạt nhẽo" },
    { at: 0.50, text: "nhưng vẫn cố ngồi chịu đựng hết hai tiếng chỉ vì tiếc số tiền vé đã trả." },
  ],
  [
    { at: 0, text: "Kinh tế học hành vi gọi cái bẫy vô hình ấy là ngụy biện chi phí chìm:" },
    { at: 0.46, text: "đổ thêm hiện tại vào một lựa chọn đã hỏng, chỉ vì không đành lòng mất đi quá khứ." },
  ],
  [
    { at: 0, text: "Trong tình cảm cũng vậy: có những bữa cơm tối nấu cho hai người đã nguội lạnh đến lần thứ trăm" },
    { at: 0.52, text: "người ngồi lại biết rõ hơi ấm đã cạn, nhưng vẫn chẳng dám dọn chiếc bát thừa đi." },
  ],
  [
    { at: 0, text: "Hay một công việc đã vắt kiệt hứng khởi suốt năm năm ròng, bước vào thang máy nặng như đeo chì" },
    { at: 0.52, text: "nhưng nghĩ đến ngần ấy năm thanh xuân đã bỏ vào, ta lại cắn răng ngồi xuống." },
  ],
  [
    { at: 0, text: "Câu nói làm người lớn tự trói chân mình chặt nhất chưa bao giờ là “tôi còn hạnh phúc”" },
    { at: 0.50, text: "mà luôn là: “Bỏ đi lúc này thì phí mất ngần ấy năm qua thì sao?”" },
  ],
  [
    { at: 0, text: "Ta cứ múc từng gầu sức lực cuối cùng đổ xuống một cái giếng đã cạn trơ đáy đá" },
    { at: 0.50, text: "với hy vọng tuyệt vọng rằng giọt nước tiếp theo sẽ làm mạch ngầm năm xưa chảy lại." },
  ],
  [
    { at: 0, text: "Như chiếc xe cũ hỏng máy giữa đường: sửa mười lần tốn gấp đôi giá xe mới" },
    { at: 0.52, text: "nhưng chính đống hóa đơn sửa chữa cũ lại làm bạn không dám buông tay." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi đó là cam kết leo thang: khi rời đi đồng nghĩa với thừa nhận mình chọn sai" },
    { at: 0.50, text: "cái tôi thà chịu đau thêm còn hơn chịu nhận mình đã thua." },
  ],
  [
    { at: 0, text: "Thứ giữ bạn lại không phải tình yêu hay đam mê của ngày hôm nay" },
    { at: 0.48, text: "mà là bóng ma của ngày đầu tiên rực rỡ và lời hứa năm nào chưa kịp cũ." },
  ],
  [
    { at: 0, text: "Thói quen đáng sợ ở chỗ nó làm nỗi cô đơn trông rất giống sự gắn bó:" },
    { at: 0.48, text: "bạn sợ bước ra khỏi quán quen phải tự học lại cách gọi đúng một phần cho riêng mình." },
  ],
  [
    { at: 0, text: "Năm năm đã qua dù ở lại hay rời đi cũng không bao giờ lấy lại được;" },
    { at: 0.48, text: "thứ duy nhất bạn đang thực sự đem ra đánh cược lúc này — là năm năm tiếp theo của đời mình." },
  ],
  [
    { at: 0, text: "Quy tắc giản dị của những chuyến tàu: nếu lỡ bước lên nhầm tuyến, hãy xuống ngay ở ga gần nhất" },
    { at: 0.52, text: "bởi tàu càng chạy xa, giá vé quay về càng đắt." },
  ],
  [
    { at: 0, text: "Chấp nhận một cái cây đã khô hết rễ không phải là sự nhẫn tâm" },
    { at: 0.48, text: "mà là lòng trung thực can đảm để thôi tự lừa mình bằng những gầu nước vô nghĩa mỗi sáng." },
  ],
  [
    { at: 0, text: "Buông tay không phải là phủ nhận những tháng năm từng chân thành:" },
    { at: 0.48, text: "quá khứ ấy không hề lãng phí — nó đã dạy trọn bài học cần dạy để đưa bạn tới hôm nay." },
  ],
  [
    { at: 0, text: "Đừng bắt phần đời còn lại phải nộp phạt cho một quyết định của tuổi đôi mươi" },
    { at: 0.50, text: "khi bạn chưa đủ trải nghiệm để nhìn thấu lòng người và chính mình." },
  ],
  [
    { at: 0, text: "Người trưởng thành rời đi rất khẽ: không đập vỡ thứ gì, không đổ lỗi cho ai" },
    { at: 0.50, text: "chỉ nhẹ nhàng đặt chiếc chìa khóa cũ lại trên bàn rồi khép cửa bằng hai bàn tay sạch sẽ." },
  ],
  [
    { at: 0, text: "Khoảnh khắc chiếc phà tách khỏi bến cũ, bạn nhận ra nỗi sợ mất trắng chỉ là sương mù" },
    { at: 0.52, text: "còn mặt sông phía trước rộng và dễ thở hơn bạn tưởng rất nhiều." },
  ],
  [
    { at: 0, text: "Lần đầu tiên sau rất nhiều năm, bạn thức dậy mà không còn phải tự thuyết phục mình" },
    { at: 0.52, text: "cố thêm một ngày nữa ở nơi lòng mình đã cạn." },
  ],
  [
    { at: 0, text: "Một trang giấy trắng ở tuổi trưởng thành không hề đáng sợ như thời non trẻ" },
    { at: 0.50, text: "vì lần này tay bạn cầm bút bằng tất cả sự tỉnh táo đã đi qua giông gió." },
  ],
  [
    { at: 0, text: "Có những cánh cửa chỉ chịu mở ra" },
    { at: 0.45, text: "sau khi bạn đủ dũng cảm buông tay nắm của cánh cửa đã khóa chặt trước mặt mình." },
  ],
  [
    { at: 0, text: "Thứ bạn bỏ lại phía sau chỉ là một tấm vé đã hết hạn;" },
    { at: 0.48, text: "thứ bạn vừa cứu lấy là hàng nghìn buổi sớm mai còn nguyên vẹn phía trước." },
  ],
  [
    { at: 0, text: "Đừng tiếc một chặng đường chỉ vì bạn đã đi nó quá lâu —" },
    { at: 0.48, text: "hãy mừng vì ngay giây phút dừng lại, bạn đã không còn đi lạc thêm một bước nào nữa." },
  ],
  [
    { at: 0, text: "Can đảm lớn nhất đôi khi không nằm ở chữ kiên trì — mà ở khoảnh khắc mỉm cười đứng dậy," },
    { at: 0.52, text: "cảm ơn những năm tháng cũ, và cho phép mình bắt đầu lại từ đầu." },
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

/** Shot 01 — Midnight Terminal Station: Hero Sitting Alone Under Dead Departure Board Clutching Worn Ticket */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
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
      beatPop(u, 0.52),
      0.06
    ),
    t,
    0.45
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(terminalMidnightStationLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.82, 1.52, 3.32],
          to: [-0.22, 1.42, 2.72],
          lookFrom: [0.32, 1.24, -0.68],
          fov: 46,
          ease: "inout",
          sway: 0.10,
        }}
      >
        <TerminalLastTrainDarkBoardSet time={t} u={u} />
        <OrganicStickman3D
          pos={[0.45, 0.10, -0.50]}
          rotY={-0.18}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3001}
        />
        {/* Frayed ochre paper train ticket held in hands */}
        <Box size={[0.16, 0.008, 0.085]} pos={[0.43, 0.84, -0.18]} rot={[0.35, -0.18, 0.05]} color="#D8BE8C" />
      </Stage>
      <RainOverlay count={26} opacity={0.12} />
    </AbsoluteFill>
  );
};

/** Shot 02 — Half-Empty Cinema: Enduring a Terrible Film Just Because the Ticket Was Paid For */
const S02: ShotFC = ({ q, dur }) => {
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
          { at: 0, pose: POSES.sitBench },
          { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.4
  );
  return (
    <Stage
      look={G(halfEmptyCinemaLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [1.38, 1.58, 2.55],
        to: [0.88, 1.46, 2.12],
        lookFrom: [0.02, 1.15, -0.95],
        fov: 46,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <CinemaBadMovieHalfEmptyHallSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.03, 0.10, -0.60]}
        rotY={0.18}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3002}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Sunk Cost Fallacy */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="KINH TẾ HỌC HÀNH VI"
    title="NGỤY BIỆN CHI PHÍ CHÌM"
    term="Sunk Cost Fallacy · Richard Thaler & Hal Arkes"
    definition="Xu hướng tiếp tục đổ thêm thời gian, công sức và hiện tại vào một lựa chọn đã cạn kiệt, chỉ vì không đành lòng chấp nhận phần quá khứ đã đầu tư là không thể thu hồi."
    motif="sunk-ledger"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Wong Kar-wai Kitchen Doorframe: Two Cold Untouched Rice Bowls & Empty Chair */
const S04: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(coldDinnerKitchenDoorLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.62, 1.48, 2.82],
        to: [-0.36, 1.44, 2.42],
        lookFrom: [0.48, 1.16, -0.82],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SmallKitchenColdTwoBowlsDoorframeSet time={t} u={u} />
      <OrganicStickman3D
        pos={[1.29, 0.10, -0.68]}
        rotY={-0.95}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3004}
      />
    </Stage>
  );
};

/** Shot 05 — Midnight Office Cubicle: Five Years of Binder Stacks Draining Youth */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.gloom, snap: 0.06 },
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
    0.42
  );
  return (
    <Stage
      look={G(midnightCubicleStacksLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.88, 1.62, 2.55],
        to: [-0.38, 1.54, 2.15],
        lookFrom: [0.22, 1.20, -0.95],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CrampedOfficeMidnightDeskStacksSet time={t} />
      <OrganicStickman3D
        pos={[0.25, 0.10, -1.02]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3005}
      />
    </Stage>
  );
};

/** Shot 06 — Low-Angle Rainy Entryway: One Worn Pair of Shoes Beside a Dusty Empty Space */
const S06: ShotFC = ({ q, dur }) => {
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
    0.35
  );
  return (
    <Stage
      look={G(rainyEntrywaySingleShoesLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.32, 1.16, 2.28],
        to: [-0.12, 1.12, 1.94],
        lookFrom: [-0.08, 0.74, -1.22],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <EntrywayMismatchShoesRainUmbrellaSet time={t} />
      <OrganicStickman3D
        pos={[0.58, 0.14, -1.62]}
        rotY={-0.38}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3006}
      />
    </Stage>
  );
};

/** Shot 07 — Old Collective Courtyard: Pouring One Last Bucket Down a Bone-Dry Stone Well */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.48, 0, -0.52], [-0.60, 0, -0.66], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.paintStroke,
    faceTargetRotY: 0.68,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(dryCourtyardWellLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-1.12, 2.18, 3.12],
        to: [-0.68, 1.98, 2.65],
        lookFrom: [0.08, 1.06, -0.88],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <DryBrickWellPouringBucketsCourtyardSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.4)}
        time={t}
        blinkSeed={3007}
      />
      {/* Tin bucket held near well rim after hero stops */}
      {!loc.moving ? (
        <Cyl r={0.13} h={0.28} pos={[-0.18, 0.96, -0.58]} rot={[0.58, 0.2, -0.45]} color="#6E7884" />
      ) : null}
    </Stage>
  );
};

/** Shot 08 — Rainy Auto Garage: Holding Another Repair Bill Beside a Smoking Old Sedan */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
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
    0.42
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyAutoGarageLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          from: [0.64, 1.52, 3.04],
          to: [0.28, 1.46, 2.60],
          lookFrom: [-0.24, 1.15, -0.92],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <AutoRepairGarageBrokenOldCarRainSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-1.08, 0, -0.62]}
          rotY={0.46}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3008}
        />
        {/* Paper repair invoice sheet in right hand */}
        <Box size={[0.16, 0.22, 0.008]} pos={[-0.86, 0.88, -0.34]} rot={[-0.25, 0.42, -0.12]} color="#E2DAC8" />
      </Stage>
      <RainOverlay count={28} opacity={0.13} />
    </AbsoluteFill>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Escalation of Commitment */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC QUYẾT ĐỊNH"
    title="CAM KẾT LEO THANG"
    term="Escalation of Commitment · Barry Staw"
    definition="Cơ chế tự vệ khiến cái tôi thà tiếp tục chịu đựng một lựa chọn sai lầm còn hơn bước ra ngoài và phải thừa nhận trước chính mình rằng những năm qua ta đã đặt cược nhầm chỗ."
    motif="escalation-anchor"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Claustrophobic Corridor Choked with Towering Memory Boxes Blocking the Window */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.0, 0, -2.28], [0.04, 0, -0.68], u, {
    walkStart: 0.0,
    walkEnd: 0.72,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: -0.26,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.52, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(memoryBoxCorridorLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [0.08, 1.46, 2.55],
        to: [-0.06, 1.42, 2.15],
        lookFrom: [0, 1.28, -1.55],
        fov: 52,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CorridorOfHeavyMemoryBoxesWallSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.35)}
        time={t}
        blinkSeed={3010}
      />
    </Stage>
  );
};

/** Shot 11 — Rainy Sidewalk Noodle Stall: Habitually Ordering Two Portions Then Pausing */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.44, face: FACES.sad, snap: 0.06 },
    ],
    u
  );
  const pose = addTalkGesture(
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
    0.42
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyNoodleStallLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [0.84, 1.52, 2.94],
          to: [0.38, 1.46, 2.46],
          lookFrom: [-0.45, 1.22, -1.15],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyNoodleShopBuyingTwoPortionsHabitSet time={t} />
        <OrganicStickman3D
          pos={[-0.18, 0.13, -0.46]}
          rotY={-0.38}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          time={t}
          blinkSeed={3011}
        />
      </Stage>
      <RainOverlay count={30} opacity={0.14} />
    </AbsoluteFill>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Prospective Agency & Emotional Unbinding */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT LÝ TỰ DO NỘI TÂM"
    title="QUYỀN ĐƯỢC RẼ NGANG"
    term="Prospective Agency & Emotional Unbinding"
    definition="Tỉnh thức bắt đầu khi ta phân biệt rõ phần thời gian đã chìm không thể lấy lại với những năm tháng nguyên vẹn phía trước — và thu hồi quyền bước xuống ở ga gần nhất."
    motif="open-departure"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — 1:15 AM Laundromat: Watching Spinning Drums & Realizing the Wrong-Train Rule */
const S13: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.sitBench },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(lateNightLaundromatLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-1.22, 1.26, 2.64],
        to: [-0.74, 1.30, 2.26],
        lookFrom: [0.12, 1.12, -1.42],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LaundromatLateNightSpinningDrumsSet time={t} />
      <OrganicStickman3D
        pos={[0.28, 0.10, -0.54]}
        rotY={-0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3013}
      />
    </Stage>
  );
};

/** Shot 14 — Morning-Mist Balcony: Setting Down the Watering Can Beside a Dead Rootless Pot */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: FACES.calm, snap: 0.07 },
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
    0.38
  );
  return (
    <Stage
      look={G(mistyBalconyDeadBranchLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.08, 1.48, 2.64],
        to: [-0.08, 1.45, 2.22],
        lookFrom: [-0.15, 1.16, -1.45],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BalconyDeadBonsaiClayPotMorningMistSet time={t} />
      <OrganicStickman3D
        pos={[0.38, 0, -1.28]}
        rotY={-0.45}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3014}
      />
    </Stage>
  );
};

/** Shot 15 — Sunlit Apartment Packing: Opening the Wide Casement Window to Golden Morning Air */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.12, 0, -1.35], [0.98, 0, -2.05], u, {
    walkStart: 0.0,
    walkEnd: 0.56,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: -0.38,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.56, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(sunlitPackingBreezeLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-1.32, 1.56, 2.84],
        to: [-0.82, 1.52, 2.40],
        lookFrom: [0.35, 1.32, -1.85],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ApartmentPackingTapeOpenWindowBreezeSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.35)}
        time={t}
        blinkSeed={3015}
      />
    </Stage>
  );
};

/** Shot 16 — Subway Transfer Concourse: Turning Away from the Underground Loop Toward Daylight Stairs */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.28, 0, -0.25], [1.92, 0, -1.32], u, {
    walkStart: 0.14,
    walkEnd: 0.86,
    startPose: POSES.idle,
    stopPose: POSES.idle,
    faceTargetRotY: 0.35,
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
      look={G(subwayTransferChoiceLook)}
      quality={q}
      dur={dur}
      focus={4.4}
      cam={{
        from: [-0.25, 2.42, 3.82],
        to: [0.25, 2.22, 3.32],
        lookFrom: [0.45, 1.25, -1.82],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SubwayTransferConcourseChoosingOppositePlatformSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={3016}
      />
    </Stage>
  );
};

/** Shot 17 — Rack-Focus Farewell: Brass Key Resting in Foreground Dish While Hero Pauses Gently at Sunlit Doorway */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.peaceful, snap: 0.07 },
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
    <Stage
      look={G(foregroundKeyBowlDoorLook)}
      quality={q}
      dur={dur}
      focus={4.2}
      cam={{
        from: [0.34, 1.32, 2.54],
        to: [0.18, 1.34, 2.24],
        lookFrom: [0.08, 1.08, -1.45],
        fov: 44,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <KeyBowlWoodenTableClosingDoorQuietlySet time={t} />
      <OrganicStickman3D
        pos={[-0.32, 0, -2.32]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3017}
      />
      {/* Light olive-canvas shoulder bag slung at hero's side */}
      <Box size={[0.14, 0.28, 0.24]} pos={[-0.50, 0.68, -2.30]} rot={[0, 0.22, 0.08]} color="#6E735E" />
    </Stage>
  );
};

/** Shot 18 — Passenger River Ferry Pulling Away from the Old Shore into Open Wind */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.leanRailing, t, 0.35);
  return (
    <Stage
      look={G(breezyRiverFerryLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.82, 1.48, 2.44],
        to: [0.42, 1.46, 2.24],
        lookFrom: [0.48, 1.22, -1.42],
        fov: 46,
        ease: "inout",
        sway: 0.10,
      }}
    >
      <FerryDeckCrossingWideRiverWindSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.35, 0, -1.38]}
        rotY={0.42}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3018}
      />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Close-Up Beside Morning Train Window: Watery Shine-Eyes & Quiet Relief */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const sereneShine = { ...FACES.warmSmile, shine: 1, eyeOpen: 0.72, mouthSmile: 0.68, blush: 0.28 };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.42, face: sereneShine, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitTable, t, 0.28);
  return (
    <Stage
      look={G(macroTrainSunriseLook)}
      quality={q}
      dur={dur}
      focus={1.58}
      cam={{
        from: [0.16, 1.30, 1.28],
        to: [0.06, 1.28, 1.12],
        lookFrom: [-0.08, 1.20, -0.42],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroPeacefulExhaleMorningTrainWindowSet time={t} />
      <OrganicStickman3D
        pos={[-0.12, 0.12, -0.42]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3019}
      />
    </Stage>
  );
};

/** Shot 20 — Sunlit Bookshop-Cafe Window Frame: Writing on a Fresh White Page with Calm Clarity */
const S20: ShotFC = ({ q, dur }) => {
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
        { at: 0.48, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.42
  );
  return (
    <Stage
      look={G(bookshopCafeWindowLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.54, 1.52, 2.94],
        to: [-0.20, 1.46, 2.50],
        lookFrom: [0.16, 1.16, -0.92],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningBookshopCafeCornerNewNotebookSet time={t} />
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.08]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3020}
      />
    </Stage>
  );
};

/** Shot 21 — Sunlit Post-Rain Bakery Alley: Light Unchained Stride Past Foreground Streetlamp */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.75, 0.13, -1.12], [1.18, 0.13, -0.96], u, {
    walkStart: 0.0,
    walkEnd: 1.0,
  });
  return (
    <Stage
      look={G(sunlitBakeryAlleyLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-1.12, 1.56, 3.22],
        to: [0.62, 1.52, 3.02],
        lookFrom: [-0.62, 1.26, -1.18],
        lookTo: [0.58, 1.26, -1.08],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitAlleyBicycleRepairAndBakeryLifeSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.pose}
        time={t}
        blinkSeed={3021}
      />
    </Stage>
  );
};

/** Shot 22 — Expired Ticket Left on Sunlit Bench While Hero Walks Toward Open Canal Footbridge */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.52, 0, -0.78], [1.02, 0, -1.52], u, {
    walkStart: 0.0,
    walkEnd: 0.78,
    stopPose: POSES.idle,
    faceTargetRotY: -0.42,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.78, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(benchTicketFootbridgeLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.58, 1.18, 2.64],
        to: [-0.34, 1.24, 2.36],
        lookFrom: [0.15, 0.98, -1.42],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WoodenFootbridgeLeavingOldTicketOnBenchSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={3022}
      />
    </Stage>
  );
};

/** Shot 23 — Hilltop Ridge Overlook Above Sunrise Coastal Stone-Arch Railway Viaduct */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.32, 0, -0.82], [-0.72, 0, -1.10], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.idle,
    faceTargetRotY: 0.62,
  });
  return (
    <Stage
      look={G(hilltopCoastalViaductLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.22, 1.62, 2.45],
        to: [-0.82, 1.68, 2.24],
        lookFrom: [0.42, 1.14, -3.35],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HilltopOverlookCoastalRailwaySunriseSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3023}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale Over Sunlit Morning Station Boulevard */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.62, 0, 0.62], [0.78, 0, -1.28], u, {
    walkStart: 0.0,
    walkEnd: 0.78,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.28,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.78, face: FACES.peaceful, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(236,226,208,0.58)">
      <Stage
        look={G(morningStationBoulevardCraneLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          from: [0.15, 1.68, 3.35],
          to: [0.65, 3.68, 6.25],
          lookFrom: [-0.12, 1.32, -1.35],
          lookTo: [0.15, 1.62, -2.35],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackOpenMorningStationBoulevardFinaleSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={3024}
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
  0.58, 0.56, 0.70, 0.56, 0.58, 0.56,
  0.60, 0.56, 0.70, 0.56, 0.56, 0.70,
  0.56, 0.58, 0.64, 0.58, 0.58, 0.58,
  0.60, 0.58, 0.56, 0.58, 0.62, 0.60,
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

export const Episode30: React.FC<Episode30Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans30(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep30/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence30: React.FC<Episode30Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans30(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
