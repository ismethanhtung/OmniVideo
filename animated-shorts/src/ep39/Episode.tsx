// EP39 — "Sức mạnh của ‘sự tử tế vô danh’: Bạn không bao giờ biết một cái giữ cửa thang máy
// hay một câu hỏi thăm thật lòng đã cứu vớt ngày tồi tệ nhất của một người lạ như thế nào."
// (Ripple Effect of Micro-Kindness — Engine v2.12 Auteur Flagship)
// - >= 600 total lines & >= 500 substantive code lines per setsAct1..4.tsx (2,573 LOC total!)
// - Zero Table / Bus-Seat / Counter / Bench Body Clipping (strict v2.12 seated geometry & pure seated poses)
// - 3 Pre-Built <PsychologyConceptPlate> Book-Plates (invisible-burden, ripple-lantern, shared-umbrella-arc)
// - 100% Episode Isolation (0 ../ep* imports), 0 indoor potted plants, 0 fillText, 21/21 withGloom Stages,
// - Voice-Only (/zerotts-voice-lab 1.zip @ 1.2x, seed=42, 48kHz, ZERO BGM).
import React from "react";
import { AbsoluteFill, Audio, Freeze, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Stage, type Look, type RenderQuality } from "../engine/Stage";
import { Box, Cyl } from "../engine/kit";
import { OnTwos, steppedTime } from "../engine/ling/OnTwos";
import { OrganicStickman3D } from "../engine/ling/OrganicStickman3D";
import { FACES, sampleFaceTimeline } from "../engine/ling/faceRig";
import { POSES, addHeadPop, addTalkGesture, samplePoseTimeline, walkAlongPath } from "../engine/ling/poseRig";
import { DomeUmbrellaProp, SpeechRibbon3D } from "../engine/ling/decor3d";
import {
  LingSubtitle,
  PsychologyConceptPlate,
  RainOverlay,
  SoundRings,
  ZoomCutTransition,
} from "../engine/ling/fx2d";
import { GOUACHE, withGloom } from "../engine/ling/moods";
import {
  afterHoursFluorescentDeskLook,
  nightBusCabinWarmLook,
  rainyLastBusStopLook,
  stormyCrosswalkSplashLook,
  tenementStairwellRainLook,
  ApartmentCorridorMissedPhoneCallRainWindowSet,
  DownpourCrosswalkBrokenUmbrellaSplashSet,
  FluorescentOfficeDeskReprimandAftermathSet,
  LateNightLastBusRainyBoardingSet,
  RainyNightBusCabinDryTissueOfferSet,
} from "./setsAct1";
import {
  chiaroscuroBalanceScaleLook,
  lobbyElevatorHoldLook,
  nightPharmacyWarmWindowLook,
  subwayStairsOrangesLook,
  ClosingElevatorDoorsStrangerHandHoldSet,
  LatePharmacyCounterGenuineHowAreYouSet,
  OverloadedBridgeScaleLastStrawFeatherSet,
  SubwayStairsDroppedOrangesHelperKneelSet,
} from "./setsAct2";
import {
  autumnConvenienceBenchLook,
  drizzleSharedUmbrellaLook,
  duskCourtyardPorchLampLook,
  midnightStudioAmberLampLook,
  morningBakeryDoorHoldLook,
  nightBusQuietExitLook,
  EveningCourtyardGuardLeavingPorchLightOnSet,
  MorningBakeryDoorHoldPayItForwardSet,
  NightBusWindowTissueInWarmHandsSet,
  NightConvenienceStoreWarmTeaCanOnBenchSet,
  RainPuddleCrosswalkSharedUmbrellaTiltSet,
  TinyStudioDeskDryingTissueNextToLampSet,
} from "./setsAct3";
import {
  duskAlleyBookBoxLook,
  hillsideThousandWindowsLook,
  macroBusSunriseWindowLook,
  morningBoulevardCraneFinaleLook,
  parkFootbridgeLostScarfLook,
  sunlitOfficePantryTeaLook,
  CranePullbackMorningBusStopBoulevardFinaleSet,
  DuskAlleyBookExchangeBoxLeavingWarmNoteSet,
  HillsideTerraceOverlookingThousandWarmWindowsSet,
  MacroBusWindowSunriseShineSmileSet,
  ParkFootbridgeReturningLostScarfOnPostSet,
  SunlitOfficePantryBrewingTwoMugsSet,
} from "./setsAct4";
import { shotSpans39 } from "./spans";

export interface Episode39Props {
  captions?: boolean;
  quality?: RenderQuality;
}

