// EP37 — "Tại sao ta thường ngưỡng mộ sự tự do của một người sống khác biệt,
// nhưng lại ngầm phán xét ngay khi người thân cạnh mình muốn bước ra khỏi khuôn mẫu?"
// (Conformity Threat & Projected Fear — Engine v2.12 Auteur Flagship, Zero Table/Furniture Body Clipping)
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
  ancestralPortraitCorridorLook,
  corporateResignationRowLook,
  lateNightDocumentarySofaLook,
  rainyKitchenTeaWorryLook,
  sundayFamilyDinnerSilenceLook,
  AncestralPortraitCorridorThresholdSet,
  CorporateOfficeResignationRowSet,
  LateNightDocumentarySofaSet,
  RainyKitchenTeaTableWorrySet,
  SundayFamilyDinnerSilenceSet,
} from "./setsAct1";
import {
  atticUnlivedGuitarLook,
  moldTableOpenDoorLook,
  narrowAlleySunlitStairLook,
  rainyOverpassChestGapLook,
  AtticUnlivedDreamsGuitarStorageSet,
  MoldTableEmptyChairSunlitDoorSet,
  NarrowAlleyWallsSunlitStairTerraceSet,
  RainyOverpassChestGapCommutersSet,
} from "./setsAct2";
import {
  duskBalconyBlessingLook,
  duskPorchTeaBoundaryLook,
  lateNightOwnSketchbookLook,
  morningConcourseQuietTrackLook,
  sunlitWoodcraftStudioLook,
  vintageCobblerShopLook,
  DuskBalconyBlessingYoungTravelerSet,
  DuskPorchTeaCalmBoundarySet,
  LateNightStudyOwnSketchbookDeskSet,
  MorningCommuterConcourseQuietTrackSet,
  SunlitIndependentWoodcraftStudioSet,
  VintageCobblerShoeFittingShopSet,
} from "./setsAct3";
import {
  craneOpenGateBoulevardLook,
  forkedGardenPathWaveLook,
  hillsideBoardwalkVistaLook,
  macroOpenWindowPeaceLook,
  sunlitRiverfrontPromenadeLook,
  warmHomecomingDinnerLook,
  CranePullbackOpenCourtyardGateBoulevardSet,
  ForkedGardenPathWarmWaveSet,
  HillsideTimberBoardwalkValleyVistaSet,
  MacroOpenCasementWindowPeaceSet,
  SunlitRiverfrontPromenadeTreesSet,
  WarmHomecomingOpenWindowDinnerSet,
} from "./setsAct4";
import { shotSpans37 } from "./spans";

