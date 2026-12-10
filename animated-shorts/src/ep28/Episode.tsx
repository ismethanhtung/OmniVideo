// EP28 — "Nghệ thuật ‘đủ’ trong một thế giới không ngừng bảo bạn phải chạy nhanh hơn:
// Làm sao để có tham vọng mà không tự biến đời mình thành cuộc rượt đuổi vô tận?"
// Engine v2.10: 21 Pure Full-Screen 3D Visual Cinema Dioramas + 3 Bespoke <PsychologyConceptPlate> Book-Plates!
// 100% Episode Isolation (0 ../ep* imports), 0 indoor LushPottedPlant, 0 fillText, 100% distance-locked locomotion,
// Voice-Only (/zerotts-voice-lab 1.zip @ 1.2x, seed=42, 48kHz, ZERO BGM).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, addHeadPop, addTalkGesture, walkAlongPath } from "../engine/ling/poseRig";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  WhiteFlash,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  nightTaxiLook,
  rushBoulevardLook,
  saltHorizonLook,
  subwayExpressLook,
  trophyStudyLook,
  DimmingTrophyCabinetStudySet,
  NightTaxiBackseatFadingGlowSet,
  RecedingGoldenArchSaltFlatSet,
  RushHourBoulevardCrosswalkSet,
  SubwayPlatformExpressBlurSet,
} from "./setsAct1";
import {
  crackedTeacupLook,
  glassAtriumLook,
  highwayOverpassLook,
  stadiumTrackLook,
  EndlessStadiumTrackLanternSet,
  MidnightHighwayTollgateCarsSet,
  MultiTierGlassAtriumStaircaseSet,
  OverflowingCrackedTeacupDeskSet,
} from "./setsAct2";
import {
  coastalSwitchLook,
  cornerBookshopLook,
  eveningKitchenSoupLook,
  potteryStudioLook,
  rainGardenBasinLook,
  woodworkerPorchLook,
  BookstoreWindowTwoPacesContrastSet,
  CourtyardStoneBasinRainDropSet,
  EveningKitchenWarmSoupWindowSet,
  PotteryWheelSteadyHandsStudioSet,
  RailwaySwitchCoastalBranchSet,
  WoodworkerPorchVsRushingAlleySet,
} from "./setsAct3";
import {
  autumnRidgeClimbLook,
  dawnNotebookDeskLook,
  hilltopCityRiverLook,
  macroLanternPeaceLook,
  studioWindowFinaleLook,
  woodshopCraneLook,
  AutumnRidgePathSteadyClimbSet,
  CraneUpWoodshopAlleyLanternSet,
  HilltopCedarBenchCityRiverLightsSet,
  LoneWarmStudioWindowStarryFinaleSet,
  MacroPeacefulBreathLanternSet,
  NotebookCrossOutChecklistDeskSet,
} from "./setsAct4";
import { shotSpans28 } from "./spans";

