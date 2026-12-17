---
name: video-style-3d-stickman-cinema
description: >-
  Create authentic, museum-grade 16:9 3D Stickman Psychology & Storytelling Explainer Videos (灵魂手术刀Ling / Bilibili style) 100% in code using Three.js + Remotion (@remotion/three). Built from exhaustive frame-by-frame & pixel telemetry reverse engineering of 1.mp4, 2.mp4, 3.mp4, 4.mp4, and 5.mp4 (Engine v2.5): Core Craft Manifesto (Sáng tạo • Linh hoạt • Cẩn thận • Đừng vội vàng • Không lười biếng), 12-15fps On-Twos cadence, linear-space pure-black boiling ink + 3-ring highlight bloom + shadow anchoring (Stage.tsx v2.4), natural seeded eye blinking/saccades + gloom lines + headwear/chestGap (faceRig.ts & OrganicStickman3D.tsx v2.5), artistic layered watercolor PainterlyTree & hand-sketched UrbanApartmentFacade with iron grilles/AC/laundry/wires/chain-link (decor3d.tsx v2.5), creative crane/low-angle/zoom transitions, and 8 unconstrained editorial typography layouts (fx2d.tsx v2.5). Fast & cool on MacBook Air M1.
---

# Video Style Skill v2.5: Master Production Playbook — Authentic Melancholic 3D Stickman Cinema (`video-style-3d-stickman-cinema`)

Use this skill whenever creating a **full-length (1–4 min) 16:9 Psychology / Philosophy / Storytelling Film** in the signature **灵魂手术刀Ling (Bilibili)** style — built **100% via Code-to-Video** using **Three.js + Remotion (`@remotion/three`)** inside `animated-shorts/`.

