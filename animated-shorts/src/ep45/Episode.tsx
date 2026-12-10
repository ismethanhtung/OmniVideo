import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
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
  lerpPose,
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
  midnightNoodleCornerLook,
  parentsKitchenThresholdLook,
  porcelainMaskGalleryLook,
  rainCurtainTarpaulinLook,
  reunionBanquetAmberLook,
  MidnightNoodleTarpaulinArrivalSet,
  ParallelPlasticStoolsFacingRainSet,
  ParentsKitchenDoorwayUnsaidAcheSet,
  SurrealPorcelainMaskGallerySet,
  TenYearReunionBanquetForcedFineSet,
} from "./setsAct1";
import {
  lateNightPhoneDraftRoomLook,
  mistyNightStationBoardingLook,
  piercedNightTrainCabinLook,
  surrealGlassWebPrisonLook,
  MistyPlatformBoardingLastTrainSet,
  PhoneContactListUnsentDraftRoomSet,
  PiercedWindowNightTrainParallelCabinSet,
  SurrealGlassWebReputationPrisonSet,
} from "./setsAct2";
import {
  chestStonesToEmbersSkyLook,
  midnightBarleyTeaAlleyLook,
  noodleStallConfessionWarmLook,
  quietTrainReflectionAftermathLook,
  starlitMirrorSeaTrainLook,
  twilightMaskPierMindscapeLook,
  NightTrainWindowReflectionSharedSilenceSet,
  NoodleStallParallelConfessionCloseSet,
  NoodleVendorPouringHotBrothKettleSet,
  SurrealChestStonesDissolvingIntoEmbersSet,
  SurrealStarlitMirrorSeaTrainSet,
  SurrealUnhookingPorcelainMaskSet,
} from "./setsAct3";
import {
  dawnTerminalNamelessPartingLook,
  earlyBakeryAlleyDawnLook,
  grandCraneViaductBoulevardLook,
  macroDawnOverpassCatharsisLook,
  preDawnPaperBoatHarborLook,
  sunlitCourtyardHonestTeaLook,
  DawnStationPlatformNamelessNodGoodbyeSet,
  EarlyMorningBakeryAlleyLighterStrideSet,
  GrandCraneDawnViaductTrainAndBoulevardFinaleSet,
  MacroDawnOverpassBreezeCatharsisSet,
  SurrealPaperBoatLanternHarborSet,
  SunlitBreakfastTableHonestSentenceToFriendSet,
} from "./setsAct4";
import { shotSpans45 } from "./spans";

