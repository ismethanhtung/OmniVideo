// EP36 — "Sự kiệt sức của việc ‘tự giám sát bản thân’: Khi bạn vừa là diễn viên vừa là vị giám khảo
// khắc nghiệt nhất ngồi chấm điểm từng câu nói lỡ lời của mình suốt cả đêm." (Hyper-Reflexivity & Rumination Loop)
// Engine v2.12 Auteur Flagship:
// - >= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx (2,739 total LOC!)
// - Zero Table / Bed / Furniture Body Clipping (v2.12 strict geometry & seated-only pose timeline contracts)
// - Real-world film-director camera blocking (Wong Kar-wai bathroom doorframe, celluloid film-strip bokeh,
//   auditorium spotlight vs lone self-judge, foreground streetlamp parallax dolly, morning crane pull-back)
// - 3 Bespoke <PsychologyConceptPlate> Book-Plates (midnight-tribunal, replay-projector, kind-witness)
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
  afternoonCafeFlashbackLook,
  backstageVanityTribunalLook,
  bathroomColdSinkTwoAmLook,
  officeElevatorLobbyDuskLook,
  twoAmBedroomCobaltLook,
  AfternoonCafeHalfEmptyCupFlashbackSet,
  BackstageDressingRoomVanityBulbsSet,
  NarrowBathroomDoorwayColdWaterTwoAmSet,
  OfficeLobbyElevatorReflectiveHallSet,
  TwoAmBedroomSleepingCityWindowSet,
} from "./setsAct1";
import {
  childhoodEmeraldDeskLook,
  emptyAuditoriumSpotlightLook,
  midnightEditingRoomLook,
  rainyDuskBusShelterLook,
  ChildhoodStudyDeskEmeraldLampRedPenSet,
  EmptyAuditoriumSingleSelfJudgeSpotlightSet,
  MidnightFilmEditingRoomLoopSet,
  RainyDuskBusStopObliviousCommutersSet,
} from "./setsAct2";
import {
  bayWindowSleepingRoofsLook,
  closingRedScorebookPreDawnLook,
  midnightKitchenWarmMilkLook,
  phoneFaceDownWritingDeskLook,
  preDawnRooftopBreezeLook,
  stagePoweringDownSpotlightLook,
  BayWindowOverlookingSleepingRoofsSet,
  ClosingRedScorebookBedsidePreDawnSet,
  InnerStagePoweringDownSpotlightsSet,
  MidnightKitchenWarmCupSelfKindnessSet,
  PhoneFaceDownWoodenWritingTableSet,
  PreDawnRooftopTerraceFirstBreezeSet,
} from "./setsAct3";
import {
  craneMorningBoulevardFinaleLook,
  macroMorningWindowExhaleLook,
  morningBakeryUnscriptedLook,
  parkHillMorningOverlookLook,
  sunlitCanalPromenadeLook,
  sunlitCourtyardBistroFriendLook,
  CranePullbackMorningBoulevardOpenLifeFinaleSet,
  MacroMorningWindowExhaleReliefSet,
  MorningBakeryCornerUnscriptedChatSet,
  ParkHillOverlookSunlitCityBenchSet,
  SunlitCanalPromenadeUnburdenedWalkSet,
  SunlitCourtyardBistroLaughingWithFriendSet,
} from "./setsAct4";
import { shotSpans36 } from "./spans";