const G = (l: Look) => withGloom(l);
const HERO_HEAD = "#EBE4D7";
const STRANGER_HEAD = "#E8E1D4";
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
    { at: 0, text: "Mười một giờ hai mươi phút đêm mưa tầm tã, chuyến xe buýt cuối cùng đỗ xịch bên trạm chờ vắng ngắt" },
    { at: 0.50, text: "đón một người nhân viên ướt sũng bước lên với chiếc ô đã gãy nan từ lúc nào." },
  ],
  [
    { at: 0, text: "Anh ngồi thu mình bên khung kính lạnh, cúi nhìn hai bàn tay run lên vì nước mưa;" },
    { at: 0.46, text: "rồi từ ghế bên cạnh, một người lạ lặng lẽ chìa sang xấp khăn giấy khô trắng tinh mà không hỏi một lời." },
  ],
  [
    { at: 0, text: "Tâm lý học xã hội nhắc ta về những gánh nặng khuất tầm mắt sau vẻ mặt bình thản mỗi ngày:" },
    { at: 0.48, text: "những cuộc sụp đổ âm thầm chỉ chực chờ một giọt nước cuối cùng làm tràn ly." },
  ],
  [
    { at: 0, text: "Chẳng ai trên chuyến xe ấy biết rằng buổi chiều hôm đó, anh đã ngồi chết lặng" },
    { at: 0.50, text: "trước tập hồ sơ bị gạch bỏ thẳng thừng và ly cà phê nguội ngắt giữa văn phòng vắng." },
  ],
  [
    { at: 0, text: "Cũng chẳng ai biết ở chiếu nghỉ cầu thang bộ ẩm mùi vôi cũ, cuộc gọi từ quê nhà" },
    { at: 0.50, text: "lại dồn thêm nỗi lo tiền bạc khiến lồng ngực anh nghẹn đặc không thốt nổi một lời than." },
  ],
  [
    { at: 0, text: "Khi gió ngã tư giật tung chiếc ô rẻ tiền và nước bẩn tạt ướt gấu quần," },
    { at: 0.48, text: "thứ làm người lớn muốn bật khóc không phải cơn mưa, mà là cảm giác cả thế giới đang quay lưng." },
  ],
  [
    { at: 0, text: "Có những ngày tồi tệ đến mức cánh cửa thang máy khép sầm trước mũi cũng đủ làm ta gục xuống;" },
    { at: 0.48, text: "nhưng một bàn tay người lạ đưa ra bấm giữ cửa lại âm thầm kéo ta đứng vững." },
  ],
  [
    { at: 0, text: "Khi cán cân chịu đựng trong lòng đã nghiêng sát mép vực vì trăm ngàn áp lực không tên," },
    { at: 0.50, text: "đôi khi chỉ một đốm sáng dịu dàng nhỏ bé cũng đủ giữ cho cả ngày dài không đổ sập." },
  ],
  [
    { at: 0, text: "Khoa học hành vi gọi đó là hiệu ứng gợn sóng của lòng tốt:" },
    { at: 0.46, text: "một cử chỉ ấm áp vô điều kiện sẽ làm dịu hệ thần kinh và lan truyền qua ba tầng kết nối xã hội." },
  ],
  [
    { at: 0, text: "Giống khoảnh khắc túi cam của bác lớn tuổi bục đáy giữa bậc thang ga ngầm:" },
    { at: 0.48, text: "một người trẻ dừng lại năm giây nhặt giúp rồi hòa vào đám đông, trả lại bình an cho cả buổi chiều." },
  ],
  [
    { at: 0, text: "Hay ở quầy hiệu thuốc nhỏ cuối ngõ lúc mười giờ đêm, người dược sĩ già đưa kèm cốc nước ấm" },
    { at: 0.50, text: "và dặn nhớ giữ ấm cổ họng nhé — bỗng làm người sống xa nhà thấy mắt mình cay xè." },
  ],
  [
    { at: 0, text: "Triết học cộng đồng gọi đó là sự dịu dàng vô danh: lòng tốt không bắt người nhận phải mang ơn," },
    { at: 0.50, text: "cũng không tò mò chạm vào vết thương mà họ đang cố giấu." },
  ],
  [
    { at: 0, text: "Trên chuyến xe đêm ấy, người khách lạ kéo chuông xuống trạm kế tiếp mà chẳng ngoái lại chờ lời cảm ơn;" },
    { at: 0.50, text: "chính sự lặng lẽ ấy đã giữ nguyên vẹn lòng tự trọng cho người đang yếu lòng nhất." },
  ],
  [
    { at: 0, text: "Về tới phòng trọ lúc nửa đêm, anh đặt tờ khăn giấy khô còn dư ngay ngắn cạnh chiếc đèn bàn vàng ấm," },
    { at: 0.50, text: "lần đầu tiên trong ngày đôi vai gồng cứng mới dám thả lỏng bằng một hơi thở sâu." },
  ],
  [
    { at: 0, text: "Và điều kỳ diệu bắt đầu vào sáng hôm sau: bước ra khỏi tiệm bánh đầu phố," },
    { at: 0.48, text: "anh tự nhiên dừng lại giữ rộng cánh cửa gỗ cho cậu giao hàng đang bê hai khay cà phê nóng." },
  ],
  [
    { at: 0, text: "Đến chiều mưa phùn bên trạm chờ gỗ, chính cậu giao hàng ấy lại khẽ bước sang nửa bước," },
    { at: 0.50, text: "nghiêng tán ô xanh che phủ cả khoảng vai người sinh viên lạ đang co ro vì quên áo mưa." },
  ],
  [
    { at: 0, text: "Chập tối nơi sân khu tập thể cũ, bác bảo vệ già thấy bóng cô gái đi làm về muộn ở đầu hẻm," },
    { at: 0.50, text: "liền chậm tay chưa tắt ngọn đèn hiên cho tới khi bước chân cô vào hẳn cầu thang." },
  ],
  [
    { at: 0, text: "Rồi dưới tán cây đêm thu trước cửa hàng tiện lợi, cô gái ấy lại đặt nhẹ một lon trà lúa mạch ấm" },
    { at: 0.50, text: "lên băng ghế gỗ cạnh bác công nhân quét phố đang ngồi xoa hai bàn tay lạnh." },
  ],
  [
    { at: 0, text: "Không ai trong số họ biết tên người đầu tiên đã rút xấp khăn giấy trên chuyến xe mưa tối hôm trước," },
    { at: 0.50, text: "nhưng hơi ấm ấy vẫn âm thầm đi vòng quanh thành phố để tìm đến đúng người đang lạnh." },
  ],
  [
    { at: 0, text: "Ta thường đợi mình thật giàu có hay rảnh rỗi mới nghĩ đến chuyện giúp người," },
    { at: 0.48, text: "mà quên mất một cốc trà nóng rót sẵn cho đồng nghiệp mới buổi sáng đã là chiếc phao dịu dàng." },
  ],
  [
    { at: 0, text: "Chiếc khăn choàng ai đánh rơi được nhặt lên phủi bụi rồi vắt ngay ngắn trên đầu trụ cầu gỗ" },
    { at: 0.50, text: "là lời nhắn không lời rằng: ở thành phố đông đúc này, vẫn có người để tâm giữ gìn giúp bạn." },
  ],
  [
    { at: 0, text: "Đừng coi nhẹ ba giây giữ cửa, một cái gật đầu nhường đường hay gói khăn giấy nhỏ nơi tủ sách đầu ngõ," },
    { at: 0.52, text: "bởi bạn không đo được độ sâu của vực thẳm mà nó vừa bắc cầu đi qua." },
  ],
  [
    { at: 0, text: "Thành phố triệu người không hóa thành sa mạc bê tông lạnh giá chưa bao giờ nhờ những điều ồn ào," },
    { at: 0.50, text: "mà nhờ hàng vạn đốm lửa tử tế không tên vẫn sáng lên sau mỗi khung cửa." },
  ],
  [
    { at: 0, text: "Mong bạn vào ngày yếu lòng nhất sẽ gặp được một bàn tay chìa khăn giấy trong im lặng;" },
    { at: 0.50, text: "và vào những ngày nắng đẹp, hãy dịu dàng làm người lạ tử tế ấy cho một ai đó đi ngang đời mình." },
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

/** Shot 01 — 23:20 Rainy Suburban Bus Stop: Soaked Hero Boarding the Last Night Bus With a Folded Wet Umbrella */
const S01: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.86, 0, 0.42], [0.24, 0, -0.76], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.32,
  });
  const basePose = loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.32);
  const boardingPose = {
    ...basePose,
    rElbow: [0.20, 0.72, 0.06] as [number, number, number],
    rWrist: [0.24, 0.56, 0.12] as [number, number, number],
  };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
      { at: 0.48, face: FACES.sad, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(rainyLastBusStopLook)}
        quality={q}
        dur={dur}
        focus={3.6}
        cam={{
          from: [-1.18, 1.50, 3.88],
          to: [-0.62, 1.44, 3.32],
          lookFrom: [0.14, 1.30, -1.48],
          fov: 50,
          ease: "inout",
          sway: 0.10,
        }}
      >
        <LateNightLastBusRainyBoardingSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={boardingPose}
          time={t}
          blinkSeed={3901}
        />
        <group position={loc.pos} rotation={[0, loc.rotY, 0]}>
          <DomeUmbrellaProp
            pos={[0.24, 0.56, 0.12]}
            rot={[2.86, 0, 0.18]}
            shaftLen={0.50}
            color="#3B4F66"
            folded={true}
          />
        </group>
      </Stage>
      <RainOverlay count={64} opacity={0.30} />
    </AbsoluteFill>
  );
};