export interface Episode45Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l, 0.92);
const HERO_HEAD = "#EBE4D7";
const STRANGER_HEAD = "#E8E1D4";
const FRIEND_HEAD = "#EDE6D8";
const ELDER_HEAD = "#E2DACB";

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
    { at: 0, text: "Không giờ bốn mươi phút dưới cơn mưa đêm lạnh buốt, bạn khép ô lách vào dưới tấm bạt quán mì vỉa hè bốc khói," },
    { at: 0.50, text: "lặng lẽ ngồi xuống chiếc ghế nhựa đặt cạnh một vị khách lạ." },
  ],
  [
    { at: 0, text: "Hai chiếc ghế nhựa kê song song cùng hướng ra màn mưa ngoài hiên bạt, không ai phải nhìn thẳng vào mắt ai," },
    { at: 0.48, text: "vậy mà lồng ngực gồng cứng suốt cả tháng bỗng chùng xuống lạ kỳ." },
  ],
  [
    { at: 0, text: "Xã hội học của Erving Goffman chỉ ra chiếc gông vô hình của sự quen thuộc:" },
    { at: 0.48, text: "càng gắn bó lâu năm, ta càng bị đóng đinh vào một hình tượng hoàn hảo không được phép sụp đổ." },
  ],
  [
    { at: 0, text: "Chỉ mới tối qua giữa bàn tiệc hội ngộ những người bạn mười năm, khi ai đó hỏi dạo này công việc thế nào," },
    { at: 0.50, text: "bạn vẫn nâng ly cười rạng rỡ bảo mọi thứ ổn cả rồi nuốt đắng vào trong." },
  ],
  [
    { at: 0, text: "Trong tâm tưởng người trưởng thành có cả một hành lang treo đầy những chiếc mặt nạ sứ mỉm cười:" },
    { at: 0.50, text: "mặt nạ đứa con ngoan, người đồng nghiệp vững vàng, kẻ chưa từng biết thất bại." },
  ],
  [
    { at: 0, text: "Đứng bên ngưỡng cửa bếp nhìn dáng cha mẹ cặm cụi dưới ánh đèn vàng, bạn càng không dám than thở nửa lời," },
    { at: 0.50, text: "bởi với người thương ta quá sâu, nỗi đau của ta sẽ hóa thành đêm trắng của họ." },
  ],
  [
    { at: 0, text: "Hai giờ sáng ngồi trước bàn làm việc lướt qua ba trăm cái tên trong danh bạ, bạn gõ được ba dòng tâm sự rồi lại xóa sạch," },
    { at: 0.52, text: "vì sợ sáng mai ánh mắt họ nhìn mình sẽ khác đi." },
  ],
  [
    { at: 0, text: "Giữa vòng tròn người quen có chung hàng chục mối quan hệ chằng chịt, mỗi bí mật nói ra đều giống viên sỏi ném vào lồng kính," },
    { at: 0.50, text: "có thể dội ngược về tai bạn vào lúc yếu lòng nhất." },
  ],
  [
    { at: 0, text: "Nhà tâm lý học Zick Rubin gọi nghịch lý ấy là hiệu ứng người lạ trên chuyến tàu đêm:" },
    { at: 0.48, text: "ta dễ trao hết góc khuất thật nhất cho người chỉ đi chung một chặng đường ngắn rồi rẽ lối." },
  ],
  [
    { at: 0, text: "Mười một giờ năm mươi phút trên sân ga đẫm sương đêm, bạn xách chiếc cặp táp cũ bước qua cửa kính toa tàu cuối cùng," },
    { at: 0.50, text: "nơi chỉ còn lác đác vài bóng người trầm tư sau ngày dài." },
  ],
  [
    { at: 0, text: "Khi đoàn tàu rùng mình lướt qua dải đèn chung cư nhòe nước mưa, từ một câu hỏi bâng quơ về chuyến tàu muộn," },
    { at: 0.50, text: "bạn bỗng nghe chính giọng mình kể ra điều đã giấu kín suốt nhiều năm." },
  ],
  [
    { at: 0, text: "Cuộc gặp không có ngày mai tạo nên một thánh đường không hệ lụy:" },
    { at: 0.48, text: "người lạ không nắm giữ quá khứ của bạn, cũng chẳng có mặt trong ngày mai để dùng vết thương ấy phán xét bạn." },
  ],
  [
    { at: 0, text: "Toa tàu đêm như trôi qua mặt biển gương lấp lánh sao trời: giữa hai hành khách không biết tên nhau," },
    { at: 0.50, text: "mọi chức danh, lương bổng hay sĩ diện thường ngày đều tan biến ngoài khung kính." },
  ],
  [
    { at: 0, text: "Dưới ánh đèn vàng ấm của xe mì khuya, người khách lạ bên cạnh không vội vã khuyên nhủ sáo rỗng cũng chẳng cắt ngang," },
    { at: 0.52, text: "chỉ trầm ngâm nâng đôi đũa lắng nghe bạn bằng sự tôn trọng trọn vẹn." },
  ],
  [
    { at: 0, text: "Khoảnh khắc không bị ai đòi hỏi phải mạnh mẽ ấy, bạn như bước lên cây cầu tĩnh lặng trong tâm thức," },
    { at: 0.50, text: "nhẹ nhàng tháo chiếc mặt nạ sứ trắng đã hằn vết mỏi treo trả lại trên giá gỗ." },
  ],
  [
    { at: 0, text: "Ông chủ quán mì lặng lẽ bưng khay gỗ đặt xuống hai cốc trà lúa mạch bốc khói;" },
    { at: 0.48, text: "hơi ấm mộc mạc giữa đêm mưa vỗ về hai tâm hồn xa lạ vừa chạm vào nỗi cô đơn thật nhất của nhau." },
  ],
  [
    { at: 0, text: "Từng tảng đá xám đè nặng trong lồng ngực bấy lâu theo làn khói nóng và từng câu chữ chân thành cứ thế vỡ ra," },
    { at: 0.50, text: "hóa thành những đốm lửa ấm nhẹ bẫng bay lên bầu trời đêm sâu thẳm." },
  ],
  [
    { at: 0, text: "Về cuối chặng tàu không ai nói thêm câu nào, chỉ còn tiếng đường ray nhịp nhàng và bóng hai người phản chiếu trên ô kính tối," },
    { at: 0.52, text: "nhưng sự im lặng lúc này đã ấm áp và nhẹ nhõm vô cùng." },
  ],
  [
    { at: 0, text: "Bí mật gửi cho một người lạ tử tế giống như chiếc thuyền giấy thắp sáng thả trôi ra mặt hồ lúc rạng đông:" },
    { at: 0.50, text: "nó mang sức nặng rời khỏi ngực bạn mà không bao giờ quay lại làm đau bạn." },
  ],
  [
    { at: 0, text: "Năm giờ mười lăm phút sáng khi tàu cập ga cuối trong sương lam bình minh, hai người bước xuống thềm ga," },
    { at: 0.50, text: "chỉ khẽ mỉm cười gật đầu chào nhau mà không hỏi tên rồi rẽ về hai phía." },
  ],
  [
    { at: 0, text: "Rảo bước qua con hẻm nhỏ thơm mùi bánh nướng mới ra lò lúc tinh mơ, chiếc cặp táp trên tay vẫn vậy" },
    { at: 0.50, text: "nhưng bước chân bạn đã thôi trĩu nặng sau một đêm được sống đúng với lòng mình." },
  ],
  [
    { at: 0, text: "Chính cuộc trò chuyện vô danh trong đêm ấy đã dạy bạn một điều quý giá:" },
    { at: 0.48, text: "khi ngồi lại bên bàn trà nắng sớm với người bạn mười năm, bạn bắt đầu dám mở lời bằng một câu thật lòng." },
  ],
  [
    { at: 0, text: "Đứng trên cầu vượt đón làn gió ban mai thổi qua hàng cây sáng rực, khóe mắt bạn ánh lên giọt nhẹ nhõm trong veo:" },
    { at: 0.50, text: "hóa ra phơi bày vết xước không làm thế giới này sụp đổ như ta tưởng." },
  ],
  [
    { at: 0, text: "Cảm ơn những người lạ đi ngang chuyến tàu đêm đã giữ giùm ta một mảnh tâm sự không tên," },
    { at: 0.50, text: "để khi nắng lên, ta lại đủ dịu dàng và dũng cảm bước tiếp giữa cuộc đời rộng lớn." },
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

const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.72, 0, 1.52], pose: POSES.idle },
      { at: 0.38, pos: [-0.94, 0, 0.22], pose: POSES.idle },
      { at: 0.62, pos: [-0.90, 0, -0.64], pose: POSES.idle },
      { at: 0.78, pos: [-0.38, 0, -0.64], rotY: 0.06, pose: POSES.idle },
      { at: 0.92, pos: [-0.38, 0.08, -0.64], rotY: 0.06, pose: POSES.sitBench },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.hollowExhausted },
      { at: 0.52, face: FACES.guardedSideEye, snap: 0.07 },
      { at: 0.84, face: FACES.lonelyAche, snap: 0.07 },
    ],
    u
  );
  const strangerFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.calm },
      { at: 0.74, face: FACES.empatheticListen, snap: 0.08 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(midnightNoodleCornerLook)}
        quality={q}
        dur={dur}
        focus={3.2}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-1.45, 0.92, 4.15], look: [-1.15, 0.95, 0.25], fov: 52 },
            { at: 0.48, pos: [-0.62, 1.38, 2.75], look: [-0.35, 1.12, -0.55], fov: 48 },
            { at: 1.0, pos: [0.12, 1.28, 2.28], look: [0.05, 1.06, -0.62], fov: 45 },
          ],
          sway: 0.10,
        }}
      >
        <MidnightNoodleTarpaulinArrivalSet time={t} u={u} />
        <OrganicStickman3D
          pos={heroLoc.pos}
          rotY={heroLoc.rotY}
          headColor={HERO_HEAD}
          hair="messy"
          face={heroFace}
          pose={heroLoc.pose}
          time={t}
          blinkSeed={4501}
        />
        <CarriedProp state={heroLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <SuitcaseProp color="#6E503B" />
          <DomeUmbrellaProp
            pos={[0.04, 0.22, 0.08]}
            rot={[2.88, 0, 0.14]}
            shaftLen={0.52}
            color="#3F5670"
            folded={true}
          />
        </CarriedProp>
        <OrganicStickman3D
          pos={[0.48, 0.08, -0.64]}
          rotY={-0.06}
          headColor={STRANGER_HEAD}
          hair="parted"
          hasGlasses={true}
          face={strangerFace}
          pose={addTalkGesture(POSES.sitEatNoodles, t, 0.24)}
          time={t}
          blinkSeed={4551}
        />
        <OrganicStickman3D
          pos={[-1.72, 0, -1.62]}
          rotY={0.28}
          headColor={ELDER_HEAD}
          hair="stubble"
          face={FACES.calm}
          pose={addTalkGesture(POSES.idle, t, 0.35)}
          time={t}
          blinkSeed={4581}
        />
      </Stage>
      <RainOverlay count={64} opacity={0.30} />
    </AbsoluteFill>
  );
};

