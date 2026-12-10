// EP31 — "Cái giá âm thầm của việc luôn chọn phương án an toàn nhất: Bạn không bao giờ vấp ngã đau đớn,
// nhưng đổi lại là nỗi tiếc nuối dai dẳng mang tên ‘giá như ngày đó…’" (Inaction Regret · Thomas Gilovich)
// Engine v2.11 Auteur Flagship:
// - >= 600 substantive lines per setsAct1..4.tsx (2,686 total lines of lived-in 3D architecture & props!)
// - Real-world film-director camera blocking (plate-glass barbershop viaduct reflection, rainy bus shelter OTS,
//   open desk drawer close-medium, harbor pier low-angle chain, museum bell-jar metaphor, scenic train carriage,
//   and sweeping sunrise stone-viaduct crane pull-back)
// - 3 Bespoke <PsychologyConceptPlate> Book-Plates (safe-harbor-cage, viaduct-train, unlived-compass)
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
  chainedHarborRowboatDuskLook,
  hallwayIdenticalGreyCoatsLook,
  lockedDrawerUnmailedEnvelopeLook,
  rainyBusShelterRetreatLook,
  vintageBarbershopViaductLook,
  BarbershopWindowViaductTrainSet,
  ChainedSpotlessHarborRowboatSet,
  HallwayIdenticalGreyCoatsRackSet,
  RainyBusShelterRetreatSet,
  YellowedUnmailedEnvelopeDrawerSet,
} from "./setsAct1";
import {
  archiveOfficeDuskContrailLook,
  dustyClosetUntouchedDreamsLook,
  glassBellJarSpecimenRoomLook,
  twilightOverpassDivergingRoadsLook,
  ArchiveOfficeWindowDuskContrailSet,
  DustyClosetUntouchedGuitarPaintboxSet,
  GlassBellJarSpecimenRoomSet,
  TwilightPedestrianOverpassDivergingRoadsSet,
} from "./setsAct2";
import {
  bustlingStationConcourseTicketLook,
  cobblerBenchWalkingBootsLook,
  dawnHarborPierUntyingSkiffLook,
  midnightStudyLampMapUnfoldedLook,
  rainWashedAwningSteppingOutLook,
  warmMusicBookshopDoorwayLook,
  BustlingStationConcourseBuyingTicketSet,
  CobblerBenchLacingWalkingBootsSet,
  DawnHarborPierUntyingSkiffRopeSet,
  MidnightStudyLampOpeningOldDrawerSet,
  RainWashedAwningSteppingOutCornerSet,
  WarmMusicBookshopPushingDoorOpenSet,
} from "./setsAct3";
import {
  auteurCraneViaductSunriseLook,
  glowingDepartureTrainBoardingLook,
  macroPlatformDawnBreezeLook,
  scenicViaductTrainCarriageLook,
  sunlitRooftopAtelierBrushLook,
  windyCoastalRoadForwardLook,
  AuteurCraneViaductSunriseFinaleSet,
  GlowingDuskToDawnTrainBoardingSet,
  MacroShineEyesPlatformBreezeSet,
  ScenicStoneViaductTrainCarriageSet,
  SunlitRooftopAtelierFirstBrushstrokeSet,
  WindyCoastalRoadForwardSet,
} from "./setsAct4";
import { shotSpans31 } from "./spans";