/** Shot 02 — Inside the Night Bus (3/4 Aisle-to-Window Framing, Ref 2.mp4 @1:38): Stranger Offering Dry Tissue */
const S02: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.gloom },
      { at: 0.46, face: { ...FACES.shocked, eyeOpen: 0.88, mouthOpen: 0.12 }, snap: 0.06 },
      { at: 0.68, face: { ...FACES.sad, shine: 1 }, snap: 0.08 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitSlumpHandsDown },
          { at: 0.46, pose: POSES.sitHoldPhone, snap: 0.12 },
        ],
        u
      ),
      beatPop(u, 0.46),
      0.06
    ),
    t,
    0.34
  );
  const strangerPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.34, pose: POSES.sitTable, snap: 0.12 },
      ],
      u
    ),
    t,
    0.30
  );
  return (
    <Stage
      look={G(nightBusCabinWarmLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [0.54, 1.38, 2.28],
        to: [0.30, 1.34, 1.94],
        lookFrom: [-0.44, 1.12, -0.92],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <RainyNightBusCabinDryTissueOfferSet time={t} u={u} />
      {/* Hero seated in left window transit seat (x=-1.13, y=0.145 on seatY=0.495) next to pierced rainy night window */}
      <OrganicStickman3D
        pos={[-1.13, 0.145, -0.75]}
        rotY={0.18}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={3902}
      />
      {/* Kind Stranger seated 0.74m apart (> 0.69m head diameter) in left aisle transit seat (x=-0.39) */}
      <OrganicStickman3D
        pos={[-0.39, 0.145, -0.75]}
        rotY={-0.22}
        headColor={STRANGER_HEAD}
        hair="tuft"
        face={FACES.calm}
        pose={strangerPose}
        time={t}
        blinkSeed={3952}
      />
    </Stage>
  );
};

/** Shot 03 — Psychology Book-Plate #1: Invisible Burdens */
const S03: ShotFC = () => (
  <PsychologyConceptPlate
    index="01"
    category="TÂM LÝ HỌC XÃ HỘI & THẤU CẢM"
    title="NHỮNG GÁNH NẶNG KHUẤT TẦM MẮT"
    term="Invisible Burdens & Hidden Distress · Everyday Empathy"
    definition="Đằng sau gương mặt bình thản lướt qua ta giữa toa xe hay sảnh thang máy là những cuộc khủng hoảng âm thầm không ai nhìn thấy — nơi chỉ một sự phũ phàng nhỏ nữa cũng đủ làm vỡ bờ, và một cử chỉ ấm áp nhỏ cũng đủ giữ một con người đứng vững."
    motif="invisible-burden"
    layout="art-left"
    palette="slate"
  />
);

/** Shot 04 — Flashback Afternoon Office: Rejected Dossier & Cold Coffee Under Dying Fluorescent Tube */
const S04: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.deadpan },
      { at: 0.48, face: FACES.gloom, snap: 0.06 },
    ],
    u
  );
  // STRICT v2.12 ANTI-CLIPPING: desk center z=-0.96, depth=0.66 => back edge -1.29 => heroZ=-1.40 (11cm behind!)
  const pose = addTalkGesture(
    addHeadPop(
      samplePoseTimeline(
        [
          { at: 0, pose: POSES.sitStudyDesk },
          { at: 0.48, pose: POSES.sitSlumpHandsDown, snap: 0.12 },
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
      look={G(afterHoursFluorescentDeskLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [0.64, 1.54, 2.38],
        to: [0.36, 1.46, 2.02],
        lookFrom: [-0.04, 1.14, -1.22],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <FluorescentOfficeDeskReprimandAftermathSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.0, 0.10, -1.40]}
        rotY={0.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3904}
      />
    </Stage>
  );
};

/** Shot 05 — Old Tenement Stairwell Landing: Heavy Family Phone Call Under Rain-Streaked Iron Grille */
const S05: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.52, 0, -0.78], [-0.08, 0, -0.92], u, {
    walkStart: 0.0,
    walkEnd: 0.34,
    stopPose: POSES.slumpTired,
    faceTargetRotY: -0.22,
  });
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.44, face: FACES.gloom, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(tenementStairwellRainLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [0.76, 1.48, 2.48],
        to: [0.42, 1.42, 2.12],
        lookFrom: [-0.14, 1.18, -1.12],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ApartmentCorridorMissedPhoneCallRainWindowSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
        time={t}
        blinkSeed={3905}
      />
      <Box size={[0.07, 0.13, 0.015]} pos={[loc.pos[0] + 0.15, 0.50, loc.pos[2] + 0.20]} rot={[0.3, -0.2, 0.1]} color="#262D38" />
    </Stage>
  );
};

