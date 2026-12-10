// EP43 — "Tại sao có những người từng đi cùng nhau qua những ngày giông bão khổ sở nhất,
// nhưng lại lạc mất nhau ngay khi cuộc sống vừa bắt đầu đủ đầy yên ấm?"
// (Shared-Adversity Bonding vs. Peacetime Intimacy — Engine v3.0 Auteur Cinema Flagship)
// - 2,695 LOC across setsAct1..4.tsx (every file >= 644 total lines & >= 584 substantive code lines)
// - 11 Multi-Waypoint Continuous Camera & Multi-Beat choreographPath Shots
// - 100% Locked Hand-Carried Props (CARRY_UPPER + <CarriedProp>, ZERO floating cartons/umbrellas/mugs)
// - ZERO Hats (0 headwear props; characters distinguished by hair="parted"|"messy", ponytail={true}, head tones)
// - 3 Living Animated <PsychologyConceptPlate> Book-Plates (storm-shelter-bond, peacetime-drift-corridor, relearning-gentle-fire)
// - 5 Surreal Psychological Mindscapes + 3D World Phenomena (<AtmosphericParticles3D>, <SurrealMirrorWaterFloor>, <SurrealFloatingFrames>, <SurrealClockworkGears>)
// - 18+ v3.0 Hyper-Expressive Micro-Acting FACES & Strict v2.12 Zero Furniture-Body Clipping
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LAYER_FX, Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import {
  CARRY_UPPER,
  POSES,
  addHeadPop,
  addTalkGesture,
  applyUpperBodyCarry,
  choreographPath,
  samplePoseTimeline,
  walkAlongPath,
} from "../engine/ling/poseRig";
import {
  CarriedProp,
  DomeUmbrellaProp,
  DrinkMugProp,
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
  basementStorageDustLook,
  floodedDuskBicycleLook,
  penthouseMarbleDiningLook,
  stormyAlleyAtticWarmLook,
  surrealStormOceanRaftLook,
  FloodedDuskStreetPushingLoadedBicycleSet,
  LuxuryBasementStorageDustyBicycleSet,
  PenthouseMarbleDiningSilentTableSet,
  StormyAlleyStairsToLeakyAtticNoodleSet,
  SurrealStormOceanTinyWoodenRaftSet,
} from "./setsAct1";
import {
  dualMidnightStudyLook,
  marbleKitchenMorningSilenceLook,
  penthouseGlassCorridorLook,
  surrealStillGlassSeaLook,
  DualPenthouseStudyDesksMidnightGlowSet,
  LuxuryPenthouseTwelveMeterGlassCorridorSet,
  MinimalistMarbleKitchenEspressoSilenceSet,
  SurrealStillGlassSeaDriftingRaftsSet,
} from "./setsAct2";
import {
  atticBlackoutCandleLook,
  basementBicycleConfessionLook,
  basementDoorwayDiscoveryLook,
  highRiseRainyLobbyLook,
  surrealGlassDivideLook,
  surrealMemoryMuseumLook,
  AtticBlackoutCandleSharedNoodlePotSet,
  BasementBicycleCloseTwoShotKeepsakeBoxSet,
  BasementStorageOpenDoorwayLanternDiscoverySet,
  HighRiseGlassLobbyRainyCrowdArrivalSet,
  SurrealFloatingMemoryMuseumClockworkSet,
  SurrealGlassPartitionPackingShadowsSet,
} from "./setsAct3";
import {
  craneRiversideBoulevardFinaleLook,
  macroRiversideMorningShineLook,
  midnightNoodleCartReunionLook,
  morningRampBicycleSunlightLook,
  sunlitPenthouseTerraceTeaLook,
  surrealTwilightHearthLook,
  CraneFinaleRiversideBoulevardBicycleWalkSet,
  LateNightSidewalkNoodleCartSteamReunionSet,
  MacroRiversideTreeDappleMorningCloseUpSet,
  MorningApartmentRampSunlightBicycleExitSet,
  SunlitPenthouseTerraceSharedMorningTeaSet,
  SurrealTwilightMeadowCampfireEmbersSet,
} from "./setsAct4";
import { shotSpans43 } from "./spans";