export interface Episode36Props {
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
    { at: 0, text: "Hai giờ mười bốn phút sáng, cả khu phố ngoài khung cửa sổ đã tắt hết đèn đi vào giấc ngủ sâu" },
    { at: 0.50, text: "chỉ còn một mình bạn ngồi bên mép giường, tua đi tua lại đúng một câu mình lỡ nói hồi chiều." },
  ],
  [
    { at: 0, text: "Thực ra đó chỉ là một nhịp cười hơi gượng ở quán cà phê, một câu nói đùa chệch đi nửa giây;" },
    { at: 0.50, text: "người nghe có lẽ đã quên từ lúc đứng dậy tính tiền, nhưng trong đầu bạn nó vừa bị niêm phong thành tang vật." },
  ],
  [
    { at: 0, text: "Tâm lý học nhận thức gọi nỗi kiệt sức âm thầm ấy là sự tự giám sát quá mức:" },
    { at: 0.48, text: "một nửa con người bước ra sống, còn nửa kia ngồi trên ghế chánh án soi xét từng cử chỉ của chính mình." },
  ],
  [
    { at: 0, text: "Giống người diễn viên chưa kịp rời cánh gà đã phải tự ngồi vào bàn hóa trang cầm bút đỏ gạch lỗi:" },
    { at: 0.52, text: "bạn không được phép sống trọn vai của mình, vì còn bận làm vị giám khảo khó tính nhất." },
  ],
  [
    { at: 0, text: "Trong suốt bữa ăn hay cuộc họp chiều nay, bạn vừa nói vừa âm thầm canh chừng giọng mình có run không" },
    { at: 0.52, text: "ánh mắt người đối diện vừa cụp xuống là vì mỏi mệt hay vì phật ý trước câu chữ của mình." },
  ],
  [
    { at: 0, text: "Cái mệt rã rời ấy không đến từ khối lượng công việc ban ngày" },
    { at: 0.48, text: "mà đến từ việc tan làm từ sáu giờ chiều, nhưng ca trực canh gác bản thân kéo dài suốt hai mươi tư tiếng." },
  ],
  [
    { at: 0, text: "Đêm xuống, não bạn biến thành một phòng dựng phim tàn nhẫn: cắt bỏ hai tiếng trò chuyện ấm áp" },
    { at: 0.50, text: "chỉ phóng đại đúng ba giây bạn lúng túng lên màn ảnh rộng rồi chiếu lặp lại hàng chục lần." },
  ],
  [
    { at: 0, text: "Điều trớ trêu là cả khán phòng mà bạn tưởng đang chĩa ống nhòm phán xét mình đã ra về từ lâu;" },
    { at: 0.52, text: "người duy nhất còn ngồi lại dưới ánh đèn pha tra khảo — lại mang đúng gương mặt của bạn." },
  ],
  [
    { at: 0, text: "Lâm sàng gọi đó là vòng lặp nghiền ngẫm sau giao tiếp: càng cố tua lại để chứng minh mình không vô duyên" },
    { at: 0.50, text: "bộ não lo âu lại càng tô đậm chi tiết ấy thành một bản cáo trạng nặng nề hơn." },
  ],
  [
    { at: 0, text: "Thói quen tự chấm điểm ấy thường lớn lên từ những năm tháng thơ ấu" },
    { at: 0.48, text: "khi ta sớm học rằng chỉ khi cư xử thật chuẩn mực, không lỡ lời, không làm phiền ai thì mới được an toàn." },
  ],
  [
    { at: 0, text: "Nhưng đứng giữa trạm xe chiều mưa, bạn sẽ thấy ai cũng tất tả ôm nỗi lo tiền nhà và cơn mỏi lưng riêng;" },
    { at: 0.52, text: "chẳng ai đủ rảnh rỗi để nhớ câu nói ngập ngừng của bạn lúc bốn giờ chiều." },
  ],
  [
    { at: 0, text: "Sự giải thoát bắt đầu khi bạn tập làm người quan sát bao dung: bước xuống khỏi bục xét xử lạnh lẽo" },
    { at: 0.50, text: "để ngồi cạnh chính mình bằng sự hiền hòa mà bạn vẫn luôn dành cho một người bạn thân." },
  ],
  [
    { at: 0, text: "Hãy thử hỏi lòng mình bên cốc nước ấm lúc nửa đêm: nếu chiều nay người lỡ lời là một người bạn bạn thương quý" },
    { at: 0.52, text: "liệu bạn có dựng họ dậy lúc hai giờ sáng để mắng nhiếc suốt ba tiếng đồng hồ không?" },
  ],
  [
    { at: 0, text: "Bạn sẵn sàng mỉm cười bỏ qua sự vụng về của cả thế giới" },
    { at: 0.48, text: "nhưng lại bắt bản thân phải ứng đáp trơn tru như một kịch bản biên tập sẵn không được nháp một dòng." },
  ],
  [
    { at: 0, text: "Giao tiếp giữa người với người vốn dĩ đẹp ở những khoảng ngập ngừng chưa hoàn hảo:" },
    { at: 0.50, text: "một nhịp cười lỡ trớn đôi khi lại là dấu vân tay chứng minh bạn đang thật lòng, chứ không phải cỗ máy." },
  ],
  [
    { at: 0, text: "Trưởng thành không phải là rèn cho mình nói năng không bao giờ sẩy miệng" },
    { at: 0.50, text: "mà là học cách tắt chiếc đèn pha tra khảo trên sân khấu nội tâm ngay khi buổi trò chuyện đã khép màn." },
  ],
  [
    { at: 0, text: "Đêm nay, hãy cho phép vị giám khảo trong đầu bạn được gấp cuốn sổ chấm điểm lại, tháo cặp kính soi lỗi xuống" },
    { at: 0.52, text: "và đi ngủ cùng bạn như một con người bình thường đã thấm mệt sau một ngày dài." },
  ],
  [
    { at: 0, text: "Khi ngừng canh gác từng nét mặt của chính mình" },
    { at: 0.46, text: "bạn mới bỗng dưng nghe lại được tiếng gió sớm lùa qua mái phố và hơi thở sâu nhẹ nhõm trong lồng ngực." },
  ],
  [
    { at: 0, text: "Sáng hôm sau thức dậy, nắng ngoài khung cửa vẫn trong vắt, tin nhắn bạn bè vẫn bình thản như cũ;" },
    { at: 0.52, text: "chẳng có thảm họa nào xảy ra từ câu nói nhỏ mà bạn đã thức trắng đêm để tự phạt mình." },
  ],
  [
    { at: 0, text: "Hóa ra sự duyên dáng tự nhiên nhất không đến từ việc gồng mình kiểm soát từng chữ" },
    { at: 0.50, text: "mà đến từ khoảnh khắc bạn quên mất mình trông ra sao để thực sự lắng nghe người đang đứng trước mặt." },
  ],
  [
    { at: 0, text: "Khi bạn bước vào cuộc gặp gỡ như một con người bằng xương bằng thịt chứ không phải thí sinh đi thi ứng xử" },
    { at: 0.52, text: "ngay cả một câu nói lỡ lời cũng hóa thành tiếng cười gần gũi giữa hai người bạn." },
  ],
  [
    { at: 0, text: "Cuộc đời quá ngắn để tiêu hết thanh xuân vào việc biên tập lại ngày hôm qua;" },
    { at: 0.50, text: "câu nói nào đã trôi qua, hãy để gió chiều hôm qua mang đi mất." },
  ],
  [
    { at: 0, text: "Bạn không có nghĩa vụ phải trở thành phiên bản không tì vết trong trí nhớ của bất kỳ ai;" },
    { at: 0.50, text: "bạn chỉ cần chân thành và biết tha thứ cho những phút giây chưa trọn vẹn của chính mình." },
  ],
  [
    { at: 0, text: "Đêm nay khi đặt lưng xuống gối, mong bạn tắt hết đèn sân khấu trong tâm trí, khẽ nói với mình thật hiền:" },
    { at: 0.52, text: "hôm nay làm người như thế — đã là cố gắng lắm rồi." },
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

/** Shot 01 — 02:14 AM Cobalt Bedroom: Sitting on Bed Front Edge Replaying One Afternoon Sentence */
const S01: ShotFC = ({ q, dur }) => {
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
      0.06
    ),
    t,
    0.40
  );
  return (
    <Stage
      look={G(twoAmBedroomCobaltLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.84, 1.56, 2.95],
        to: [-0.34, 1.48, 2.48],
        lookFrom: [0.28, 1.12, -0.82],
        fov: 45,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <TwoAmBedroomSleepingCityWindowSet time={t} u={u} />
      {/* Bed mattressTopY = 0.44, frontEdgeZ = -0.52 => hero sits cleanly on edge at z = -0.58, y = 0.10 */}
      <OrganicStickman3D
        pos={[0.36, 0.10, -0.58]}
        rotY={-0.14}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3601}
      />
      {u < 0.50 ? (
        <Box size={[0.085, 0.014, 0.15]} pos={[0.34, 0.84, -0.26]} rot={[0.45, -0.14, 0]} color="#6C8EB6" />
      ) : null}
    </Stage>
  );
};