/** Shot 06 — Stormy Rush-Hour Crosswalk: Hand-Held Storm-Inverted Broken Umbrella Amid Hurrying Faceless Crowd */
const S06: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.46, 0, -0.24], [0.04, 0, -0.38], u, {
    walkStart: 0.0,
    walkEnd: 0.40,
    stopPose: POSES.slumpTired,
    faceTargetRotY: 0.22,
  });
  const basePose = loc.moving ? loc.pose : addHeadPop(loc.pose, beatPop(u, 0.44), 0.06);
  const umbrellaGripPose = {
    ...basePose,
    rElbow: [0.28, 0.82, 0.10] as [number, number, number],
    rWrist: [0.38, 0.96, 0.14] as [number, number, number],
  };
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.44, face: FACES.crying, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(stormyCrosswalkSplashLook)}
        quality={q}
        dur={dur}
        focus={3.8}
        cam={{
          from: [-0.88, 1.44, 3.45],
          to: [-0.46, 1.38, 2.96],
          lookFrom: [0.06, 1.22, -0.82],
          fov: 48,
          ease: "inout",
          sway: 0.10,
        }}
      >
        <DownpourCrosswalkBrokenUmbrellaSplashSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={umbrellaGripPose}
          time={t}
          blinkSeed={3906}
        />
        <group position={loc.pos} rotation={[0, loc.rotY, 0]}>
          <DomeUmbrellaProp
            pos={[0.38, 0.96, 0.14]}
            rot={[-0.18, 0.10, -0.26]}
            radius={0.56}
            shaftLen={0.82}
            color="#3E5570"
            inverted={true}
          />
        </group>
      </Stage>
      <RainOverlay count={74} opacity={0.34} />
    </AbsoluteFill>
  );
};

/** Shot 07 — Corporate Lobby Elevator Bank: A Stranger's Hand Holding the Closing Doors Open */
const S07: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = walkAlongPath([-0.92, 0, 0.36], [-0.28, 0, -0.58], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.holdBoulder,
    faceTargetRotY: 0.36,
  });
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.46, face: { ...FACES.calm, shine: 1 }, snap: 0.07 },
    ],
    u
  );
  const strangerPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.idle },
        { at: 0.34, pose: POSES.hesitateHand, snap: 0.10 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(lobbyElevatorHoldLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-0.24, 1.48, 2.98],
        to: [0.08, 1.44, 2.52],
        lookFrom: [0.32, 1.24, -1.55],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ClosingElevatorDoorsStrangerHandHoldSet time={t} u={u} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroLoc.pose}
        time={t}
        blinkSeed={3907}
      />
      <Box
        size={[0.38, 0.28, 0.30]}
        pos={[heroLoc.pos[0] + 0.08, 0.84, heroLoc.pos[2] + 0.28]}
        rot={[0, heroLoc.rotY, 0]}
        color="#B89E7C"
      />
      <OrganicStickman3D
        pos={[0.74, 0.06, -2.04]}
        rotY={-0.18}
        headColor={STRANGER_HEAD}
        hair="stubble"
        face={FACES.warmSmile}
        pose={strangerPose}
        time={t}
        blinkSeed={3957}
      />
    </Stage>
  );
};

/** Shot 08 — Chiaroscuro Giant Balance Scale: One Warm Paper Lantern Holding Back Crushing Boulders */
const S08: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: { ...FACES.calm, shine: 1 }, snap: 0.07 },
    ],
    u
  );
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.slumpTired },
        { at: 0.48, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.32
  );
  return (
    <Stage
      look={G(chiaroscuroBalanceScaleLook)}
      quality={q}
      dur={dur}
      focus={4.1}
      cam={{
        from: [-0.42, 1.24, 3.85],
        to: [-0.12, 1.32, 3.35],
        lookFrom: [0.08, 1.48, -1.62],
        fov: 52,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <OverloadedBridgeScaleLastStrawFeatherSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.86, 0, -0.62]}
        rotY={0.34}
        headColor={HERO_HEAD}
        chestGap={true}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3908}
      />
    </Stage>
  );
};