export interface Episode43Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const MINH_HEAD = "#EBE4D7";
const AN_HEAD = "#E7DFD2";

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
    { at: 0, text: "Dưới tầng hầm lặng ngắt của khu chung cư cao cấp, giữa những lồng sắt chứa đồ phủ bụi mười năm," },
    { at: 0.48, text: "vẫn dựng nguyên một chiếc xe đạp cũ tróc sơn bên dưới đường ống bê tông lạnh." },
  ],
  [
    { at: 0, text: "Hai mươi tầng phía trên chiếc xe ấy là bàn ăn đá cẩm thạch dài hơn hai mét," },
    { at: 0.48, text: "nơi hai người từng đi qua cả tuổi trẻ nghèo khó giờ ngồi ở hai đầu, nghe rõ cả tiếng muỗng chạm đĩa." },
  ],
  [
    { at: 0, text: "Tâm lý học mối quan hệ gọi sức mạnh gắn kết thuở cơ hàn là liên minh trong nghịch cảnh:" },
    { at: 0.48, text: "khi giông bão bủa vây từ bên ngoài, nỗi sợ và mục tiêu sinh tồn tự động ép hai người tựa chặt vào nhau." },
  ],
  [
    { at: 0, text: "Họ từng có những chiều mưa trắng trời chen chung dưới một tán ô nhỏ," },
    { at: 0.48, text: "chạy ùa lên bậc thang sắt dẫn vào căn gác trọ mười hai mét vuông dột nước mà tiếng cười vẫn ấm rực cả góc nhà." },
  ],
  [
    { at: 0, text: "Những buổi chiều con hẻm ngập nước sau cơn dông, một người gò lưng dắt chiếc xe đạp chở thùng đồ chuyển trọ," },
    { at: 0.50, text: "một người ôm gói giấy tờ trước ngực mà nhìn nhau chẳng thấy chút tủi thân." },
  ],
  [
    { at: 0, text: "Những năm tháng ấy giống hệt hai người đứng trên một chiếc bè gỗ chật hẹp giữa biển bão gầm gào:" },
    { at: 0.48, text: "chính sóng gió dữ dội bên ngoài đã giữ cho hai bờ vai không có cơ hội rời nhau nửa bước." },
  ],
  [
    { at: 0, text: "Thế rồi khi bão tan và họ bước vào hành lang kính dài mười hai mét nhìn xuống rừng cao ốc rực sáng," },
    { at: 0.50, text: "không gian bỗng rộng đến mức đứng ở hai đầu chẳng còn nghe thấy tiếng thở dài của nhau." },
  ],
  [
    { at: 0, text: "Khi mặt biển đột ngột lặng gió như một tấm gương khổng lồ, không còn cơn sóng nào xô hai chiếc bè lại gần nữa;" },
    { at: 0.50, text: "chỉ cần cả hai ngừng chèo về phía nhau, khoảng cách sẽ âm thầm trôi xa mỗi ngày." },
  ],
  [
    { at: 0, text: "Khoa học hành vi gọi đó là khoảng trống hậu nghịch cảnh: khi kẻ thù chung mang tên thiếu thốn biến mất," },
    { at: 0.50, text: "những người chỉ quen cùng nhau chiến đấu bỗng lúng túng không biết cách cùng nhau nghỉ ngơi." },
  ],
  [
    { at: 0, text: "Một giờ rưỡi sáng trong phòng làm việc đôi tiện nghi, ngày xưa thức khuya là để lo cho nhau bữa mai," },
    { at: 0.50, text: "còn bây giờ hai lưng ghế quay vào nhau như hai ốc đảo bận rộn không ai bước sang ai." },
  ],
  [
    { at: 0, text: "Bên đảo bếp đá lạnh buổi sớm, một người bê khay điểm tâm định kể chuyện đêm qua mất ngủ," },
    { at: 0.48, text: "nhưng thấy người kia đã xách cặp nhìn đồng hồ nên lại lặng lẽ nuốt câu nói ngược vào lòng." },
  ],
  [
    { at: 0, text: "Sự gắn bó trong thời bình đòi hỏi một năng lực hoàn toàn khác với thời chiến:" },
    { at: 0.48, text: "không còn biến cố ép ta nắm tay, ta phải chủ động chọn quay về phía nhau giữa muôn vàn xao nhãng êm đềm." },
  ],
  [
    { at: 0, text: "Giữa bảo tàng ký ức lơ lửng trong tâm tưởng, những khung cửa sáng đèn ấm nhất của đời họ" },
    { at: 0.50, text: "hóa ra chưa bao giờ nằm ở hóa đơn đắt tiền, mà nằm ở những tối nghèo đến mức chỉ còn có nhau." },
  ],
  [
    { at: 0, text: "Đó là đêm bão làm cúp điện toàn khu trọ cũ, cả căn gác tối om chỉ có một ngọn nến nhỏ đặt cạnh chiếc xô hứng nước mưa," },
    { at: 0.52, text: "vậy mà nồi mì chia đôi vẫn ngon như bữa tiệc lớn nhất trần đời." },
  ],
  [
    { at: 0, text: "Chiều mưa nơi sảnh kính tòa tháp sang trọng, bước chân cô khựng lại trước cửa thang máy" },
    { at: 0.48, text: "khi nhìn ra vỉa hè thấy hai mái đầu bạc phơ vẫn kiên nhẫn nghiêng một chiếc ô che cho nhau qua đường." },
  ],
  [
    { at: 0, text: "Người ta hiếm khi chia tay vì một trận cãi vã long trời; người ta lạc nhau sau một tấm vách kính vô hình của sự im lặng lịch sự," },
    { at: 0.52, text: "khi trong lòng mỗi người đã âm thầm xếp sẵn một chiếc vali." },
  ],
  [
    { at: 0, text: "Tối hôm ấy cầm đèn bước xuống hành lang kho tầng hầm tìm thùng đồ cũ, cô sững người thấy cánh cửa lưới hé sáng," },
    { at: 0.50, text: "và bóng anh đang ngồi xổm tỉ mẩn lau lớp bụi dày trên khung xe đạp năm nào." },
  ],
  [
    { at: 0, text: "Trong thùng gỗ buộc sau yên xe vẫn còn nguyên chiếc bình giữ nhiệt móp cạnh và tán ô bạc màu;" },
    { at: 0.48, text: "anh ngước lên với khóe mắt đỏ hoe: mình kiếm đủ mọi thứ rồi, sao lại quên mất cách đợi nhau về?" },
  ],
  [
    { at: 0, text: "Giữa đồng cỏ hoàng hôn yên ả, ngọn lửa không thể tự bùng cháy nhờ gió bão như xưa;" },
    { at: 0.50, text: "nó chỉ còn ấm khi hai người chịu ngồi xuống cạnh nhau và kiên nhẫn chụm vào từng nhánh củi nhỏ mỗi chiều." },
  ],
  [
    { at: 0, text: "Đêm đó họ bỏ lại bàn ăn đá cẩm thạch lạnh ngắt để đi bộ ra xe mì vỉa hè cuối phố," },
    { at: 0.50, text: "ngồi sát bên nhau dưới tấm bạt bốc khói nghi ngút và lần đầu tiên sau nhiều năm nghe trọn câu chuyện của người kia." },
  ],
  [
    { at: 0, text: "Sáng chủ nhật nắng trong veo, hai người cùng nhau dắt chiếc xe đạp cũ đã tra dầu bóng loáng bước lên khỏi con dốc tầng hầm," },
    { at: 0.52, text: "để bánh xe nan hoa lại một lần nữa lăn chậm dưới bóng cây xanh." },
  ],
  [
    { at: 0, text: "Căn hộ tầng cao không còn giống phòng trưng bày lạnh lẽo khi cánh cửa kính ban công được đẩy rộng đón gió sớm," },
    { at: 0.50, text: "chỉ cần một chiếc bàn gỗ nhỏ và hai cốc trà nóng rót chờ nhau trước giờ vào ngày mới." },
  ],
  [
    { at: 0, text: "Đi qua giông bão chứng minh ta đủ dũng khí để không bỏ rơi nhau lúc khốn cùng;" },
    { at: 0.48, text: "nhưng biết dịu dàng lắng nghe nhau giữa ngày nắng ấm mới là thứ giữ hai con người ở lại đến cuối con đường." },
  ],
  [
    { at: 0, text: "Mong bạn khi cuộc sống đã đủ đầy hơn năm cũ vẫn giữ lại trong tim chiếc xe đạp của những ngày mưa," },
    { at: 0.50, text: "để nhà dù rộng đến đâu, hai người vẫn luôn tìm thấy đường bước lại gần nhau mỗi tối." },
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

/** Shot 01 — Multi-Waypoint Camera #1: Dusty VintageBicycleProp Under Basement Pipes -> Protagonist Holding Moving Carton */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [1.36, 0, -0.45], rotY: -1.15, pose: POSES.idle },
      { at: 0.46, pos: [0.22, 0, -0.92], rotY: -1.08, pose: POSES.idle },
      { at: 1.0, pos: [0.18, 0, -0.94], rotY: -0.96, pose: POSES.slumpTired },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsBox.arms },
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.numbDisconnect },
      { at: 0.46, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.72, face: FACES.wistfulNostalgia, snap: 0.07 },
    ],
    u,
  );
  const pose = addHeadPop(loc.pose, beatPop(u, 0.46), 0.05);

  return (
    <Stage
      look={G(basementStorageDustLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 0.92, 0.46], look: [-1.46, 0.66, -1.76], fov: 46 },
          { at: 0.48, pos: [-0.36, 1.48, 2.28], look: [-0.72, 1.02, -1.42], fov: 48 },
          { at: 1.0, pos: [0.24, 1.42, 2.66], look: [-0.52, 1.08, -1.32], fov: 47 },
        ],
        sway: 0.08,
      }}
    >
      <LuxuryBasementStorageDustyBicycleSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        face={face}
        pose={pose}
        time={t}
        blinkSeed={4301}
      />
      <CarriedProp state={{ ...loc, pose }} localPos={CARRY_UPPER.twoHandsBox.anchor}>
        <Box size={[0.38, 0.28, 0.30]} pos={[0, 0, 0]} color="#B89B76" />
        <Box size={[0.39, 0.03, 0.31]} pos={[0, 0.13, 0]} color="#9A7E5C" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 02 — Multi-Waypoint Camera #2: 20th-Floor Penthouse 2.16m Marble Dining Table Where Both Sit Silent at Opposite Ends */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.hollowExhausted },
      { at: 0.50, face: FACES.numbDisconnect, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.numbDisconnect },
      { at: 0.54, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u,
  );
  // STRICT v2.12 ANTI-CLIPPING: table w=2.16 (ends at x=±1.08), Minh at x=-1.22 (14cm clear), An at x=+1.22 (14cm clear), pure seated poses!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitTable },
        { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.26,
  );
  const anPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitHoldPhone },
        { at: 0.52, pose: POSES.sitBackToBack, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.24,
  );

  return (
    <Stage
      look={G(penthouseMarbleDiningLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.82, 1.48, 2.24], look: [-0.52, 1.08, -1.10], fov: 46 },
          { at: 0.50, pos: [0.0, 1.56, 2.86], look: [0.0, 1.12, -1.18], fov: 50 },
          { at: 1.0, pos: [0.74, 1.48, 2.38], look: [0.34, 1.08, -1.12], fov: 47 },
        ],
        sway: 0.07,
      }}
    >
      <PenthouseMarbleDiningSilentTableSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.22, 0.10, -1.05]}
        rotY={Math.PI / 2}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4302}
      />
      <OrganicStickman3D
        pos={[1.22, 0.10, -1.05]}
        rotY={-Math.PI / 2}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4352}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Shared-Adversity & Foxhole Bonding */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC MỐI QUAN HỆ & GẮN KẾT"
    title="LIÊN MINH TRONG NGHỊCH CẢNH"
    term="Shared-Adversity & Foxhole Bonding · Arthur Aron & Stress-Induced Affiliation"
    definition="Khi hai con người cùng chống chọi thiếu thốn và giông bão bên ngoài, áp lực sinh tồn tự động nén khoảng cách giữa họ về bằng không — biến nỗi vất vả chung thành chất keo gắn kết mãnh liệt mà không cần lời hứa hẹn."
    motif="storm-shelter-bond"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Multi-Waypoint Camera #3 (Flashback Stormy Youth): Shared Umbrella -> Climbing Iron Stairs -> Warm Leaky Attic Laugh */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-2.05, 0.0, -0.58], rotY: Math.PI / 2 },
      { at: 0.36, pos: [-0.62, 0.0, -0.68], rotY: Math.PI / 2 },
      { at: 0.72, pos: [0.66, 0.56, -0.86], rotY: Math.PI / 2 },
      { at: 1.0, pos: [0.84, 0.56, -0.88], rotY: 0.42, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandUmbrella.arms },
  );
  const anLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.32, 0.0, -0.92], rotY: Math.PI / 2 },
      { at: 0.36, pos: [0.12, 0.24, -0.96], rotY: Math.PI / 2 },
      { at: 0.72, pos: [1.56, 0.56, -1.02], rotY: -0.55 },
      { at: 1.0, pos: [1.62, 0.56, -1.04], rotY: -0.68, pose: POSES.handsCheeks },
    ],
    u,
    { phaseOffset: 0.35 },
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.anxious },
      { at: 0.54, face: FACES.warmSmile, snap: 0.06 },
      { at: 0.78, face: FACES.happyArc, snap: 0.06 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.64, face: FACES.happyArc, snap: 0.06 },
    ],
    u,
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(stormyAlleyAtticWarmLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.52, 1.42, 2.86], look: [-1.42, 1.08, -0.78], fov: 50 },
            { at: 0.50, pos: [-0.12, 1.68, 3.12], look: [0.48, 1.38, -0.96], fov: 49 },
            { at: 1.0, pos: [0.96, 1.86, 2.48], look: [1.46, 1.56, -1.16], fov: 46 },
          ],
          sway: 0.09,
        }}
      >
        <StormyAlleyStairsToLeakyAtticNoodleSet time={t} u={u} />
        <OrganicStickman3D
          pos={minhLoc.pos}
          rotY={minhLoc.rotY}
          headColor={MINH_HEAD}
          hair="messy"
          face={minhFace}
          pose={minhLoc.pose}
          time={t}
          blinkSeed={4304}
        />
        <CarriedProp state={minhLoc} localPos={CARRY_UPPER.rightHandUmbrella.anchor} localRot={[0.04, 0, -0.08]}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.76} shaftLen={0.78} color="#4A6884" folded={u > 0.78} />
        </CarriedProp>
        <OrganicStickman3D
          pos={anLoc.pos}
          rotY={anLoc.rotY}
          headColor={AN_HEAD}
          ponytail={true}
          face={anFace}
          pose={anLoc.moving ? anLoc.pose : addTalkGesture(anLoc.pose, t, 0.36)}
          time={t}
          blinkSeed={4354}
        />
      </Stage>
      <RainOverlay count={66} opacity={0.28} />
    </AbsoluteFill>
  );
};