const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.hollowExhausted },
      { at: 0.46, face: FACES.lonelyAche, snap: 0.07 },
      { at: 0.78, face: FACES.tenderVulnerability, snap: 0.08 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0.0, pose: POSES.sitSlumpHandsDown },
          { at: 0.48, pose: POSES.sitTable, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48),
      0.05
    ),
    t,
    0.26
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainCurtainTarpaulinLook)}
        quality={q}
        dur={dur}
        focus={2.9}
        cam={{
          from: [0.24, 1.32, 2.58],
          to: [0.06, 1.24, 2.16],
          lookFrom: [0.04, 1.06, -0.58],
          lookTo: [0.05, 1.04, -0.62],
          fov: 44,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <ParallelPlasticStoolsFacingRainSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.38, 0.08, -0.64]}
          rotY={0.05}
          headColor={HERO_HEAD}
          hair="messy"
          face={heroFace}
          pose={heroPose}
          time={t}
          blinkSeed={4502}
        />
        <OrganicStickman3D
          pos={[0.48, 0.08, -0.64]}
          rotY={-0.05}
          headColor={STRANGER_HEAD}
          hair="parted"
          hasGlasses={true}
          face={FACES.empatheticListen}
          pose={addTalkGesture(POSES.sitEatNoodles, t, 0.25)}
          time={t}
          blinkSeed={4552}
        />
        <OrganicStickman3D
          pos={[-1.65, 0, -1.58]}
          rotY={0.34}
          headColor={ELDER_HEAD}
          hair="stubble"
          face={FACES.calm}
          pose={addTalkGesture(POSES.idle, t, 0.30)}
          time={t}
          blinkSeed={4582}
        />
      </Stage>
      <RainOverlay count={58} opacity={0.28} />
    </AbsoluteFill>
  );
};

const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="XÃ HỘI HỌC VAI DIỄN & CHI PHÍ DANH TIẾNG"
    title="CHIẾC GÔNG CỦA HÌNH ẢNH QUEN THUỘC"
    term="Social Role Confinement & Reputation Cost · Erving Goffman"
    definition="Giữa những người đã biết ta suốt mười năm, ta bị trói chặt vào vai diễn hoàn hảo đã định hình trong mắt họ; mỗi lời thú nhận yếu đuối đều mang theo nỗi sợ làm sụp đổ hình tượng hoặc để lại ánh nhìn thương hại kéo dài sang ngày mai."
    motif="web-of-familiar-masks"
    layout="art-left"
    palette="ochre"
  />
);

const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.forcedFine },
      { at: 0.48, face: FACES.bitterSmile, snap: 0.06 },
      { at: 0.78, face: FACES.bitingLip, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0.0, pose: POSES.raiseGlass },
          { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50),
      0.05
    ),
    t,
    0.30
  );
  return (
    <Stage
      look={G(reunionBanquetAmberLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [1.18, 1.56, 2.38], look: [-0.05, 1.12, -1.12], fov: 48 },
          { at: 0.52, pos: [0.46, 1.44, 1.98], look: [-0.24, 1.10, -1.28], fov: 44 },
          { at: 1.0, pos: [-0.14, 1.38, 1.68], look: [-0.36, 1.12, -1.36], fov: 42 },
        ],
        sway: 0.08,
      }}
    >
      <TenYearReunionBanquetForcedFineSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.38, 0.10, -1.36]}
        rotY={0.08}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4504}
      />
      <OrganicStickman3D
        pos={[0.48, 0.10, -1.36]}
        rotY={-0.16}
        headColor={FRIEND_HEAD}
        hair="tuft"
        face={FACES.happyArc}
        pose={addTalkGesture(POSES.raiseGlass, t, 0.45)}
        time={t}
        blinkSeed={4554}
      />
      <OrganicStickman3D
        pos={[-1.38, 0.10, -0.88]}
        rotY={Math.PI / 2 - 0.12}
        headColor={STRANGER_HEAD}
        ponytail={true}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitTable, t, 0.38)}
        time={t}
        blinkSeed={4564}
      />
      <OrganicStickman3D
        pos={[1.38, 0.10, -0.88]}
        rotY={-Math.PI / 2 + 0.14}
        headColor={ELDER_HEAD}
        hair="parted"
        face={FACES.gleeful}
        pose={addTalkGesture(POSES.raiseGlass, t, 0.42)}
        time={t}
        blinkSeed={4574}
      />
    </Stage>
  );
};