export interface Episode37Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);
const HERO_HEAD = GOUACHE.agedCream;
const KIN_HEAD_A = "#DFD6C6";
const KIN_HEAD_B = "#D6CCBC";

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
    { at: 0, text: "Đêm muộn trước màn hình nhỏ, ta có thể mỉm cười đầy ngưỡng mộ nhìn một người xa lạ" },
    { at: 0.48, text: "bỏ phố lên núi dựng xưởng gốm, hay một mình xách ba lô đi dọc những triền đồi đầy gió." },
  ],
  [
    { at: 0, text: "Thế nhưng ngay bữa cơm chiều Chủ nhật, khi người thân cạnh mình rụt rè xin rẽ sang lối riêng" },
    { at: 0.50, text: "cả mâm cơm bỗng lặng ngắt bằng những ánh mắt ái ngại và tiếng thở dài." },
  ],
  [
    { at: 0, text: "Tâm lý học gọi nghịch lý ấy là nỗi sợ phóng chiếu: tự do của người lạ chỉ để ngắm từ xa," },
    { at: 0.48, text: "còn tự do của người sát vách lại chạm thẳng vào chiếc lồng an toàn mà ta đang sống." },
  ],
  [
    { at: 0, text: "Ở văn phòng cũng thế: người ta hay kể chuyện khâm phục những kẻ dám rẽ ngang," },
    { at: 0.48, text: "nhưng khi chiếc bàn ngay cạnh có người ôm thùng đồ rời ghế, tiếng xì xầm lại là “rồi sẽ hối hận thôi”." },
  ],
  [
    { at: 0, text: "Nhiều lời can ngăn nặng nề của người nhà thực ra không bắt nguồn từ ác ý," },
    { at: 0.48, text: "mà họ dùng sự phán xét gai góc để che đậy nỗi hoảng sợ bạn sẽ ngã ở nơi họ không đỡ kịp." },
  ],
  [
    { at: 0, text: "Nhưng sâu hơn cả nỗi lo cho bạn, sự khác biệt ở quá gần còn làm lung lay một khế ước ngầm:" },
    { at: 0.50, text: "rằng con đường khuôn mẫu cả nhà đã nhẫn nại đi suốt bao năm là con đường đúng đắn duy nhất." },
  ],
  [
    { at: 0, text: "Người dưng sống khác biệt chẳng đếm xỉa gì đến lựa chọn của ta;" },
    { at: 0.48, text: "nhưng khi người bước ra từ cùng một con hẻm dám rẽ lối, ta buộc phải tự hỏi: vậy còn mình thì sao?" },
  ],
  [
    { at: 0, text: "Đôi khi người lớn gắt gỏng với ước mơ của người trẻ không phải vì ước mơ ấy viển vông," },
    { at: 0.50, text: "mà vì nó giống hệt cây đàn họ từng cất vào góc tủ năm hai mươi tuổi để đổi lấy hai chữ yên ổn." },
  ],
  [
    { at: 0, text: "Tâm lý học xã hội gọi đó là mối đe dọa đồng khuôn: nếu bạn bước ra ngoài mà vẫn sống tốt," },
    { at: 0.50, text: "sự cam chịu thầm lặng của những người ở lại bỗng trở nên khó tự trấn an hơn rất nhiều." },
  ],
  [
    { at: 0, text: "Quanh chiếc bàn đóng khung nghiêm ngắn, điều gây bất an nhất không phải chiếc ghế trống bên cửa mở" },
    { at: 0.50, text: "mà là nỗi sợ thầm kín: lỡ như con đường nắng gió ngoài kia thực sự có hoa nở." },
  ],
  [
    { at: 0, text: "Và người muốn bước đi thường đau nhất không phải vì gió bão ngoài đời," },
    { at: 0.48, text: "mà vì cảm giác mang tội với người thương mình — như thể sống thật là phản bội kỳ vọng của họ." },
  ],
  [
    { at: 0, text: "Nhưng trưởng thành thật sự — ở cả người ra đi lẫn người ở lại — chỉ bắt đầu khi ta hiểu rằng" },
    { at: 0.50, text: "thương một người chưa bao giờ là vẽ sẵn bản đồ rồi bắt họ đi hộ nỗi sợ của mình." },
  ],
  [
    { at: 0, text: "Một đôi giày dù đắt tiền và vừa vặn đến mấy với bàn chân của cha mẹ," },
    { at: 0.48, text: "khi ép vào đôi chân có sải bước khác cũng sẽ thành vết phồng rát trên suốt dặm đường dài." },
  ],
  [
    { at: 0, text: "Hiểu được cơ chế phóng chiếu ấy, bạn sẽ bớt giận những lời thở dài của người thân:" },
    { at: 0.50, text: "họ chỉ đang đọc thế giới bằng cuốn từ điển cũ, nơi an toàn từng là mục tiêu sống còn duy nhất." },
  ],
  [
    { at: 0, text: "Không cần cãi vã để chứng minh họ sai, cũng không cần xin phép để được là chính mình;" },
    { at: 0.50, text: "hãy lắng nghe nỗi lo của họ bằng lòng biết ơn, rồi vẫn điềm tĩnh bước đi bằng đôi chân mình." },
  ],
  [
    { at: 0, text: "Bởi cuối cùng, người góp ý cho bạn chỉ mất vài phút bên bàn trà," },
    { at: 0.48, text: "còn người phải thức dậy mỗi sáng trong cuộc đời ấy suốt ba mươi năm tới lại chỉ có mình bạn." },
  ],
  [
    { at: 0, text: "Ban đầu con đường riêng bao giờ cũng chật và vắng hơn đại lộ đông người:" },
    { at: 0.50, text: "chỉ có tiếng bào gỗ và vệt nắng xiên qua khung cửa nhỏ, không ai vỗ tay cũng chẳng có hào quang." },
  ],
  [
    { at: 0, text: "Và đến lượt mình, khi thấy một người thân cạnh bên muốn thử một lối đi khác hẳn ta," },
    { at: 0.50, text: "hãy dừng lại một nhịp trước khi phán xét: biết đâu thứ đang lên tiếng chỉ là nỗi sợ cũ chưa lành." },
  ],
  [
    { at: 0, text: "Khoảnh khắc nhẹ lòng nhất là khi bạn thôi mong tất cả người thương phải hiểu hết lựa chọn của mình," },
    { at: 0.50, text: "mà vẫn giữ được sự dịu dàng nguyên vẹn dành cho họ." },
  ],
  [
    { at: 0, text: "Bởi đến một ngày, khi bạn mang gương mặt bình an thật sự trở về bữa cơm nhà," },
    { at: 0.50, text: "chính niềm vui sống vững vàng của bạn sẽ là câu trả lời êm ái nhất làm dịu mọi nỗi lo năm nào." },
  ],
  [
    { at: 0, text: "Thế giới này đẹp chưa bao giờ nhờ tất cả mọi người cùng mặc chung một chiếc áo," },
    { at: 0.50, text: "mà nhờ mỗi cái cây được lớn lên đúng theo dáng cành mà rễ nó chọn." },
  ],
  [
    { at: 0, text: "Tình thân đẹp nhất không phải là giữ chặt nhau ngồi mãi quanh một chiếc bàn khép cửa," },
    { at: 0.50, text: "mà là đứng ở ngã ba đường vẫy tay chúc nhau bình an trên hai nẻo nắng khác nhau." },
  ],
  [
    { at: 0, text: "Ngưỡng mộ sự tự do của người xa lạ chỉ mới là một giấc mơ đẹp;" },
    { at: 0.48, text: "còn mỉm cười tôn trọng sự khác biệt của chính người ngồi cạnh mình mới là thước đo của lòng bao dung." },
  ],
  [
    { at: 0, text: "Hãy thương nhau như một mái hiên mở rộng đón gió chứ đừng như một chiếc khuôn đúc sẵn —" },
    { at: 0.50, text: "để ai bước ra đời cũng có bầu trời riêng để bay, và một chốn dịu dàng không phán xét để quay về." },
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
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitBench },
          { at: 0.46, pose: POSES.sitHoldPhone, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.46),
      -0.05
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(lateNightDocumentarySofaLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [0.88, 1.50, 2.74],
        to: [0.46, 1.44, 2.34],
        lookFrom: [-0.24, 1.16, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LateNightDocumentarySofaSet time={t} />
      <OrganicStickman3D
        pos={[0.18, 0.10, -0.52]}
        rotY={-0.28}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3701}
      />
    </Stage>
  );
};