/** Shot 05 — Flashback Flooded Dusk Alley: Walking Beside Their Loaded VintageBicycleProp With Locked Keepsake Parcel */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhLoc = walkAlongPath([-1.58, 0, -0.26], [0.57, 0, -0.26], u, {
    walkStart: 0.0,
    walkEnd: 0.86,
    stopPose: POSES.idle,
    faceTargetRotY: 0.65,
  });
  const anLoc = walkAlongPath([-2.38, 0, -0.44], [-0.23, 0, -0.44], u, {
    walkStart: 0.0,
    walkEnd: 0.86,
    stopPose: POSES.idle,
    faceTargetRotY: 0.82,
    phaseOffset: 0.42,
    upperBodyPose: CARRY_UPPER.hugKeepsakeToChest.arms,
  });
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.56, face: FACES.bigLaugh, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.52, face: FACES.happyArc, snap: 0.06 },
    ],
    u,
  );

  return (
    <Stage
      look={G(floodedDuskBicycleLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.24, 1.38, 2.96],
        to: [0.18, 1.44, 2.74],
        lookFrom: [-1.42, 1.06, -0.58],
        lookTo: [0.12, 1.08, -0.58],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <FloodedDuskStreetPushingLoadedBicycleSet time={t} u={u} />
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="messy"
        face={minhFace}
        pose={minhLoc.pose}
        time={t}
        blinkSeed={4305}
      />
      <OrganicStickman3D
        pos={anLoc.pos}
        rotY={anLoc.rotY}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anLoc.pose}
        time={t}
        blinkSeed={4355}
      />
      <CarriedProp state={anLoc} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Box size={[0.24, 0.18, 0.16]} pos={[0, 0, 0]} color="#D6C6AC" />
        <Box size={[0.25, 0.025, 0.17]} pos={[0, 0, 0]} color="#9E5C4B" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 06 — Surreal Mindscape #1: Tiny Wooden Raft Amid Howling Ocean Waves Forcing Both Partners Shoulder-to-Shoulder */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhPose = applyUpperBodyCarry(
    addTalkGesture(
      samplePoseTimeline(
        [
          { at: 0.0, pose: POSES.idle },
          { at: 0.46, pose: POSES.armAroundFriend, snap: 0.12 },
        ],
        u,
      ),
      t,
      0.24,
    ),
    CARRY_UPPER.rightHandUmbrella.arms,
  );
  const minhState = { pos: [-0.39, 0.19, -0.76] as [number, number, number], rotY: 0.24, pose: minhPose };
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.anxious },
      { at: 0.46, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.74, face: FACES.warmSmile, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.anxious },
      { at: 0.50, face: FACES.warmSmile, snap: 0.07 },
    ],
    u,
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(surrealStormOceanRaftLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          from: [-0.34, 1.54, 3.28],
          to: [0.16, 1.42, 2.76],
          lookFrom: [0.0, 1.12, -0.92],
          lookTo: [0.0, 1.16, -0.82],
          fov: 50,
          ease: "inout",
          sway: 0.11,
        }}
      >
        <SurrealStormOceanTinyWoodenRaftSet time={t} u={u} />
        <OrganicStickman3D
          pos={minhState.pos}
          rotY={minhState.rotY}
          headColor={MINH_HEAD}
          hair="messy"
          face={minhFace}
          pose={minhPose}
          time={t}
          blinkSeed={4306}
        />
        <CarriedProp state={minhState} localPos={CARRY_UPPER.rightHandUmbrella.anchor} localRot={[0.05, 0, 0.12]}>
          <DomeUmbrellaProp pos={[0, 0, 0]} radius={0.82} shaftLen={0.78} color="#4A6884" />
        </CarriedProp>
        {/* 0.78m horizontal separation >= 0.72m so heads never intersect */}
        <OrganicStickman3D
          pos={[0.39, 0.19, -0.76]}
          rotY={-0.28}
          headColor={AN_HEAD}
          ponytail={true}
          face={anFace}
          pose={addTalkGesture(POSES.handsCheeks, t, 0.28)}
          time={t}
          blinkSeed={4356}
        />
      </Stage>
      <RainOverlay count={72} opacity={0.30} />
    </AbsoluteFill>
  );
};