const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [0.0, 0, 1.15], pose: POSES.idle },
      { at: 0.56, pos: [0.0, 0, -1.35], pose: POSES.idle },
      { at: 0.86, pos: [0.0, 0, -1.42], rotY: 0.18, pose: POSES.slumpTired },
    ],
    u
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.numbDisconnect },
      { at: 0.46, face: FACES.lonelyAche, snap: 0.07 },
      { at: 0.78, face: FACES.quietRegret, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(porcelainMaskGalleryLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.85, 1.62, 3.65], look: [0.0, 1.32, -0.85], fov: 52 },
          { at: 0.54, pos: [0.42, 1.46, 2.15], look: [0.0, 1.24, -1.55], fov: 48 },
          { at: 1.0, pos: [0.18, 1.34, 1.32], look: [0.0, 1.16, -1.48], fov: 46 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealPorcelainMaskGallerySet time={t} u={u} heroPos={heroLoc.pos} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroLoc.moving ? heroLoc.pose : addTalkGesture(heroLoc.pose, t, 0.24)}
        time={t}
        blinkSeed={4505}
      />
    </Stage>
  );
};

const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = walkAlongPath([-0.54, 0, 0.62], [-0.28, 0, 0.16], u, {
    walkStart: 0.0,
    walkEnd: 0.38,
    stopPose: POSES.idle,
    faceTargetRotY: 0.24,
    upperBodyPose: CARRY_UPPER.rightHandMug.arms,
  });
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.holdingBackTears },
      { at: 0.52, face: FACES.forcedFine, snap: 0.07 },
      { at: 0.80, face: FACES.bitterSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(parentsKitchenThresholdLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [-0.88, 1.46, 2.54],
        to: [-0.52, 1.40, 2.12],
        lookFrom: [0.06, 1.18, -1.18],
        lookTo: [0.02, 1.16, -1.02],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ParentsKitchenDoorwayUnsaidAcheSet time={t} u={u} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={4506}
      />
      <CarriedProp state={heroLoc} localPos={CARRY_UPPER.rightHandMug.anchor}>
        <DrinkMugProp pos={[0, -0.06, 0]} seed={4506} steam={true} time={t} />
      </CarriedProp>
      <OrganicStickman3D
        pos={[0.24, 0, -2.32]}
        rotY={Math.PI * 0.92}
        headColor={ELDER_HEAD}
        hair="stubble"
        hasGlasses={true}
        isBack={true}
        face={FACES.calm}
        pose={addTalkGesture(POSES.idle, t, 0.34)}
        time={t}
        blinkSeed={4556}
      />
    </Stage>
  );
};

const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.bitingLip },
      { at: 0.46, face: FACES.anxious, snap: 0.06 },
      { at: 0.74, face: FACES.hollowExhausted, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0.0, pose: POSES.sitHoldPhone },
          { at: 0.52, pose: POSES.sitHandsCheeks, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.52),
      0.05
    ),
    t,
    0.28
  );
  return (
    <Stage
      look={G(lateNightPhoneDraftRoomLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{
        from: [0.68, 1.52, 2.18],
        to: [0.34, 1.44, 1.82],
        lookFrom: [0.02, 1.12, -1.32],
        lookTo: [0.04, 1.12, -1.42],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <PhoneContactListUnsentDraftRoomSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.04, 0.10, -1.49]}
        rotY={0.06}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4507}
      />
    </Stage>
  );
};

const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.guardedSideEye },
      { at: 0.48, face: FACES.cynicalArmor, snap: 0.06 },
      { at: 0.78, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.standCrossArmsCold },
        { at: 0.54, pose: POSES.slumpTired, snap: 0.12 },
      ],
      u
    ),
    t,
    0.26
  );
  return (
    <Stage
      look={G(surrealGlassWebPrisonLook)}
      quality={q}
      dur={dur}
      focus={3.9}
      cam={{
        from: [-0.95, 1.68, 3.88],
        to: [-0.36, 1.52, 3.24],
        lookFrom: [0.0, 1.26, -0.95],
        lookTo: [0.0, 1.22, -0.82],
        fov: 50,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealGlassWebReputationPrisonSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -0.75]}
        rotY={0.12}
        headColor={HERO_HEAD}
        hair="messy"
        chestGap={true}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4508}
      />
    </Stage>
  );
};

const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC XÃ HỘI & TỰ BỘC LỘ"
    title="HIỆU ỨNG NGƯỜI LẠ TRÊN CHUYẾN TÀU ĐÊM"
    term="The Stranger-on-a-Train Phenomenon · Zick Rubin (1975)"
    definition="Con người thường mở khóa những nỗi đau và bí mật thầm kín nhất cho một hành khách lạ tình cờ đi chung chuyến xe khuya — chính bởi hai đường đời chỉ giao nhau trong một khoảnh khắc ngắn ngủi rồi tách rời vĩnh viễn."
    motif="parallel-night-train-seats"
    layout="art-right"
    palette="slate"
  />
);

