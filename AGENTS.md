# OmniVideo Agent Onboarding

File này dành cho AI agents: đọc nhanh để bắt đầu làm đúng quy trình trong repo.

## 1. Đọc theo thứ tự bắt buộc

1. `docs/SYSTEM-SUMMARY.md`
2. `docs/governance/ai-agent-rules.md`
3. `docs/governance/testing-rules.md`
4. `docs/governance/task-standard.md`
5. `docs/governance/definition-of-ready-done.md`

## 2. Quy tắc cứng

1. Không Task ID: không bắt đầu.
2. Không Acceptance Criteria/Test Plan: không In Progress.
3. Có code change: bắt buộc viết/cập nhật test.
4. Không test evidence: không Done.
5. Không cập nhật changelog: chưa hoàn tất task.

## 3. Chỉ mục docs đầy đủ

- Xem `docs/README.md` để điều hướng toàn bộ tài liệu.
- Xem `docs/SYSTEM-SUMMARY.md` để nắm toàn cảnh nhanh.

## 4. Task system

- `tasks/board.md`
- `tasks/templates/task-template.md`
- `tasks/README.md`

## 5. Changelog

- `changelog/changelog.md`

## 6. Quy tắc cứng cho Video / Animated Shorts (Luôn tuân thủ ở mọi phiên làm việc)