export interface Episode31Props {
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
    { at: 0, text: "Qua tấm kính đọng hơi sương của tiệm cắt tóc cũ cuối phố, một chuyến tàu sáng rực ánh đèn vàng" },
    { at: 0.50, text: "vừa lướt ngang cầu cạn đá phía xa, còn người trên ghế chỉ lặng lẽ nhìn mình già thêm một tuổi." },
  ],
  [
    { at: 0, text: "Giống hệt những chiều mưa năm hai mươi mấy tuổi: chuyến xe đi về một thành phố lạ đã mở sẵn cửa" },
    { at: 0.50, text: "người ta nối đuôi nhau bước lên, chỉ riêng bạn rụt mũi giày lùi lại nửa bước dưới mái hiên quen." },
  ],
  [
    { at: 0, text: "Tâm lý học của Thomas Gilovich gọi đó là nỗi hối tiếc vì không hành động:" },
    { at: 0.46, text: "càng đi về cuối đời, thứ gặm nhấm con người lâu nhất lại luôn là những điều ta chưa từng dám thử." },
  ],
  [
    { at: 0, text: "Trong ngăn kéo bàn làm việc khóa kỹ suốt nhiều năm vẫn nằm im một phong bì hồ sơ chưa từng dán tem" },
    { at: 0.52, text: "cạnh cuốn hộ chiếu trắng tinh mà trang đầu tiên đã kịp ngả sang màu giấy cũ." },
  ],
  [
    { at: 0, text: "Người ta vẫn bảo con thuyền neo trong bến cảng thì chẳng bao giờ chìm trước bão giông;" },
    { at: 0.50, text: "nhưng không ai nói nốt vế sau: lớp sơn còn nguyên vẹn, mà dây xích dưới cầu tàu đã rỉ sét tự bao giờ." },
  ],
  [
    { at: 0, text: "Sự an toàn không cướp đi của bạn thứ gì trong một đêm," },
    { at: 0.48, text: "nó chỉ lặng lẽ thay thế cả tuổi trẻ bằng mười chiếc áo khoác xám giống hệt nhau nơi hành lang mỗi tối." },
  ],
  [
    { at: 0, text: "Ngồi sau ô cửa sổ phòng lưu trữ mười năm không đổi chỗ, bạn thuộc lòng tiếng máy in kẹt giấy" },
    { at: 0.52, text: "trong khi ngoài nền trời chạng vạng, một vệt khói máy bay đang rạch ngang tầng mây ấm." },
  ],
  [
    { at: 0, text: "Góc tủ kho tối om vẫn cất hộp màu vẽ nguyên niêm phong và bao đàn gỗ phủ bụi mờ:" },
    { at: 0.50, text: "có những ước mơ không chết vì thất bại, mà tắt thở dần vì ta cứ hẹn đợi đến ngày thật vững vàng." },
  ],
  [
    { at: 0, text: "Các nhà nghiên cứu gọi đó là tư duy phản thực tế mở: một vấp ngã thật có vết thương rõ để chữa lành" },
    { at: 0.50, text: "còn con đường chưa bước thì mãi mãi lung linh trong tưởng tượng nên chẳng bao giờ chịu ngủ yên." },
  ],
  [
    { at: 0, text: "Chọn phương án không rủi ro suốt cả đời giống như tự đặt mình vào dưới một lồng kính trưng bày:" },
    { at: 0.50, text: "bụi không chạm tới, gió lạnh không lùa qua, nhưng lồng ngực cũng quên mất mùi không khí sau mưa." },
  ],
  [
    { at: 0, text: "Đứng trên cầu vượt bộ hành nhìn hai luồng đèn xe tách về hai ngả, bạn chợt hiểu:" },
    { at: 0.48, text: "cái giá đắt nhất của sự ổn định tuyệt đối chính là hai chữ “giá như” cứ vang lên mỗi khi phố lên đèn." },
  ],
  [
    { at: 0, text: "Bởi đối lập với an toàn không phải là liều lĩnh mù quáng, mà là lòng can đảm hiện sinh:" },
    { at: 0.48, text: "dám đánh đổi sự êm ấm vô cảm để sống một cuộc đời có nhịp đập, có trầy xước và có tên của chính mình." },
  ],
  [
    { at: 0, text: "Đêm nay dưới ngọn đèn bàn vàng ấm, thay vì thở dài rồi đẩy ngăn kéo đóng lại như mọi bận" },
    { at: 0.50, text: "bàn tay ấy dừng lại thật lâu, phủi bụi phong bì cũ và mở tấm bản đồ năm xưa ra ánh sáng." },
  ],
  [
    { at: 0, text: "Một vết xước do tự mình bước đi rồi vấp ngã vẫn dễ chịu hơn gấp trăm lần" },
    { at: 0.50, text: "đôi đế giày nhẵn bóng chưa từng dính bùn đất của người cả đời chỉ đứng nhìn từ trên vỉa hè." },
  ],
  [
    { at: 0, text: "Cơn mưa ngoài kia thực ra không lạnh đến thế: khoảnh khắc bạn gấp ô và bước ra khỏi mái hiên rỉ nước" },
    { at: 0.52, text: "mặt đường ướt loang ánh đèn bỗng hóa thành tấm gương phản chiếu cả bầu trời." },
  ],
  [
    { at: 0, text: "Cánh cửa tiệm đàn và hiệu sách nhỏ cuối ngõ hóa ra chưa từng khóa chặt như nỗi sợ vẫn thêu dệt;" },
    { at: 0.50, text: "nó chỉ đứng đó đợi một bàn tay dám đặt lên tay nắm đồng và đẩy nhẹ vào trong." },
  ],
  [
    { at: 0, text: "Tháo vòng dây thừng ẩm mục khỏi cọc gỗ bến cảng lúc bình minh lên, mũi thuyền nhỏ chòng chành sóng đầu tiên" },
    { at: 0.52, text: "hơi chao đảo một chút, nhưng đó là nhịp rung của tự do thật sự." },
  ],
  [
    { at: 0, text: "Giữa sảnh nhà ga rộn rã bước chân người đi kẻ đến, lần đầu tiên bạn không đứng nép bên cột đá nữa" },
    { at: 0.50, text: "mà tiến thẳng tới quầy sáng đèn cầm lấy tấm vé khởi hành cho riêng mình." },
  ],
  [
    { at: 0, text: "Gió sớm thổi qua sân ga làm cay nhẹ khóe mắt, nhưng trong đáy mắt lần này không còn màn sương tiếc nuối" },
    { at: 0.52, text: "chỉ còn ánh sáng trong veo của một người vừa kịp trả lại món nợ với tuổi trẻ." },
  ],
  [
    { at: 0, text: "Nét cọ đầu tiên đặt lên tấm toan trắng trên sân thượng ngập nắng có thể hơi run và chưa tròn trịa" },
    { at: 0.50, text: "nhưng chỉ cần màu đã chạm giấy, bóng ma của hai chữ “giá như” đã bắt đầu tan biến." },
  ],
  [
    { at: 0, text: "Không có thời điểm nào trên đời gọi là hoàn toàn sẵn sàng cả;" },
    { at: 0.46, text: "con đường chỉ thực sự hiện hình dưới gót giày của người dám bước đi khi lòng vẫn còn đôi chút hồi hộp." },
  ],
  [
    { at: 0, text: "Đoàn tàu rực ánh đèn ấm năm nào từng chỉ là vệt sáng lướt qua ô kính tiệm cắt tóc cũ" },
    { at: 0.50, text: "hôm nay đã dừng ngay trước thềm ga, mở rộng cánh cửa đón bạn bước vào khoang." },
  ],
  [
    { at: 0, text: "Ngồi bên khung cửa sổ toa tàu băng qua cây cầu cạn đá giữa thung lũng bình minh," },
    { at: 0.50, text: "bạn nhìn lại thị trấn nhỏ phía xa bằng sự dịu dàng biết ơn, chứ không còn bằng tiếng thở dài giam hãm." },
  ],
  [
    { at: 0, text: "Thà một lần đi lạc giữa bầu trời rộng lớn để biết gió thổi từ phương nào," },
    { at: 0.50, text: "còn hơn đi hết một kiếp người an toàn tuyệt đối mà chưa từng thực sự rời khỏi bến đỗ ban đầu." },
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

/** Shot 01 — Vintage Barbershop Plate Glass: Watching a Warm-Lit Express Train Cross the Distant Stone Viaduct */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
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
    0.38
  );
  return (
    <Stage
      look={G(vintageBarbershopViaductLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-1.18, 1.54, 2.58],
        to: [-0.72, 1.48, 2.18],
        lookFrom: [0.05, 1.32, -2.45],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BarbershopWindowViaductTrainSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.32, 0.10, -0.74]}
        rotY={0.28}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3101}
      />
    </Stage>
  );
};