export interface Episode28Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);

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
    { at: 0, text: "Mỗi sáng bước ra đường, có bao giờ bạn thấy cả thành phố như đang trễ một chuyến tàu?" },
    { at: 0.46, text: "Ai cũng bước rất vội — sợ chỉ cần chậm lại một nhịp là sẽ bị tụt lại phía sau." },
  ],
  [
    { at: 0, text: "Bạn thức trắng nhiều tháng trời để chạm tay vào một mức lương mới, một vị trí mới." },
    { at: 0.46, text: "Nhưng cảm giác chiến thắng chỉ kéo dài vài ngày — sáng thứ Hai, lồng ngực lại nặng trĩu." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi đó là chiếc máy chạy bộ khoái cảm:" },
    { at: 0.48, text: "dù bạn tăng tốc đến mấy, băng chuyền bên dưới cũng tự trôi ngược về vạch xuất phát." },
  ],
  [
    { at: 0, text: "Mới ra trường chỉ mong một căn phòng có cửa sổ nắng; có rồi, vạch đích lập tức lùi xa" },
    { at: 0.52, text: "như đường chân trời — cứ bước tới một bước lại lùi xa một bước." },
  ],
  [
    { at: 0, text: "Trên kệ gỗ phòng làm việc, những chiếc cúp từng khiến bạn mất ngủ giờ chỉ phủ bụi." },
    { at: 0.50, text: "Thứ chiếm trọn tâm trí bạn lúc hai giờ sáng luôn là khoảng trống ở ngăn kệ tiếp theo." },
  ],
  [
    { at: 0, text: "Thế giới xung quanh không bao giờ nói rằng bạn đã làm rất tốt rồi." },
    { at: 0.48, text: "Nó chỉ chiếu ngang qua mặt bạn những đoàn tàu nhanh hơn, những người trẻ đã đi xa hơn." },
  ],
  [
    { at: 0, text: "Bản thân tham vọng chưa bao giờ xấu — bi kịch chỉ bắt đầu khi mượn thước đo đám đông:" },
    { at: 0.50, text: "leo lên từng bậc thang không vì yêu bầu trời, mà chỉ vì sợ đứng thấp hơn người cạnh bên." },
  ],
  [
    { at: 0, text: "Khi chiếc cốc bên trong đã nứt vì kiệt sức và tự nghi ngờ" },
    { at: 0.48, text: "đổ thêm bao nhiêu thành tích hay lời khen vào đó cũng chỉ tràn qua miệng cốc rồi chảy mất." },
  ],
  [
    { at: 0, text: "Đó là ảo giác đích đến: tự hứa ráng nốt dự án này thôi rồi mình sẽ sống chậm lại" },
    { at: 0.52, text: "nhưng vừa lên đến đỉnh đồi này, mắt đã lập tức bị khóa chặt vào ngọn núi cao hơn phía sau." },
  ],
  [
    { at: 0, text: "Một cuộc đua không có vạch dừng thực chất không phải là sự tiến bộ." },
    { at: 0.48, text: "Nó là nhà tù không song sắt — nơi chính bạn vừa là người cầm roi, vừa là tù nhân đứt hơi." },
  ],
  [
    { at: 0, text: "Đáng sợ nhất không phải là đi chậm, mà là suốt mười năm cúi gằm mặt đạp ga" },
    { at: 0.50, text: "bạn không còn nhớ lần cuối ăn một bữa cơm mà tâm trí thực sự có mặt ở bàn ăn." },
  ],
  [
    { at: 0, text: "Người có nội lực tĩnh giống như một cái cây lớn: tán lá vẫn vươn cao đón nắng mỗi ngày" },
    { at: 0.52, text: "nhưng bộ rễ bên dưới nằm yên vững chãi — chẳng cần bứng mình chạy theo gió của ai." },
  ],
  [
    { at: 0, text: "Hãy nhìn người thợ mộc già bên hiên đèn vàng: ngoài hẻm dòng người vẫn hối hả lao đi" },
    { at: 0.50, text: "còn ông thong thả bào phẳng từng thớ gỗ thơm — không vội vì ai giục, chẳng ẩu vì không ai nhìn." },
  ],
  [
    { at: 0, text: "Để thoát cuộc rượt đuổi, hãy chuyển mắt khỏi bảng xếp hạng để về với niềm vui việc đang làm." },
    { at: 0.52, text: "Khi bạn yêu từng sản phẩm mình tạo ra hôm nay, bản thân hành trình đã là phần thưởng." },
  ],
  [
    { at: 0, text: "Hãy tự vẽ lại vạch “đủ” của riêng mình trước khi thế giới kịp vẽ hộ bạn:" },
    { at: 0.50, text: "một mái nhà êm ấm, sức khỏe lành lặn, vài người thương yêu — để biết lúc nào được phép hài lòng." },
  ],
  [
    { at: 0, text: "Biết đủ không làm bạn lười đi — ngược lại, nó trả lại sự tỉnh táo sắc bén nhất." },
    { at: 0.50, text: "Khi thôi đốt tám mươi phần trăm sinh lực cho lo âu so sánh, năng lượng mới kết tinh thành chiều sâu." },
  ],
  [
    { at: 0, text: "Hãy giữ lại mỗi ngày những khoảng thời gian không dùng để tiến thân:" },
    { at: 0.48, text: "mười lăm phút nấu nồi canh nóng, úp điện thoại xuống kệ, không cần chứng minh giá trị mỗi giây." },
  ],
  [
    { at: 0, text: "Giữa một thời đại tôn thờ tốc độ," },
    { at: 0.42, text: "đi đúng nhịp bước của mình mà không hoảng hốt trước tiếng chân người khác là bản lĩnh xa xỉ nhất." },
  ],
  [
    { at: 0, text: "Trưởng thành thật sự là khi thấy người khác vượt lên phía trước" },
    { at: 0.48, text: "mà trong lòng chỉ còn lời chúc mừng nhẹ nhõm — không còn vết cứa của sự tự ti." },
  ],
  [
    { at: 0, text: "Bạn vẫn thức dậy sớm, vẫn làm việc bằng tất cả sự tử tế và khát vọng vươn xa" },
    { at: 0.50, text: "nhưng bằng đôi chân thảnh thơi của người tự chọn đường, không phải bước chạy của kẻ sợ bị bỏ rơi." },
  ],
  [
    { at: 0, text: "Đi chậm mà chắc chắn trên con dốc của chính mình" },
    { at: 0.48, text: "đưa bạn đi xa gấp vạn lần việc chạy kiệt sức trên đường đua của người khác." },
  ],
  [
    { at: 0, text: "Khi tâm không còn khát cơn vỗ tay từ bên ngoài, phố xá ồn ào hóa thành dòng sông sáng dịu dàng" },
    { at: 0.52, text: "bạn ở giữa cuộc đời, nhưng không còn bị dòng xoáy cuốn trôi." },
  ],
  [
    { at: 0, text: "Tham vọng đẹp nhất là tham vọng biết dừng lại mỗi chiều để uống trọn một chén trà ấm" },
    { at: 0.50, text: "biết mình muốn vươn tới đâu, và biết những gì đang có trong tay đã là rất nhiều." },
  ],
  [
    { at: 0, text: "Hạnh phúc không đợi bạn ở vạch đích cuối cùng đâu." },
    { at: 0.46, text: "Nó bắt đầu ngay giây phút bạn mỉm cười nói với chính mình: hôm nay như thế, đã là đủ đầy." },
  ],
];