const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.42, 0, 1.18], pose: POSES.idle },
      { at: 0.44, pos: [0.22, 0, -0.42], pose: POSES.idle },
      { at: 0.78, pos: [0.35, 0.08, -1.56], pose: POSES.idle },
      { at: 0.94, pos: [0.35, 0.08, -1.62], rotY: 0.28, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.hollowExhausted },
      { at: 0.62, face: FACES.lonelyAche, snap: 0.07 },
      { at: 0.86, face: FACES.calm, snap: 0.08 },
    ],
    u
  );
  return (
    <Stage
      look={G(mistyNightStationBoardingLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-1.85, 1.38, 3.85], look: [-0.65, 1.18, -0.95], fov: 50 },
          { at: 0.52, pos: [-0.58, 1.46, 2.68], look: [0.24, 1.24, -1.68], fov: 47 },
          { at: 1.0, pos: [0.18, 1.42, 1.72], look: [0.34, 1.24, -2.05], fov: 44 },
        ],
        sway: 0.09,
      }}
    >
      <MistyPlatformBoardingLastTrainSet time={t} u={u} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={4510}
      />
      <CarriedProp state={heroLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp color="#6E503B" />
      </CarriedProp>
    </Stage>
  );
};

const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.guardedSideEye },
      { at: 0.44, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.76, face: FACES.warmConfession, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0.0, pose: POSES.sitSlumpHandsDown },
          { at: 0.44, pose: POSES.sitBench, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.44),
      0.05
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(piercedNightTrainCabinLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        waypoints: [
          { at: 0.0, pos: [1.35, 1.44, 2.28], look: [-0.08, 1.16, -1.04], fov: 48 },
          { at: 0.52, pos: [0.46, 1.36, 1.86], look: [-0.02, 1.12, -1.06], fov: 45 },
          { at: 1.0, pos: [-0.04, 1.30, 1.56], look: [0.0, 1.12, -1.06], fov: 43 },
        ],
        sway: 0.09,
      }}
    >
      <PiercedWindowNightTrainParallelCabinSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.44, 0.10, -1.02]}
        rotY={0.12}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4511}
      />
      <OrganicStickman3D
        pos={[0.44, 0.10, -1.02]}
        rotY={-0.14}
        headColor={STRANGER_HEAD}
        hair="parted"
        hasGlasses={true}
        face={FACES.empatheticListen}
        pose={addTalkGesture(POSES.sitBench, t, 0.24)}
        time={t}
        blinkSeed={4561}
      />
      {u > 0.36 ? (
        <SpeechRibbon3D from={[-0.32, 1.18, -0.88]} to={[0.32, 1.18, -0.88]} time={t} amp={0.052} />
      ) : null}
    </Stage>
  );
};

const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT HỌC KẾT NỐI & KHÔNG GIAN AN TOÀN"
    title="THÁNH ĐƯỜNG CỦA CUỘC GẶP KHÔNG NGÀY MAI"
    term="Zero-Consequence Ephemeral Sanctuary · Simmel & Derlega"
    definition="Hai chiếc ghế đặt song song nhìn ra màn mưa gỡ bỏ áp lực ánh mắt soi xét; sự ẩn danh và cam kết ngầm rằng sáng mai hai người sẽ biến mất khỏi đời nhau biến khoảnh khắc thoáng qua thành nơi trú ẩn an toàn tuyệt đối cho sự thật."
    motif="steaming-noodle-confession"
    layout="art-left"
    palette="crimson"
  />
);

const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  return (
    <Stage
      look={G(starlitMirrorSeaTrainLook)}
      quality={q}
      dur={dur}
      focus={5.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-2.85, 1.48, 4.45], look: [-0.25, 1.56, -1.84], fov: 52 },
          { at: 0.52, pos: [0.15, 1.92, 4.95], look: [0.10, 1.62, -1.84], fov: 50 },
          { at: 1.0, pos: [2.65, 2.38, 5.45], look: [0.18, 1.66, -1.84], fov: 50 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealStarlitMirrorSeaTrainSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.32, 0.62, -2.02]}
        rotY={0.18}
        headColor={HERO_HEAD}
        hair="messy"
        face={FACES.warmConfession}
        pose={addTalkGesture(POSES.sitBench, t, 0.32)}
        time={t}
        blinkSeed={4513}
      />
      <OrganicStickman3D
        pos={[0.52, 0.62, -2.02]}
        rotY={-0.18}
        headColor={STRANGER_HEAD}
        hair="parted"
        hasGlasses={true}
        face={FACES.empatheticListen}
        pose={addTalkGesture(POSES.sitBench, t, 0.24)}
        time={t}
        blinkSeed={4563}
      />
    </Stage>
  );
};

const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.holdingBackTears },
      { at: 0.42, face: FACES.warmConfession, snap: 0.07 },
      { at: 0.78, face: FACES.bitterSmile, snap: 0.08 },
    ],
    u
  );
  const strangerFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.empatheticListen },
      { at: 0.62, face: FACES.warmSmile, snap: 0.08 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(noodleStallConfessionWarmLook)}
        quality={q}
        dur={dur}
        focus={2.5}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.92, 1.18, 2.15], look: [0.02, 1.04, -0.58], fov: 46 },
            { at: 0.50, pos: [-0.22, 1.22, 1.88], look: [0.04, 1.06, -0.62], fov: 44 },
            { at: 1.0, pos: [0.28, 1.24, 1.76], look: [0.05, 1.08, -0.64], fov: 43 },
          ],
          sway: 0.08,
        }}
      >
        <NoodleStallParallelConfessionCloseSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.38, 0.08, -0.64]}
          rotY={0.14}
          headColor={HERO_HEAD}
          hair="messy"
          face={heroFace}
          pose={addTalkGesture(POSES.sitTable, t, 0.42)}
          time={t}
          blinkSeed={4514}
        />
        <OrganicStickman3D
          pos={[0.48, 0.08, -0.64]}
          rotY={-0.16}
          headColor={STRANGER_HEAD}
          hair="parted"
          hasGlasses={true}
          face={strangerFace}
          pose={addTalkGesture(POSES.sitEatNoodles, t, 0.24)}
          time={t}
          blinkSeed={4564}
        />
        <SpeechRibbon3D from={[-0.24, 1.16, -0.52]} to={[0.34, 1.16, -0.52]} time={t} amp={0.056} />
      </Stage>
      <RainOverlay count={52} opacity={0.25} />
    </AbsoluteFill>
  );
};