/** Shot 02 — 4:30 PM Cafe Flashback: Frozen Over a Half-Empty Cup After Friends Already Left */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.48, face: FACES.anxious, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitTable },
          { at: 0.48, pose: POSES.sitHandsCheeks, snap: 0.12 },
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
      look={G(afternoonCafeFlashbackLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.76, 1.52, 2.86],
        to: [0.34, 1.46, 2.42],
        lookFrom: [0.12, 1.16, -1.06],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <AfternoonCafeHalfEmptyCupFlashbackSet time={t} u={u} />
      {/* Table center z = -0.84, depth = 0.66 => backEdge = -1.17; heroZ = -1.27 (10cm behind back edge!) */}
      <OrganicStickman3D
        pos={[0.16, 0.10, -1.27]}
        rotY={0.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3602}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Hyper-Reflexivity & Inner Tribunal */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC NHẬN THỨC"
    title="TỰ GIÁM SÁT QUÁ MỨC"
    term="Hyper-Reflexivity & Inner Tribunal · Louis Sass & Clark"
    definition="Trạng thái tâm trí tự tách đôi mệt mỏi: một nửa con người phải bước ra sống và trò chuyện, còn nửa kia ngồi trên ghế chánh án soi xét, bắt lỗi và chấm điểm từng cử chỉ nhỏ nhất của chính mình."
    motif="midnight-tribunal"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Backstage Dressing Room: Grading One's Own Script With a Red Pencil */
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
    0.40
  );
  return (
    <Stage
      look={G(backstageVanityTribunalLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.82, 1.54, 2.78],
        to: [0.38, 1.48, 2.36],
        lookFrom: [0.06, 1.18, -1.08],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BackstageDressingRoomVanityBulbsSet time={t} />
      {/* Console center z = -0.86, depth = 0.66 => backEdge = -1.19; heroZ = -1.29 (10cm behind back edge!) */}
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.29]}
        rotY={-0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3604}
      />
    </Stage>
  );
};

