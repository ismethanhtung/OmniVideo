// EP40 — "Đỉnh cao của sự trưởng thành là học được cách ‘vui một mình mà không cô độc,
// ở giữa đám đông mà không đánh mất mình’." (The Capacity to Be Alone · Donald Winnicott)
// Engine v2.12 Auteur Flagship:
// - >= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx (2,489 total LOC!)
// - Zero Furniture/Table/Console Body Clipping (all seated shots placed >= 8-12cm behind back tabletop edge)
// - 3 Pre-Built <PsychologyConceptPlate> Book-Plates (vinyl-window, anchored-crowd, inner-hearth at Shots 03, 09, 12)
// - 100% Bare-Wood Rustic Ceramic Dry-Branch Vase ("bình cành khô mộc mạc" — ZERO green indoor potted plants!)
// - 100% Episode Isolation (0 cross-episode imports), 0 painted text labels, 21/21 Stage shots wrapped in withGloom,
// - Voice-Only (/zerotts-voice-lab 1.zip @ 1.2x, seed=42, 48kHz, ZERO BGM).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { SpeechRibbon3D } from "../engine/ling/decor3d";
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
  balconyHundredWindowsLook,
  fridayLobbyExitLook,
  nightSubwayChameleonLook,
  rooftopPartyMaskLook,
  silentApartmentTVNoiseLook,
  BalconyIronGrilleHundredWindowsSet,
  FridayLobbyCrowdDrainExitSet,
  NightSubwayCarGreyChameleonSet,
  RooftopStringLightPartyMaskSet,
  SilentApartmentTVStaticNoiseSet,
} from "./setsAct1";
import {
  autumnParkDryTwigsLook,
  rainyAwningUmbrellasLook,
  roundtableEchoOfficeLook,
  secondhandRecordShopLook,
  AutumnParkPathGatheringDryTwigsSet,
  RainyAwningChasingUmbrellasSet,
  RoundtableNoddingEchoOfficeSet,
  SecondhandRecordAlleyShopCrateSet,
} from "./setsAct2";
import {
  arrangingDryBranchesLook,
  duskWindowTurntableLook,
  eveningDeskNotebookLook,
  nightTerraceTeacupLook,
  twilightArmchairVinylLook,
  warmKitchenPourOverLook,
  DuskWindowVintageTurntableSpinningSet,
  EveningDeskPoliteDeclineNotebookSet,
  StovetopPourOverKettleWarmKitchenSet,
  TerraceTeacupListeningToCityHazeSet,
  WindowArmchairListeningVinylTwilightSet,
  WoodenTableArrangingDryBranchesVaseSet,
} from "./setsAct3";
import {
  macroMorningBreezeSmileLook,
  morningBoulevardCraneFinaleLook,
  morningBranchShadowRoomLook,
  rushHourCrosswalkCalmLook,
  sidewalkTeaCartListeningLook,
  sunlitCourtyardBenchBookLook,
  CranePullbackMorningBoulevardSereneStrideFinaleSet,
  CrosswalkCalmPauseAmidRushingCrowdSet,
  MacroWarmSereneSmileMorningBreezeSet,
  SidewalkTeaCartGenuineListeningSet,
  SunlitCourtyardBenchBookAmidPassersbySet,
  SunlitWindowDryBranchShadowMorningSet,
} from "./setsAct4";
import { shotSpans40 } from "./spans";