const getShotSub = (idx: number, u: number) => {
  const list = SHOT_SUBS[idx] ?? [];
  let cur = list[0]?.text ?? "";
  for (const it of list) if (u >= it.at) cur = it.text;
  return cur;
};

type ShotFC = React.FC<{ q: RenderQuality; dur: number }>;

// ============================== ACT I ==============================
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.75, 0.10, -2.55], [0.22, 0.10, -0.55], u, {
    walkEnd: 0.56,
    stopPose: POSES.thinkScratch,
    faceTargetRotY: -0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.anxious, lookX: 0.35 } },
      { at: 0.56, face: { ...FACES.sad, gloom: 0.55, lookY: 0.22 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(rushBoulevardLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [0.68, 1.72, 3.85], to: [0.42, 1.62, 3.28], lookFrom: [0.05, 1.32, -1.6], fov: 49, sway: 0.12 }}
    >
      <RushHourBoulevardCrosswalkSet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={face} pose={loc.pose} time={t} headColor="#F2ECE2" blinkSeed={281} />
    </Stage>
  );
};

const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const warmPhase = u < 0.46 ? 1 : 0;
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.warmSmile, lookY: 0.22 } },
      { at: 0.46, face: { ...FACES.sad, gloom: 0.68, lookY: 0.28 }, snap: 0.08 },
    ],
    u,
  );
  const pose = u < 0.46 ? POSES.sitHoldPhone : addHeadPop(POSES.sitSlumpHandsDown, beatPop(u, 0.46));
  return (
    <Stage
      look={G(nightTaxiLook)}
      quality={q}
      dur={dur}
      focus={2.5}
      cam={{ from: [0.38, 1.48, 1.65], to: [0.22, 1.42, 1.38], lookFrom: [-0.15, 1.12, -1.12], fov: 47, sway: 0.11 }}
    >
      <NightTaxiBackseatFadingGlowSet time={t} warmPhase={warmPhase} />
      <OrganicStickman3D
        pos={[-0.22, 0.11, -1.12]}
        rotY={0.22}
        face={face}
        pose={pose}
        time={t}
        headColor="#ECE6DC"
        blinkSeed={282}
      />
    </Stage>
  );
};