1. **Giọng đọc chuẩn 100% `/zerotts-voice-lab`**: Luôn dùng mặc định `public/clone /1.zip`, `speed = 1.2` (`1.2x`), `normalizeVi = true`, `seed = 42`, `cfgScale = 1.0`, `sentenceSilence = 0.2s`, `48000 Hz`, chạy trọn gói 1 tiến trình (`node animated-shorts/scripts/voice-zerotts.mjs <ep> 1.zip 1.2` — không cắt gọt `trimSilence`, không cần mở port `50123`).
2. **Không tự tạo nhạc nền (Voice-Only)**: Tuyệt đối không tự tạo hay ghép nhạc nền/SFX vào tập phim; chỉ xuất sạch voice + video. Việc ghép nhạc thực hiện ở mục **Ghép Nhạc Vào Video** trên trang **Video Tools** (nhạc lưu tại `public/musics/`).
3. **Độc lập tuyệt đối giữa các tập (`100% Episode Isolation`)**: Cấm tuyệt đối import chéo giữa các tập (`from "../epX/..."`). Mọi code/bối cảnh dùng chung bắt buộc đặt trong `animated-shorts/src/engine/` hoặc `animated-shorts/src/shared/` để xóa bất kỳ tập nào cũng không gây lỗi cho các tập khác.
4. **Preview siêu tốc 2 tấm ảnh gộp & Render MP4 độc lập**: Preview chỉ cần xuất nhanh `--frames=0-(N-1)` và ghép thành 2 tấm ảnh gộp (mỗi ảnh tối đa 12 cảnh: `preview_sheet_1.png`, `preview_sheet_2.png`). Render MP4 chỉ cần có `voice.wav` + code video (không bắt buộc chạy Nhạc/SFX hay Preview trước).
5. **Nội dung & Câu chữ Peak — Đi vào lòng người**: Kịch bản và lời bình bắt buộc có chiều sâu tâm lý sắc sảo, văn phong tinh tế, giàu hình ảnh ẩn dụ đời thường, chạm đúng những góc khuất thật nhất của người trưởng thành — tuyệt đối không viết chung chung, giáo điều hay sáo rỗng.
6. **Góc quay & Hoạt ảnh chuẩn Đạo diễn điện ảnh thực thụ**: Thiết kế góc máy như quay phim thực tế ngoài đời của một đạo diễn chuyên nghiệp — đa dạng *over-the-shoulder* xóa phông tiền cảnh, *frame-within-a-frame* (nhìn qua khe cửa, khung kính đọng mưa, song sắt, gương chiếu hậu, kệ sách), *foreground parallax tracking* (trượt máy ngang qua vật cản tiền cảnh), góc thấp ngước lên giàu áp lực thị giác, crane toàn cảnh đô thị; kết hợp cử chỉ đời sống tinh tế và chuyển động môi trường đa lớp.
7. **Bối cảnh Đời sống Siêu Chi Tiết & Quy chuẩn `>= 600 dòng code` mỗi file `setsAct*.tsx` (từ `ep30+`)**: Mỗi phân cảnh phải mang hơi thở đời sống thực tế (đồ đạc sinh hoạt có hồn, ánh sáng - bóng đổ nhiều lớp, chi tiết lấp đầy cả 4 góc khung hình). Từ `ep30` trở đi, **mỗi file `setsAct1.tsx`, `setsAct2.tsx`, `setsAct3.tsx`, `setsAct4.tsx` bắt buộc đạt tối thiểu `600` dòng code thực chất** (`>= 2,400+` dòng code dựng bối cảnh 3D mỗi tập; cấm độn dòng trống/comment vô nghĩa, kiểm định bằng `node animated-shorts/scripts/verify-auteur-standard.mjs <ep>`).
8. **Cấm tuyệt đối lỗi nhân vật bị mặt bàn/quầy/ghế/giường cắt xuyên người (`Zero Furniture-Body Clipping`)**: Khi nhân vật ngồi sau bàn (`rotY ≈ 0`), tọa độ tâm hông `heroZ` **bắt buộc đặt lùi hẳn ra sau mép trong của mặt bàn tối thiểu `8–12 cm`** (`heroZ <= tableCenterZ - tableDepth / 2 - 0.08`, giữ `tableDepth = 0.64..0.72` và gầm bàn thoáng 4 chân để ống chân luồn dưới gầm bàn, cẳng tay đặt lên trên mặt bàn đúng chuẩn ảnh gốc; tương tự khi ngồi ngang bàn `heroX` phải nằm ngoài `tableCenterX ± tableWidth / 2` ít nhất `8–12 cm`). **Cấm tuyệt đối chuyển sang pose đứng (`handsCheeks`, `idle`, `slumpTired`, `hesitateHand`, `paintStroke`) khi nhân vật đang ngồi sau bàn!**
9. **Chiều sâu dàn dựng liên hoàn nhiều pha trong cùng 1 cú máy (`Multi-Stage Camera & Action Choreography` — từ `ep41+` / Engine `v3.0`)**: Không dựng cảnh tĩnh đơn điệu chỉ ngồi/đứng một chỗ; sử dụng `cam.waypoints` (quỹ đạo máy quay spline nhiều điểm neo: ví dụ theo chân nhân vật từ dưới bậc thềm/vỉa hè bước lên toa tàu/quán đêm, lướt qua tiền cảnh rồi thu vào cận cảnh khi ngồi xuống) kết hợp `choreographPath()` chuyển pha hành động mượt mà (đi bộ → dừng xoay người → ngồi xuống / đặt đồ).
10. **Cấm tuyệt đối lỗi đồ vật cầm tay lơ lửng khi nhân vật di chuyển (`100% Locked Hand-Carried Props`)**: Khi nhân vật cầm hộp, vali, khay, bát mì, đèn lồng, ô, đồng hồ hay bất kỳ vật dụng nào, **bắt buộc khóa pose thân trên (`upperBodyPose: CARRY_UPPER.*` trong `walkAlongPath` / `choreographPath`) và gắn vật thể qua `<CarriedProp state={loc} ... />`** để hai bàn tay luôn ôm/nắm đúng vật thể suốt 100% thời lượng (tuyệt đối không để tay vung đi bộ bình thường còn cái hộp bay lơ lửng phía trước!).
11. **Minh họa `<PsychologyConceptPlate>` bắt buộc Trực quan Sâu sắc & Có Hoạt ảnh Sống động (`Living Animated Figurative Book-Plates`)**: Giữ nguyên bố cục chữ Hồ Sơ Tâm Lý Học nhưng phần tranh minh họa SVG bên cạnh **cấm vẽ hình học trừu tượng sơ sài (vài vòng tròn/chấm tròn tĩnh)** — bắt buộc vẽ thành **cảnh ẩn dụ nhân vật & vật thể cụ thể nhìn hiểu ngay lập tức** và **có chuyển động mượt mà theo `frame`** (bóng người tách đôi xách vali bước đi, hai đoàn tàu lướt ngược chiều, lớp giáp gai mở ra lộ trái tim đèn lồng đập sáng, khói mì cuốn tan tảng đá nặng trong ngực...).
12. **Hạn chế tối đa / Cấm lạm dụng mũ (`Zero Ugly Hats` từ `ep41+`)**: Không gắn `hat="cap"` hay `hat="fedora"` lên nhân vật trừ khi người dùng yêu cầu đích danh; phân biệt nhân vật bằng kiểu tóc vẽ tay (`hair`, `ponytail`), kính mắt (`hasGlasses`), khăn choàng (`scarfColor`), sắc độ đầu, đạo cụ cầm tay và biểu cảm.
13. **Không gian Tâm lý Ảo diệu & Hiện tượng Thế giới Đa dạng (`Surreal Psychological Mindscapes & World Phenomena`)**: Xen kẽ hài hòa giữa bối cảnh đời thực siêu chi tiết (tiệm sửa đồng hồ, xe mì khuya mưa bạt, ga tàu hoàng hôn, kho tầng hầm) với **5–7 phân cảnh không gian nội tâm siêu thực ảo diệu mỗi tập** (mặt nước gương vô tận phản chiếu cánh cửa ký ức, bánh răng đồng hồ khổng lồ lơ lửng, bóng đổ trên tường tự đứng dậy xách vali rời đi, đoàn tàu chạy qua biển sao đêm, đom đóm / lá ngân hạnh rơi / bụi nắng / tuyết / cánh hoa trôi 3D).
14. **Diễn xuất Biểu cảm Vi mô Đa tầng (`Hyper-Expressive Micro-Acting`)**: Tận dụng tối đa hơn 35 biểu cảm và vi nét mới của `faceRig.ts` v3.0 (`cynicalArmor`, `bitterSmile`, `forcedFine`, `holdingBackTears`, `hollowExhausted`, `wistfulNostalgia`, `softCatharsis`, `startledRecognition`, `warmConfession`, `empatheticListen`, quầng thâm `underEye`, lông mày/khóe miệng lệch `browAsym`/`mouthAsym`, giọt lệ đọng khóe mắt `cornerTear`, đồng tử run `pupilTremble`) với ít nhất 2–3 nhịp chuyển biến tâm lý (`sampleFaceTimeline`) trong mỗi cảnh chính.