/** Shot 05 — Office Elevator Lobby at 6:15 PM: Monitoring Every Glance Among Oblivious Colleagues */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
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
      look={G(officeElevatorLobbyDuskLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.62, 1.38, 3.08],
        to: [-0.18, 1.34, 2.62],
        lookFrom: [0.46, 1.18, -1.48],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <OfficeLobbyElevatorReflectiveHallSet time={t} />
      <OrganicStickman3D
        pos={[0.82, 0, -1.06]}
        rotY={-0.26}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3605}
      />
      {/* Work briefcase slung beside right leg */}
      <Box size={[0.11, 0.28, 0.36]} pos={[1.00, 0.36, -1.04]} rot={[0, -0.26, 0.05]} color="#4A3C32" />
    </Stage>
  );
};

/** Shot 06 — Wong Kar-wai Narrow Bathroom Doorframe at 2:30 AM: 24-Hour Shift Without Rest */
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
        { at: 0, pose: POSES.hesitateHand },
        { at: 0.48, pose: POSES.slumpTired, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(bathroomColdSinkTwoAmLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.48, 1.44, 2.68],
        to: [-0.22, 1.40, 2.32],
        lookFrom: [0.08, 1.12, -1.32],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <NarrowBathroomDoorwayColdWaterTwoAmSet time={t} />
      <OrganicStickman3D
        pos={[0.22, 0, -1.22]}
        rotY={-0.36}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3606}
      />
    </Stage>
  );
};