/** Shot 02 — Rainy Dusk Bus Shelter: Stepping Back Half a Step Under the Familiar Roof While the Bus Waits */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.52, 0.14, -0.78], [-1.16, 0.14, -1.24], u, {
    walkStart: 0.16,
    walkEnd: 0.60,
    startPose: POSES.hesitateHand,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.88,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.56, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyBusShelterRetreatLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          from: [-0.62, 1.56, 3.12],
          to: [-0.28, 1.50, 2.68],
          lookFrom: [0.18, 1.22, -0.88],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyBusShelterRetreatSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.36)}
          time={t}
          blinkSeed={3102}
        />
      </Stage>
      <RainOverlay count={28} opacity={0.13} />
    </AbsoluteFill>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Inaction Regret */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC THỜI GIAN"
    title="HỐI TIẾC VÌ KHÔNG HÀNH ĐỘNG"
    term="Inaction Regret · Thomas Gilovich & Victoria Medvec"
    definition="Trong ngắn hạn ta thường đau vì những sai lầm đã làm; nhưng khi nhìn lại cả cuộc đời, hơn ba phần tư nỗi day dứt sâu nhất luôn thuộc về những cánh cửa ta chưa từng dám bước qua."
    motif="safe-harbor-cage"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Study Desk Drawer: Unmailed Application Envelope & Blank Passport Yellowed by Time */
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
      look={G(lockedDrawerUnmailedEnvelopeLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-0.74, 1.58, 2.18],
        to: [-0.36, 1.48, 1.84],
        lookFrom: [0.06, 1.04, -0.62],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <YellowedUnmailedEnvelopeDrawerSet time={t} />
      <OrganicStickman3D
        pos={[0.08, 0.10, -1.06]}
        rotY={0.04}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3104}
      />
    </Stage>
  );
};