const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitTable },
          { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.48),
      0.06
    ),
    t,
    0.36
  );
  const elderFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.46, face: FACES.annoyed, snap: 0.06 },
    ],
    u
  );
  return (
    <Stage
      look={G(sundayFamilyDinnerSilenceLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.66, 1.58, 2.86],
        to: [-0.24, 1.50, 2.48],
        lookFrom: [0.10, 1.16, -1.12],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SundayFamilyDinnerSilenceSet time={t} />
      <OrganicStickman3D
        pos={[-0.74, 0.10, -1.40]}
        rotY={0.26}
        headColor={KIN_HEAD_A}
        hair="stubble"
        hasGlasses
        face={elderFace}
        pose={addTalkGesture(POSES.sitTable, t, 0.25)}
        time={t}
        blinkSeed={3721}
      />
      <OrganicStickman3D
        pos={[-0.12, 0.10, -1.40]}
        rotY={0.18}
        headColor={KIN_HEAD_B}
        ponytail
        face={elderFace}
        pose={addTalkGesture(POSES.sitBench, t + 0.7, 0.22)}
        time={t}
        blinkSeed={3722}
      />
      <OrganicStickman3D
        pos={[0.50, 0.10, -1.40]}
        rotY={0.08}
        headColor={KIN_HEAD_A}
        hair="tuft"
        face={FACES.deadpan}
        pose={POSES.sitTable}
        time={t}
        blinkSeed={3723}
      />
      <OrganicStickman3D
        pos={[1.02, 0.10, -0.96]}
        rotY={-1.35}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={3702}
      />
    </Stage>
  );
};