/** Shot 09 — Psychology Book-Plate #2: Prosocial Ripple Effect */
const S09: ShotFC = () => (
  <PsychologyConceptPlate
    index="02"
    category="KHOA HỌC HÀNH VI & MẠNG LƯỚI XÃ HỘI"
    title="HIỆU ỨNG GỢN SÓNG CỦA LÒNG TỐT"
    term="Prosocial Ripple Effect · James Fowler & Nicholas Christakis"
    definition="Một cử chỉ tử tế vô điều kiện không dừng lại ở người nhận đầu tiên: nó làm dịu hệ thần kinh đang co cứng phòng vệ, khôi phục niềm tin vào thế giới và tự động lan truyền qua ba tầng kết nối xã hội tới những người hoàn toàn xa lạ."
    motif="ripple-lantern"
    layout="art-right"
    palette="ochre"
  />
);

/** Shot 10 — Subway Exit Stairs: Young Passerby Squatting Down Five Seconds to Gather Spilled Oranges */
const S10: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const helperLoc = walkAlongPath([1.14, 0, -0.28], [0.42, 0, -0.58], u, {
    walkStart: 0.0,
    walkEnd: 0.36,
    stopPose: POSES.squatDown,
    faceTargetRotY: -0.38,
  });
  const elderFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.46, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const elderPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.shrug },
        { at: 0.46, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(subwayStairsOrangesLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.62, 1.52, 2.95],
        to: [-0.28, 1.42, 2.52],
        lookFrom: [-0.04, 1.08, -0.92],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SubwayStairsDroppedOrangesHelperKneelSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.54, 0, -0.62]}
        rotY={0.42}
        headColor={ELDER_HEAD}
        hasGlasses={true}
        face={elderFace}
        pose={elderPose}
        time={t}
        blinkSeed={3910}
      />
      <OrganicStickman3D
        pos={helperLoc.pos}
        rotY={helperLoc.rotY}
        headColor={STRANGER_HEAD}
        hat="cap"
        face={FACES.warmSmile}
        pose={helperLoc.pose}
        time={t}
        blinkSeed={3960}
      />
    </Stage>
  );
};

/** Shot 11 — 10:00 PM Corner Pharmacy Window: Warm Paper Cup of Water & Genuine Care From Older Pharmacist */
const S11: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sad },
      { at: 0.48, face: { ...FACES.warmSmile, shine: 1 }, snap: 0.07 },
    ],
    u
  );
  const heroPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.slumpTired },
        { at: 0.48, pose: POSES.hesitateHand, snap: 0.12 },
      ],
      u
    ),
    t,
    0.35
  );
  return (
    <Stage
      look={G(nightPharmacyWarmWindowLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.46, 1.52, 2.94],
        to: [-0.18, 1.46, 2.54],
        lookFrom: [-0.06, 1.18, -0.96],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <LatePharmacyCounterGenuineHowAreYouSet time={t} u={u} />
      {/* Hero stands 40cm in front of counter front edge (-0.64) */}
      <OrganicStickman3D
        pos={[-0.56, 0, -0.24]}
        rotY={0.52}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={heroPose}
        time={t}
        blinkSeed={3911}
      />
      {/* Pharmacist stands on raised y=0.14 wooden riser 26cm behind counter back edge (-1.20), horizontal separation 0.90m >= 0.72m */}
      <OrganicStickman3D
        pos={[0.34, 0.14, -1.46]}
        rotY={-0.28}
        headColor={ELDER_HEAD}
        hasGlasses={true}
        hair="stubble"
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.idle, t, 0.48)}
        time={t}
        blinkSeed={3961}
      />
      {u > 0.28 ? (
        <SpeechRibbon3D from={[0.22, 1.40, -1.32]} to={[-0.42, 1.22, -0.34]} time={t} amp={0.052} />
      ) : null}
    </Stage>
  );
};

/** Shot 12 — Psychology Book-Plate #3: Anonymous Solidarity & Micro-Kindness */
const S12: ShotFC = () => (
  <PsychologyConceptPlate
    index="03"
    category="TRIẾT HỌC HIỆN SINH & CỘNG ĐỒNG"
    title="SỰ DỊU DÀNG GIỮA NHỮNG NGƯỜI LẠ"
    term="Anonymous Solidarity & Micro-Kindness · Barbara Fredrickson"
    definition="Lòng tốt tinh tế nhất là lòng tốt không mang tên tuổi: không bắt người nhận phải gánh món nợ mang ơn, không tò mò chạm vào nỗi đau riêng tư, chỉ lặng lẽ nghiêng nửa tán ô để người đối diện giữ trọn lòng tự trọng."
    motif="shared-umbrella-arc"
    layout="art-left"
    palette="crimson"
  />
);