// CONCEPT PLATE 01 — Hedonic Treadmill
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC HÀNH VI"
    title="GUỒNG CHẠY KHOÁI CẢM"
    term="Hedonic Treadmill · Brickman & Campbell"
    definition="Cơ chế tâm lý tự động kéo cảm giác thỏa mãn quay về vạch xuất phát rất nhanh sau mỗi thành tựu, khiến con người liên tục phải nâng cao cột mốc mới thấy đủ."
    motif="hedonic-wheel"
    layout="art-left"
    palette="slate"
  />
);

const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.55, 0, 0.25], [0.18, 0, -2.25], u, { phaseOffset: 0.12 });
  return (
    <Stage
      look={G(saltHorizonLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{ from: [-1.62, 1.62, 2.45], to: [-1.28, 1.54, 1.78], lookFrom: [0.05, 1.24, -2.55], fov: 49, sway: 0.11 }}
    >
      <RecedingGoldenArchSaltFlatSet time={t} u={u} heroPos={loc.pos} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.anxious, lookY: -0.1 }}
        pose={loc.pose}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={284}
      />
    </Stage>
  );
};

const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sleepy, lookX: 0.45, gloom: 0.55 } },
      { at: 0.5, face: { ...FACES.sad, lookX: 0.5, gloom: 0.72 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(trophyStudyLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{ from: [0.35, 1.68, 2.85], to: [0.18, 1.58, 2.42], lookFrom: [0.25, 1.28, -1.85], fov: 48, sway: 0.1 }}
    >
      <DimmingTrophyCabinetStudySet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.78, 0.10, -1.52]}
        rotY={0.35}
        face={face}
        pose={POSES.sitStudyDesk}
        time={t}
        headColor="#ECE6DC"
        blinkSeed={285}
      />
    </Stage>
  );
};

const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.35 } },
      { at: 0.48, face: { ...FACES.awkwardSweat, gloom: 0.58 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(subwayExpressLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{ from: [-0.65, 1.65, 3.35], to: [-0.38, 1.58, 2.88], lookFrom: [0.15, 1.25, -1.85], fov: 49, sway: 0.12 }}
    >
      <SubwayPlatformExpressBlurSet time={t} />
      <OrganicStickman3D
        pos={[0.52, 0, 0.45]}
        rotY={-0.32}
        face={face}
        pose={addHeadPop(POSES.idle, beatPop(u, 0.48))}
        time={t}
        headColor="#F0EAE0"
        blinkSeed={286}
      />
      <Box size={[0.34, 0.24, 0.10]} pos={[0.74, 0.36, 0.48]} rot={[0, -0.32, 0]} color={GOUACHE.darkWalnut} />
    </Stage>
  );
};

// ============================== ACT II ==============================
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.65, 0, 0.45], [-0.25, 0, 0.22], u, {
    walkEnd: 0.54,
    stopPose: POSES.idle,
    faceTargetRotY: 0.22,
  });
  return (
    <Stage
      look={G(glassAtriumLook)}
      quality={q}
      dur={dur}
      focus={4.2}
      cam={{ from: [0.75, 1.85, 4.35], to: [0.45, 1.75, 3.82], lookFrom: [0, 1.95, -3.5], fov: 52, sway: 0.11 }}
    >
      <MultiTierGlassAtriumStaircaseSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.sad, lookY: -0.35, gloom: 0.5 }}
        pose={loc.pose}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={287}
      />
    </Stage>
  );
};

const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sad, lookX: 0.38, lookY: 0.25 } },
      { at: 0.5, face: { ...FACES.gloom, lookX: 0.35, lookY: 0.3 }, snap: 0.08 },
    ],
    u,
  );
  return (
    <Stage
      look={G(crackedTeacupLook)}
      quality={q}
      dur={dur}
      focus={2.3}
      cam={{ from: [0.42, 1.52, 1.98], to: [0.26, 1.44, 1.68], lookFrom: [-0.08, 1.02, -0.58], fov: 46, sway: 0.1 }}
    >
      <OverflowingCrackedTeacupDeskSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.58, 0.10, -0.96]}
        rotY={0.32}
        face={face}
        pose={POSES.sitSlumpHandsDown}
        time={t}
        headColor="#ECE6DC"
        blinkSeed={288}
      />
    </Stage>
  );
};