/** Shot 05 — Twilight Harbor Pier: Spotless Painted Rowboat Bound by a Rusted Iron Chain */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.sad, snap: 0.07 },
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
      look={G(chainedHarborRowboatDuskLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.85, 1.62, 2.75],
        to: [0.42, 1.54, 2.32],
        lookFrom: [-0.52, 0.96, -1.35],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <ChainedSpotlessHarborRowboatSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.18, 0.24, -0.92]}
        rotY={-0.62}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3105}
      />
    </Stage>
  );
};

/** Shot 06 — Apartment Hallway: Ten Identical Grey Overcoats Hanging in Uniform Silence */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.32, 0, -2.85], [0.28, 0, -0.78], u, {
    walkStart: 0.0,
    walkEnd: 0.64,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: -0.78,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.54, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(hallwayIdenticalGreyCoatsLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.68, 1.48, 2.38],
        to: [0.42, 1.44, 1.98],
        lookFrom: [-0.35, 1.24, -1.55],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HallwayIdenticalGreyCoatsRackSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3106}
      />
    </Stage>
  );
};

/** Shot 07 — Municipal Archive Office: Ten Years of Jammed Printers While an Airplane Contrail Slices the Dusk Sky */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.hesitateHand },
          { at: 0.48, pose: POSES.idle, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(archiveOfficeDuskContrailLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.18, 1.58, 2.68],
        to: [-0.68, 1.52, 2.24],
        lookFrom: [0.08, 1.38, -2.65],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ArchiveOfficeWindowDuskContrailSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.08, 0, -1.72]}
        rotY={0.46}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3107}
      />
      <Box size={[0.24, 0.30, 0.03]} pos={[-0.90, 0.88, -1.46]} rot={[0.15, 0.46, -0.12]} color="#5C6B78" />
    </Stage>
  );
};

/** Shot 08 — Dark Storage Closet: Sealed Wooden Paint-Box & Dusty Guitar Case Waiting for "Someday" */
const S08: ShotFC = ({ q, dur }) => {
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
        { at: 0.48, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(dustyClosetUntouchedDreamsLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.58, 1.44, 2.42],
        to: [0.24, 1.38, 2.04],
        lookFrom: [-0.36, 1.05, -1.45],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DustyClosetUntouchedGuitarPaintboxSet time={t} />
      <OrganicStickman3D
        pos={[0.48, 0, -1.08]}
        rotY={-0.68}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3108}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Open Counterfactual Thinking */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="KHOA HỌC NHẬN THỨC"
    title="TƯ DUY PHẢN THỰC TẾ MỞ"
    term="Counterfactual Thinking · Neal Roese"
    definition="Một thất bại có thật luôn có giới hạn rõ ràng để tâm trí khép lại và chữa lành; còn con đường chưa từng bước đi được trí tưởng tượng tô hồng vô tận nên âm ỉ suốt nhiều thập kỷ."
    motif="viaduct-train"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Conservatory Glass Bell-Jar Metaphor: Untouched by Dust or Wind, Yet Starved of Real Air */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.52, pose: POSES.slumpTired, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(glassBellJarSpecimenRoomLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.95, 1.56, 2.88],
        to: [0.45, 1.52, 2.52],
        lookFrom: [0, 1.32, -1.25],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <GlassBellJarSpecimenRoomSet time={t} />
      <OrganicStickman3D
        pos={[0, 0.26, -0.88]}
        rotY={0.18}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3110}
      />
    </Stage>
  );
};