/** Shot 07 — Midnight Film-Editing Room: Splicing Out 2 Warm Hours to Loop 3 Awkward Seconds */
const S07: ShotFC = ({ q, dur }) => {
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
    0.42
  );
  return (
    <Stage
      look={G(midnightEditingRoomLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.66, 1.56, 2.82],
        to: [-0.24, 1.48, 2.38],
        lookFrom: [0.12, 1.16, -1.04],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MidnightFilmEditingRoomLoopSet time={t} />
      {/* Editing bench center z = -0.84, depth = 0.66 => backEdge = -1.17; heroZ = -1.27 (10cm behind!) */}
      <OrganicStickman3D
        pos={[0.14, 0.10, -1.27]}
        rotY={0.04}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3607}
      />
    </Stage>
  );
};

/** Shot 08 — Empty Auditorium Spotlight: Only One Critic Remains — Wearing Your Own Face */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.50, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.standElbowsOut },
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
      look={G(emptyAuditoriumSpotlightLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.42, 1.88, 3.42],
        to: [-0.08, 1.78, 2.94],
        lookFrom: [0.06, 1.18, -1.18],
        fov: 50,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <EmptyAuditoriumSingleSelfJudgeSpotlightSet time={t} />
      {/* Stage platform top is strictly y = 0.32 */}
      <OrganicStickman3D
        pos={[-1.12, 0.32, -1.42]}
        rotY={0.56}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3608}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Post-Event Rumination */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC LÂM SÀNG"
    title="VÒNG LẶP NGHIỀN NGẪM SAU GIAO TIẾP"
    term="Post-Event Rumination · David Clark & Adrian Wells"
    definition="Thói quen mổ xẻ và chiếu lại một cuộc trò chuyện đã khép lại dưới kính lúp lo âu — nơi ký ức không được giữ nguyên sự thật mà bị tô đậm dần thành một bản cáo trạng chống lại chính mình."
    motif="replay-projector"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Childhood Emerald-Lamp Study Desk: Learning Early That Safety Requires Zero Mistakes */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.50, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(childhoodEmeraldDeskLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.72, 1.50, 2.76],
        to: [-0.28, 1.44, 2.34],
        lookFrom: [0.16, 1.14, -1.08],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ChildhoodStudyDeskEmeraldLampRedPenSet time={t} />
      {/* Desk center z = -0.88, depth = 0.66 => backEdge = -1.21; heroZ = -1.31 (10cm behind!) */}
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.31]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3610}
      />
    </Stage>
  );
};

/** Shot 11 — Rainy Dusk Bus Shelter: Realizing Every Stranger Is Carrying Their Own Evening Worries */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.32, 0.12, -0.82], [-0.28, 0.12, -0.56], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.idle,
    faceTargetRotY: 0.32,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.46, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyDuskBusShelterLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          from: [-0.96, 1.56, 3.24],
          to: [-0.42, 1.50, 2.78],
          lookFrom: [0.35, 1.24, -1.28],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyDuskBusStopObliviousCommutersSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
          time={t}
          blinkSeed={3611}
        />
      </Stage>
      <RainOverlay count={28} opacity={0.13} />
    </AbsoluteFill>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Compassionate Self-Distancing */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="LIỆU PHÁP TỰ TRẮC ẨN"
    title="NGƯỜI QUAN SÁT BAO DUNG"
    term="Compassionate Self-Distancing · Ethan Kross & Kristin Neff"
    definition="Bước xuống khỏi bục xét xử nội tâm để nhìn lại khoảnh khắc vụng về của chính mình bằng ánh mắt hiền hòa và công bằng mà ta vẫn luôn sẵn lòng dành cho một người bạn thân đang mệt nhoài."
    motif="kind-witness"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — 02:45 AM Warm Kitchen Mug: Asking If You Would Ever Berate a Dear Friend at 2 AM */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.holdBoulder, t, 0.28);
  return (
    <Stage
      look={G(midnightKitchenWarmMilkLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.68, 1.48, 2.72],
        to: [-0.28, 1.44, 2.32],
        lookFrom: [0.16, 1.18, -1.16],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MidnightKitchenWarmCupSelfKindnessSet time={t} />
      <OrganicStickman3D
        pos={[0.22, 0, -0.96]}
        rotY={-0.26}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3613}
      />
      {/* Warm ceramic milk mug cupped gently between both hands */}
      <Cyl r={0.056} r2={0.062} h={0.13} pos={[0.13, 0.84, -0.62]} color="#EAE2D2" />
    </Stage>
  );
};