const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC PHÓNG CHIẾU"
    title="NỖI SỢ PHÓNG CHIẾU"
    term="Projected Fear & Unlived Freedom"
    definition="Ta dễ dàng vỗ tay cho tự do của người dưng vì cuộc đời họ không chạm tới vùng an toàn của ta; nhưng khi người thân bước ra ngoài khuôn, họ vô tình đánh thức nỗi bất an và những giấc mơ ta từng tự khóa lại."
    motif="distant-bird-cage"
    layout="art-left"
    palette="slate"
  />
);

const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.50, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(corporateResignationRowLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.74, 1.62, 3.05],
        to: [-0.22, 1.54, 2.62],
        lookFrom: [0.16, 1.18, -1.16],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <CorporateOfficeResignationRowSet time={t} />
      <OrganicStickman3D
        pos={[-1.56, 0.10, -1.49]}
        rotY={0.28}
        headColor={KIN_HEAD_B}
        hasGlasses
        face={FACES.deadpan}
        pose={addTalkGesture(POSES.sitStudyDesk, t, 0.28)}
        time={t}
        blinkSeed={3741}
      />
      <OrganicStickman3D
        pos={[-0.32, 0.10, -1.49]}
        rotY={0.34}
        headColor={KIN_HEAD_A}
        hair="tuft"
        face={FACES.annoyed}
        pose={addTalkGesture(POSES.sitStudyDesk, t + 1.1, 0.30)}
        time={t}
        blinkSeed={3742}
      />
      <OrganicStickman3D
        pos={[1.68, 0, -0.82]}
        rotY={-0.32}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={addTalkGesture(POSES.holdBoulder, t, 0.28)}
        time={t}
        blinkSeed={3704}
      />
      <group position={[1.56, 0.80, -0.48]} rotation={[0, -0.32, 0]}>
        <Box size={[0.36, 0.22, 0.28]} pos={[0, 0, 0]} color="#B69A76" />
        <Box size={[0.16, 0.18, 0.04]} pos={[-0.08, 0.14, 0]} rot={[0, 0, 0.16]} color="#526C86" />
        <Cyl r={0.042} h={0.10} pos={[0.09, 0.13, 0.04]} color="#C87658" />
      </group>
    </Stage>
  );
};

const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.50, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitHandsCheeks },
        { at: 0.50, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyKitchenTeaWorryLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          from: [0.64, 1.52, 2.74],
          to: [0.26, 1.46, 2.38],
          lookFrom: [-0.18, 1.16, -1.08],
          fov: 46,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainyKitchenTeaTableWorrySet time={t} />
        <OrganicStickman3D
          pos={[-0.70, 0.10, -1.00]}
          rotY={0.88}
          headColor={KIN_HEAD_A}
          hasGlasses
          hair="stubble"
          face={FACES.anxious}
          pose={addTalkGesture(POSES.sitTable, t, 0.42)}
          time={t}
          blinkSeed={3751}
        />
        <OrganicStickman3D
          pos={[0.22, 0.10, -1.40]}
          rotY={-0.46}
          headColor={HERO_HEAD}
          face={heroFace}
          pose={heroPose}
          time={t}
          blinkSeed={3705}
        />
      </Stage>
      <RainOverlay count={24} opacity={0.11} />
    </AbsoluteFill>
  );
};

const S06: ShotFC = ({ q, dur }) => {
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
    <Stage
      look={G(ancestralPortraitCorridorLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.28, 1.18, 2.34],
        to: [-0.08, 1.22, 1.98],
        lookFrom: [0.02, 1.12, -1.85],
        fov: 48,
        ease: "inout",
        sway: 0.07,
      }}
    >
      <AncestralPortraitCorridorThresholdSet time={t} />
      <OrganicStickman3D
        pos={[0.28, 0, -1.14]}
        rotY={-0.26}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3706}
      />
    </Stage>
  );
};