const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const rawLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.42, 0.14, 0.86], pose: POSES.idle },
      { at: 0.56, pos: [0.0, 0.14, -0.92], rotY: Math.PI - 0.12, pose: POSES.idle },
      { at: 0.72, pos: [0.0, 0.14, -0.94], rotY: Math.PI - 0.12, pose: POSES.idle },
      { at: 0.92, pos: [-0.14, 0.14, -0.82], rotY: 0.22, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: u < 0.72 ? CARRY_UPPER.hugKeepsakeToChest.arms : undefined }
  );
  const releaseBlend = u < 0.72 ? 0 : Math.min(1, (u - 0.72) / 0.14);
  const finalPose = u < 0.72 ? rawLoc.pose : lerpPose(rawLoc.pose, addTalkGesture(POSES.idle, t, 0.26), releaseBlend);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.bitterSmile },
      { at: 0.56, face: FACES.tenderVulnerability, snap: 0.07 },
      { at: 0.74, face: FACES.softCatharsis, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(twilightMaskPierMindscapeLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.88, 1.54, 2.76],
        to: [-0.42, 1.44, 2.18],
        lookFrom: [0.05, 1.22, -0.78],
        lookTo: [0.08, 1.24, -1.05],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealUnhookingPorcelainMaskSet time={t} u={u} />
      <OrganicStickman3D
        pos={rawLoc.pos}
        rotY={rawLoc.rotY}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={finalPose}
        time={t}
        blinkSeed={4515}
      />
      {u < 0.72 ? (
        <CarriedProp state={{ ...rawLoc, pose: finalPose }} localPos={CARRY_UPPER.hugKeepsakeToChest.anchor}>
          <group rotation={[0, 0, 0]}>
            <mesh scale={[0.86, 1.05, 0.34]} castShadow>
              <sphereGeometry args={[0.22, 18, 14]} />
              <meshStandardMaterial color="#F4EFE4" roughness={0.78} />
            </mesh>
            <Box size={[0.07, 0.016, 0.02]} pos={[-0.06, 0.04, 0.075]} rot={[0, 0, 0.16]} color="#2A2626" />
            <Box size={[0.07, 0.016, 0.02]} pos={[0.06, 0.04, 0.075]} rot={[0, 0, -0.16]} color="#2A2626" />
            <Box size={[0.12, 0.02, 0.02]} pos={[0, -0.06, 0.075]} color="#8C483E" />
          </group>
        </CarriedProp>
      ) : null}
      <OrganicStickman3D
        pos={[0.88, 0.14, -1.18]}
        rotY={-0.46}
        headColor={STRANGER_HEAD}
        hair="parted"
        hasGlasses={true}
        face={FACES.empatheticListen}
        pose={addTalkGesture(POSES.idle, t, 0.22)}
        time={t}
        blinkSeed={4565}
      />
    </Stage>
  );
};

const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const vendorLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.64, 0, -0.52], pose: POSES.idle },
      { at: 0.54, pos: [-0.92, 0, -0.26], rotY: 1.24, pose: POSES.idle },
      { at: 1.0, pos: [-0.92, 0, -0.26], rotY: 1.24, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.twoHandsTray.arms }
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.warmConfession },
      { at: 0.56, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(midnightBarleyTeaAlleyLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          from: [-0.48, 1.48, 3.12],
          to: [-0.14, 1.38, 2.66],
          lookFrom: [-0.22, 1.08, -0.58],
          lookTo: [-0.12, 1.06, -0.54],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <NoodleVendorPouringHotBrothKettleSet time={t} u={u} />
        <OrganicStickman3D
          pos={vendorLoc.pos}
          rotY={vendorLoc.rotY}
          headColor={ELDER_HEAD}
          hair="stubble"
          face={FACES.warmSmile}
          pose={vendorLoc.pose}
          time={t}
          blinkSeed={4586}
        />
        <CarriedProp state={vendorLoc} localPos={CARRY_UPPER.twoHandsTray.anchor}>
          <Box size={[0.36, 0.022, 0.24]} pos={[0, -0.02, 0]} color="#7D5E46" />
          <DrinkMugProp pos={[-0.09, -0.01, 0]} seed={4587} steam={true} time={t} />
          <DrinkMugProp pos={[0.09, -0.01, 0]} seed={4588} steam={true} time={t} />
        </CarriedProp>
        <OrganicStickman3D
          pos={[-0.38, 0.08, -0.64]}
          rotY={-0.12}
          headColor={HERO_HEAD}
          hair="messy"
          face={heroFace}
          pose={addTalkGesture(POSES.sitTable, t, 0.30)}
          time={t}
          blinkSeed={4516}
        />
        <OrganicStickman3D
          pos={[0.48, 0.08, -0.64]}
          rotY={-0.14}
          headColor={STRANGER_HEAD}
          hair="parted"
          hasGlasses={true}
          face={FACES.empatheticListen}
          pose={addTalkGesture(POSES.sitTable, t, 0.24)}
          time={t}
          blinkSeed={4566}
        />
      </Stage>
      <RainOverlay count={48} opacity={0.22} />
    </AbsoluteFill>
  );
};