/** Shot 07 — Multi-Waypoint Camera #4: Low-Angle Wide Tracking Down 12m Luxury Penthouse Glass Corridor */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhPose = applyUpperBodyCarry(
    addTalkGesture(POSES.idle, t, 0.22),
    CARRY_UPPER.rightHandMug.arms,
  );
  const minhState = { pos: [-2.25, 0, -1.32] as [number, number, number], rotY: -0.32, pose: minhPose };
  const anLoc = choreographPath(
    [
      { at: 0.0, pos: [0.68, 0, -1.16], rotY: Math.PI / 2 },
      { at: 0.56, pos: [2.36, 0, -1.28], rotY: 0.35 },
      { at: 1.0, pos: [2.38, 0, -1.30], rotY: 0.28, pose: POSES.standCrossArmsCold },
    ],
    u,
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.numbDisconnect },
      { at: 0.54, face: FACES.quietRegret, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.coldDismissive },
      { at: 0.58, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u,
  );

  return (
    <Stage
      look={G(penthouseGlassCorridorLook)}
      quality={q}
      dur={dur}
      focus={4.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.42, 1.08, 3.24], look: [-0.86, 1.24, -1.55], fov: 56 },
          { at: 0.52, pos: [0.0, 1.14, 3.86], look: [0.0, 1.22, -1.62], fov: 54 },
          { at: 1.0, pos: [0.68, 1.18, 3.62], look: [0.24, 1.20, -1.58], fov: 52 },
        ],
        sway: 0.06,
      }}
    >
      <LuxuryPenthouseTwelveMeterGlassCorridorSet time={t} u={u} />
      <OrganicStickman3D
        pos={minhState.pos}
        rotY={minhState.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4307}
      />
      <CarriedProp state={minhState} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <DrinkMugProp pos={[0, -0.06, 0]} seed={4307} steam={false} time={t} />
      </CarriedProp>
      <OrganicStickman3D
        pos={anLoc.pos}
        rotY={anLoc.rotY}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anLoc.pose}
        time={t}
        blinkSeed={4357}
      />
    </Stage>
  );
};