// CONCEPT PLATE 02 — Arrival Fallacy
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC TÍCH CỰC"
    title="ẢO GIÁC ĐÍCH ĐẾN"
    term="Arrival Fallacy · Tal Ben-Shahar"
    definition="Niềm tin sai lầm rằng một khi chạm tới cột mốc lớn tiếp theo, sự bình yên lâu dài sẽ tự khắc xuất hiện — trong khi hạnh phúc thực chất nằm ở nhịp sống trên đường đi."
    motif="mirage-summit"
    layout="art-right"
    palette="ochre"
  />
);

const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.55, 0, -0.45], [0.18, 0, -0.25], u, {
    walkEnd: 0.52,
    stopPose: POSES.slumpTired,
    faceTargetRotY: -0.24,
  });
  return (
    <Stage
      look={G(stadiumTrackLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [0.85, 1.88, 3.65], to: [0.55, 1.74, 3.15], lookFrom: [0, 1.22, -2.2], fov: 49, sway: 0.12 }}
    >
      <EndlessStadiumTrackLanternSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={{ ...FACES.sad, gloom: 0.72, sweat: 0.6 }}
        pose={loc.pose}
        chestGap
        time={t}
        headColor="#F0EAE0"
        blinkSeed={2810}
      />
    </Stage>
  );
};

const S11: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(highwayOverpassLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{ from: [1.38, 1.78, 2.85], to: [1.05, 1.68, 2.42], lookFrom: [-0.25, 0.95, -3.4], fov: 49, sway: 0.11 }}
      >
        <MidnightHighwayTollgateCarsSet time={t} />
        <OrganicStickman3D
          pos={[-0.85, 0, -0.32]}
          rotY={0.48}
          face={{ ...FACES.sad, lookY: 0.25, gloom: 0.55 }}
          pose={POSES.leanRailing}
          time={t}
          headColor="#F2ECE2"
          blinkSeed={2811}
        />
      </Stage>
      <RainOverlay count={42} opacity={0.18} />
    </AbsoluteFill>
  );
};

// CONCEPT PLATE 03 — Grounded Ambition & Still Core
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT LÝ NỘI LỰC TĨNH"
    title="THAM VỌNG CÓ GỐC RỄ"
    term="Grounded Ambition & Intrinsic Sufficiency"
    definition="Nuôi dưỡng khát vọng vươn cao từ tình yêu công việc tự thân, đồng thời cắm rễ sâu vào sự biết đủ ở hiện tại để không bị cuốn theo nỗi sợ của đám đông."
    motif="still-anchor"
    layout="art-left"
    palette="crimson"
  />
);

// ============================== ACT III ==============================
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([2.15, 0, 0.15], [0.95, 0, -0.35], u, {
    walkEnd: 0.54,
    stopPose: POSES.idle,
    faceTargetRotY: -0.58,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: -0.35 } },
      { at: 0.54, face: { ...FACES.warmSmile, shine: 0.45 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={G(woodworkerPorchLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [0.65, 1.74, 3.65], to: [0.38, 1.64, 3.15], lookFrom: [-0.35, 1.25, -1.65], fov: 49, sway: 0.11 }}
    >
      <WoodworkerPorchVsRushingAlleySet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={face} pose={loc.pose} time={t} headColor="#F4EFE6" blinkSeed={2813} />
    </Stage>
  );
};

const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: 0.25, lookY: 0.18 } },
      { at: 0.48, face: { ...FACES.warmSmile, blush: 0.22 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={G(potteryStudioLook)}
      quality={q}
      dur={dur}
      focus={2.7}
      cam={{ from: [0.55, 1.56, 2.38], to: [0.35, 1.48, 2.02], lookFrom: [-0.08, 1.10, -0.95], fov: 47, sway: 0.1 }}
    >
      <PotteryWheelSteadyHandsStudioSet time={t} />
      <OrganicStickman3D
        pos={[-0.48, 0.10, -0.78]}
        rotY={0.68}
        face={face}
        pose={addTalkGesture(POSES.sitTable, t * 0.9, 0.45)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2814}
      />
    </Stage>
  );
};