const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.holdingBackTears },
      { at: 0.44, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.holdBoulder },
        { at: 0.46, pose: POSES.idle, snap: 0.14 },
        { at: 0.80, pose: POSES.wakeStretch, snap: 0.16 },
      ],
      u
    ),
    t,
    0.26
  );
  return (
    <Stage
      look={G(chestStonesToEmbersSkyLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        waypoints: [
          { at: 0.0, pos: [-0.28, 1.18, 2.25], look: [0.0, 1.08, -0.45], fov: 46 },
          { at: 0.52, pos: [0.18, 1.38, 2.88], look: [0.0, 1.56, -0.48], fov: 49 },
          { at: 1.0, pos: [0.36, 1.72, 3.48], look: [0.0, 1.92, -0.52], fov: 52 },
        ],
        sway: 0.08,
      }}
    >
      <SurrealChestStonesDissolvingIntoEmbersSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.06, -0.45]}
        rotY={0.08}
        headColor={HERO_HEAD}
        hair="messy"
        chestGap={true}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4517}
      />
    </Stage>
  );
};

const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.52, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const strangerFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.empatheticListen },
      { at: 0.56, face: FACES.gentleClosed, snap: 0.08 },
    ],
    u
  );
  return (
    <Stage
      look={G(quietTrainReflectionAftermathLook)}
      quality={q}
      dur={dur}
      focus={2.8}
      cam={{
        from: [-0.52, 1.36, 1.94],
        to: [-0.18, 1.32, 1.68],
        lookFrom: [0.02, 1.12, -1.06],
        lookTo: [0.0, 1.12, -1.06],
        fov: 44,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <NightTrainWindowReflectionSharedSilenceSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.44, 0.10, -1.02]}
        rotY={0.08}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={addTalkGesture(POSES.sitBench, t, 0.20)}
        time={t}
        blinkSeed={4518}
      />
      <OrganicStickman3D
        pos={[0.44, 0.10, -1.02]}
        rotY={-0.08}
        headColor={STRANGER_HEAD}
        hair="parted"
        hasGlasses={true}
        face={strangerFace}
        pose={addTalkGesture(POSES.sitBench, t, 0.18)}
        time={t}
        blinkSeed={4568}
      />
    </Stage>
  );
};

const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.50, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  return (
    <Stage
      look={G(preDawnPaperBoatHarborLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.82, 1.56, 3.42],
        to: [-0.36, 1.68, 3.86],
        lookFrom: [0.05, 1.08, -1.65],
        lookTo: [0.12, 1.06, -2.45],
        fov: 49,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SurrealPaperBoatLanternHarborSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.36, 0.25, 0.12]}
        rotY={Math.PI - 0.18}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={addTalkGesture(POSES.idle, t, 0.24)}
        time={t}
        blinkSeed={4519}
      />
    </Stage>
  );
};

const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-0.28, 0.06, -1.24], pose: POSES.idle },
      { at: 0.34, pos: [-0.54, 0, 0.32], rotY: 1.38, pose: POSES.idle },
      { at: 0.62, pos: [-0.54, 0, 0.32], rotY: 1.38, pose: POSES.idle },
      { at: 1.0, pos: [-2.18, 0, 0.76], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const strangerLoc = choreographPath(
    [
      { at: 0.0, pos: [0.32, 0.06, -1.24], pose: POSES.idle },
      { at: 0.34, pos: [0.54, 0, 0.32], rotY: -1.38, pose: POSES.idle },
      { at: 0.62, pos: [0.54, 0, 0.32], rotY: -1.38, pose: POSES.idle },
      { at: 1.0, pos: [2.22, 0, 0.78], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandLantern.arms, phaseOffset: 0.35 }
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.sereneAcceptance },
      { at: 0.42, face: FACES.warmSmile, snap: 0.06 },
      { at: 0.68, face: FACES.gentleClosed, snap: 0.07 },
    ],
    u
  );
  const strangerFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.empatheticListen },
      { at: 0.42, face: FACES.warmSmile, snap: 0.06 },
      { at: 0.68, face: FACES.peaceful, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(dawnTerminalNamelessPartingLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          waypoints: [
            { at: 0.0, pos: [0.08, 1.44, 3.12], look: [0.0, 1.18, -0.82], fov: 48 },
            { at: 0.50, pos: [0.0, 1.38, 2.74], look: [0.0, 1.16, 0.18], fov: 46 },
            { at: 1.0, pos: [0.0, 1.68, 3.85], look: [0.0, 1.18, 0.25], fov: 50 },
          ],
          sway: 0.08,
        }}
      >
        <DawnStationPlatformNamelessNodGoodbyeSet time={t} u={u} />
        <OrganicStickman3D
          pos={heroLoc.pos}
          rotY={heroLoc.rotY}
          headColor={HERO_HEAD}
          hair="messy"
          face={heroFace}
          pose={addHeadPop(heroLoc.pose, beatPop(u, 0.46), 0.12)}
          time={t}
          blinkSeed={4520}
        />
        <CarriedProp state={heroLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <SuitcaseProp color="#6E503B" />
        </CarriedProp>
        <OrganicStickman3D
          pos={strangerLoc.pos}
          rotY={strangerLoc.rotY}
          headColor={STRANGER_HEAD}
          hair="parted"
          hasGlasses={true}
          face={strangerFace}
          pose={addHeadPop(strangerLoc.pose, beatPop(u, 0.48), 0.12)}
          time={t}
          blinkSeed={4570}
        />
        <CarriedProp state={strangerLoc} localPos={CARRY_UPPER.rightHandLantern.anchor}>
          <Box size={[0.14, 0.22, 0.28]} pos={[0, -0.06, 0]} color="#5C4838" />
          <Cyl r={0.01} h={0.12} pos={[0, 0.08, 0]} rot={[Math.PI / 2, 0, 0]} color="#3E3024" />
        </CarriedProp>
      </Stage>
      {u >= 0.42 && u <= 0.62 ? <SoundRings cx={640} cy={305} count={2} opacity={0.42} /> : null}
    </AbsoluteFill>
  );
};