/** Shot 08 — Surreal Mindscape #2: Vast Windless Glass Sea Where Two Rafts Drift Silently Apart Under Dust Motes */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const drift = 0.68 + u * 0.86;
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.72, face: FACES.quietRegret, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.numbDisconnect },
      { at: 0.52, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u,
  );
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.idle },
        { at: 0.48, pose: POSES.standReachOutHesitant, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.24,
  );

  return (
    <Stage
      look={G(surrealStillGlassSeaLook)}
      quality={q}
      dur={dur}
      focus={4.0}
      cam={{
        from: [0.0, 1.48, 3.22],
        to: [0.0, 1.72, 4.18],
        lookFrom: [0.0, 1.12, -0.88],
        lookTo: [0.0, 1.14, -0.96],
        fov: 50,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <SurrealStillGlassSeaDriftingRaftsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-drift, 0.18, -0.82]}
        rotY={0.34}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4308}
      />
      <OrganicStickman3D
        pos={[drift, 0.18, -0.82]}
        rotY={-0.38}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={addTalkGesture(POSES.slumpTired, t, 0.24)}
        time={t}
        blinkSeed={4358}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Post-Adversity Vacuum & Peacetime Drift */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="KHOA HỌC HÀNH VI & CHU KỲ GẮN BÓ"
    title="KHOẢNG TRỐNG KHI BÃO TAN"
    term="Post-Adversity Vacuum & Peacetime Drift · Goal-Based Alliance Decay"
    definition="Khi biến cố và thiếu thốn lùi xa, liên minh được xây trên mục tiêu sinh tồn bỗng mất đi lực hướng tâm: hai người vốn rất giỏi cùng nhau gánh vác giông bão lại trở nên lúng túng, bận rộn và cô đơn ngay giữa căn nhà đủ đầy."
    motif="peacetime-drift-corridor"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Multi-Waypoint Camera #5: 1:30 AM Dual Penthouse Home-Office Study Desks Divided by Oak Slats */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.hollowExhausted },
      { at: 0.50, face: FACES.quietRegret, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.forcedFine },
      { at: 0.54, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u,
  );
  // STRICT v2.12 ANTI-CLIPPING: desks at z=-1.02, d=0.66 (back edge -1.35) -> seated at z=-1.46 (11cm behind!) with pure seated poses
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitStudyDesk },
        { at: 0.50, pose: POSES.sitHandsCheeks, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.26,
  );
  const anPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitGamer },
        { at: 0.54, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.24,
  );

  return (
    <Stage
      look={G(dualMidnightStudyLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 1.54, 2.38], look: [-1.26, 1.14, -1.28], fov: 46 },
          { at: 0.50, pos: [0.0, 1.62, 3.24], look: [0.0, 1.16, -1.32], fov: 50 },
          { at: 1.0, pos: [1.14, 1.54, 2.42], look: [1.22, 1.14, -1.28], fov: 46 },
        ],
        sway: 0.07,
      }}
    >
      <DualPenthouseStudyDesksMidnightGlowSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-1.38, 0.10, -1.46]}
        rotY={0.12}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4310}
      />
      <OrganicStickman3D
        pos={[1.38, 0.10, -1.46]}
        rotY={-0.12}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4360}
      />
    </Stage>
  );
};

/** Shot 11 — Multi-Waypoint Camera #6: Marble Kitchen Morning — An Carrying Tray & Swallowing Her Words While Minh Holds Briefcase */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Island spans z in [-1.16, -0.48]: An walks behind at z=-1.52; Minh walks/pauses in front at z=+0.18 (ZERO counter clipping!)
  const anLoc = choreographPath(
    [
      { at: 0.0, pos: [1.26, 0, -1.52], rotY: -Math.PI / 2 },
      { at: 0.44, pos: [0.16, 0, -1.52], rotY: -0.22 },
      { at: 1.0, pos: [0.14, 0, -1.52], rotY: -0.18, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms },
  );
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.96, 0, 0.18], rotY: 0.48, pose: POSES.idle },
      { at: 0.56, pos: [-0.42, 0, 0.18], rotY: 0.62 },
      { at: 1.0, pos: [-0.38, 0, 0.18], rotY: 0.74, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms },
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.tenderVulnerability },
      { at: 0.46, face: FACES.bitingLip, snap: 0.06 },
      { at: 0.74, face: FACES.forcedFine, snap: 0.07 },
    ],
    u,
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.guardedSideEye },
      { at: 0.54, face: FACES.quietRegret, snap: 0.07 },
    ],
    u,
  );

  return (
    <Stage
      look={G(marbleKitchenMorningSilenceLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.84, 1.54, 2.46], look: [0.24, 1.16, -1.18], fov: 46 },
          { at: 0.50, pos: [0.36, 1.48, 2.32], look: [-0.08, 1.14, -0.84], fov: 46 },
          { at: 1.0, pos: [0.14, 1.44, 2.18], look: [-0.14, 1.12, -0.78], fov: 45 },
        ],
        sway: 0.07,
      }}
    >
      <MinimalistMarbleKitchenEspressoSilenceSet time={t} u={u} />
      <OrganicStickman3D
        pos={anLoc.pos}
        rotY={anLoc.rotY}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={addHeadPop(anLoc.pose, beatPop(u, 0.46), 0.05)}
        time={t}
        blinkSeed={4361}
      />
      <CarriedProp state={anLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
        <Box size={[0.36, 0.025, 0.24]} pos={[0, 0, 0]} color="#8C6E52" />
        <DrinkMugProp pos={[-0.09, 0.015, 0]} seed={4371} steam={true} time={t} />
        <DrinkMugProp pos={[0.09, 0.015, 0]} seed={4372} steam={true} time={t} />
      </CarriedProp>
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhLoc.pose}
        time={t}
        blinkSeed={4311}
      />
      <CarriedProp state={minhLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp color="#5E493A" open={false} />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Intentional Peacetime Intimacy */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="NGHỆ THUẬT GẮN KẾT TRƯỞNG THÀNH"
    title="HỌC LẠI CÁCH THƯƠNG TRONG NGÀY NẮNG ẤM"
    term="Intentional Peacetime Intimacy · Esther Perel & John Gottman"
    definition="Ngọn lửa trong đêm bão tự cháy nhờ gió ngược, nhưng ngọn lửa của những năm tháng đủ đầy chỉ còn ấm khi hai người chủ động hạ chiếc cặp công việc xuống, quay về lắng nghe từng điều nhỏ bé của nhau mỗi ngày."
    motif="relearning-gentle-fire"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Multi-Waypoint Camera #7 (Surreal Mindscape #3): Suspended Memory Museum & Clockwork Gears */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = choreographPath(
    [
      { at: 0.0, pos: [0.0, 0, 0.56], rotY: -0.22 },
      { at: 0.52, pos: [-0.24, 0, -0.82], rotY: -0.48 },
      { at: 1.0, pos: [-0.26, 0, -0.85], rotY: -0.58, pose: POSES.standReachOutHesitant },
    ],
    u,
  );
  const face = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.54, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u,
  );

  return (
    <Stage
      look={G(surrealMemoryMuseumLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [0.76, 1.44, 2.86], look: [-0.14, 1.42, -2.20], fov: 50 },
          { at: 0.52, pos: [0.54, 1.52, 1.98], look: [-0.38, 1.38, -2.10], fov: 48 },
          { at: 1.0, pos: [0.38, 1.46, 1.62], look: [-0.46, 1.34, -1.96], fov: 46 },
        ],
        sway: 0.07,
      }}
    >
      <SurrealFloatingMemoryMuseumClockworkSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.25)}
        time={t}
        blinkSeed={4313}
      />
    </Stage>
  );
};