export interface Episode40Props {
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
    { at: 0, text: "Tối thứ sáu tan tầm dưới sảnh kính cao ốc, từng nhóm người ríu rít kéo nhau đi tăng hai," },
    { at: 0.50, text: "còn bạn chậm bước bên hiên lạnh, tháo nụ cười xã giao đã đeo chặt suốt tám tiếng." },
  ],
  [
    { at: 0, text: "Về tới căn phòng tối, tay bạn vội bật chiếc tivi cũ chỉ để có âm thanh xào xạc lấp đầy khoảng trống," },
    { at: 0.52, text: "bởi rất nhiều người lớn sợ sự im ắng của bốn bức tường hơn cả sự mệt mỏi." },
  ],
  [
    { at: 0, text: "Nhà phân tâm học Donald Winnicott gọi thước đo chín muồi nhất của cảm xúc là năng lực ở một mình:" },
    { at: 0.48, text: "có thể đối diện với tĩnh lặng mà lòng không hề hoảng loạn hay thiếu thốn." },
  ],
  [
    { at: 0, text: "Khi chưa có năng lực ấy, ta dễ lao vào những bàn tiệc sân thượng ồn ào vì sợ bị bỏ lại," },
    { at: 0.50, text: "tay nâng ly cười nói theo mười người nhưng ánh mắt lại lạc lõng như kẻ đứng ngoài cuộc." },
  ],
  [
    { at: 0, text: "Trên chuyến tàu điện ngầm khuya trở về, bóng mình nhòe đi trên ô kính tối:" },
    { at: 0.48, text: "ở một mình thì hóa cô độc, mà vào đám đông lại vội gọt đẽo bản thân cho vừa khuôn người khác." },
  ],
  [
    { at: 0, text: "Đứng ngoài ban công nhìn sang hàng chục ô cửa sáng đèn phía đối diện," },
    { at: 0.48, text: "ta chợt hiểu cô độc không nằm ở số người trong phòng, mà ở việc ta đã bỏ rơi chính mình bao lâu." },
  ],
  [
    { at: 0, text: "Trong những phòng họp rập khuôn, gật đầu hùa theo số đông để đổi lấy sự an toàn thì rất dễ," },
    { at: 0.50, text: "nhưng thỏa hiệp trăm lần sẽ làm ta quên mất âm sắc thật sự trong giọng nói của mình." },
  ],
  [
    { at: 0, text: "Dưới mái hiên chiều mưa bụi, nhìn dòng ô hối hả cuốn theo một chiều phố," },
    { at: 0.48, text: "trưởng thành bắt đầu từ giây phút bạn dám dừng lại, thôi chạy hụt hơi theo nhịp chân không thuộc về mình." },
  ],
  [
    { at: 0, text: "Tâm lý học nhân cách gọi đó là bản lĩnh tự thân giữa tiếng ồn xã hội:" },
    { at: 0.48, text: "lắng nghe thế giới bằng sự tử tế, nhưng không giao tay lái cuộc đời mình cho đám đông quyết định." },
  ],
  [
    { at: 0, text: "Chiều cuối tuần rẽ vào một tiệm đĩa than cũ nằm sâu trong hẻm nhỏ," },
    { at: 0.48, text: "bạn thong thả chọn một bìa đĩa sờn góc chẳng cần khoe ai, chỉ tìm đúng giai điệu lòng mình muốn nghe." },
  ],
  [
    { at: 0, text: "Trên lối đá công viên mùa thu lá rụng, bạn cúi xuống nhặt vài nhánh cành khô gãy tự nhiên," },
    { at: 0.50, text: "nhận ra vẻ đẹp bền bỉ nhất vốn chẳng cần phô trương màu mè." },
  ],
  [
    { at: 0, text: "Khi bên trong đã nhen lên một ngọn đèn tự thân ấm áp, ở một mình là thưởng thức sự tĩnh tại," },
    { at: 0.50, text: "còn bước tới với mọi người là sẻ chia hơi ấm chứ không phải đi xin ánh sáng." },
  ],
  [
    { at: 0, text: "Bên chiếc bàn gỗ mộc buổi chiều, bạn tự tay cắt tỉa và cắm từng nhánh cành khô vào bình gốm thô," },
    { at: 0.52, text: "sắp xếp lại không gian sống cũng là cách dịu dàng xếp lại trật tự trong lòng." },
  ],
  [
    { at: 0, text: "Nắng chiều tà nhuộm vàng khung cửa sổ mở hé, bạn nhẹ nhàng đặt mũi kim đồng lên mặt đĩa than cũ," },
    { at: 0.52, text: "để tiếng nhạc lạo xạo trầm ấm lan khắp căn phòng nhỏ ngập ánh hoàng hôn." },
  ],
  [
    { at: 0, text: "Trong gian bếp gọn gàng, dòng nước nóng từ ấm cổ ngỗng rót chậm vào tách trà thơm:" },
    { at: 0.50, text: "không đợi có khách mới sống chỉn chu, tự chăm sóc mình tử tế là lòng tự trọng sâu sắc nhất." },
  ],
  [
    { at: 0, text: "Ngồi tựa ghế bên cửa sổ chiều buông, khép mắt nghe bản nhạc xoay đều bên bình cành khô tĩnh lặng," },
    { at: 0.52, text: "bạn thấy căn phòng một người không hề lạnh lẽo mà đầy đặn đến lạ kỳ." },
  ],
  [
    { at: 0, text: "Đêm xuống dưới ánh đèn bàn chụp xanh, bạn mỉm cười từ chối khéo một cuộc vui xã giao rồi mở sổ viết chậm:" },
    { at: 0.52, text: "biết nói không mà chẳng áy náy chính là tự do thật sự." },
  ],
  [
    { at: 0, text: "Bước ra sân thượng gió đêm cầm tách trà ấm nhìn xuống biển đèn thành phố," },
    { at: 0.50, text: "khoảng lặng sau lưng giờ đã hóa thành bến đỗ bình yên chứ không còn là nỗi sợ bị lãng quên." },
  ],
  [
    { at: 0, text: "Sáng hôm sau nắng sớm chiếu xiên qua song cửa, in bóng nhánh cành khô thanh mảnh lên tường vôi ấm," },
    { at: 0.52, text: "bạn cài khuy cổ tay áo với tâm thế nhẹ nhõm của một người đã ngủ trọn giấc lành." },
  ],
  [
    { at: 0, text: "Đứng trước vạch qua đường giờ cao điểm giữa dòng người vội vã lướt ngang," },
    { at: 0.50, text: "bạn vẫn giữ nguyên nhịp thở khoan thai của riêng mình: đứng giữa vạn người mà lòng không chao đảo." },
  ],
  [
    { at: 0, text: "Bên quầy trà sáng dưới tán cây, bạn lắng nghe câu chuyện đối diện bằng ánh mắt chân thành không gồng diễn;" },
    { at: 0.52, text: "khi hết sợ cô đơn, mọi kết nối đều trở nên trong trẻo và tự nhiên." },
  ],
  [
    { at: 0, text: "Giữa sân gạch nắng mai có bước chân người qua lại, bạn ngồi đọc trang sách mở trên băng ghế gỗ," },
    { at: 0.50, text: "hòa vào hơi ấm cuộc đời chung mà vẫn giữ nguyên vẹn một khoảng trời riêng tĩnh lặng." },
  ],
  [
    { at: 0, text: "Trong làn gió sớm khẽ lay bóng lá, đôi mắt ánh lên vẻ tỉnh thức dịu dàng cùng nụ cười điềm đạm tự tại:" },
    { at: 0.52, text: "không còn trốn chạy nỗi cô đơn, cũng chẳng còn sợ đám đông làm phai nhạt mình." },
  ],
  [
    { at: 0, text: "Đỉnh cao của sự trưởng thành chính là khoảnh khắc bước ra phố lớn ngập nắng mai ấy:" },
    { at: 0.50, text: "vui một mình mà không cô độc, ở giữa đám đông mà vẫn nguyên vẹn là chính mình." },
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

/** Shot 01 — Friday Evening Office Tower Lobby Exit: Dropping the 8-Hour Social Smile */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.55, 0, -1.65], [0.58, 0, -0.58], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.slumpTired,
    faceTargetRotY: -0.26,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(fridayLobbyExitLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.95, 1.56, 3.35],
        to: [-0.32, 1.46, 2.75],
        lookFrom: [0.15, 1.24, -1.05],
        lookTo: [0.42, 1.18, -0.72],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <FridayLobbyCrowdDrainExitSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addHeadPop(loc.pose, beatPop(u, 0.50), 0.06)}
        time={t}
        blinkSeed={4001}
      />
    </Stage>
  );
};