const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.28, 0, 0.32], [1.12, 0, -2.05], u, { phaseOffset: 0.15 });
  return (
    <Stage
      look={G(coastalSwitchLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{ from: [-1.42, 1.72, 3.15], to: [-1.02, 1.62, 2.55], lookFrom: [0.35, 1.18, -2.65], fov: 49, sway: 0.11 }}
    >
      <RailwaySwitchCoastalBranchSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        face={FACES.peaceful}
        pose={loc.pose}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2815}
      />
    </Stage>
  );
};

const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, lookX: 0.35 } },
      { at: 0.48, face: { ...FACES.gentleClosed, mouthSmile: 0.45 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainGardenBasinLook)}
        quality={q}
        dur={dur}
        focus={3.1}
        cam={{ from: [0.45, 1.58, 2.85], to: [0.22, 1.50, 2.42], lookFrom: [0.08, 1.05, -1.45], fov: 47, sway: 0.1 }}
      >
        <CourtyardStoneBasinRainDropSet time={t} />
        <OrganicStickman3D
          pos={[-0.68, 0.14, -0.46]}
          rotY={0.72}
          face={face}
          pose={POSES.sitBench}
          time={t}
          headColor="#F4EFE6"
          blinkSeed={2816}
        />
      </Stage>
      <RainOverlay count={34} opacity={0.14} />
    </AbsoluteFill>
  );
};

const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, mouthSmile: 0.3 } },
      { at: 0.5, face: { ...FACES.warmSmile, blush: 0.25 }, snap: 0.09 },
    ],
    u,
  );
  return (
    <Stage
      look={G(eveningKitchenSoupLook)}
      quality={q}
      dur={dur}
      focus={3.1}
      cam={{ from: [0.55, 1.65, 2.65], to: [0.35, 1.58, 2.25], lookFrom: [-0.25, 1.25, -1.85], fov: 47, sway: 0.1 }}
    >
      <EveningKitchenWarmSoupWindowSet time={t} />
      <OrganicStickman3D
        pos={[-0.78, 0, -1.35]}
        rotY={0.38}
        face={face}
        pose={addTalkGesture(POSES.standElbowsOut, t * 0.85, 0.45)}
        time={t}
        headColor="#F2ECE2"
        blinkSeed={2817}
      />
    </Stage>
  );
};

const S18: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(cornerBookshopLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{ from: [0.38, 1.62, 2.65], to: [0.18, 1.54, 2.25], lookFrom: [-0.08, 1.24, -1.65], fov: 47, sway: 0.1 }}
    >
      <BookstoreWindowTwoPacesContrastSet time={t} />
      <OrganicStickman3D
        pos={[-0.48, 0, -1.05]}
        rotY={0.28}
        face={{ ...FACES.peaceful, lookY: 0.2 }}
        pose={POSES.holdBoulder}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2818}
      />
      {/* Open cream hardcover book held comfortably in hero's hands */}
      <Box size={[0.32, 0.04, 0.24]} pos={[-0.38, 0.84, -0.72]} rot={[0.35, 0.28, 0]} color="#EFE7D6" />
    </Stage>
  );
};

// ============================== ACT IV ==============================
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.calm, shine: 0.55 } },
      { at: 0.45, face: { ...FACES.warmSmile, shine: 0.82, blush: 0.26 }, snap: 0.1 },
    ],
    u,
  );
  return (
    <Stage
      look={G(macroLanternPeaceLook)}
      quality={q}
      dur={dur}
      focus={1.46}
      cam={{ from: [0.12, 1.38, 1.52], to: [0.04, 1.36, 1.35], lookFrom: [0.02, 1.32, 0], fov: 44, sway: 0.09 }}
    >
      <MacroPeacefulBreathLanternSet time={t} />
      <OrganicStickman3D pos={[0.06, 0, 0]} rotY={-0.12} face={face} pose={POSES.idle} time={t} headColor="#F4EFE6" blinkSeed={2819} />
    </Stage>
  );
};