const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.15, 0, -0.75], [0.18, 0, -0.95], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: 0.42,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(narrowAlleySunlitStairLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.96, 1.46, 3.12],
        to: [-0.42, 1.54, 2.68],
        lookFrom: [0.48, 1.28, -1.45],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <NarrowAlleyWallsSunlitStairTerraceSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3707}
      />
    </Stage>
  );
};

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
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.hesitateHand },
          { at: 0.50, pose: POSES.slumpTired, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.50),
      0.05
    ),
    t,
    0.32
  );
  return (
    <Stage
      look={G(atticUnlivedGuitarLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.58, 1.48, 2.68],
        to: [0.22, 1.42, 2.30],
        lookFrom: [-0.48, 1.12, -1.24],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <AtticUnlivedDreamsGuitarStorageSet time={t} />
      <OrganicStickman3D
        pos={[-0.36, 0, -1.16]}
        rotY={-0.42}
        headColor={KIN_HEAD_A}
        hair="stubble"
        hasGlasses
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3708}
      />
    </Stage>
  );
};

const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="TÂM LÝ HỌC XÃ HỘI"
    title="ÁP LỰC ĐỒNG KHUÔN"
    term="Conformity Threat & Norm Enforcement"
    definition="Khi một thành viên rời khỏi quỹ đạo chung, tập thể thường phản ứng bằng sự khắt khe ngầm — bởi một chiếc ghế trống dám sống hạnh phúc ở ngoài kia sẽ làm rạn nứt niềm tin rằng sự cam chịu trong khuôn là điều bắt buộc."
    motif="mold-table"
    layout="art-right"
    palette="ochre"
  />
);

const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const gazeFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(moldTableOpenDoorLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.36, 1.56, 3.18],
        to: [0.06, 1.50, 2.78],
        lookFrom: [0.18, 1.18, -1.45],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MoldTableEmptyChairSunlitDoorSet time={t} />
      <OrganicStickman3D
        pos={[-1.58, 0.10, -1.52]}
        rotY={0.24}
        headColor={KIN_HEAD_A}
        hair="stubble"
        face={gazeFace}
        pose={POSES.sitTable}
        time={t}
        blinkSeed={37101}
      />
      <OrganicStickman3D
        pos={[-1.08, 0.10, -1.52]}
        rotY={0.26}
        headColor={KIN_HEAD_B}
        hasGlasses
        face={gazeFace}
        pose={addTalkGesture(POSES.sitStudyDesk, t, 0.22)}
        time={t}
        blinkSeed={37102}
      />
      <OrganicStickman3D
        pos={[-0.58, 0.10, -1.52]}
        rotY={0.28}
        headColor={KIN_HEAD_A}
        ponytail
        face={FACES.annoyed}
        pose={POSES.sitTable}
        time={t}
        blinkSeed={37103}
      />
      <OrganicStickman3D
        pos={[-0.08, 0.10, -1.52]}
        rotY={0.32}
        headColor={KIN_HEAD_B}
        hair="tuft"
        face={gazeFace}
        pose={addTalkGesture(POSES.sitStudyDesk, t + 0.9, 0.20)}
        time={t}
        blinkSeed={37104}
      />
    </Stage>
  );
};

const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
      { at: 0.50, face: FACES.sad, snap: 0.07 },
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
    0.35
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyOverpassChestGapLook)}
        quality={q}
        dur={dur}
        focus={3.4}
        cam={{
          from: [-0.82, 1.54, 2.86],
          to: [-0.34, 1.48, 2.44],
          lookFrom: [0.18, 1.18, -1.25],
          fov: 47,
          ease: "inout",
          sway: 0.09,
        }}
      >
        <RainyOverpassChestGapCommutersSet time={t} />
        <OrganicStickman3D
          pos={[0.28, 0, -0.72]}
          rotY={-0.22}
          headColor={HERO_HEAD}
          face={face}
          pose={pose}
          chestGap
          time={t}
          blinkSeed={3711}
        />
      </Stage>
      <RainOverlay count={28} opacity={0.13} />
    </AbsoluteFill>
  );
};