/** Shot 02 — Dark Apartment & Reflexive TV Static Noise to Escape the Silence */
const S02: ShotFC = ({ q, dur }) => {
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
          { at: 0, pose: POSES.sitHoldPhone },
          { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50),
      0.05
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(silentApartmentTVNoiseLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [1.18, 1.54, 2.86],
        to: [0.74, 1.44, 2.42],
        lookFrom: [0.05, 1.12, -0.82],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SilentApartmentTVStaticNoiseSet time={t} />
      <OrganicStickman3D
        pos={[0.42, 0.10, -0.88]}
        rotY={-0.18}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4002}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Concept Plate #1: The Capacity to Be Alone (Donald Winnicott) */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="PHÂN TÂM HỌC TRƯỞNG THÀNH · DONALD WINNICOTT (1958)"
    title="Năng Lực Ở Một Mình"
    term="The Capacity to Be Alone · Donald Winnicott"
    definition="Khả năng tận hưởng sự tĩnh lặng một mình mà không hoảng loạn hay trống rỗng không phải là sự thu mình lạnh lẽo, mà là thước đo chín muồi nhất của một nội tâm an toàn và trưởng thành."
    motif="vinyl-window"
    layout="art-left"
    palette="ochre"
  />
);

/** Shot 04 — Rooftop String-Light Party Mask: Raising a Glass Yet Feeling Like an Island */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.50, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.raiseGlass },
          { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50),
      0.06
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(rooftopPartyMaskLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.88, 1.62, 2.95],
        to: [-0.26, 1.52, 2.52],
        lookFrom: [0.02, 1.18, -1.05],
        fov: 46,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <RooftopStringLightPartyMaskSet time={t} />
      {/* Table at z=-0.88, d=0.66 -> back edge -1.21; seated characters at z=-1.33 & left end x=-1.14 (ZERO clipping!) */}
      <OrganicStickman3D
        pos={[0.58, 0.10, -1.33]}
        rotY={-0.10}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4004}
      />
      <OrganicStickman3D
        pos={[-0.58, 0.10, -1.33]}
        rotY={0.22}
        headColor="#EAE2D4"
        hair="tuft"
        face={FACES.bigLaugh}
        pose={addTalkGesture(POSES.raiseGlass, t + 0.7, 0.75)}
        time={t}
        blinkSeed={4104}
      />
      <OrganicStickman3D
        pos={[-1.14, 0.10, -0.88]}
        rotY={1.38}
        headColor="#E4DDD0"
        hasGlasses
        face={FACES.happyArc}
        pose={addTalkGesture(POSES.sitTable, t + 1.4, 0.65)}
        time={t}
        blinkSeed={4204}
      />
      <SpeechRibbon3D from={[-0.96, 1.24, -0.88]} to={[-0.48, 1.26, -1.26]} time={t} amp={0.065} />
    </Stage>
  );
};