/** Shot 13 — Back on the Night Bus: Stranger Quietly Alighting Through Pierced Glazed Exit Doors Without Expecting Thanks */
const S13: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const strangerLoc = walkAlongPath([0.16, 0, -0.60], [0.56, 0, -0.54], u, {
    walkStart: 0.0,
    walkEnd: 0.44,
    stopPose: POSES.waveSensor,
    faceTargetRotY: 0.44,
  });
  const heroFace = sampleFaceTimeline(
    [
      { at: 0, face: { ...FACES.sad, shine: 1 } },
      { at: 0.48, face: FACES.calm, snap: 0.07 },
    ],
    u
  );
  return (
    <Stage
      look={G(nightBusQuietExitLook)}
      quality={q}
      dur={dur}
      focus={3.0}
      cam={{
        from: [-0.22, 1.42, 2.40],
        to: [-0.02, 1.38, 2.08],
        lookFrom: [0.16, 1.16, -0.72],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <NightBusWindowTissueInWarmHandsSet time={t} u={u} />
      {/* Hero seated on left transit bench (x=-0.86, y=0.145 on seatY=0.495, z=-0.75) */}
      <OrganicStickman3D
        pos={[-0.86, 0.145, -0.75]}
        rotY={0.26}
        headColor={HERO_HEAD}
        face={heroFace}
        pose={addTalkGesture(POSES.sitHoldPhone, t, 0.28)}
        time={t}
        blinkSeed={3913}
      />
      <Box size={[0.13, 0.04, 0.09]} pos={[-0.78, 0.88, -0.45]} rot={[0.25, 0.24, 0]} color="#F4F0E8" />
      <OrganicStickman3D
        pos={strangerLoc.pos}
        rotY={strangerLoc.rotY}
        headColor={STRANGER_HEAD}
        hair="tuft"
        face={FACES.peaceful}
        pose={strangerLoc.pose}
        time={t}
        blinkSeed={3963}
      />
    </Stage>
  );
};

/** Shot 14 — Midnight Tiny Studio Desk: Placing the Remaining Dry Tissue Beside the Warm Amber Lamp */
const S14: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.50, face: FACES.gentleClosed, snap: 0.08 },
    ],
    u
  );
  // STRICT v2.12 ANTI-CLIPPING: desk center z=-0.98, depth=0.66 => back edge -1.31 => heroZ=-1.42 (11cm behind!)
  const pose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitTable },
        { at: 0.50, pose: POSES.sitStudyDesk, snap: 0.12 },
      ],
      u
    ),
    t,
    0.28
  );
  return (
    <Stage
      look={G(midnightStudioAmberLampLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.52, 1.50, 2.36],
        to: [-0.26, 1.44, 2.02],
        lookFrom: [0.14, 1.14, -1.16],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <TinyStudioDeskDryingTissueNextToLampSet time={t} u={u} />
      <OrganicStickman3D
        pos={[0.12, 0.10, -1.42]}
        rotY={-0.08}
        headColor={HERO_HEAD}
        face={face}
        pose={pose}
        time={t}
        blinkSeed={3914}
      />
    </Stage>
  );
};

/** Shot 15 — Ripple Degree #1 (Morning Bakery): Hero Holding Wooden Door Open for Coffee-Tray Courier */
const S15: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const heroLoc = walkAlongPath([0.12, 0, -1.18], [-0.42, 0, -0.56], u, {
    walkStart: 0.0,
    walkEnd: 0.40,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.42,
  });
  const courierLoc = walkAlongPath([0.96, 0, 0.14], [0.46, 0, -0.62], u, {
    walkStart: 0.06,
    walkEnd: 0.48,
    stopPose: POSES.holdBoulder,
    faceTargetRotY: -0.36,
  });
  return (
    <Stage
      look={G(morningBakeryDoorHoldLook)}
      quality={q}
      dur={dur}
      focus={3.4}
      cam={{
        from: [-0.64, 1.46, 3.05],
        to: [-0.26, 1.42, 2.62],
        lookFrom: [0.02, 1.18, -0.95],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <MorningBakeryDoorHoldPayItForwardSet time={t} u={u} />
      <OrganicStickman3D
        pos={heroLoc.pos}
        rotY={heroLoc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={heroLoc.moving ? heroLoc.pose : addTalkGesture(heroLoc.pose, t, 0.34)}
        time={t}
        blinkSeed={3915}
      />
      <OrganicStickman3D
        pos={courierLoc.pos}
        rotY={courierLoc.rotY}
        headColor={STRANGER_HEAD}
        hat="cap"
        face={FACES.happyArc}
        pose={courierLoc.pose}
        time={t}
        blinkSeed={3965}
      />
      <group position={[courierLoc.pos[0] - 0.06, 0.86, courierLoc.pos[2] + 0.26]} rotation={[0, courierLoc.rotY, 0]}>
        <Box size={[0.34, 0.06, 0.26]} pos={[0, 0, 0]} color="#9E7C56" />
        {[-0.08, 0.08].map((cx) =>
          [-0.06, 0.06].map((cz, cIdx) => (
            <Cyl key={`tray-cup-${cx}-${cIdx}`} r={0.038} h={0.11} pos={[cx, 0.07, cz]} color="#EAE3D4" />
          ))
        )}
      </group>
    </Stage>
  );
};

/** Shot 16 — Ripple Degree #2 (Afternoon Drizzle): Courier Quietly Tilting His Real Dome Umbrella Over a Student */
const S16: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const tiltProgress = Math.min(1, Math.max(0, (u - 0.18) / 0.30));
  const courierBasePose = addTalkGesture(POSES.hesitateHand, t, 0.22);
  const courierUmbrellaPose = {
    ...courierBasePose,
    rElbow: [0.24, 0.85, 0.12] as [number, number, number],
    rWrist: [0.28 + tiltProgress * 0.06, 1.02, 0.16] as [number, number, number],
  };
  const studentFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.awkwardSweat },
      { at: 0.44, face: FACES.warmSmile, snap: 0.07 },
    ],
    u
  );
  const studentPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.standElbowsOut },
        { at: 0.44, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.32
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(drizzleSharedUmbrellaLook)}
        quality={q}
        dur={dur}
        focus={3.3}
        cam={{
          from: [0.46, 1.48, 3.08],
          to: [0.16, 1.44, 2.66],
          lookFrom: [-0.02, 1.24, -0.72],
          fov: 47,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <RainPuddleCrosswalkSharedUmbrellaTiltSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.42, 0, -0.56]}
          rotY={0.18}
          headColor={STRANGER_HEAD}
          hat="cap"
          face={FACES.warmSmile}
          pose={courierUmbrellaPose}
          time={t}
          blinkSeed={3916}
        />
        <group position={[-0.42, 0, -0.56]} rotation={[0, 0.18, 0]}>
          <DomeUmbrellaProp
            pos={[0.28 + tiltProgress * 0.06, 1.02, 0.16]}
            rot={[-0.04, 0, -0.08 - tiltProgress * 0.10]}
            radius={0.78}
            shaftLen={1.12}
            color="#466885"
          />
        </group>
        <OrganicStickman3D
          pos={[0.40, 0, -0.58]}
          rotY={-0.22}
          headColor="#F0E9DC"
          hasGlasses={true}
          face={studentFace}
          pose={studentPose}
          time={t}
          blinkSeed={3966}
        />
      </Stage>
      <RainOverlay count={40} opacity={0.20} />
    </AbsoluteFill>
  );
};