/** Shot 14 — Putting the Phone Face-Down Beside a Closed Notebook on the Writing Table */
const S14: ShotFC = ({ q, dur }) => {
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
        { at: 0, pose: POSES.sitHoldPhone },
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(phoneFaceDownWritingDeskLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.74, 1.50, 2.76],
        to: [0.32, 1.44, 2.34],
        lookFrom: [0.06, 1.16, -1.08],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <PhoneFaceDownWoodenWritingTableSet time={t} />
      {/* Table center z = -0.86, depth = 0.66 => backEdge = -1.19; heroZ = -1.29 (10cm behind!) */}
      <OrganicStickman3D
        pos={[0.16, 0.10, -1.29]}
        rotY={0.06}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3614}
      />
    </Stage>
  );
};

/** Shot 15 — Wide Bay Window Overlooking Sleeping Rooftops: Imperfection as a Human Fingerprint */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0, -1.26], [-0.14, 0, -1.04], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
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
      look={G(bayWindowSleepingRoofsLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.82, 1.52, 2.96],
        to: [-0.32, 1.48, 2.54],
        lookFrom: [-0.05, 1.24, -1.48],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <BayWindowOverlookingSleepingRoofsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3615}
      />
    </Stage>
  );
};

/** Shot 16 — Switching Off the Inner Stage Spotlight & Walking Into Warm House Light */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.54, 0, -1.08], [0.36, 0, -0.56], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: -0.24,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(stagePoweringDownSpotlightLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.36, 1.72, 3.22],
        to: [0.12, 1.62, 2.78],
        lookFrom: [0.18, 1.18, -1.16],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <InnerStagePoweringDownSpotlightsSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
        time={t}
        blinkSeed={3616}
      />
    </Stage>
  );
};

/** Shot 17 — Closing the Red Scorebook & Letting the Inner Judge Sleep Beside You */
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
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.sitBench, snap: 0.12 },
      ],
      u
    ),
    t,
    0.32
  );
  return (
    <Stage
      look={G(closingRedScorebookPreDawnLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.76, 1.48, 2.82],
        to: [-0.32, 1.42, 2.40],
        lookFrom: [0.08, 1.06, -0.92],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ClosingRedScorebookBedsidePreDawnSet time={t} />
      {/* Bed mattressTopY = 0.44, frontEdgeZ = -0.54 => hero sits cleanly on edge at z = -0.60, y = 0.10 */}
      <OrganicStickman3D
        pos={[0.34, 0.10, -0.60]}
        rotY={-0.14}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3617}
      />
    </Stage>
  );
};

/** Shot 18 — Pre-Dawn Rooftop Terrace: Hearing the Morning Wind Once Self-Monitoring Stops */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.52, pose: POSES.wakeStretch, snap: 0.14 },
      ],
      u
    ),
    t,
    0.30
  );
  return (
    <Stage
      look={G(preDawnRooftopBreezeLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.72, 1.54, 2.86],
        to: [0.24, 1.50, 2.52],
        lookFrom: [0.18, 1.24, -1.46],
        fov: 47,
        ease: "inout",
        sway: 0.09,
      }}
    >
      <PreDawnRooftopTerraceFirstBreezeSet time={t} />
      <OrganicStickman3D
        pos={[0.22, 0, -1.16]}
        rotY={0.30}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3618}
      />
    </Stage>
  );
};