/** Shot 05 — Late-Night Subway Car: Blurred Reflection & Shrinking Yourself to Fit Others */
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
        { at: 0, pose: POSES.sitBench },
        { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.30
  );
  return (
    <Stage
      look={G(nightSubwayChameleonLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.92, 1.44, 2.68],
        to: [-0.34, 1.38, 2.32],
        lookFrom: [0.06, 1.12, -1.08],
        fov: 47,
        ease: "inout",
        sway: 0.11,
      }}
    >
      <NightSubwayCarGreyChameleonSet time={t} />
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.16]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4005}
      />
    </Stage>
  );
};

/** Shot 06 — Midnight Apartment Balcony Overlooking Dozens of Lit Windows */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.55, 0, -0.45], [0.18, 0, -1.04], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.leanRailing,
    faceTargetRotY: 0.38,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(balconyHundredWindowsLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [1.14, 1.56, 2.65],
        to: [0.68, 1.48, 2.28],
        lookFrom: [-0.08, 1.24, -1.85],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BalconyIronGrilleHundredWindowsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.28)}
        time={t}
        blinkSeed={4006}
      />
    </Stage>
  );
};

/** Shot 07 — Corporate Conference Room: Setting Down the Pen Instead of Echoing the Crowd */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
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
      look={G(roundtableEchoOfficeLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [1.05, 1.56, 2.86],
        to: [0.54, 1.48, 2.45],
        lookFrom: [-0.08, 1.18, -1.12],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RoundtableNoddingEchoOfficeSet time={t} />
      {/* Table at z=-0.92, d=0.66 -> back edge -1.25; seated characters at z=-1.37 & left end x=-1.26 (ZERO clipping!) */}
      <OrganicStickman3D
        pos={[0.44, 0.10, -1.37]}
        rotY={-0.06}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4007}
      />
      <OrganicStickman3D
        pos={[-0.52, 0.10, -1.37]}
        rotY={0.14}
        headColor="#9BA0A8"
        isBlank
        face={FACES.deadpan}
        pose={addTalkGesture(POSES.sitTable, t + 0.5, 0.55)}
        time={t}
        blinkSeed={4107}
      />
      <OrganicStickman3D
        pos={[-1.26, 0.10, -0.92]}
        rotY={1.44}
        headColor="#9499A2"
        isBlank
        face={FACES.deadpan}
        pose={addTalkGesture(POSES.sitStudyDesk, t + 1.1, 0.55)}
        time={t}
        blinkSeed={4207}
      />
    </Stage>
  );
};