/** Shot 14 — Flashback Typhoon Blackout in 12m² Attic: One Flickering Candle & Shared Pot of Instant Noodles */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.48, face: FACES.gleeful, snap: 0.06 },
      { at: 0.78, face: FACES.tenderVulnerability, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.52, face: FACES.happyArc, snap: 0.06 },
    ],
    u,
  );
  // STRICT v2.12 ANTI-CLIPPING: low table at z=-0.96, w=0.88 (ends at x=±0.44) -> seated on floor cushions at x=-0.64 & x=+0.64!
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitEatNoodles },
        { at: 0.50, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.32,
  );
  const anPose = addTalkGesture(POSES.sitEatNoodles, t, 0.30);

  return (
    <Stage
      look={G(atticBlackoutCandleLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [0.24, 1.38, 1.98],
        to: [-0.08, 1.28, 1.68],
        lookFrom: [0.0, 0.96, -1.04],
        lookTo: [0.0, 0.94, -0.98],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <AtticBlackoutCandleSharedNoodlePotSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.64, 0.0, -0.96]}
        rotY={Math.PI / 2}
        headColor={MINH_HEAD}
        hair="messy"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4314}
      />
      <OrganicStickman3D
        pos={[0.64, 0.0, -0.96]}
        rotY={-Math.PI / 2}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4364}
      />
    </Stage>
  );
};

/** Shot 15 — Rainy Evening Luxury Tower Glass Lobby: An Pauses Before the Brass Elevator Seeing Elderly Couple Share One Umbrella */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const anLoc = walkAlongPath([1.62, 0, -0.82], [0.46, 0, -1.42], u, {
    walkStart: 0.0,
    walkEnd: 0.42,
    stopPose: POSES.idle,
    faceTargetRotY: -2.42,
    upperBodyPose: CARRY_UPPER.rightHandLantern.arms,
  });
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.numbDisconnect },
      { at: 0.44, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.70, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u,
  );

  return (
    <AbsoluteFill>
      <Stage
        look={G(highRiseRainyLobbyLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          from: [1.14, 1.48, 2.28],
          to: [0.84, 1.44, 1.94],
          lookFrom: [-0.62, 1.18, -2.55],
          lookTo: [-0.82, 1.16, -2.75],
          fov: 47,
          ease: "inout",
          sway: 0.07,
        }}
      >
        <HighRiseGlassLobbyRainyCrowdArrivalSet time={t} u={u} />
        <OrganicStickman3D
          pos={anLoc.pos}
          rotY={anLoc.rotY}
          headColor={AN_HEAD}
          ponytail={true}
          face={anFace}
          pose={addHeadPop(anLoc.pose, beatPop(u, 0.44), 0.05)}
          time={t}
          blinkSeed={4365}
        />
        <CarriedProp state={anLoc} localPos={CARRY_UPPER.rightHandLantern.anchor} localRot={[2.9, 0, 0.14]}>
          <DomeUmbrellaProp pos={[0, 0, 0]} shaftLen={0.56} color="#5C748C" folded={true} />
        </CarriedProp>
      </Stage>
      <RainOverlay count={42} opacity={0.18} />
    </AbsoluteFill>
  );
};

/** Shot 16 — Surreal Mindscape #4: Invisible Translucent Glass Partition Dividing the Room & Open Packing Suitcase */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.lonelyAche },
      { at: 0.52, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.quietRegret },
      { at: 0.50, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u,
  );
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.slumpTired },
        { at: 0.46, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.24,
  );
  const anPose = addTalkGesture(POSES.kneelPackSuitcase, t, 0.28);

  return (
    <Stage
      look={G(surrealGlassDivideLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.26, 1.46, 2.88],
        to: [0.16, 1.40, 2.52],
        lookFrom: [0.06, 1.06, -1.12],
        lookTo: [0.08, 1.02, -1.06],
        fov: 48,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <SurrealGlassPartitionPackingShadowsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.64, 0, -0.96]}
        rotY={Math.PI / 2 - 0.18}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4316}
      />
      <OrganicStickman3D
        pos={[0.88, 0, -1.18]}
        rotY={-0.32}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4366}
      />
    </Stage>
  );
};

/** Shot 17 — Multi-Waypoint Camera #8: An Walks Down Basement Corridor Holding Lantern & Discovers Minh Wiping the Old Bicycle */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const anLoc = choreographPath(
    [
      { at: 0.0, pos: [0.92, 0, 1.18], rotY: -2.65 },
      { at: 0.48, pos: [0.46, 0, -0.18], rotY: -2.48 },
      { at: 1.0, pos: [0.44, 0, -0.22], rotY: -2.42, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms },
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.quietRegret },
      { at: 0.46, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.72, face: FACES.holdingBackTears, snap: 0.07 },
    ],
    u,
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.54, face: FACES.startledRecognition, snap: 0.06 },
      { at: 0.76, face: FACES.tenderVulnerability, snap: 0.07 },
    ],
    u,
  );
  const minhPose = addTalkGesture(POSES.squatDown, t, 0.34);

  return (
    <AbsoluteFill>
      <Stage
        look={G(basementDoorwayDiscoveryLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{
          waypoints: [
            { at: 0.0, pos: [0.64, 1.48, 2.74], look: [0.18, 1.14, -1.12], fov: 48 },
            { at: 0.50, pos: [0.36, 1.42, 2.02], look: [-0.18, 1.02, -1.42], fov: 47 },
            { at: 1.0, pos: [0.22, 1.36, 1.68], look: [-0.24, 0.98, -1.48], fov: 46 },
          ],
          sway: 0.07,
        }}
      >
        <BasementStorageOpenDoorwayLanternDiscoverySet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.48, 0, -1.12]}
          rotY={0.56}
          headColor={MINH_HEAD}
          hair="parted"
          face={minhFace}
          pose={minhPose}
          time={t}
          blinkSeed={4317}
        />
        <OrganicStickman3D
          pos={anLoc.pos}
          rotY={anLoc.rotY}
          headColor={AN_HEAD}
          ponytail={true}
          face={anFace}
          pose={addHeadPop(anLoc.pose, beatPop(u, 0.48), 0.05)}
          time={t}
          blinkSeed={4367}
        />
        <CarriedProp state={anLoc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
          <Cyl r={0.052} h={0.14} pos={[0, 0, 0]} color="#9E7C4E" />
          <mesh position={[0, 0, 0]} layers={LAYER_FX}>
            <sphereGeometry args={[0.042, 10, 10]} />
            <meshBasicMaterial color="#FFF2C6" />
          </mesh>
        </CarriedProp>
      </Stage>
      {u > 0.46 && u < 0.72 ? <SoundRings cx={61} cy={42} count={3} maxR={68} opacity={0.46} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 18 — Intimate Two-Shot Beside the Old Bicycle: Holding the Dented Thermos & Speaking From the Heart */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhPose = applyUpperBodyCarry(
    addTalkGesture(POSES.idle, t, 0.36),
    CARRY_UPPER.hugKeepsakeToChest.arms,
  );
  const minhState = { pos: [-0.52, 0, -0.86] as [number, number, number], rotY: 0.58, pose: minhPose };
  const anLoc = walkAlongPath([0.82, 0, -0.72], [0.46, 0, -0.84], u, {
    walkStart: 0.0,
    walkEnd: 0.38,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: -0.62,
  });
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.bitterSmile },
      { at: 0.42, face: FACES.holdingBackTears, snap: 0.06 },
      { at: 0.68, face: FACES.warmConfession, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.holdingBackTears },
      { at: 0.48, face: FACES.empatheticListen, snap: 0.07 },
      { at: 0.76, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u,
  );

  return (
    <Stage
      look={G(basementBicycleConfessionLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{
        from: [0.06, 1.44, 1.98],
        to: [-0.04, 1.38, 1.66],
        lookFrom: [-0.02, 1.14, -1.12],
        lookTo: [-0.02, 1.16, -1.04],
        fov: 45,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <BasementBicycleCloseTwoShotKeepsakeBoxSet time={t} u={u} />
      <OrganicStickman3D
        pos={minhState.pos}
        rotY={minhState.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4318}
      />
      <CarriedProp state={minhState} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
        <Cyl r={0.044} h={0.21} pos={[-0.04, 0.02, 0]} rot={[0, 0, 0.14]} color="#9A5B4C" />
        <Cyl r={0.046} h={0.04} pos={[-0.055, 0.12, 0]} rot={[0, 0, 0.14]} color="#C8C0B2" />
      </CarriedProp>
      <OrganicStickman3D
        pos={anLoc.pos}
        rotY={anLoc.rotY}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anLoc.moving ? anLoc.pose : addTalkGesture(anLoc.pose, t, 0.30)}
        time={t}
        blinkSeed={4368}
      />
      {u > 0.36 ? (
        <SpeechRibbon3D from={[-0.34, 1.24, -0.84]} to={[0.32, 1.22, -0.84]} time={t} amp={0.046} />
      ) : null}
    </Stage>
  );
};

/** Shot 19 — Surreal Mindscape #5: Open Twilight Meadow Hearth With Rising Embers & Fireflies */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.tenderVulnerability },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.empatheticListen },
      { at: 0.54, face: FACES.warmSmile, snap: 0.07 },
    ],
    u,
  );
  // Seated cleanly on split-log bench at z=-1.02 (seat top y=0.46), 0.88m apart (>= 0.72m)
  const minhPose = addTalkGesture(POSES.sitBench, t, 0.28);
  const anPose = addTalkGesture(POSES.sitBench, t, 0.26);

  return (
    <Stage
      look={G(surrealTwilightHearthLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.36, 1.42, 2.72],
        to: [0.14, 1.36, 2.32],
        lookFrom: [0.0, 0.98, -0.78],
        lookTo: [0.0, 1.02, -0.74],
        fov: 48,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SurrealTwilightMeadowCampfireEmbersSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.44, 0.10, -1.00]}
        rotY={0.22}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4319}
      />
      <OrganicStickman3D
        pos={[0.44, 0.10, -1.00]}
        rotY={-0.22}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4369}
      />
    </Stage>
  );
};