/** Shot 17 — Ripple Degree #3 (Twilight Courtyard): Old Guard Leaving Porch Light On for Late Commuter */
const S17: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const womanLoc = walkAlongPath([1.62, 0, 0.42], [1.08, 0, -1.58], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.wave,
    faceTargetRotY: -0.46,
  });
  return (
    <Stage
      look={G(duskCourtyardPorchLampLook)}
      quality={q}
      dur={dur}
      focus={3.8}
      cam={{
        from: [-0.36, 1.54, 3.42],
        to: [0.04, 1.46, 2.94],
        lookFrom: [0.10, 1.24, -1.46],
        fov: 47,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <EveningCourtyardGuardLeavingPorchLightOnSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.96, 0, -0.68]}
        rotY={0.42}
        headColor={ELDER_HEAD}
        hat="cap"
        hair="stubble"
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.idle, t, 0.32)}
        time={t}
        blinkSeed={3917}
      />
      <OrganicStickman3D
        pos={womanLoc.pos}
        rotY={womanLoc.rotY}
        headColor={STRANGER_HEAD}
        ponytail={true}
        face={FACES.warmSmile}
        pose={womanLoc.pose}
        time={t}
        blinkSeed={3967}
      />
    </Stage>
  );
};

/** Shot 18 — Autumn Night Convenience Store: Leaving a Warm Barley-Tea Can Beside a Tired Street Sweeper */
const S18: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const passerLoc = walkAlongPath([0.14, 0, -0.32], [0.58, 0, -0.26], u, {
    walkStart: 0.0,
    walkEnd: 0.42,
    stopPose: POSES.idle,
    faceTargetRotY: -0.44,
  });
  const sweeperFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.sleepy },
      { at: 0.46, face: FACES.gentleClosed, snap: 0.08 },
    ],
    u
  );
  // Both poses are pure seated poses (rootY = -0.10, zero bench clipping!)
  const sweeperPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.sitBench },
        { at: 0.48, pose: POSES.holdCanToCheek, snap: 0.12 },
      ],
      u
    ),
    t,
    0.28
  );
  return (
    <Stage
      look={G(autumnConvenienceBenchLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.42, 1.42, 2.86],
        to: [-0.14, 1.38, 2.48],
        lookFrom: [-0.08, 1.08, -0.82],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <NightConvenienceStoreWarmTeaCanOnBenchSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.66, 0.10, -0.68]}
        rotY={0.22}
        headColor={ELDER_HEAD}
        hat="cap"
        face={sweeperFace}
        pose={sweeperPose}
        time={t}
        blinkSeed={3918}
      />
      <OrganicStickman3D
        pos={passerLoc.pos}
        rotY={passerLoc.rotY}
        headColor={STRANGER_HEAD}
        ponytail={true}
        face={FACES.warmSmile}
        pose={passerLoc.pose}
        time={t}
        blinkSeed={3968}
      />
    </Stage>
  );
};

/** Shot 19 — Macro Morning Bus Window Portrait: Golden Sunrise & Watery Shine Smile Returning Full Circle */
const S19: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const face = sampleFaceTimeline(
    [
      { at: 0, face: FACES.calm },
      { at: 0.46, face: { ...FACES.warmSmile, shine: 1 }, snap: 0.07 },
    ],
    u
  );
  return (
    <AbsoluteFill>
      <Stage
        look={G(macroBusSunriseWindowLook)}
        quality={q}
        dur={dur}
        focus={1.62}
        cam={{
          from: [0.22, 1.36, 1.18],
          to: [0.10, 1.32, 1.00],
          lookFrom: [-0.36, 1.24, -0.52],
          fov: 43,
          ease: "inout",
          sway: 0.06,
        }}
      >
        <MacroBusWindowSunriseShineSmileSet time={t} u={u} />
        <OrganicStickman3D
          pos={[-0.48, 0.145, -0.47]}
          rotY={0.24}
          headColor={HERO_HEAD}
          face={face}
          pose={addTalkGesture(POSES.sitBench, t, 0.24)}
          time={t}
          blinkSeed={3919}
        />
      </Stage>
      {u > 0.44 ? <SoundRings cx={600} cy={320} count={2} maxR={340} speed={0.35} opacity={0.22} /> : null}
    </AbsoluteFill>
  );
};