const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRƯỞNG THÀNH & RANH GIỚI"
    title="TÔN TRỌNG BẦU TRỜI RIÊNG"
    term="Individuation & Loving Without Caging"
    definition="Tình thương trưởng thành bắt đầu khi ta phân biệt được đâu là sự che chở, đâu là chiếc khuôn của nỗi sợ — để vừa không bắt người thân sống hộ phần đời an toàn của mình, vừa đủ vững vàng đi trọn con đường riêng."
    motif="two-paths-blessing"
    layout="art-left"
    palette="crimson"
  />
);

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
      look={G(vintageCobblerShopLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.58, 1.48, 2.68],
        to: [-0.18, 1.44, 2.32],
        lookFrom: [0.08, 1.12, -1.14],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <VintageCobblerShoeFittingShopSet time={t} />
      <OrganicStickman3D
        pos={[-0.25, 0.10, -0.88]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3713}
      />
    </Stage>
  );
};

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
        { at: 0.50, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(lateNightOwnSketchbookLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.62, 1.54, 2.58],
        to: [-0.24, 1.48, 2.22],
        lookFrom: [0.14, 1.18, -1.16],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LateNightStudyOwnSketchbookDeskSet time={t} />
      <OrganicStickman3D
        pos={[0.16, 0.10, -1.42]}
        rotY={0.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3714}
      />
    </Stage>
  );
};

const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.48, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(duskPorchTeaBoundaryLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.42, 1.56, 2.66],
        to: [0.12, 1.52, 2.34],
        lookFrom: [0.0, 1.24, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DuskPorchTeaCalmBoundarySet time={t} />
      <OrganicStickman3D
        pos={[-0.56, 0.22, -1.08]}
        rotY={0.84}
        headColor={KIN_HEAD_A}
        hair="stubble"
        hasGlasses
        face={FACES.calm}
        pose={addTalkGesture(POSES.sitBench, t, 0.30)}
        time={t}
        blinkSeed={37151}
      />
      <OrganicStickman3D
        pos={[0.56, 0.22, -1.08]}
        rotY={-0.82}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={addTalkGesture(POSES.sitTable, t + 0.6, 0.34)}
        time={t}
        blinkSeed={3715}
      />
    </Stage>
  );
};

const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.65, 0.02, -0.52], [0.68, 0.02, -1.02], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: -0.34,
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
      look={G(morningConcourseQuietTrackLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.46, 1.66, 3.12],
        to: [0.16, 1.58, 2.72],
        lookFrom: [0.36, 1.24, -1.42],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningCommuterConcourseQuietTrackSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3716}
      />
    </Stage>
  );
};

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
        { at: 0, pose: POSES.paintStroke },
        { at: 0.52, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.38
  );
  return (
    <Stage
      look={G(sunlitWoodcraftStudioLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.64, 1.54, 2.82],
        to: [-0.18, 1.48, 2.42],
        lookFrom: [-0.12, 1.18, -1.24],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitIndependentWoodcraftStudioSet time={t} />
      <OrganicStickman3D
        pos={[0.26, 0, -1.12]}
        rotY={-0.48}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3717}
      />
    </Stage>
  );
};

const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.48, pose: POSES.wave, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(duskBalconyBlessingLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [0.34, 1.58, 2.48],
        to: [-0.08, 1.52, 2.24],
        lookFrom: [-0.05, 1.02, -1.75],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DuskBalconyBlessingYoungTravelerSet time={t} />
      <OrganicStickman3D
        pos={[-0.58, 0, -0.68]}
        rotY={0.44}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3718}
      />
    </Stage>
  );
};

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
  return (
    <Stage
      look={G(macroOpenWindowPeaceLook)}
      quality={q}
      dur={dur}
      focus={1.56}
      cam={{
        from: [0.16, 1.32, 1.28],
        to: [0.05, 1.30, 1.12],
        lookFrom: [-0.08, 1.22, -0.44],
        fov: 38,
        ease: "inout",
        sway: 0.06,
      }}
    >
      <MacroOpenCasementWindowPeaceSet time={t} />
      <OrganicStickman3D
        pos={[-0.12, 0, -0.44]}
        rotY={0.22}
        headColor={HERO_HEAD}
        face={face}
        pose={addTalkGesture(POSES.idle, t, 0.26)}
        time={t}
        blinkSeed={3719}
      />
    </Stage>
  );
};