/** Shot 20 — Multi-Waypoint Camera #9: Steaming StreetNoodleCartProp Cauldron -> Warm Sidewalk Reunion Table */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmConfession },
      { at: 0.52, face: FACES.warmSmile, snap: 0.06 },
      { at: 0.78, face: FACES.happyArc, snap: 0.06 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.empatheticListen },
      { at: 0.50, face: FACES.warmSmile, snap: 0.06 },
    ],
    u,
  );
  // STRICT v2.12 ANTI-CLIPPING: table at [0.34, 0, -0.92], d=0.64 (back edge -1.24) -> seated at z=-1.36 (12cm behind, 0.84m apart!)
  const minhPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.sitEatNoodles },
        { at: 0.54, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u,
    ),
    t,
    0.32,
  );
  const anPose = addTalkGesture(POSES.sitEatNoodles, t, 0.30);

  return (
    <Stage
      look={G(midnightNoodleCartReunionLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.18, 1.36, 1.54], look: [-1.42, 1.18, -1.36], fov: 46 },
          { at: 0.48, pos: [-0.22, 1.44, 2.46], look: [0.06, 1.10, -1.16], fov: 47 },
          { at: 1.0, pos: [0.34, 1.38, 2.24], look: [0.34, 1.06, -1.12], fov: 46 },
        ],
        sway: 0.07,
      }}
    >
      <LateNightSidewalkNoodleCartSteamReunionSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.08, 0.10, -1.36]}
        rotY={0.20}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhPose}
        time={t}
        blinkSeed={4320}
      />
      <OrganicStickman3D
        pos={[0.76, 0.10, -1.36]}
        rotY={-0.22}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anPose}
        time={t}
        blinkSeed={4370}
      />
    </Stage>
  );
};