const S20: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(dawnNotebookDeskLook)}
      quality={q}
      dur={dur}
      focus={2.9}
      cam={{ from: [0.42, 1.62, 2.55], to: [0.22, 1.54, 2.18], lookFrom: [-0.08, 1.18, -1.35], fov: 47, sway: 0.1 }}
    >
      <NotebookCrossOutChecklistDeskSet time={t} />
      <OrganicStickman3D
        pos={[-0.35, 0.10, -1.62]}
        rotY={0.20}
        face={{ ...FACES.warmSmile, lookY: 0.18 }}
        pose={addTalkGesture(POSES.sitStudyDesk, t * 0.8, 0.35)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2820}
      />
    </Stage>
  );
};

const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.85, 0.06, -0.82], [1.25, 0.06, -0.68], u, { phaseOffset: 0.14 });
  return (
    <Stage
      look={G(autumnRidgeClimbLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{ from: [0.25, 1.62, 3.55], to: [0.62, 1.56, 3.08], lookFrom: [0, 1.25, -2.4], fov: 48, sway: 0.12 }}
    >
      <AutumnRidgePathSteadyClimbSet time={t} />
      <OrganicStickman3D pos={loc.pos} rotY={loc.rotY} face={FACES.warmSmile} pose={loc.pose} time={t} headColor="#F4EFE6" blinkSeed={2821} />
    </Stage>
  );
};

const S22: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <AbsoluteFill>
      <Stage
        look={G(hilltopCityRiverLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{ from: [0.55, 1.58, 3.15], to: [0.35, 1.68, 3.72], lookFrom: [-0.15, 1.08, -2.2], fov: 49, sway: 0.09 }}
      >
        <HilltopCedarBenchCityRiverLightsSet time={t} />
        <OrganicStickman3D
          pos={[-0.75, 0.11, -1.18]}
          rotY={0.68}
          face={{ ...FACES.peaceful, mouthSmile: 0.42 }}
          pose={addTalkGesture(POSES.sitBench, t * 0.75, 0.35)}
          time={t}
          headColor="#F4EFE6"
          blinkSeed={2822}
        />
      </Stage>
      <WhiteFlash at={Math.round(dur * 0.42)} dur={10} peak={0.26} color="#FFF0D2" />
    </AbsoluteFill>
  );
};

const S23: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <Stage
      look={G(woodshopCraneLook)}
      quality={q}
      dur={dur}
      focus={5.8}
      cam={{
        from: [0.22, 1.58, 1.48],
        to: [0.62, 3.18, 4.75],
        lookFrom: [-0.25, 1.22, -2.35],
        lookTo: [0, 1.58, -6.2],
        fov: 48,
        fovTo: 54,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <CraneUpWoodshopAlleyLanternSet time={t} />
      <OrganicStickman3D
        pos={[-0.88, 0.32, -2.10]}
        rotY={0.58}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.raiseGlass, t * 0.9, 0.55)}
        time={t}
        headColor="#F4EFE6"
        blinkSeed={2823}
      />
    </Stage>
  );
};

const S24: ShotFC = ({ q, dur }) => {
  const { t } = useShot(dur);
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.14} flashColor="rgba(232,224,208,0.62)">
      <Stage
        look={G(studioWindowFinaleLook)}
        quality={q}
        dur={dur}
        focus={6.2}
        cam={{
          from: [0.15, 2.38, 2.85],
          to: [0.35, 2.55, 4.42],
          lookFrom: [0, 2.38, -3.5],
          fov: 48,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <LoneWarmStudioWindowStarryFinaleSet time={t} />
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
  0.60, 0.55, 0.70, 0.55, 0.58, 0.56,
  0.58, 0.58, 0.70, 0.58, 0.56, 0.70,
  0.58, 0.58, 0.56, 0.58, 0.58, 0.58,
  0.60, 0.58, 0.55, 0.62, 0.70, 0.62,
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

export const Episode28: React.FC<Episode28Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans28(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep28/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence28: React.FC<Episode28Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans28(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