const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.raiseGlass, snap: 0.12 },
      ],
      u
    ),
    t,
    0.36
  );
  return (
    <Stage
      look={G(warmHomecomingDinnerLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.58, 1.56, 2.84],
        to: [-0.18, 1.50, 2.46],
        lookFrom: [0.16, 1.18, -1.16],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <WarmHomecomingOpenWindowDinnerSet time={t} />
      <OrganicStickman3D
        pos={[-0.52, 0.10, -1.48]}
        rotY={0.14}
        headColor={KIN_HEAD_A}
        hair="stubble"
        hasGlasses
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.sitTable, t, 0.30)}
        time={t}
        blinkSeed={37201}
      />
      <OrganicStickman3D
        pos={[0.18, 0.10, -1.48]}
        rotY={-0.06}
        headColor={KIN_HEAD_B}
        ponytail
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.raiseGlass, t + 0.5, 0.28)}
        time={t}
        blinkSeed={37202}
      />
      <OrganicStickman3D
        pos={[0.86, 0.10, -1.08]}
        rotY={-1.18}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={heroPose}
        time={t}
        blinkSeed={3720}
      />
    </Stage>
  );
};

const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.28, 0.04, -0.96], [0.42, 0.04, -0.86], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
  });
  return (
    <Stage
      look={G(sunlitRiverfrontPromenadeLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.88, 1.54, 3.12],
        to: [0.28, 1.50, 2.78],
        lookFrom: [-0.15, 1.24, -1.25],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitRiverfrontPromenadeTreesSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.34)}
        time={t}
        blinkSeed={3721}
      />
    </Stage>
  );
};

const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([0.14, 0, -0.74], [0.92, 0, -1.28], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.wave,
    faceTargetRotY: -0.44,
  });
  return (
    <Stage
      look={G(forkedGardenPathWaveLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.28, 1.66, 3.06],
        to: [0.12, 1.62, 2.74],
        lookFrom: [0.0, 1.18, -1.45],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ForkedGardenPathWarmWaveSet time={t} />
      <OrganicStickman3D
        pos={[-0.96, 0, -1.32]}
        rotY={0.48}
        headColor={KIN_HEAD_B}
        hair="tuft"
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.wave, t, 0.36)}
        time={t}
        blinkSeed={37221}
      />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t + 0.5, 0.36)}
        time={t}
        blinkSeed={3722}
      />
    </Stage>
  );
};

const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0.08, -0.82], [-0.42, 0.08, -1.04], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: 0.42,
  });
  return (
    <Stage
      look={G(hillsideBoardwalkVistaLook)}
      quality={q}
      dur={dur}
      focus={3.7}
      cam={{
        from: [-1.14, 1.64, 2.54],
        to: [-0.72, 1.70, 2.30],
        lookFrom: [0.36, 1.16, -3.25],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HillsideTimberBoardwalkValleyVistaSet time={t} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32)}
        time={t}
        blinkSeed={3723}
      />
    </Stage>
  );
};

const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.32, 0.04, 0.32], [0.48, 0.04, -1.12], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.32,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.warmSmile },
      { at: 0.54, face: FACES.peaceful, snap: 0.08 },
    ],
    u
  );
  return (
    <ZoomCutTransition dur={dur} zoomOutStart={10} zoomInEnd={0} maxScale={1.12} flashColor="rgba(236,226,208,0.58)">
      <Stage
        look={G(craneOpenGateBoulevardLook)}
        quality={q}
        dur={dur}
        focus={4.6}
        cam={{
          from: [0.12, 1.66, 3.25],
          to: [0.58, 3.62, 6.10],
          lookFrom: [0.05, 1.28, -1.35],
          lookTo: [0.18, 1.58, -2.35],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackOpenCourtyardGateBoulevardSet time={t} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={3724}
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
  0.58, 0.58, 0.70, 0.58, 0.58, 0.58,
  0.60, 0.58, 0.70, 0.58, 0.58, 0.70,
  0.58, 0.58, 0.58, 0.60, 0.58, 0.58,
  0.60, 0.58, 0.60, 0.60, 0.60, 0.62,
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

export const Episode37: React.FC<Episode37Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans37(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep37/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence37: React.FC<Episode37Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans37(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