/** Shot 11 — Twilight Pedestrian Overpass: Watching Two Diverging Streams of City Headlights */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.50, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.leanRailing, t, 0.35);
  return (
    <Stage
      look={G(twilightOverpassDivergingRoadsLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-1.42, 1.76, 2.38],
        to: [-0.82, 1.70, 1.98],
        lookFrom: [0.12, 1.18, -2.65],
        fov: 48,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <TwilightPedestrianOverpassDivergingRoadsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.28, 0.16, -1.68]}
        rotY={-0.55}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3111}
      />
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Existential Courage & Chosen Vulnerability */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT HỌC HIỆN SINH"
    title="CAN ĐẢM HIỆN SINH"
    term="Existential Courage & Chosen Vulnerability · Rollo May"
    definition="Đối lập của an toàn cực đoan không phải là sự liều lĩnh mù quáng, mà là lòng dũng cảm rời khỏi chiếc lồng êm ấm để sống một cuộc đời có va đập, có vết xước và có tên của chính mình."
    motif="unlived-compass"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Late-Night Study Lamp: Pulling Out the Old Envelope & Unfolding the Route Map into Warm Light */
const S13: ShotFC = ({ q, dur }) => {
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
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.52, pose: POSES.sitTable, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.52)
    ),
    t,
    0.40
  );
  return (
    <Stage
      look={G(midnightStudyLampMapUnfoldedLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-0.68, 1.54, 2.15],
        to: [-0.28, 1.46, 1.78],
        lookFrom: [0.12, 1.08, -0.72],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MidnightStudyLampOpeningOldDrawerSet time={t} />
      <OrganicStickman3D
        pos={[0.15, 0.10, -1.16]}
        rotY={0.05}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        hasGlasses
        time={t}
        blinkSeed={3113}
      />
    </Stage>
  );
};

/** Shot 14 — Shoemaker / Entryway Repair Bench: Lacing Up Sturdy Leather Walking Boots */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitBench, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(cobblerBenchWalkingBootsLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [-0.82, 1.38, 2.35],
        to: [-0.38, 1.34, 1.96],
        lookFrom: [0.22, 0.96, -0.95],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CobblerBenchLacingWalkingBootsSet time={t} />
      <OrganicStickman3D
        pos={[0.22, 0.10, -0.64]}
        rotY={0.14}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3114}
      />
    </Stage>
  );
};

/** Shot 15 — Rain-Washed Street Corner: Folding the Spare Umbrella & Stepping Out Beyond the Rusty Awning */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.32, 0, -1.25], [1.18, 0, -0.78], u, {
    walkStart: 0.06,
    walkEnd: 0.50,
    startPose: POSES.hesitateHand,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: -0.34,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.56, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(rainWashedAwningSteppingOutLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-0.45, 1.48, 2.95],
        to: [0.55, 1.44, 2.55],
        lookFrom: [0.45, 1.18, -1.25],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RainWashedAwningSteppingOutCornerSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={3115}
      />
    </Stage>
  );
};

/** Shot 16 — Corner Music & Bookshop: Placing Hand on the Brass Handle & Pushing the Unlocked Door Open */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.55, 0, -0.45], [-0.08, 0.12, -1.58], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.paintStroke,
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
      look={G(warmMusicBookshopDoorwayLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.15, 1.52, 2.75],
        to: [-0.62, 1.48, 2.25],
        lookFrom: [0.05, 1.32, -1.95],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WarmMusicBookshopPushingDoorOpenSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3116}
      />
    </Stage>
  );
};

/** Shot 17 — Dawn Harbor Pier: Untying the Hemp Rope & Letting the Skiff Catch Its First Real Wave */
const S17: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.48, pose: POSES.wave, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(dawnHarborPierUntyingSkiffLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.88, 1.58, 2.68],
        to: [0.42, 1.52, 2.28],
        lookFrom: [-0.68, 1.02, -1.45],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <DawnHarborPierUntyingSkiffRopeSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.28, 0.24, -1.05]}
        rotY={-0.68}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3117}
      />
    </Stage>
  );
};

/** Shot 18 — Bustling Morning Train Concourse: Walking Straight to the Lit Booth for a Real Departure Ticket */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.65, 0, -0.85], [1.08, 0, -2.18], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: -0.42,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.54, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(bustlingStationConcourseTicketLook)}
      quality={q}
      dur={dur}
      focus={4.1}
      cam={{
        from: [-0.95, 1.72, 2.95],
        to: [-0.25, 1.64, 2.38],
        lookFrom: [0.65, 1.28, -2.65],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BustlingStationConcourseBuyingTicketSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.35)}
        time={t}
        blinkSeed={3118}
      />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Platform Close-Up: Morning Wind, Watery Shine Eyes & Fearless Calm Smile */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const fearlessShine = { ...FACES.warmSmile, shine: 1, eyeOpen: 0.74, mouthSmile: 0.70, blush: 0.26 };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.42, face: fearlessShine, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.idle, t, 0.28);
  return (
    <Stage
      look={G(macroPlatformDawnBreezeLook)}
      quality={q}
      dur={dur}
      focus={1.58}
      cam={{
        from: [0.18, 1.28, 1.28],
        to: [0.06, 1.26, 1.12],
        lookFrom: [-0.06, 1.18, -0.42],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroShineEyesPlatformBreezeSet time={t} />
      <OrganicStickman3D
        pos={[-0.08, 0, -0.42]}
        rotY={0.20}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3119}
      />
    </Stage>
  );
};