const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.76, 0, -0.34], pose: POSES.idle },
      { at: 0.52, pos: [-0.14, 0, -0.58], rotY: -0.35, pose: POSES.idle },
      { at: 0.72, pos: [-0.14, 0, -0.58], rotY: 0.22, pose: POSES.idle },
      { at: 1.0, pos: [1.18, 0, -0.52], pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.calm },
      { at: 0.54, face: FACES.sereneAcceptance, snap: 0.07 },
      { at: 0.80, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(earlyBakeryAlleyDawnLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.62, 1.48, 3.12],
        to: [0.24, 1.44, 2.76],
        lookFrom: [-0.46, 1.22, -1.12],
        lookTo: [0.18, 1.22, -1.08],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <EarlyMorningBakeryAlleyLighterStrideSet time={t} u={u} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={4521}
      />
      <CarriedProp state={heroLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
        <SuitcaseProp color="#6E503B" />
      </CarriedProp>
    </Stage>
  );
};

const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.tenderVulnerability },
      { at: 0.46, face: FACES.warmConfession, snap: 0.07 },
      { at: 0.78, face: FACES.sereneAcceptance, snap: 0.08 },
    ],
    u
  );
  const friendFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.calm },
      { at: 0.48, face: FACES.empatheticListen, snap: 0.07 },
      { at: 0.80, face: FACES.warmSmile, snap: 0.08 },
    ],
    u
  );
  return (
    <Stage
      look={G(sunlitCourtyardHonestTeaLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{
        from: [0.36, 1.46, 2.24],
        to: [0.14, 1.38, 1.88],
        lookFrom: [0.18, 1.12, -1.12],
        lookTo: [0.22, 1.12, -1.14],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitBreakfastTableHonestSentenceToFriendSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.28, 0.10, -1.39]}
        rotY={0.28}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={addTalkGesture(POSES.sitTable, t, 0.36)}
        time={t}
        blinkSeed={4522}
      />
      <OrganicStickman3D
        pos={[0.86, 0.10, -0.94]}
        rotY={-Math.PI / 2 + 0.16}
        headColor={FRIEND_HEAD}
        hair="tuft"
        face={friendFace}
        pose={addTalkGesture(POSES.sitTable, t, 0.26)}
        time={t}
        blinkSeed={4572}
      />
      {u > 0.36 ? (
        <SpeechRibbon3D from={[-0.12, 1.18, -1.24]} to={[0.66, 1.18, -0.98]} time={t} amp={0.048} />
      ) : null}
    </Stage>
  );
};

const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.wistfulNostalgia },
      { at: 0.44, face: FACES.softCatharsis, snap: 0.07 },
      { at: 0.74, face: { ...FACES.sereneAcceptance, shine: 1 }, snap: 0.08 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0.0, pose: POSES.leanRailing },
        { at: 0.54, pose: POSES.idle, snap: 0.14 },
      ],
      u
    ),
    t,
    0.22
  );
  return (
    <Stage
      look={G(macroDawnOverpassCatharsisLook)}
      quality={q}
      dur={dur}
      focus={1.6}
      cam={{
        from: [0.34, 1.32, 0.92],
        to: [0.16, 1.30, 0.74],
        lookFrom: [-0.04, 1.24, -0.76],
        lookTo: [-0.02, 1.24, -0.78],
        fov: 42,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <MacroDawnOverpassBreezeCatharsisSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.04, 0, -0.82]}
        rotY={0.14}
        headColor={HERO_HEAD}
        hair="messy"
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={4523}
      />
    </Stage>
  );
};

const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = choreographPath(
    [
      { at: 0.0, pos: [-1.42, 0, -0.18], pose: POSES.idle },
      { at: 0.64, pos: [0.46, 0, -0.36], pose: POSES.idle },
      { at: 1.0, pos: [0.48, 0, -0.38], rotY: 0.24, pose: POSES.idle },
    ],
    u,
    { upperBodyPose: CARRY_UPPER.rightHandSuitcase.arms }
  );
  const heroFace = sampleFaceTimeline(
    [
      { at: 0.0, face: FACES.sereneAcceptance },
      { at: 0.58, face: FACES.warmSmile, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(242,232,214,0.56)">
      <Stage
        look={G(grandCraneViaductBoulevardLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          waypoints: [
            { at: 0.0, pos: [-0.38, 1.48, 2.86], look: [-0.52, 1.22, -0.85], fov: 48 },
            { at: 0.50, pos: [0.34, 2.48, 4.48], look: [0.12, 1.56, -2.45], fov: 50 },
            { at: 1.0, pos: [0.88, 3.86, 6.38], look: [0.22, 1.92, -3.65], fov: 52 },
          ],
          sway: 0.08,
        }}
      >
        <GrandCraneDawnViaductTrainAndBoulevardFinaleSet time={t} u={u} />
        <OrganicStickman3D
          pos={heroLoc.pos}
          rotY={heroLoc.rotY}
          headColor={HERO_HEAD}
          hair="messy"
          face={heroFace}
          pose={heroLoc.pose}
          time={t}
          blinkSeed={4524}
        />
        <CarriedProp state={heroLoc} localPos={CARRY_UPPER.rightHandSuitcase.anchor}>
          <SuitcaseProp color="#6E503B" />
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
  0.86, 0.58, 0.72, 0.56, 0.58, 0.56,
  0.58, 0.58, 0.72, 0.62, 0.58, 0.72,
  0.56, 0.58, 0.56, 0.58, 0.56, 0.58,
  0.58, 0.50, 0.58, 0.58, 0.62, 0.64,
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

export const Episode45: React.FC<Episode45Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans45(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep45/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence45: React.FC<Episode45Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans45(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