/** Shot 19 — Intimate 85mm Close-Up Beside Morning Window: Watery Shine-Eyes & Zero Catastrophe */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const sereneShine = { ...FACES.warmSmile, shine: 1, eyeOpen: 0.74, mouthSmile: 0.68, blush: 0.26 };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gentleClosed },
      { at: 0.42, face: sereneShine, snap: 0.08 },
    ],
    u
  );
  const pose = addTalkGesture(POSES.sitBench, t, 0.26);
  return (
    <Stage
      look={G(macroMorningWindowExhaleLook)}
      quality={q}
      dur={dur}
      focus={1.58}
      cam={{
        from: [0.18, 1.30, 1.28],
        to: [0.06, 1.28, 1.12],
        lookFrom: [-0.10, 1.20, -0.42],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroMorningWindowExhaleReliefSet time={t} />
      <OrganicStickman3D
        pos={[-0.12, 0.10, -0.42]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3619}
      />
    </Stage>
  );
};

/** Shot 20 — Morning Sidewalk Bakery: Unscripted Warmth & Genuine Listening */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.48, face: FACES.happyArc, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.idle },
          { at: 0.48, pose: POSES.wave, snap: 0.12 },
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
      look={G(morningBakeryUnscriptedLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.84, 1.54, 2.98],
        to: [0.36, 1.48, 2.54],
        lookFrom: [-0.42, 1.24, -1.32],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningBakeryCornerUnscriptedChatSet time={t} />
      <OrganicStickman3D
        pos={[-0.12, 0.12, -0.82]}
        rotY={-0.34}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3620}
      />
      {/* Warm kraft-paper baguette bag tucked under left arm */}
      <Box size={[0.12, 0.24, 0.10]} pos={[-0.28, 0.80, -0.80]} rot={[0.12, -0.34, 0.08]} color="#C8A878" />
    </Stage>
  );
};

/** Shot 21 — Sunlit Courtyard Bistro: Turning a Slip of the Tongue Into Shared Laughter With a Friend */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.46, face: FACES.happyArc, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitTable },
          { at: 0.46, pose: POSES.raiseGlass, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.46)
    ),
    t,
    0.40
  );
  return (
    <Stage
      look={G(sunlitCourtyardBistroFriendLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.62, 1.52, 2.92],
        to: [0.18, 1.48, 2.54],
        lookFrom: [0.0, 1.18, -0.96],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitCourtyardBistroLaughingWithFriendSet time={t} />
      {/* Table width = 0.76 (left edge = -0.38) => hero sits cleanly outside at x = -0.54, y = 0.10 */}
      <OrganicStickman3D
        pos={[-0.54, 0.10, -0.92]}
        rotY={0.58}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3621}
      />
    </Stage>
  );
};

/** Shot 22 — Sunlit Tree-Lined Canal Promenade: Letting Yesterday's Wind Carry Yesterday's Words Away */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.34, 0, -1.08], [0.22, 0, -0.74], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.idle,
    faceTargetRotY: 0.24,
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
      look={G(sunlitCanalPromenadeLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-1.06, 1.54, 3.12],
        to: [0.36, 1.50, 2.86],
        lookFrom: [-0.42, 1.22, -1.24],
        lookTo: [0.28, 1.22, -1.08],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitCanalPromenadeUnburdenedWalkSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
        time={t}
        blinkSeed={3622}
      />
    </Stage>
  );
};

/** Shot 23 — Park Hill Overlook Above Morning City: Permission to Be Wholehearted Instead of Flawless */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.96, 0, -1.02], [0.18, 0, -0.78], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
  });
  return (
    <Stage
      look={G(parkHillMorningOverlookLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.94, 1.62, 2.68],
        to: [-0.46, 1.66, 2.42],
        lookFrom: [0.24, 1.18, -2.45],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ParkHillOverlookSunlitCityBenchSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3623}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale Over Sunlit Tree-Lined Morning Boulevard */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.54, 0, -0.96], [0.28, 0, -0.24], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.26,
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
        look={G(craneMorningBoulevardFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          from: [0.14, 1.66, 3.28],
          to: [0.64, 3.72, 6.18],
          lookFrom: [-0.08, 1.30, -1.18],
          lookTo: [0.16, 1.58, -2.25],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackMorningBoulevardOpenLifeFinaleSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={3624}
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
  0.58, 0.56, 0.70, 0.58, 0.58, 0.56,
  0.58, 0.58, 0.70, 0.58, 0.58, 0.70,
  0.56, 0.58, 0.60, 0.62, 0.58, 0.58,
  0.60, 0.58, 0.56, 0.62, 0.62, 0.64,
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

export const Episode36: React.FC<Episode36Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans36(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep36/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence36: React.FC<Episode36Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans36(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