> ## 0. TUYÊN NGÔN SÁNG TẠO BẮT BUỘC — USER-MANDATED CRAFT RULES (ĐỌC TRƯỚC KHI VIẾT BẤT KỲ DÒNG CODE NÀO!)
>
> **Từ khóa cốt lõi phải khắc cốt ghi tâm trong mọi cảnh phim:**
> **ĐỪNG VỘI VÀNG • CẨN THẬN TỪNG CHI TIẾT • SÁNG TẠO • LINH HOẠT • KHÔNG LƯỜI BIẾNG • CHẤT LƯỢNG HOÀN HẢO NHƯ MỘT BỨC TRANH!**
>
> 1. **ĐỪNG VỘI VÀNG (Never Rush for Speed Over Art)**: Không bao giờ làm sơ sài, làm cho xong hay cắt bớt chi tiết để chạy cho nhanh. Thà dành thêm thời gian trau chuốt từng song sắt, từng cục điều hòa, từng nhịp chớp mắt, từng cú chuyển cảnh để mỗi khung hình đều **"đáng đồng tiền bát gạo" như một bức tranh minh họa thực thụ**.
> 2. **LINH HOẠT & SÁNG TẠO — KHÔNG LƯỜI BIẾNG & HẠN CHẾ TỐI ĐA DÙNG LẠI CẢNH CŨ (ORIGINAL-FIRST ANTI-RECYCLING RULE!):**
>    - **ƯU TIÊN TUYỆT ĐỐI TẠO CẢNH MỚI THEO LINH HỒN TỪNG CHỦ ĐỀ:** Hạn chế tối đa việc lấy lại nguyên bố cục phòng/cảnh cũ từ tập trước (ví dụ: không lặp lại sân bóng rổ crane-up, lớp học bảng xanh, hành lang gương, hẻm 3 người khổng lồ, hay hiên đèn lồng bàn trà giữa các tập liên tiếp!). Chỉ tái sử dụng *linh kiện nhỏ* (`PainterlyTree`, `DrinkMugProp`, `UrbanApartmentFacade`, `OrganicStickman3D`), còn **ít nhất 85–100% khung cảnh 3D phải là không gian & ẩn dụ thị giác sáng tạo mới toanh** (vd: cầu thang bộ chung cư, ghế xe buýt đêm mưa, căn phòng ngập nước siêu thực, hộp cầu dao tổng, thư viện gác lửng đèn chụp xanh, bến tàu gỗ hồ sương, quầy pha cà phê nắng, cầu gỗ công viên, đồi cỏ nhìn xuống thành phố!).
>    - **Biểu cảm & đôi mắt**: Mắt PHẢI có sự sống — biết **chớp tự nhiên**, biết **đảo mắt theo nhịp suy nghĩ**, biết **nhíu/xếch bất đối xứng**, tuyệt đối không dùng 1 gương mặt đơ cứng lặp đi lặp lại.
> 3. **GIỮ CHẶT PHONG CÁCH GỐC & TÔNG "U ÁM HƠN MỘT CHÚT" (User-Mandated v2.6):**
>    - Mọi cảnh của nội dung tâm trạng PHẢI bọc `look={withGloom(...)}` (`engine/ling/moods.ts`): giảm nhẹ exposure (−0.055) & saturation (−0.07), tăng nhẹ vignette & shadowDepth. **Chỉ "một chút thôi"** — không biến thành tối bệt.
>    - **CẤM lệch tông khỏi bảng màu gốc**: không dùng các bảng màu lạ kiểu xanh ngọc/teal rực (cảnh ngập nước kiểu `ep24`), không phông nền sáng trắng phẳng, không màu đồ vật tươi kiểu đồ chơi. Luôn giữ trục **hổ phách ấm ↔ xanh xám lam bụi** + giấy màu nước + nét mực đen + grain.
>    - **CẤM CHẬU CÂY CẢNH TRONG NHÀ (`LushPottedPlant`)** — người dùng thấy xấu. Muốn lấp góc phòng hãy dùng kệ sách, áo khoác treo, thùng carton, rèm cửa, đèn cây, tranh treo, chồng giấy, dây sạc… Cây xanh chỉ xuất hiện NGOÀI TRỜI bằng `<PainterlyTree>`.
> 4. **CẢNH ĐÔNG NGƯỜI KHI KỊCH BẢN CHO PHÉP**: Mỗi tập nên có 5–8 cảnh đông người tự nhiên (sân ga, đám đông dưới ô, khán phòng, chợ đêm, đường chạy marathon, phố giờ cao điểm, hàng trăm ô cửa sổ sáng đèn…) dùng `ProceduralNPC` (seed riêng, trộn `isBlank` xám & nhân vật có mặt). Không gượng ép nếu không hợp nội dung.
> 5. **VẬT LÝ BƯỚC CHÂN TUYỆT ĐỐI — CẤM LỖI "ĐI MÀ ĐỨNG YÊN", TRƯỢT CHÂN, HOẶC ĐI LÙI (User-Mandated v2.7):**
>    - **CẤM TUYỆT ĐỐI gọi `walkPose(t * freq)` rời rạc khi `pos` cố định hoặc không khóa theo quãng đường thật!**
>    - Mọi nhân vật chính di chuyển PHẢI dùng `const loc = walkAlongPath(from, to, u, opts)` (`poseRig.ts`) và truyền `pos={loc.pos} rotY={loc.rotY} pose={loc.pose}`: góc mặt `rotY = Math.atan2(dx, dz)` tự khớp hướng đi, nhịp bước khóa 1:1 theo mét di chuyển (`dist / 0.85`), và khi dừng (`u < walkStart` hoặc `u >= walkEnd` hoặc `dist == 0`) chân tự khép về `stopPose` — **không bao giờ vung chân tại chỗ!**
>    - Mọi NPC đi bộ trong đám đông PHẢI dùng `<ProceduralNPC lane={[laneStart, laneEnd]} speed={...} seed={...} time={t} />` (hoặc `crowdLaneState(...)`) với chiều dài làn `>= 24m` vượt hẳn ngoài khung hình/sương mù để không bao giờ nhảy cóc (teleport) trước ống kính hay đi giật lùi!
>    - Kiểm tra cao độ bàn chân & ghế ngồi: đứng trên bục cao `h` thì `pos[1] = h`; ngồi ghế (`sitStudyDesk`, `sitTable`, `sitBench` có `rootY = -0.10..-0.14`) đặt `pos[1] = floorY + 0.10` và mặt ghế `y = floorY + 0.46` để bàn chân chạm đúng mặt sàn, không lún xuyên sàn hay lơ lửng.
> 6. **CẤM CHỮ DỌC TIẾNG VIỆT • CẤM DÁN CHỮ LÊN ĐỒ VẬT 3D • CHỈ DÙNG ĐÚNG 3 THẺ THUẬT NGỮ BÀI BẢN (User-Mandated v2.8):**
>    - **CẤM TUYỆT ĐỐI chữ dọc tiếng Việt (`writing-mode: vertical-rl/lr`, `text-orientation: upright`)** — tiếng Việt hệ chữ Latin khi xếp dọc từng chữ cái sẽ bị gãy cột cực kỳ xấu và khó nhìn! Mọi dòng chữ tiếng Việt PHẢI trình bày ngang chuẩn mực.
>    - **KỂ CHUYỆN BẰNG HÌNH ẢNH THUẦN TÚY (SHOW, DON'T PASTE TEXT ON PROPS!)**: Cấm dán bảng chữ tiếng Việt lên gạch/tường/biển hiệu/hologram trong cảnh 3D (ví dụ không làm khối gạch ghi `"HÔM NÀO RẢNH..."`, không treo bảng chữ `"Tin nhắn mới..."` hay `"TẦNG 2 · GIA ĐÌNH"`), và **không lạm dụng `PiPEditorialFrame`, `SplitEditorialCard`, `Letterbox topText`, `GhostWatermarkTitle` hay thẻ chữ ở cảnh kết 24**! Hãy để bối cảnh 3D toàn màn hình, ánh sáng, đạo cụ và ánh mắt nhân vật tự kể chuyện.
>    - **CHỈ DÙNG THẺ CHỮ Ở ĐÚNG 3 CẢNH THUẬT NGỮ TÂM LÝ HỌC (ví dụ Cảnh 3, 9, 12)** bằng `<PsychologyConceptPlate>` (`fx2d.tsx` v2.8): phải thiết kế **bài bản, dày dặn như trang sách mỹ thuật** (khung viền đôi lưu trữ, tranh minh họa mực tàu + màu nước nhiều lớp chi tiết bên cạnh tiêu đề ngang + tên thuật ngữ khoa học tiếng Anh/Latin in nghiêng + định nghĩa cô đọng) — **tuyệt đối không làm thẻ nền trơn vẽ 2 nét que sơ sài!**
>    - **Cây cối & thiên nhiên**: Ưu tiên nghệ thuật hội họa (`<PainterlyTree>` nhiều lớp màu nước mờ loang + nét bút chồng tự do kiểu `5.mp4`) — **tuyệt đối không làm cây cục tròn bằng nhựa cứng ngắc**!
>    - **Góc quay & chuyển cảnh**: Không lặp mãi 1 kiểu lia ngang/lại gần nhàm chán! Biến hóa linh hoạt giữa **góc cực thấp ống kính rộng (`fov: 62–68`)**, **cần cẩu bay lên toàn cảnh**, **zoom thẳng vào chủ thể / chớp sáng để chuyển cảnh (`<ZoomCutTransition>`)**, **góc qua vai xóa phông sâu (OTS)**, và **ẩn dụ thị giác giàu chất thơ** (dải sóng lời nói, lỗ hổng phát sáng trước ngực, mây đen trên đầu).
> 7. **CHỈ TẠO VOICE (KHÔNG BAO GIỜ TẠO NHẠC NỀN BGM!) & BẮT BUỘC KHỚP 100% CẤU HÌNH `/zerotts-voice-lab` (User-Mandated v2.9):**
>    - **CẤM TUYỆT ĐỐI tạo hoặc ghép nhạc nền (BGM) vào video tập phim!** Chỉ xuất sạch duy nhất giọng đọc thuyết minh (`<Audio src={staticFile("epN/voice.wav")} />`); người dùng sẽ tự chọn và ghép nhạc bằng công cụ **Ghép Nhạc Vào Video** trên trang **Video Tools** (`/video-splitter`).
>    - **Mọi thông số và pipeline tạo giọng PHẢI Y HỆT 100% trang `http://localhost:3000/zerotts-voice-lab`:**
>      - **Voice Pack mặc định**: `/Users/thanhtung/Downloads/tung/OmniVideo/public/clone /1.zip` (**`1.zip`**, KHÔNG dùng `2.zip` trừ khi người dùng chỉ định rõ!)
>      - **Speech Speed**: **`1.2`** (`1.2x`, qua FFmpeg `atempo=1.2000` giữ nguyên cao độ giọng)
>      - **Normalize VI Text**: **`true`** (`normalize_vi = True`)
>      - **Model Target**: `zeroweight-ai/ZeroTTS` (`48000 Hz` WAV nguyên bản)
>      - **Sentence Silence**: **`0.2`** (`0.2s`)
>      - **Voice Match Strength (CFG)**: **`1.0`** (`cfg_scale = 1.0`)
>      - **Random Seed**: **`42`** (`seed = 42`, `temperature = 0.8`, `top_p = 0.95`, `audio_repetition_penalty = 1.2`)
>      - **CẤM cắt gọt sóng âm (`trimSilence`) hay ép biên độ thủ công** làm mất phụ âm đầu và hơi thở tự nhiên; chạy trực tiếp 1 tiến trình `node animated-shorts/scripts/voice-zerotts.mjs epN 1.zip 1.2` (`--action synthesize-shots`, **không cần mở port `50123`**!).
> 8. **ĐỘC LẬP TUYỆT ĐỐI GIỮA CÁC TẬP PHIM (`100% EPISODE ISOLATION`) & PREVIEW 2 ẢNH GỘP SIÊU TỐC (User-Mandated v2.10):**
>    - **CẤM TUYỆT ĐỐI import chéo giữa các tập (`from "../epX/..."` bị cấm 100%)!** Mọi thành phần dùng chung BẮT BUỘC đặt trong `animated-shorts/src/engine/` hoặc `animated-shorts/src/shared/` để người dùng xóa bất kỳ tập `epN` nào cũng không bao giờ làm hỏng các tập còn lại.
>    - **Preview chỉ cần 2 tấm ảnh gộp (mỗi ảnh 12 cảnh, chạy cực nhanh ~12s)**: Render đúng `--frames=0-(N-1)` rồi ghép tự động bằng `node animated-shorts/scripts/build-preview-sheets.cjs epN` ra `episodes/epN/stills/preview_sheet_1.png` (Cảnh 1–12) & `preview_sheet_2.png` (Cảnh 13–24).
>    - **Render Video MP4 hoàn toàn độc lập**: Chỉ cần có `voice.wav` + code video là render được ngay (`music: false` mặc định, **không bắt buộc chạy Nhạc/SFX hay Preview trước**).
> 9. **CHUẨN ĐẠO DIỄN ĐIỆN ẢNH THỰC THỤ • CÂU CHỮ ĐẲNG CẤP ĐI VÀO LÒNG NGƯỜI • BỐI CẢNH ĐỜI SỐNG SIÊU CHI TIẾT (`>= 600 DÒNG CODE / setsAct*.tsx` TỪ `ep30+` — User-Mandated v2.11):**
>    - **NỘI DUNG PEAK & CÂU CHỮ CHẠM ĐÁY LÒNG**: Mỗi câu thoại phải được gọt giũa như một tản văn điện ảnh thượng hạng — sắc sảo, giàu chi tiết quan sát đời sống thật (ly nước nguội trên bàn, đôi giày xếp lệch ngoài hiên, ánh đèn tủ lạnh lúc hai giờ sáng, tiếng thở phào khi khép cửa xe...), tuyệt đối không viết lý thuyết suông, sáo ngữ dạy đời hay lặp ý nhạt nhòa.
>    - **NGÔN NGỮ ỐNG KÍNH NHƯ QUAY PHIM NGOÀI ĐỜI CỦA ĐẠO DIỄN CÓ TIẾNG**:
>      - Cấm đặt camera chính diện ngang tầm mắt đơn điệu lặp đi lặp lại! Mỗi cảnh phải có ý đồ đạo diễn hình ảnh (*Director of Photography*) rõ rệt: **khung lồng khung (*Frame-within-a-Frame*)** nhìn xuyên qua khe cửa hé mở / kính tiệm đọng nước mưa / hàng rào sắt / kệ sách tiền cảnh; **trượt máy có tiền cảnh lướt qua (*Foreground Parallax Dolly*)** với `aperture: 0.36–0.48`; **góc qua vai (*OTS*)**; **góc cực thấp (*Low-Angle Wide*)** tôn chiều cao kiến trúc hoặc áp lực tâm lý; **góc nhìn từ trên cao (*High-Angle / Bird's-Eye*)** hoặc **cần cẩu rút rộng (*Crane Pull-Back*)**.
>      - **Hoạt ảnh giàu hơi thở sự sống**: Nhân vật và thế giới xung quanh phải luôn cử động tinh tế như đời thật — nhịp chuyển trọng tâm cơ thể, cúi đầu nhìn mũi giày, nâng cốc trà bốc khói, ngoái nhìn dòng xe lướt qua, rèm cửa khẽ lay, quạt trần quay chậm, đèn đường nhấp nháy phản chiếu xuống vũng nước mưa, người đi đường và xe cộ có nhịp sống riêng.
>    - **MẬT ĐỘ BỐI CẢNH ĐỜI SỐNG CỰC DÀY — TỐI THIỂU `>= 600 DÒNG CODE` CHO MỖI FILE `setsAct1.tsx` .. `setsAct4.tsx` (BẮT BUỘC TỪ `ep30+`)**:
>      - Mỗi file bối cảnh theo hồi (`setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, `setsAct4.tsx`) PHẢI đạt **ít nhất `600` dòng code thực chất** (`>= 2,400+` dòng code dựng thế giới 3D cho mỗi tập phim!).
>      - **CẤM TUYỆT ĐỐI độn dòng trống hoặc comment dài dòng để lấy số lượng!** Toàn bộ `>= 600` dòng mỗi file phải dùng để khắc họa **kiến trúc thật + tiểu tiết sinh hoạt đời thường dày đặc ở cả tiền cảnh - trung cảnh - hậu cảnh**: gờ tường chân đế, ổ điện, công tắc, đôi dép đi trong nhà, chồng bát đĩa úp trên kệ bếp, lọ gia vị, biên lai/giấy ghi chú (vẽ hình khối trừu tượng không dán chữ!), dây phơi quần áo đung đưa, ống thoát nước, cục nóng điều hòa rỉ sét, thùng thư, vạch sơn đường mòn, bóng đèn sợi đốt treo dây, tia nắng bụi lơ lửng...
>      - Bắt buộc chạy `node animated-shorts/scripts/verify-auteur-standard.mjs epN` trong bài test của mọi tập mới (`ep30+`) để kiểm chứng tự động chuẩn `>= 600` dòng code thực chất mỗi hồi!
> 10. **CẤM TUYỆT ĐỐI LỖI NHÂN VẬT BỊ MẶT BÀN / QUẦY / GIƯỜNG CẮT XUYÊN NGƯỜI (`ZERO TABLE/DESK BODY CLIPPING` — User-Mandated v2.12):**
>     - **Quy tắc hình học bắt buộc cho mọi cảnh ngồi bàn**: Trong `OrganicStickman3D`, cột sống mọc thẳng đứng tại `(heroX, heroZ)` từ `y = -0.04` lên `y = 0.85`, đầu gối vươn tới `z + 0.32` ở `y = 0.44` (dưới mặt bàn `y = 0.74`), cổ tay vươn tới `z + 0.36..0.44` ở `y = 0.75` (trên mặt bàn).
>     - Vì vậy, khi nhân vật ngồi sau bàn nhìn về phía camera (`rotY ≈ 0`), **tuyệt đối KHÔNG đặt `(heroX, heroZ)` lọt vào bên trong hình chữ nhật của mặt bàn `[deskX - w/2, deskX + w/2] × [deskZ - d/2, deskZ + d/2]`**! Bắt buộc dùng mặt bàn sâu vừa phải (`d = 0.64..0.72`, gầm bàn thoáng 4 chân không bịt hộp gỗ kín giữa chỗ để chân) và đặt **`heroZ <= deskZ - d / 2 - 0.08`** (lùi sau mép lưng bàn ít nhất `8–12 cm`, ghế đặt tại `heroZ - 0.02`; ví dụ bàn tại `deskZ = -1.05, d = 0.68` có mép sau `-1.39` → đặt `heroZ = -1.49`, ghế tại `-1.51`). Khi ngồi cạnh bên bàn (`rotY = ±Math.PI / 2`), đặt `|heroX - tableX| >= tableW / 2 + 0.10`.
>     - **CẤM TUYỆT ĐỐI blend sang pose ĐỨNG khi đang ngồi bàn**: Khi ngồi bàn, chỉ được dùng các pose ngồi (`sitHandsCheeks`, `sitStudyDesk`, `sitTable`, `sitSlumpHandsDown`, `sitGamer`, `raiseGlass`, `sitHoldPhone`, `sitBench`) hoặc tạo biến thể ngồi giữ nguyên `rootY: -0.14` và tọa độ chân ngồi (`lKnee/rKnee/lAnkle/rAnkle`); cấm dùng `POSES.handsCheeks`, `POSES.idle`, `POSES.slumpTired`, `POSES.hesitateHand`, `POSES.paintStroke` khi đang ngồi sau bàn vì sẽ làm thân/đùi xuyên cắt qua mặt bàn!
> 11. **MÀU SẮC GOUACHE DỊU MẮT, RÕ NÉT MÀ TRẦM BUỒN (`meanL = 0.285–0.315`) & MŨ ĐỒNG TÂM ÔM KHÍT ĐẦU (`SWEET-SPOT BALANCE & ZERO FLOATING HATS` — User-Mandated v2.13.1):**
>     - **CẤM TUYỆT ĐỐI làm video tối sầm bùn đen (`meanL < 0.22`) VÀ CŨNG CẤM làm chói sáng nhạt nhòa (`meanL > 0.35`)!** Qua hiệu chuẩn trực tiếp với người dùng trên `public/video/1.mp4`..`5.mp4` (`4.mp4 = 0.279`, `5.mp4 = 0.319`), điểm ngọt đẹp nhất là **`meanL ≈ 0.285–0.315` (`p50 ≈ 0.25–0.28`)**: đủ sáng để nhìn rõ mồn một chi tiết và màu bột gouache 4 góc phòng, nhưng dịu mắt, có chiều sâu bóng đổ và viền tối điện ảnh đượm buồn.
>     - **Bí quyết tạo sự “đượm buồn” đúng chuẩn 灵魂手术刀Ling**: Sự đượm buồn đến từ **hòa sắc gouache trầm dịu ít bão hòa (`saturation ≈ 0.78–0.82`) + bóng đổ xanh xám khói (`cool = "#52698C"`) tương phản với vùng sáng vàng hổ phách ấm (`warm = "#FFC47E"`) + `shadowDepth ≈ 0.095–0.11` + `vignette ≈ 0.48–0.50`**:
>       - Tường/sàn/xe buýt/văn phòng/cầu thang ban đêm dùng **màu gouache trung tính dịu (`#768294` xanh xám đá, `#8E98A8` ghi sương, `#B4AAA0` vữa ấm, `#8A725E` gỗ mộc, bầu trời đêm xanh lam khói `#4E658A`..`#667A98`)**.
>       - Màu đầu nhân vật chính dùng **kem giấy vẽ dịu ấm (`headColor = "#EBE4D7"`..`"#E8E1D4"`)** — không chói trắng, không nâu xỉn.
>       - Giữ `exposure: 0.98..1.00`, `ambient: 0.18..0.20`, `hemi.intensity: 0.80..0.88`, `vignette: 0.46..0.50`, `shadowDepth: 0.095` (đã chuẩn hóa trong `moods.ts` v2.13.1).
>     - **Mũ (`hat="cap"` / `"fedora"`) bắt buộc đồng tâm ôm khít hộp sọ (`5.mp4 @0:47, @1:27, @2:49`) — NHƯNG HẠN CHẾ TỐI ĐA / CẤM LẠM DỤNG MŨ TỪ `ep41+`!** Phân biệt nhân vật bằng kiểu tóc vẽ tay (`hair="tuft" | "parted" | "messy" | "stubble"`, `ponytail={true}`), kính mắt (`hasGlasses`), khăn choàng (`scarfColor`), đạo cụ cầm tay và biểu cảm.
> 12. **ENGINE v3.0 — CHIỀU SÂU QUỸ ĐẠO MÁY QUAY LIÊN HOÀN • KHÓA VẬT LÝ ĐỒ VẬT CẦM TAY • TRANH MINH HỌA HỒ SƠ TÂM LÝ SỐNG ĐỘNG • KHÔNG GIAN TÂM LÝ ẢO DIỆU & 35+ BIỂU CẢM VI MÔ (User-Mandated v3.0, `ep41+`):**
>     - **Quỹ đạo máy quay & hành động đa pha (`cam.waypoints` + `choreographPath`)**: Trong mỗi tập phải có ít nhất **6–10 cú máy liên hoàn nhiều pha** (`cam={{ waypoints: [{ at: 0, pos, look, fov }, { at: 0.45, ... }, { at: 1.0, ... }] }}`) phối hợp `choreographPath()` để theo chân nhân vật từ dưới đường/bậc thềm bước lên toa tàu/hiên quán/căn phòng, đi ngang qua tiền cảnh xóa phông rồi ngồi xuống ghế trong cùng một cú máy có chiều sâu điện ảnh thật!
>     - **Cấm tuyệt đối đồ vật lơ lửng khi nhân vật cầm/bê (`upperBodyPose: CARRY_UPPER.*` + `<CarriedProp>`)**: Khi nhân vật cầm hộp, vali (`<SuitcaseProp>`), khay, bát mì, đèn lồng, ô hay kỉ vật, BẮT BUỘC truyền `upperBodyPose: CARRY_UPPER.<type>.arms` vào `walkAlongPath` / `choreographPath` và bọc vật thể trong `<CarriedProp state={loc} localPos={CARRY_UPPER.<type>.anchor}>...</CarriedProp>` để hai tay ôm/cầm khít 100% suốt lúc đi lẫn lúc dừng!
>     - **Tranh minh họa `<PsychologyConceptPlate>` bắt buộc Trực quan Dễ hiểu & Có Hoạt ảnh Sống động**: Cấm vẽ vài vòng tròn/hình chữ nhật trừu tượng đứng yên; bắt buộc dùng các motif v3.0 có nhân vật, ẩn dụ vật thể cụ thể và chuyển động liên tục theo `frame` (`prog`, `t`, `pulse`).
>     - **Không gian Tâm lý Ảo diệu & Hiện tượng Thế giới (`5–7 cảnh siêu thực / tập`)**: Kết hợp bối cảnh đời thực chuẩn xác (`<CommuterTrainCar3D>`, `<StreetNoodleCartProp>`, `<VintageBicycleProp>`, tiệm sửa đồng hồ, bàn ăn tối) với không gian tâm tưởng siêu thực (`<SurrealMirrorWaterFloor>`, `<SurrealClockworkGears>`, `<SurrealFloatingFrames>`, `<AtmosphericParticles3D variant="fireflies" | "snow" | "autumn-leaves" | "embers" | "dust-motes" | "memory-petals" />`, bóng đổ trên tường tự xách vali rời đi, đoàn tàu chạy qua biển sao).
>     - **Diễn xuất Biểu cảm Vi mô Đa tầng (`FACES` v3.0)**: Khai thác sâu 20 biểu cảm tâm lý trưởng thành mới (`cynicalArmor`, `coldDismissive`, `bitterSmile`, `forcedFine`, `holdingBackTears`, `hollowExhausted`, `numbDisconnect`, `wistfulNostalgia`, `tenderVulnerability`, `quietRegret`, `guardedSideEye`, `softCatharsis`, `startledRecognition`, `lonelyAche`, `warmConfession`, `empatheticListen`, `defensiveSnap`, `silentSob`, `bitingLip`, `sereneAcceptance`) với ít nhất 2–3 nhịp chuyển biến cảm xúc trong mỗi cảnh chính!

> **READ THE MEASURED STYLE BIBLE FIRST:**
> Full frame-by-frame & pixel telemetry measurements from `public/video/1.mp4`, `2.mp4`, `3.mp4`, `4.mp4`, and `5.mp4` live in [`references/STYLE_BIBLE.md`](references/STYLE_BIBLE.md). Whenever studying a new reference video, always extract PNG contact sheets & consecutive motion strips — **never guess from raw `.mp4` reads**.

---

## Reference 6 · Writing and directing a psychology film

Read the [Reference 6 direction notes](../../../docs/domains/animated-shorts-reference-6-direction.md) when planning an original film in this style. Begin with a lived contradiction, show the mechanism that keeps it going, test it in a situation where the stakes rise, and end with an image that changes the meaning of the opening. Give the viewer a small action they can picture and room for the result to differ.

In the storyboard, name what the image adds, where the eye goes first, and which action, foreground object or lighting change carries the beat. Use the relevant ep42–48 sequence as a baseline for staging depth and continuity. Return to a set or prop when its meaning changes visibly. Inspect motion and narration at a key cut, a prop interaction and the return of a motif, in addition to the two contact sheets. A caption-only preview can establish composition, while judging spoken timing requires the voice track.

## 1. The 7 Non-Negotiable Pillars of Authentic *灵魂手术刀Ling* Craft

Everything that separates an award-worthy, deeply moving *灵魂手术刀Ling* film (`ep21`, `1.mp4`–`4.mp4`) from sterile CGI or cheap flat cartoons:

1. **"On Twos" Cadence (`12–15 fps` inside a `30 fps` container — `<OnTwos step={2}>`)**:
   - Wrap EVERY shot (camera, 3D pose, face, boil, 2D overlays) inside `<OnTwos step={2}>` (`engine/ling/OnTwos.tsx`). Quantizing to 15 drawings/sec immediately removes sterile CGI smoothness.
2. **Synchronized 3-Layer Pure-Black Boiling Ink + Watercolor Paper Tooth (`Stage.tsx` v2.4)**:
   - **Scene ink edges (`Stage.tsx`)**: `boil: 1.65–1.75`, `boilFps: 10`, `inkW = 2.35`, and **STRICTLY `vec3 inkc = vec3(0.002, 0.002, 0.003)` in LINEAR HDR space** so every outline renders as razor-crisp deep black ink (`#0A0A0D`, NEVER brown/tan!) protected from shadow-tint washout via `notInk = smoothstep(0.03, 0.13, l)`.
   - **Character head outline (`OrganicStickman3D.tsx`)**: variable-weight inverted hull (heavier bottom/sides), re-rolled every `drawing = floor(time * boilFps)`.
   - **Face brush strokes & slender limbs**: control points jitter `1–3 px` per drawing.
3. **Slender 4.mp4 Anatomy, Visible Neck, Delicate `✕` Hands & Authentic L-Feet (`OrganicStickman3D.tsx` v2.4)**:
   - **Razor-thin tapered ink limbs** (`r = 0.010–0.0135`), **visible `0.095m` neck gap** between shoulder (`y = 0.89`) and chin (`headR = 0.345`), **tiny crisp `✕` hands** (`size = 0.072`), **soft ground contact shadow oval** (`LAYER_FX`, `y = 0.008`), and **cool dusty slate-blue 2-tone cel shadow terminator (`[128, 140, 162]`)**.
   - **Outward-Forward L-Shaped Feet (`┘ └` / `└ └`) — NEVER centered `┴` T-bars!**:
     - Each foot starts AT the ankle and extends via `lFootTip = [-0.115, footDrop, +0.095]` and `rFootTip = [+0.115, footDrop, +0.095]`.
     - Front/back views show iconic cartoon `┘ └`; side profiles show BOTH feet pointing cleanly **forward** in the direction of travel (`└ └`)!
4. **Natural Walk Kinematics & Living Character Acting (`poseRig.ts` v2.2)**:
   - **`walkPose(phase)`**: Crisp knee lift with outward-forward flare, lifted trailing ankle, **drooping toe tip (`footDrop ≈ -0.055`)** on the lifted foot, flat grounded stance foot, slender arms tucked close to hips with gentle counter-swing, double-frequency vertical bounce (`0.026m`), and subtle head tilt.
   - **Never leave characters frozen**: combine `samplePoseTimeline(..., snap)` + **`addHeadPop(pose, beatPop(u, at))`** (4-frame squash-and-stretch pop on every emotion snap) + **`addTalkGesture(pose, t)`** (living hand/head micro-motion).
5. **Tapered Brush-Pen Faces + Snappy `4–8 Frame` Emotion Transitions (`faceRig.ts` v2)**:
   - Tapered `brush()` polygon strokes: leaf-shaped brows, heavy straight upper lid angled by mood over thinner curved bowl lower lid, **zero white sclera fill** (head cel paint shows inside eyes!), `> <` laugh chevrons, watery `shine` pill pupils, red `#` anger vein, gritted `teeth`, clean clipped D-mouth tongue, `hair: "none" | "stubble" | "tuft"`, `hasGlasses`, `isBlank` (matte grey crowd).
   - **Hold then pop (`snap: 0.05–0.07`)**: hold an expression steady, then snap cleanly across 4–8 frames rather than morphing sluggishly over seconds.
6. **Authentic Luminous Melancholic Lighting, Silky Highlight Bloom & Muted Gouache Palette (`LING_CINEMA` + `moods.ts` v2.13 — DEFAULT!)**:
   - Measured 108-frame average across `1.mp4`–`5.mp4`: **`meanL = 0.340–0.375`, `p50 = 0.30–0.35`, `p90 = 0.60–0.66`, `dark(<0.15) <= 30%`**.
   - **NEVER crush rooms into dark charcoal mud (`meanL < 0.25` or `#18..#2D` wall albedos) AND NEVER use neon plastic preschool colors!** Always use **`LING_CINEMA` & `moods.ts` v2.13** (`ambient: 0.24–0.28`, `exposure: 1.04–1.10`, `hemi.intensity: 0.94–1.10`, `shadowDepth: 0.045`, `vignette: 0.36–0.42`, `saturation: 0.78–0.84`, `bloom: 0.44–0.54`, `paper: 1.22`, `grain: 0.042`) + airy mid-value **`GOUACHE`** wall/floor colors (`#768294`, `#8E98A8`, `#B4AAA0`, `#8A725E`) and clean warm paper-ivory character heads (`#F4EFE6`).
   - **Silky 3-ring highlight bloom (`smoothstep(0.92, 2.0, bl)`)** triggers ONLY on true emissive lamps, glowing windows & backlit skies — never halos normal surfaces.
7. **8 Melancholic Cinematography Framings + Shallow Optical DOF (`aperture: 0.32–0.48`)**:
   - **Lone Lit Window in Vast Dark Facade (`4.mp4 @11s`)**: 100% dark building facade, ONE recessed warm glowing bedroom with tiny solitary character.
   - **Extreme Wide Streetlamp Isolation (`2.mp4 @118s`)**: `dist = 5.2–5.8m`, character `< 12%` of frame under a single amber light cone.
   - **Over-the-Shoulder (OTS) Blurred Foreground Silhouette (`1.mp4 @28s`, `2.mp4 @212s`)**: large `isBack` character near lens on left third with **`aperture: 0.48`**, framing crisp protagonist on right third.
   - **Asymmetric Lower-Third + Heavy Negative Space (`1.mp4 @54s`)** & **Deep 1-Point Backlit Corridor/Alley (`4.mp4 @198s`)**.
   - **Diagonal Window Shadow Slicing (`1.mp4 @14s`)**, **High-Angle Matte Grey Crowd Isolation (`4.mp4 @85s`)**, and **Cobalt Screen-Lit Dark Room (`1.mp4 @88s`, `4.mp4 @9s`)** (`phoneGlow ≤ 0.35` so head ink never blows out!).
   - Standard distances: Macro `1.25–1.55m`, Medium/Desk `2.4–3.5m`, Full-Body/Walk `4.2–5.4m`, Extreme Wide `5.2–6.0m`, Top-Down 90° `[0, 3.4, 0.12]`, POV Phone `1.45m`.

---

## 2. Complete Director's Film Architecture (How to Build a 3-Minute Masterpiece Like `ep18`)

Follow this exact 4-Step Director's Pipeline (proven in `ep18`, 24 distinct scenes, 2m 59s):

### Step 1 — 4-Act Story & 20–24 Scene Storyboard (ZERO Recycled Rooms!)
Structure a ~3-minute psychology film into **4 emotional acts** (`18–24 shots`, `5–9s` each, `5,000–5,500 frames @ 30fps`):
- **Act 1 — Hook & Concrete Reality (5–6 shots)**: Start in a vivid lived-in location (rainy sidewalk beer stall with steam & blurred patrons → POV 1:47 AM live-typing phone → Gouache Title Card → half-lit court / elevator macro / underground parked car).
- **Act 2 — Psychological Anatomy & Contrast (6–7 shots)**: Use spatial contrasts & physical 3D metaphors (split quick-cut Cafe vs Cyber Cafe → sunset park walk with swaying trees, benches & background NPCs → 3 dropping Polaroid memories → mechanical workshop wrenching a cracking glass orb → office corridor back-pat → giant boulder-carrying wall shadow → 90° top-down table).
- **Act 3 — Deeper Root Cause & Empathic Montage (6 shots)**: Red vermilion thesis card → rainy overpass with streaming highway taillights → overloaded giant warehouse balance scale → night bus stop with synchronized cold breath puffs → apartment window overlooking 36 glowing windows → rapid 3×3s everyday montage (24h store / spinning laundromat / motion-sensor hallway).
- **Act 4 — Quiet Resolution & Emotional Climax (4–5 shots)**: Sunset alley turn (`SoundRings`) → riverside bench gesture → **Macro face close-up with `shine` watery eyes + subtle warm smile** → wide pull-back walk toward warm streetlamps → warm gouache ending card.

### Step 2 — Modular Code Layout per Episode (`animated-shorts/src/epN/` — `>= 600 LOC` per `setsAct*.tsx`!)
Split sets cleanly by act and invest **deep real-world architectural & lived-in micro-detail** in every single file:
- `setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, `setsAct4.tsx` — **From `ep30+`, EACH file MUST contain `>= 600` lines of substantive 3D world-building code (`>= 500` non-blank/non-comment code lines, `>= 2,400+ LOC` total across the 4 acts)** verified by `node animated-shorts/scripts/verify-auteur-standard.mjs epN`. Each exports `Look` presets (wrapped in `withGloom(...)`) + hyper-detailed 3D Mini-Dioramas packed with **lived-in everyday objects & multi-layer ambient life** (baseboards, wall switches, crooked shoes by the door, stacked dishes, steaming mugs/kettles, animated rain streaks & puddle ripples, foreground parallax framing elements, overhead wires, AC units, swaying curtains/laundry, moving traffic streaks, blurred DOF background NPCs).
- `Episode.tsx` — Exports `DURS`, `totalFramesN`, `EpisodeN`, and `StillsSequenceN` (picking the exact hero action frame `STILL_AT[i]` inside each shot!).
- Register `<Composition id="ShortN" ... />` and `<Composition id="StillsN" durationInFrames={400} ... />` in `animated-shorts/src/Root.tsx`.

### Step 3 — Multi-Beat Acting & Subtitles Inside Every Shot
- Build short subtitle cues from ZeroTTS word timing, using buildNarrationCues and narrationAt as in ep51–52. Check Vietnamese phrase breaks on screen.
- Schedule the significant reaction or prop action at the spoken idea it supports. Use face, pose, camera and light changes selectively. A held gaze can be the action. Use a cut or accent when the viewer needs new information.

### Step 4 — Mandatory Visual QC Loop BEFORE Full MP4 Render
1. Run `tsc --noEmit` (must have 0 errors in touched modules).
2. Render ALL stills (`StillsN --sequence --frames=0-(K-1)`) in ~15 seconds.
3. Stitch all stills into 1–2 contact sheets with `sharp` and inspect EVERY frame via `read_file`:
   - Check character face visibility (never blocked by chair backrest, steering wheel, foreground NPC, or subtitle!).
   - Check camera distance & L-feet grounding (contact shadow visible, zero clipping).
   - Check Vietnamese diacritics on every `ThesisWord`, `Letterbox`, `SplitEditorialCard`, `PolaroidCard`, and `LingSubtitle`.
4. Fix any framing issues, re-verify fixed stills, THEN render full Balanced HD MP4 (`--crf=21`) and **always kill `Chrome for Testing` immediately after**.

---

## 3. Engine v2.2 Modular API Reference (`animated-shorts/src/engine/`)

> **MANDATORY REUSE & CONTINUOUS SKILL-UPDATE RULE:**
> Always import characters, faces, poses, and 2D FX from `animated-shorts/src/engine/ling/` and `Stage.tsx`. Whenever adding a new reusable pose, facial feature, shader upgrade, or 2D overlay, **immediately sync it into this `SKILL.md` and `references/` in the same task!**

### 3.1 `Stage.tsx` v2.4 & `LING_CINEMA` / `moods.ts` Look Contract (DEFAULT!)
```tsx
import {
  LING_CINEMA, GOUACHE,
  melancholyAlleyLook, lonelyNightRoomLook, rainyDuskStreetLook,
  mutedOfficeLook, nostalgicDuskLook, chiaroscuroWallLook,
} from "../engine/ling/moods";
```
- **Always default to `LING_CINEMA` (`moods.ts`)**, NEVER over-brightened `LING_BRIGHT` (reserve bright daylight only for intentional sunny morning/climax shots):
  - `boil: 1.72, boilFps: 10, paper: 1.32, grain: 0.048, saturation: 0.80, ink: 0.96, bloom: 0.42, shadowDepth: 0.14`
- **3 Render Layers**:
  - `Layer 0` (`<Box>`, `<Cyl>`): shadows + automatic pure-black boiling ink outlines (`inkc = vec3(0.002, 0.002, 0.003)` in LINEAR HDR) + optical DOF (`aperture: 0.32–0.48`).
  - `LAYER_CHAR = 1` (`OrganicStickman3D`): cool slate-blue 2-tone cel shading (`[128, 140, 162]`) + shadows + DOF + variable-weight boiling inverted-hull outline.
  - `LAYER_FX = 2`: flat wall art, glowing windows, bokeh lights, puddles, shadow silhouettes, ground contact shadows, traffic streaks → bypasses edge detection (ZERO dotted aliasing!).

### 3.2 `OrganicStickman3D` v2.5 (`engine/ling/OrganicStickman3D.tsx`)
Key props: `pos`, `rotY`, `face`, `pose`, `time` (stepped via `<OnTwos>`), `scale`, `headColor` (`"#F5F3EE"` warm white / `"#9BA0A8"` grey crowd), `hair` (`"none" | "stubble" | "tuft"`), `hasGlasses`, `isBack`, **`isBlank`** (faceless grey crowd NPC), `boilFps` (`10`), `ink` (`1`), **`contactShadow`** (`true`), **`autoBlink`** (`true` — seeded 2-drawing natural blinking + occasional double-blink!), **`autoSaccade`** (`true` — step-held organic pupil glances!), **`blinkSeed`**, **`hat`** (`"none" | "cap" | "fedora"`), **`ponytail`**, **`bowtie`**, **`chestGap`** (glowing translucent hollow chest wound `"缺口"` from `5.mp4 @3:39`).

### 3.3 `poseRig.ts` v2.2 (`engine/ling/poseRig.ts`)
- **30 Ready Poses (`POSES`)**: `idle` (slender 4.mp4 stance), `squatDown` (wide-kneed M-squat), `sitStudyDesk` (crisp V-bent arms on desk), `holdStringRight`, `holdBalloonLeft`, `standElbowsOut`, `wakeStretch`, `shrug`, `thinkScratch`, `wave`, `slumpTired`, `jumpJoy`, `liePhoneBed`, `sitHoldPhone`, `sitBench`, `handsCheeks`, `armAroundFriend`, `fistsUp`, `sitTable`, `raiseGlass`, `sitSlumpHandsDown`, `sitCarSteer`, `sitGamer`, `patBack`, `hammerRepairUp`, `hammerRepairDown`, `holdBoulder`, `holdCanToCheek`, `leanRailing`, `waveSensor`.
- **Dynamic Foot Vectors**: Every `RigPose` supports `lFootTip?: V3` & `rFootTip?: V3` (default `[-0.115, 0, 0.095]` / `[0.115, 0, 0.095]`).
- **Procedural Acting Helpers**: `walkPose(phase)` (rebuilt from `4.mp4`), `samplePoseTimeline(keys, u)` with `snap`, `addHeadPop(pose, impulse, pitchOffset)`, `addTalkGesture(pose, t, amp)`, `mirrorPose(pose)`.

### 3.4 `faceRig.ts` v2.5 (`engine/ling/faceRig.ts`)
- **20 Presets (`FACES`)**: `sleepy`, `yawn`, `calm`, `deadpan`, `warmSmile`, `happyArc`, `bigLaugh`, `gleeful`, `shocked`, `anxious`, `crying`, `sad`, `smirk`, `annoyed`, `furious`, `yelling`, `peaceful`, **`gloom`** (vertical forehead dread lines `|||||||`), **`awkwardSweat`** (asymmetric wide eyes + sliding double sweat), **`gentleClosed`** (`5.mp4` warm closed-arc release).
- **Living Eye Parameters**: `gloom` (`0..1`), `blink` (`0..1`), `eyeScaleL` / `eyeScaleR` (expressive asymmetry), plus automatic **`applyNaturalEyeLife(face, time, seed)`**.
- **Snappy Transitions**: `sampleFaceTimeline([{ at: 0, face: FACES.calm }, { at: 0.45, face: FACES.shocked, snap: 0.06 }], u)`.

### 3.5 `fx2d.tsx` v2.5 — 8 Flexible Unconstrained Typography & Transition Styles (`engine/ling/fx2d.tsx`)
NEVER lock a whole film into one rigid card style — mix freely across all 8 `5.mp4` layouts:
- `<MinimalSilhouetteCard variant="vertical-right"|"left-bold"|"crimson-stamps" title whisper stamps silhouette />` — Full-bleed watercolor/fog poster with 2D horizon silhouette (`doorway`, `hoop`, `fedora`, `bench`), monumental vertical right title (`5.mp4 @2:09`), dusty-rose bold left title (`5.mp4 @0:39`), or crimson geometric ink stamps (`5.mp4 @3:09`).
- `<PiPEditorialFrame tag title sub vertical shrinkAt>{children}</PiPEditorialFrame>` — Smoothly shrinks live 3D shot into a bordered left window (`49%`) paired with dark horizontal or dual-vertical editorial columns on right (`5.mp4 @1:15, @2:33`).
- `<GhostWatermarkTitle small main x y revealAt />` — Delicate translucent floating title right inside live 3D space (`5.mp4 @3:45`).
- `<ZoomCutTransition dur zoomOutStart zoomInEnd maxScale flashColor>{children}</ZoomCutTransition>` — Seamless zoom-in + white-bloom cut transition (`5.mp4 @3:21` & zoom cuts).
- `<SplitEditorialCard side="right"|"left" tag title sub revealAt widthPct />` — Live half-screen editorial panel (`4.mp4 @53s`, `5.mp4 @0:24, @4:03`).
- `<Letterbox amount topText bottomText />` — Widescreen cinema bars with whispered poetry printed inside top & bottom bars (`5.mp4 @1:45, @3:33`).
- `<WatercolorPaper base dark light seed />` + `<ThesisWord />` + `<PolaroidCard />` + `<SoundRings />` + `<SpeedLines />` + `<WhiteFlash />` + `<IrritationOrbs />` + `<RainOverlay />` + `<LingSubtitle />`.

### 3.6 Painterly Foliage & Architectural Illustration Kit (`engine/ling/decor3d.tsx` — v2.5)
NEVER build bare "empty wall + 1 bed" rooms, and NEVER use plastic sphere trees when painterly foliage belongs!
- **Painterly & Urban Masterpieces (`5.mp4` v2.5)**:
  - **`<PainterlyTree pos seed mood="dusk"|"night"|"sunny"|"autumn"|"rainy" scale rotY time />`** — Layered translucent hand-painted watercolor foliage planes (`LAYER_FX`) with soft misty rim + golden dapple + overlapping sketchy ink arcs + slender Y-branch trunk (ZERO plastic spheres!).
  - **`<UrbanApartmentFacade pos rotY width height seed isNight floors cols />`** — `1024×1024` hand-sketched urban apartment elevation with architectural overshoot lines, **iron window security grilles (`song sắt`)**, **AC condenser units**, **colorful gouache hanging laundry**, **ribbed rolling shop shutters (`cửa cuốn`)**, and warm glowing convenience stalls!
  - **`<OverheadWires y spanX zPositions sag />`** (crisscrossing catenary alley cables), **`<ChainLinkFence pos rotY width height opacity />`** (diagonal basketball-court fence), **`<SpeechRibbon3D from to time amp />`** (wavy speech wave between characters).
- **Lived-In Architectural Interiors & Seeded Props**: `<RoomTrim />`, `<DetailedCityWindow />`, `<WallACUnit />`, `<WallPosterCluster />`, `<StuffedBookshelf />`, `<DeskClutterPack />`, `<WardrobeCabinet />`, `<LivedInBed />`, `<ProceduralNPC />`, `<LushPottedPlant />`, `<DrinkMugProp />`, `<ParkBenchProp />`, `<StreetLampProp />`.

---

## 4. Mandatory Set-Design & Creative Rules (User-Mandated v2.3)

1. **ZERO DEAD-SPACE RULE (Không để mảng trống sơ sài!)**:
   - Every 3D shot MUST feel like a **lived-in adult film**, never a bare toy room. Before accepting any scene, scan all 4 quadrants of the frame (top-left, top-right, bottom-left, bottom-right) — fill empty walls/corners with baseboards, pleated curtains, stuffed bookshelves, corkboards, AC units, light switches, rugs, slippers, clutter, distant buildings, hanging signs, or blurred DOF background NPCs.
2. **ORIGINALITY OVER RECYCLING (Sáng tạo bối cảnh mới theo kịch bản!)**:
   - Reference sets in `references/` and previous episodes exist for architectural inspiration and speed — **avoid copy-pasting whole old rooms**. Design bespoke, story-driven metaphors and spaces per script (e.g., giant rotating 3D clockwork hall, 00:15 miniature amusement park in bedroom, puppet-string corporate office, dense 72-product supermarket aisle, Genkan studio entryway, sunny morning terrace).
3. **ALWAYS USE SEEDED PROCEDURAL COMPONENTS FOR REPEATED ASSETS**:
   - Whenever placing multiple trees, NPCs, beds, mugs, benches, or shelves, **always use `decor3d.tsx` with distinct `seed` values** so every instance has natural organic variation AND development stays super fast!
4. **ALWAYS SHOW 24-SCENE PREVIEW CONTACT SHEETS FOR APPROVAL BEFORE FINAL 1080p RENDER**:
   - Render `StillsN`, stitch into labeled high-res contact sheets, inspect yourself AND present a review artifact so the user can sign off before committing to a long 1080p render.
5. **AUDIO / ZEROTTS VOICE LAB EXACT INTEGRATION (`public/epN/voice.wav` — VOICE ONLY, ZERO BGM!):**
   - Run `node animated-shorts/scripts/voice-zerotts.mjs epN 1.zip 1.2` — loads `zeroweight-ai/ZeroTTS` ONCE in-memory (`--action synthesize-shots`, **zero port `50123` daemon needed!**) with exact `/zerotts-voice-lab` parameters (`public/clone /1.zip`, `speed = 1.2`, `seed = 42`, `sentenceSilence = 0.2`, `cfgScale = 1.0`, `normalizeVi = true`, `48000 Hz`).
   - Mount ONLY `<Audio src={staticFile("epN/voice.wav")} />` in `Episode.tsx` (**NEVER generate or attach background music** — the user mixes music in Video Tools), and **ALWAYS pass `--public-dir=/abs/path/to/animated-shorts/public`** when invoking `remotion render` from repo root!
   - For crisp **Full HD `1920×1080`** without breaking `1280×720` 2D SVG/text coordinates, keep composition `width={1280} height={720}` and render with **`--scale=1.5 --crf=18`**!

---

## 5. Authentic Melancholic Color & Lighting Cheat-Sheet (`moods.ts` v2.4 — Measured from `1.mp4`–`4.mp4`)

Target metrics across a full film: **`meanL = 0.34–0.40`**, **`p10 = 0.12–0.18`**, **`p90 = 0.58–0.65`**, **`edge/center = 0.58–0.65`** (deep natural vignette).

| Scene Archetype | Canonical Preset (`engine/ling/moods.ts`) | Signature Visual Trick |
| :--- | :--- | :--- |
| **Backlit Sunset Alley / Walk (`1.mp4 @54s`, `4.mp4 @198s`)** | `melancholyAlleyLook` (`exposure: 0.94`, `bloom: 0.50`, `vignette: 0.54`, `aperture: 0.34`) | Warm golden bloom from alley end + overhead lamps + dusty slate-blue shadow half on hero head + asymmetric lower-third walk |
| **Lone Night Bedroom / Apartment Facade (`4.mp4 @9s, @11s`)** | `lonelyNightRoomLook` (`exposure: 0.92`, `bloom: 0.44`, `vignette: 0.58`, `ambient: 0.12`) | Deep indigo-cobalt night + ONE warm lit window/phone (`phoneGlow ≤ 0.35`) + razor-crisp pure-black ink on every lived-in prop |
| **Rainy Night Street / Riverside Lamp (`2.mp4 @118s`)** | `rainyDuskStreetLook` (`exposure: 0.88`, `bloom: 0.56`, `vignette: 0.64`) | Extreme wide (`dist = 5.4m`), single warm amber streetlamp cone piercing midnight blue + tiny slumped protagonist |
| **Muted Office / Laundromat / OTS (`1.mp4 @28s`, `2.mp4 @212s`)** | `mutedOfficeLook` (`exposure: 0.95`, `aperture: 0.42–0.48`, `sat: 0.76`) | Desaturated teal-grey fluorescent melancholy + large out-of-focus foreground silhouette framing sharp protagonist |
| **Nostalgic Dusk Carousel / Park (`4.mp4 @1s`)** | `nostalgicDuskLook` (`exposure: 0.98`, `bloom: 0.48`, `vignette: 0.48`) | Muted mauve-plum dusk + glowing bokeh bulb strings (`LAYER_FX`) + soft warm carousel glow |
| **Chiaroscuro Wall / Shadow Metaphor (`1.mp4 @14s`)** | `chiaroscuroWallLook` (`exposure: 0.92`, `shadowDepth: 0.20`, `vignette: 0.56`) | Diagonal window shadow gobo slicing textured ochre wall + symbolic giant silhouette |
| **Gouache Thesis Cards** | Sage `#78928B`, Slate `#6B88A4`, Vermilion `#B84A3B`, Warm Cream `#E4D4BA` | `<WatercolorPaper>` + `<ThesisWord>` + optional `<Letterbox>` / `<PolaroidCard>` |

---

## 6. Packaged Reference Library (`references/` & `scripts/`)

- **Style Bible**: [`references/STYLE_BIBLE.md`](references/STYLE_BIBLE.md) (complete findings & pixel telemetry from `1.mp4`, `2.mp4`, `3.mp4`, and `4.mp4`).
- **Core Engine v2.4**: [`Stage.tsx`](references/Stage.tsx), [`moods.ts`](references/moods.ts), [`decor3d.tsx`](references/decor3d.tsx), [`OnTwos.tsx`](references/OnTwos.tsx), [`OrganicStickman3D.tsx`](references/OrganicStickman3D.tsx), [`faceRig.ts`](references/faceRig.ts), [`poseRig.ts`](references/poseRig.ts), [`fx2d.tsx`](references/fx2d.tsx), [`props3d.tsx`](references/props3d.tsx).
- **Verified Showcase Templates**:
  - [`Episode-melancholic.tsx`](references/Episode-melancholic.tsx) (`ep21` — v2.4 Calibration Master: Lone Lit Facade Window, Re-Graded Detailed Bedroom & Puppet Office, OTS Rainy Laundromat, Backlit Sunset Alley, Extreme Wide Lonely Streetlamp).
  - [`sets-v4-mastery.tsx`](references/sets-v4-mastery.tsx) & [`Episode-v4-mastery.tsx`](references/Episode-v4-mastery.tsx) (`ep19` — Carousel, Alley Walk-to-Squat, Subway Grey Crowd, Cobalt Night Desk + Split Card, Side-Profile Park Walk).
  - [`sets-ling-lab.tsx`](references/sets-ling-lab.tsx) & [`Episode-ling-lab.tsx`](references/Episode-ling-lab.tsx) (`ep17` — Alley, Night Gobo, Shadow Wall, POV Phone, Manga Outburst, Gouache Card).
  - Live 24-scene full-length reference episodes in repo: `animated-shorts/src/ep18/` & `animated-shorts/src/ep20/`.
- **Analysis Scripts (`scripts/`)**: `extract-ref.mjs`, `seq-ref.mjs`, `boil-measure.mjs`, `diff-img.mjs`.

---

## 7. The 12 Golden Engineering Guardrails (NEVER VIOLATE)

1. **PURE BLACK INK IN LINEAR HDR (`Stage.tsx` `inkFrag`)**: ALWAYS keep `vec3 inkc = vec3(0.002, 0.002, 0.003)` (NEVER `> 0.01` in linear space — values like `0.085` gamma-encode to bright muddy brown `#5E4F49` and ruin dark scenes with cheap brown outlines!). Keep `notInk = smoothstep(0.03, 0.13, l)` so shadow tinting never washes out black ink.
2. **NEVER BLOW OUT THE 3D HEAD WITH CLOSE POINTLIGHTS**: For night phone/lamp scenes, keep `phoneGlow ≤ 0.35` and `emissiveIntensity ≤ 0.90` so the hero's face never turns into a white glowing bulb and retains crisp brush lines + cool slate-blue half-face shading.
3. **NEVER OVER-BRIGHTEN THE WHOLE FILM (`meanL > 0.44` / `ambient > 0.18`)**: Default to `LING_CINEMA` (`moods.ts`) + muted `GOUACHE` prop colors; preserve deep melancholic vignette (`edge/center ≈ 0.60–0.65`) and silky emissive-only bloom (`smoothstep(0.92, 2.0, bl)`).
4. **NEVER Use Symmetric `┴` T-Bar Feet**: Always start each foot AT the ankle and point outward-forward (`[-0.115, drop, +0.095]` / `[+0.115, drop, +0.095]`) so front/back views read `┘ └` and side views point cleanly forward `└ └`!
5. **NEVER Draw Dynamic `CanvasTexture` Inside R3F `useFrame` Under `<Freeze>` / `<OnTwos>`**: Always draw synchronously inside `useMemo` keyed on `[JSON.stringify(face), drawing]` and set `tex.needsUpdate = true` (`OrganicStickman3D.tsx`, `DarkPhoneChatSet`).
6. **Vietnamese-Safe Serif & Sans Font Stacks BEFORE CJK Fonts**: Always list `'Times New Roman','Noto Serif',Georgia` BEFORE `'Songti SC',serif`, and ALWAYS list `'SF Pro Display',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,'Noto Sans',sans-serif` (NEVER `'PingFang SC'` first — CJK sans breaks Vietnamese stacked diacritics like `Ể/Ấ/Ố`!). Keep `LingSubtitle` refined at `27px`.
7. **Re-Build Mouth Clip Path Before Stroking (`faceRig.ts`)**: Call `mouthPath()` again after `ctx.restore()` before `ctx.stroke()`.
8. **Set `durationInFrames={400}` on `StillsN` Compositions & Render `--frames=0-(K-1)`**: Prevents inner `<Freeze frame={140}>` clamping.
9. **Curved Face Decal Uses `rotation={[0, 0, 0]}`**: Three.js sphere cap with `phiStart = 0.16π, phiLength = 0.68π` already faces `+Z`.
10. **Flat Wall Art, Windows, Bokeh, Puddles, Shadows & Contact Discs MUST Live on `LAYER_FX`** + **`>= 0.04m` Z-Clearance** on coplanar surfaces.
11. **Never Block Character Faces With Chairs, Steering Wheels, Foreground NPCs, or Subtitles**: Always verify all `StillsN` via contact sheets before full MP4 render!
12. **MacBook Air M1 Render Flags, `--public-dir` & Mandatory `Chrome for Testing` Cleanup**: Always pass `--public-dir=/Users/thanhtung/Downloads/tung/OmniVideo/animated-shorts/public --gl=angle --chrome-mode=chrome-for-testing --concurrency=1` and single-quote `--props='...'`, then **immediately run `pkill -f "Chrome for Testing" || true`** after every render so no orphaned Chrome icon lingers in the macOS menu bar!

---

## 8. Production Render Commands (MacBook Air M1)

```bash
# 1) Render all K stills for visual QC (~15s)
mkdir -p animated-shorts/episodes/epN/stills animated-shorts/episodes/epN/out
animated-shorts/node_modules/.bin/remotion render \
  animated-shorts/src/index.ts StillsN \
  animated-shorts/episodes/epN/stills \
  --sequence --frames=0-23 --image-format=png \
  --public-dir=/Users/thanhtung/Downloads/tung/OmniVideo/animated-shorts/public \
  --gl=angle --chrome-mode=chrome-for-testing --concurrency=1
pkill -f "Chrome for Testing" || true

# 2) Ultra-Fast Draft Preview MP4 (15fps native On-Twos = 50% fewer frames, 640x360, draft shader, JPEG capture)
animated-shorts/node_modules/.bin/remotion render \
  animated-shorts/src/index.ts ShortNFast \
  animated-shorts/episodes/epN/out/episode_N_draft_fast.mp4 \
  --public-dir=/Users/thanhtung/Downloads/tung/OmniVideo/animated-shorts/public \
  --scale=0.5 --image-format=jpeg --jpeg-quality=80 --codec=h264 --crf=28 --x264-preset=ultrafast \
  --gl=angle --chrome-mode=chrome-for-testing --concurrency=2 \
  --props='{"captions":true,"quality":"draft"}'
pkill -f "Chrome for Testing" || true

# 3) Render Balanced HD (720p) or Full HD 1080p (--scale=1.5 --crf=18)
animated-shorts/node_modules/.bin/remotion render \
  animated-shorts/src/index.ts ShortN \
  animated-shorts/episodes/epN/out/episode_N_1080p.mp4 \
  --public-dir=/Users/thanhtung/Downloads/tung/OmniVideo/animated-shorts/public \
  --scale=1.5 --codec=h264 --crf=18 \
  --gl=angle --chrome-mode=chrome-for-testing --concurrency=1 \
  --props='{"captions":true,"quality":"balanced"}'
pkill -f "Chrome for Testing" || true
```