/** Shot 20 — Sunlit Office Tea Pantry: Hero Pouring Two Steaming Mugs to Welcome an Anxious New Colleague */
const S20: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const juniorFace = sampleFaceTimeline(
    [
      { at: 0, face: FACES.anxious },
      { at: 0.44, face: FACES.happyArc, snap: 0.07 },
    ],
    u
  );
  const juniorPose = addTalkGesture(
    samplePoseTimeline(
      [
        { at: 0, pose: POSES.standElbowsOut },
        { at: 0.44, pose: POSES.idle, snap: 0.12 },
      ],
      u
    ),
    t,
    0.34
  );
  return (
    <Stage
      look={G(sunlitOfficePantryTeaLook)}
      quality={q}
      dur={dur}
      focus={3.2}
      cam={{
        from: [-0.36, 1.48, 2.74],
        to: [-0.12, 1.44, 2.38],
        lookFrom: [0.02, 1.16, -0.98],
        fov: 45,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <SunlitOfficePantryBrewingTwoMugsSet time={t} u={u} />
      <OrganicStickman3D
        pos={[-0.46, 0, -0.62]}
        rotY={0.38}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={addTalkGesture(POSES.hesitateHand, t, 0.36)}
        time={t}
        blinkSeed={3920}
      />
      <OrganicStickman3D
        pos={[0.46, 0, -0.60]}
        rotY={-0.38}
        headColor={STRANGER_HEAD}
        hasGlasses={true}
        hair="tuft"
        face={juniorFace}
        pose={juniorPose}
        time={t}
        blinkSeed={3970}
      />
    </Stage>
  );
};

/** Shot 21 — Sunlit Park Canal Footbridge: Draping a Lost Knitted Scarf Neatly Onto the Bridge Post */
const S21: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.24, 0, -0.46], [-0.52, 0, -0.68], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.idle,
    faceTargetRotY: 0.34,
  });
  return (
    <Stage
      look={G(parkFootbridgeLostScarfLook)}
      quality={q}
      dur={dur}
      focus={3.5}
      cam={{
        from: [-0.58, 1.36, 2.86],
        to: [-0.24, 1.40, 2.48],
        lookFrom: [-0.04, 1.08, -1.18],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <ParkFootbridgeReturningLostScarfOnPostSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.warmSmile}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
        time={t}
        blinkSeed={3921}
      />
    </Stage>
  );
};

/** Shot 22 — Dusk Cobblestone Lane: Leaving a Book & Fresh Pocket Tissue Inside the Neighborhood Book Box */
const S22: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.92, 0, -0.28], [-0.18, 0, -0.66], u, {
    walkStart: 0.0,
    walkEnd: 0.46,
    stopPose: POSES.hesitateHand,
    faceTargetRotY: 0.32,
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
      look={G(duskAlleyBookBoxLook)}
      quality={q}
      dur={dur}
      focus={3.3}
      cam={{
        from: [-0.62, 1.42, 2.78],
        to: [-0.28, 1.40, 2.42],
        lookFrom: [0.12, 1.18, -1.08],
        fov: 46,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <DuskAlleyBookExchangeBoxLeavingWarmNoteSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={face}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.30)}
        time={t}
        blinkSeed={3922}
      />
    </Stage>
  );
};

/** Shot 23 — Hillside Terrace Overlooking a Valley of Warm Lit Windows */
const S23: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-1.18, 0, -0.56], [-0.42, 0, -0.94], u, {
    walkStart: 0.0,
    walkEnd: 0.48,
    stopPose: POSES.leanRailing,
    faceTargetRotY: 0.46,
  });
  return (
    <Stage
      look={G(hillsideThousandWindowsLook)}
      quality={q}
      dur={dur}
      focus={3.6}
      cam={{
        from: [-1.08, 1.56, 2.54],
        to: [-0.68, 1.62, 2.26],
        lookFrom: [0.28, 1.16, -3.15],
        fov: 48,
        ease: "inout",
        sway: 0.08,
      }}
    >
      <HillsideTerraceOverlookingThousandWarmWindowsSet time={t} u={u} />
      <OrganicStickman3D
        pos={loc.pos}
        rotY={loc.rotY}
        headColor={HERO_HEAD}
        face={FACES.peaceful}
        pose={loc.moving ? loc.pose : addTalkGesture(loc.pose, t, 0.26)}
        time={t}
        blinkSeed={3923}
      />
    </Stage>
  );
};

/** Shot 24 — Grand Auteur Crane Pull-Back Finale Over Sunlit Morning Bus-Stop Boulevard */
const S24: ShotFC = ({ q, dur }) => {
  const { t, u } = useShot(dur);
  const loc = walkAlongPath([-0.78, 0, 0.46], [0.28, 0, -0.58], u, {
    walkStart: 0.0,
    walkEnd: 0.50,
    stopPose: POSES.wakeStretch,
    faceTargetRotY: 0.26,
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
        look={G(morningBoulevardCraneFinaleLook)}
        quality={q}
        dur={dur}
        focus={4.8}
        cam={{
          from: [0.12, 1.64, 3.28],
          to: [0.62, 3.62, 6.18],
          lookFrom: [-0.10, 1.28, -1.28],
          lookTo: [0.14, 1.58, -2.28],
          fov: 50,
          ease: "inout",
          sway: 0.08,
        }}
      >
        <CranePullbackMorningBusStopBoulevardFinaleSet time={t} u={u} />
        <OrganicStickman3D
          pos={loc.pos}
          rotY={loc.rotY}
          headColor={HERO_HEAD}
          face={face}
          pose={loc.pose}
          time={t}
          blinkSeed={3924}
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
  0.58, 0.58, 0.70, 0.58, 0.58, 0.70,
  0.58, 0.58, 0.60, 0.58, 0.60, 0.58,
  0.60, 0.58, 0.58, 0.58, 0.60, 0.62,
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

export const Episode39: React.FC<Episode39Props> = ({ captions = true, quality = "balanced" }) => {
  const { fps } = useVideoConfig();
  const spans = shotSpans39(fps);
  return (
    <AbsoluteFill style={{ background: "#0B0C10" }}>
      <Audio src={staticFile("ep39/voice.wav")} />
      {spans.map((sp, i) => (
        <Sequence key={sp.id} from={sp.from} durationInFrames={sp.dur}>
          <ShotWithSub idx={i} q={quality} dur={sp.dur} captions={captions} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const StillsSequence39: React.FC<Episode39Props> = ({ captions = true, quality = "balanced" }) => {
  const frame = useCurrentFrame();
  const spans = shotSpans39(30);
  const idx = Math.min(SHOTS.length - 1, Math.max(0, frame));
  const dur = spans[idx]?.dur ?? 180;
  return (
    <Freeze frame={Math.round(dur * (STILL_U[idx] ?? 0.58))}>
      <ShotWithSub idx={idx} q={quality} dur={dur} captions={captions} />
    </Freeze>
  );
};