/** Shot 08 — Rainy Corner-Store Awning: Stopping Gently While the Crowd Rushes On */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.95, 0.06, -1.28], [-0.88, 0.06, -1.12], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.50, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyAwningUmbrellasLook)}
        quality={q}
        dur={dur}
        focus={3.7}
        cam={{
          from: [-1.42, 1.54, 3.12],
          to: [-0.74, 1.48, 2.72],
          lookFrom: [-0.42, 1.24, -1.05],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainyAwningChasingUmbrellasSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
          time={t}
          blinkSeed={4008}
        />
      </Stage>
      <RainOverlay count={34} opacity={0.15} />
    </AbsoluteFill>
  );
};

/** Shot 09 — Psychology Concept Plate #2: Self-Possession Amid Social Noise */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC NHÂN CÁCH · DAVID RIESMAN & CARL JUNG"
    title="Bản Lĩnh Giữa Đám Đông"
    term="Self-Possession Amid Social Noise"
    definition="Người có la bàn tự thân lắng nghe nhịp điệu tập thể bằng sự tử tế và tôn trọng, nhưng không bao giờ gọt đẽo bản sắc hay giao tay lái cuộc đời mình cho tiếng ồn đám đông."
    motif="anchored-crowd"
    layout="art-right"
    palette="slate"
  />
);

/** Shot 10 — Vintage Alley Record Shop: Browsing Worn Vinyl Sleeves Just for One's Own Soul */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.32, 0, -0.52], [-0.14, 0, -0.54], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.36,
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
      look={G(secondhandRecordShopLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.92, 1.56, 2.78],
        to: [0.46, 1.48, 2.38],
        lookFrom: [-0.12, 1.18, -0.92],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SecondhandRecordAlleyShopCrateSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={4010}
      />
      {!loc.moving ? (
        <Box size={[0.28, 0.28, 0.014]} pos={[0.04, 1.02, -0.24]} rot={[-0.22, 0.36, 0.04]} color="#C89E56" />
      ) : null}
    </Stage>
  );
};

/** Shot 11 — Autumn Park Stone-Wall Path: Gathering Naturally Fallen Rustic Dry Twigs */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.82, 0.02, -0.86], [0.08, 0.02, -1.06], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.squatDown,
    faceTargetRotY: 0.32,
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
      look={G(autumnParkDryTwigsLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.88, 1.38, 2.72],
        to: [0.48, 1.24, 2.36],
        lookFrom: [-0.08, 1.04, -1.16],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <AutumnParkPathGatheringDryTwigsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.28)}
        time={t}
        blinkSeed={4011}
      />
    </Stage>
  );
};

/** Shot 12 — Psychology Concept Plate #3: Mature Solitude & Inner Hearth */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="ĐỈNH CAO TRƯỞNG THÀNH · TĨNH TẠI & KẾT NỐI TỰ DO"
    title="Ngọn Đèn Tự Thân"
    term="Mature Solitude & Effortless Belonging"
    definition="Khi bên trong đã có một bếp lửa ấm tự thân, ở một mình là thưởng thức sự tĩnh tại, còn bước ra giữa mọi người là sẻ chia hơi ấm chứ không phải đi khất thực ánh sáng."
    motif="inner-hearth"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Sunlit Wooden Craft Table: Arranging Bare Dry Branches in Rustic Ceramic Vase */