/** Shot 21 — Multi-Waypoint Camera #10: Wheeling the Restored VintageBicycleProp Up the Sunlit Sunday Morning Ramp */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.62, 0, -0.28], rotY: Math.PI / 2 },
      { at: 0.84, pos: [0.56, 0, -0.28], rotY: Math.PI / 2 },
      { at: 1.0, pos: [0.60, 0, -0.28], rotY: 0.62, pose: POSES.idle },
    ],
    u,
  );
  const anLoc = choreographPath(
    [
      { at: 0.0, pos: [-2.42, 0, -0.44], rotY: Math.PI / 2 },
      { at: 0.84, pos: [-0.24, 0, -0.44], rotY: Math.PI / 2 },
      { at: 1.0, pos: [-0.20, 0, -0.44], rotY: 0.84, pose: POSES.idle },
    ],
    u,
    { phaseOffset: 0.38, upperBodyPose: CARRY_UPPER.rightHandLantern.arms },
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.48, face: FACES.warmSmile, snap: 0.06 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.sereneAcceptance },
      { at: 0.52, face: FACES.happyArc, snap: 0.06 },
    ],
    u,
  );

  return (
    <Stage
      look={G(morningRampBicycleSunlightLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.36, 1.44, 3.12], look: [-1.68, 1.08, -0.68], fov: 49 },
          { at: 0.52, pos: [-0.22, 1.56, 3.24], look: [-0.36, 1.12, -0.68], fov: 48 },
          { at: 1.0, pos: [0.54, 1.66, 3.06], look: [0.22, 1.14, -0.72], fov: 47 },
        ],
        sway: 0.07,
      }}
    >
      <MorningApartmentRampSunlightBicycleExitSet time={t} u={u} />
      <OrganicStickman3D
        pos={minhLoc.pos}
        rotY={minhLoc.rotY}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={minhLoc.pose}
        time={t}
        blinkSeed={4321}
      />
      <OrganicStickman3D
        pos={anLoc.pos}
        rotY={anLoc.rotY}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anLoc.pose}
        time={t}
        blinkSeed={4371}
      />
      <CarriedProp state={anLoc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
        <Box size={[0.22, 0.16, 0.16]} pos={[0, -0.02, 0]} color="#B89668" />
        <Cyl r={0.010} h={0.18} pos={[0, 0.08, 0]} rot={[Math.PI / 2, 0, 0]} color="#8C6C46" />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 22 — Sunlit Penthouse Balcony Terrace: Open Glass Door & Bringing Out the Second Morning Tea Mug */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  // Bistro table at [-0.28, 0, -1.04], w=0.76 (left edge -0.66, right edge +0.10):
  // Minh seated cleanly at [-0.80, 0.10, -1.04] (14cm clear); An walks from open doorway [1.85, 0, -0.72] to [0.44, 0, -1.04] (34cm clear!)
  const anLoc = walkAlongPath([1.85, 0, -0.72], [0.44, 0, -1.04], u, {
    walkStart: 0.0,
    walkEnd: 0.54,
    stopPose: POSES.idle,
    faceTargetRotY: -Math.PI / 2 + 0.15,
    upperBodyPose: CARRY_UPPER.rightHandMug.arms,
  });
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.sereneAcceptance },
      { at: 0.54, face: FACES.warmSmile, snap: 0.06 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.56, face: FACES.happyArc, snap: 0.06 },
    ],
    u,
  );

  return (
    <Stage
      look={G(sunlitPenthouseTerraceTeaLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.36, 1.48, 2.66],
        to: [-0.08, 1.42, 2.28],
        lookFrom: [0.06, 1.12, -1.12],
        lookTo: [-0.18, 1.10, -1.08],
        fov: 46,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <SunlitPenthouseTerraceSharedMorningTeaSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.80, 0.10, -1.04]}
        rotY={Math.PI / 2}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={addTalkGesture(POSES.sitTable, t, 0.28)}
        time={t}
        blinkSeed={4322}
      />
      <OrganicStickman3D
        pos={anLoc.pos}
        rotY={anLoc.rotY}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={anLoc.pose}
        time={t}
        blinkSeed={4372}
      />
      <CarriedProp state={anLoc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <DrinkMugProp pos={[0, -0.06, 0]} seed={4362} steam={true} time={t} />
      </CarriedProp>
    </Stage>
  );
};

/** Shot 23 — Emotional Macro Two-Shot Close-Up Along Morning Riverside: Watery Shine Eyes & Serene Peacetime Smile */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.tenderVulnerability },
      { at: 0.44, face: FACES.softCatharsis, snap: 0.06 },
      { at: 0.72, face: { ...FACES.warmSmile, shine: 1 }, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.empatheticListen },
      { at: 0.48, face: { ...FACES.warmSmile, shine: 1 }, snap: 0.06 },
      { at: 0.76, face: FACES.happyArc, snap: 0.07 },
    ],
    u,
  );

  return (
    <Stage
      look={G(macroRiversideMorningShineLook)}
      quality={q}
      dur={dur}
      focus={1.9}
      cam={{
        from: [0.0, 1.38, 1.28],
        to: [0.0, 1.36, 1.06],
        lookFrom: [0.0, 1.24, -0.66],
        lookTo: [0.0, 1.25, -0.66],
        fov: 44,
        ease: "inout",
        sway: 0.05,
      }}
    >
      <MacroRiversideTreeDappleMorningCloseUpSet time={t} u={u} />
      {/* 0.86m horizontal separation so both faces are 100% crisp & unoccluded */}
      <OrganicStickman3D
        pos={[-0.43, 0, -0.66]}
        rotY={0.34}
        headColor={MINH_HEAD}
        hair="parted"
        face={minhFace}
        pose={addTalkGesture(POSES.idle, t, 0.24)}
        time={t}
        blinkSeed={4323}
      />
      <OrganicStickman3D
        pos={[0.43, 0, -0.66]}
        rotY={-0.34}
        headColor={AN_HEAD}
        ponytail={true}
        face={anFace}
        pose={addTalkGesture(POSES.handsCheeks, t, 0.24)}
        time={t}
        blinkSeed={4373}
      />
    </Stage>
  );
};

/** Shot 24 — Multi-Waypoint Camera #11: Grand Auteur Crane Pull-Back Finale Along Sunlit Riverside Ginkgo Boulevard */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const minhLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.56, 0, -0.78], rotY: Math.PI / 2 },
      { at: 0.68, pos: [1.22, 0, -0.78], rotY: Math.PI / 2 },
      { at: 1.0, pos: [1.26, 0, -0.78], rotY: 0.42, pose: POSES.armAroundFriend },
    ],
    u,
  );
  const anLoc = choreographPath(
    [
      { at: 0.0, pos: [0.24, 0, -0.96], rotY: Math.PI / 2 },
      { at: 0.68, pos: [2.02, 0, -0.96], rotY: Math.PI / 2 },
      { at: 1.0, pos: [2.06, 0, -0.96], rotY: -0.46, pose: POSES.idle },
    ],
    u,
    { phaseOffset: 0.35 },
  );
  const minhFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.sereneAcceptance },
      { at: 0.54, face: FACES.warmSmile, snap: 0.07 },
    ],
    u,
  );
  const anFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmSmile },
      { at: 0.56, face: FACES.peaceful, snap: 0.07 },
    ],
    u,
  );

  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(238,228,210,0.55)">
      <Stage
        look={G(craneRiversideBoulevardFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.28, 1.52, 2.86], look: [-0.36, 1.14, -1.16], fov: 48 },
            { at: 0.48, pos: [0.58, 2.34, 4.38], look: [0.52, 1.28, -1.48], fov: 50 },
            { at: 1.0, pos: [1.14, 3.82, 6.46], look: [0.64, 1.54, -2.35], fov: 52 },
          ],
          sway: 0.07,
        }}
      >
        <CraneFinaleRiversideBoulevardBicycleWalkSet time={t} u={u} />
        <OrganicStickman3D
          pos={minhLoc.pos}
          rotY={minhLoc.rotY}
          headColor={MINH_HEAD}
          hair="parted"
          face={minhFace}
          pose={minhLoc.pose}
          time={t}
          blinkSeed={4324}
        />
        <OrganicStickman3D
          pos={anLoc.pos}
          rotY={anLoc.rotY}
          headColor={AN_HEAD}
          ponytail={true}
          face={anFace}
          pose={anLoc.pose}
          time={t}
          blinkSeed={4374}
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
  0.62, 0.56, 0.72, 0.64, 0.56, 0.58,
  0.60, 0.58, 0.72, 0.56, 0.56, 0.72,
  0.60, 0.58, 0.56, 0.58, 0.62, 0.62,
  0.58, 0.64, 0.58, 0.60, 0.62, 0.64,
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

export const Episode43: React.FC<Episode43Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans43(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep43/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence43: React.FC<Episode43Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans43(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