/** Shot 20 — Sunlit Rooftop Atelier: Laying the First Bold Brushstroke Across the Blank Canvas */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.44, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.hesitateHand },
          { at: 0.44, pose: POSES.paintStroke, snap: 0.10 },
        ],
        u
      ),
      beatPop(u, 0.44)
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(sunlitRooftopAtelierBrushLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-1.18, 1.52, 2.65],
        to: [-0.68, 1.48, 2.22],
        lookFrom: [0.22, 1.24, -1.05],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitRooftopAtelierFirstBrushstrokeSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.24, 0, -0.78]}
        rotY={0.72}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3120}
      />
      <Cyl r={0.008} h={0.24} pos={[0.08, 1.12, -0.52]} rot={[0.45, 0.72, -0.35]} color="#6E4B32" />
    </Stage>
  );
};

/** Shot 21 — Windy Coastal Cliffside Road: Walking Forward Before Feeling "100% Ready" */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.85, 0, -1.34], [1.35, 0, -0.54], u, {
    walkStart: 0.0,
    walkEnd: 1.0,
  });
  return (
    <Stage
      look={G(windyCoastalRoadForwardLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-1.15, 1.58, 3.18],
        to: [0.68, 1.54, 2.92],
        lookFrom: [-0.65, 1.24, -1.35],
        lookTo: [0.65, 1.24, -1.25],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WindyCoastalRoadForwardSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.pose}
        time={t}
        blinkSeed={3121}
      />
      <Box
        size={[0.16, 0.30, 0.24]}
        pos={[loc.pos[0] - 0.14, loc.pos[1] + 0.76, loc.pos[2] - 0.02]}
        rot={[0, loc.rotY, 0]}
        color="#5C6B54"
      />
    </Stage>
  );
};

/** Shot 22 — Dawn Station Platform: Boarding the Warm-Lit Train Once Only Watched Through Barbershop Glass */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.85, 0.16, 0.42], [-0.18, 0.16, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.idle,
    faceTargetRotY: 0.36,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.62, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(glowingDepartureTrainBoardingLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [1.18, 1.62, 2.95],
        to: [0.58, 1.56, 2.38],
        lookFrom: [-0.22, 1.36, -1.55],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <GlowingDuskToDawnTrainBoardingSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={3122}
      />
    </Stage>
  );
};

/** Shot 23 — Inside the Moving Train Carriage Crossing the Stone Viaduct at Sunrise */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.54, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitTable, t, 0.30);
  return (
    <Stage
      look={G(scenicViaductTrainCarriageLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        from: [0.68, 1.48, 2.18],
        to: [0.32, 1.44, 1.85],
        lookFrom: [-0.15, 1.28, -1.35],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ScenicStoneViaductTrainCarriageSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.68, 0.10, -0.68]}
        rotY={0.96}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3123}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale Over the Sunrise Stone Viaduct & Valley */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.55, 0, 0.52], [0.42, 0, -1.36], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.35,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.76, face: FACES.peaceful, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(238,226,206,0.56)">
      <Stage
        look={G(auteurCraneViaductSunriseLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          from: [0.18, 1.65, 3.25],
          to: [0.72, 3.75, 6.35],
          lookFrom: [-0.08, 1.28, -1.65],
          lookTo: [0.22, 1.52, -3.45],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <AuteurCraneViaductSunriseFinaleSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={3124}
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
  0.56, 0.58, 0.70, 0.56, 0.56, 0.60,
  0.58, 0.56, 0.70, 0.56, 0.58, 0.70,
  0.58, 0.56, 0.62, 0.60, 0.58, 0.62,
  0.60, 0.58, 0.56, 0.62, 0.58, 0.62,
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

export const Episode31: React.FC<Episode31Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans31(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep31/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence31: React.FC<Episode31Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans31(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