const S13: ShotFC = ({ q, dur }) => {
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
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(arrangingDryBranchesLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.76, 1.54, 2.68],
        to: [-0.34, 1.46, 2.32],
        lookFrom: [0.08, 1.16, -0.98],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WoodenTableArrangingDryBranchesVaseSet time={t} />
      {/* Table at z=-0.92, d=0.66 -> back edge -1.25; hero at z=-1.37 (12cm clear behind back edge, ZERO clipping!) */}
      <OrganicStickman3D
        pos={[0.06, 0.10, -1.37]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4013}
      />
    </Stage>
  );
};

/** Shot 14 — Golden Dusk Open Window: Placing the Brass Tonearm onto the Old Vinyl Turntable */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0, -0.78], [-0.36, 0, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.44,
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
      look={G(duskWindowTurntableLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.82, 1.56, 2.75],
        to: [-0.28, 1.48, 2.35],
        lookFrom: [0.08, 1.24, -1.16],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DuskWindowVintageTurntableSpinningSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={4014}
      />
    </Stage>
  );
};

/** Shot 15 — Tidy Warm Kitchen: Slow Gooseneck Kettle Tea Pour for One's Own Evening */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.92, 0, -0.82], [-0.18, 0, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.paintStroke,
    faceTargetRotY: 0.34,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.peaceful },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(warmKitchenPourOverLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.96, 1.56, 2.74],
        to: [0.52, 1.48, 2.36],
        lookFrom: [-0.04, 1.20, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <StovetopPourOverKettleWarmKitchenSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={4015}
      />
    </Stage>
  );
};

/** Shot 16 — Twilight Window Armchair: Eyes Gently Closed Listening to Spinning Vinyl & Dry Branches */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.54, face: FACES.warmSmile, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.54, pose: POSES.holdCanToCheek, snap: 0.12 },
      ],
      u
    ),
    t,
    0.26
  );
  return (
    <Stage
      look={G(twilightArmchairVinylLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.78, 1.48, 2.68],
        to: [0.34, 1.42, 2.28],
        lookFrom: [0.06, 1.12, -1.04],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WindowArmchairListeningVinylTwilightSet time={t} />
      <OrganicStickman3D
        pos={[-0.42, 0.10, -0.94]}
        rotY={0.24}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4016}
      />
    </Stage>
  );
};

/** Shot 17 — Green Banker's Lamp Study Desk: Politely Declining Noise & Journaling in Peace */
const S17: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(eveningDeskNotebookLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.72, 1.52, 2.68],
        to: [-0.26, 1.44, 2.30],
        lookFrom: [0.02, 1.15, -1.02],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <EveningDeskPoliteDeclineNotebookSet time={t} />
      {/* Desk at z=-0.96, d=0.66 -> back edge -1.29; hero at z=-1.41 (12cm clear behind back edge, ZERO clipping!) */}
      <OrganicStickman3D
        pos={[-0.04, 0.10, -1.41]}
        rotY={0.05}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4017}
      />
    </Stage>
  );
};

/** Shot 18 — Night Rooftop Terrace Teacup: Solitude Transformed from Prison into Safe Harbor */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.96, 0, -0.58], [-0.08, 0, -1.02], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.leanRailing,
    faceTargetRotY: 0.36,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.peaceful },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(nightTerraceTeacupLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [1.18, 1.56, 2.74],
        to: [0.72, 1.48, 2.38],
        lookFrom: [-0.14, 1.22, -1.65],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <TerraceTeacupListeningToCityHazeSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.28)}
        time={t}
        blinkSeed={4018}
      />
    </Stage>
  );
};

/** Shot 19 — Crisp Morning Sunbeam Casting Dry-Branch Shadow Across Warm Plaster Wall */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.92, 0, -0.86], [0.22, 0, -0.88], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: -0.28,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.peaceful },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(morningBranchShadowRoomLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.74, 1.52, 2.74],
        to: [-0.28, 1.46, 2.38],
        lookFrom: [0.06, 1.24, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitWindowDryBranchShadowMorningSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.pose}
        time={t}
        blinkSeed={4019}
      />
    </Stage>
  );
};

/** Shot 20 — Morning Rush-Hour Downtown Crosswalk: Unhurried Breathing Amidst Flowing Commuters */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.76, 0.08, -0.92], [0.08, 0.08, -0.72], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.28,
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
      look={G(rushHourCrosswalkCalmLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.96, 1.56, 3.12],
        to: [0.46, 1.48, 2.68],
        lookFrom: [-0.04, 1.26, -0.95],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CrosswalkCalmPauseAmidRushingCrowdSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
        time={t}
        blinkSeed={4020}
      />
    </Stage>
  );
};

/** Shot 21 — Sunlit Sidewalk Tea Cart Under Plane Trees: Genuine Unforced Listening */
const S21: ShotFC = ({ q, dur }) => {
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
      look={G(sidewalkTeaCartListeningLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.88, 1.54, 2.86],
        to: [0.42, 1.48, 2.48],
        lookFrom: [-0.08, 1.24, -0.96],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SidewalkTeaCartGenuineListeningSet time={t} />
      <OrganicStickman3D
        pos={[-0.56, 0, -0.82]}
        rotY={0.54}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4021}
      />
      <OrganicStickman3D
        pos={[0.58, 0, -0.86]}
        rotY={-0.72}
        headColor="#ECE4D6"
        hair="stubble"
        face={FACES.happyArc}
        pose={addTalkGesture(POSES.shrug, t + 0.6, 0.62)}
        time={t}
        blinkSeed={4121}
      />
      <SpeechRibbon3D from={[0.42, 1.32, -0.86]} to={[-0.28, 1.30, -0.84]} time={t} amp={0.048} />
    </Stage>
  );
};

/** Shot 22 — Sunlit Brick Courtyard Bench: Reading Open Book Calmly Amid Morning Passersby */
const S22: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.52, pose: POSES.sitBench, snap: 0.12 },
      ],
      u
    ),
    t,
    0.30
  );
  return (
    <Stage
      look={G(sunlitCourtyardBenchBookLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [0.96, 1.72, 2.98],
        to: [0.52, 1.58, 2.56],
        lookFrom: [-0.14, 1.14, -1.12],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitCourtyardBenchBookAmidPassersbySet time={t} />
      <OrganicStickman3D
        pos={[-0.24, 0.10, -0.88]}
        rotY={0.14}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4022}
      />
      <Box size={[0.26, 0.022, 0.18]} pos={[-0.21, 0.86, -0.58]} rot={[0.32, 0.14, 0]} color="#EFE6D4" />
    </Stage>
  );
};

/** Shot 23 — Signature Ling Macro Face Close-Up: Luminous Watery Eyes & Serene Self-Possessed Smile */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.peaceful },
      { at: 0.46, face: { ...FACES.warmSmile, shine: 0.85 }, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(POSES.idle, beatPop(u, 0.46), -0.04),
    t,
    0.26
  );
  return (
    <Stage
      look={G(macroMorningBreezeSmileLook)}
      quality={q}
      dur={dur}
      focus={1.45}
      cam={{
        from: [-0.18, 1.34, 0.96],
        to: [0.06, 1.32, 0.82],
        lookFrom: [0.0, 1.25, -0.55],
        fov: 42,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroWarmSereneSmileMorningBreezeSet time={t} />
      <OrganicStickman3D
        pos={[0.0, 0, -0.55]}
        rotY={0.10}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4023}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale: Effortless Morning Stride Along the Sunlit Boulevard */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.92, 0, -1.45], [0.36, 0, -0.35], u, {
    walkStart: 0.0,
    walkEnd: 0.68,
    stopPose: POSES.idle,
    faceTargetRotY: 0.24,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.70, face: { ...FACES.warmSmile, shine: 0.85 }, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(242,232,212,0.56)">
      <Stage
        look={G(morningBoulevardCraneFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          from: [0.22, 1.66, 3.25],
          to: [0.76, 3.62, 6.15],
          lookFrom: [-0.15, 1.28, -0.95],
          lookTo: [0.12, 1.56, -1.85],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackMorningBoulevardSereneStrideFinaleSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
          time={t}
          blinkSeed={4024}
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
  0.62, 0.58, 0.70, 0.58, 0.58, 0.62,
  0.58, 0.62, 0.70, 0.62, 0.64, 0.70,
  0.58, 0.62, 0.60, 0.60, 0.58, 0.64,
  0.62, 0.62, 0.58, 0.58, 0.60, 0.58,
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

export const Episode40: React.FC<Episode40Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans40(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep40/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence40: React.FC<Episode40Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans40(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
