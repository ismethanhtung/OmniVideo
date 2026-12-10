# 灵魂手术刀Ling — Style Bible (nghiên cứu từng khung hình)

> Nguồn: `public/video/1.mp4` (3:17), `public/video/2.mp4` (3:56), `public/video/3.mp4` (2:52) — cả 3 đều 1280×720 @ 30fps.
> Phương pháp: trích ~210 khung tổng quan (mỗi 3 giây), ~30 khung độ phân giải gốc để soi nét, chuỗi khung liên tiếp
> 30fps để đo chuyển động, và **đo chênh lệch pixel giữa các khung liền kề** để xác định nhịp "rung nét".
> Script tái lập: `scripts/extract-ref.mjs`, `scripts/seq-ref.mjs`, `scripts/boil-measure.mjs`, `scripts/diff-img.mjs` (trong thư mục skill này).

---

## 0. Năm phát hiện quan trọng nhất (lý do bản trước còn "cách xa vạn dặm")

| # | Phát hiện (có bằng chứng) | Bản cũ của mình làm sai |
|---|---|---|
| 1 | **Hoạt hình "on twos"**: đo pixel diff trên `1.mp4 @0:04` cho chuỗi `thay đổi, giữ, giữ, thay đổi, giữ, thay đổi, giữ…` → hình ảnh chỉ cập nhật **~12–15 lần/giây** dù video 30fps. Toàn bộ khung (cả camera) đều bước theo nhịp này. | Mọi thứ trôi mượt 30fps → trông như phần mềm 3D, không giống vẽ tay. |
| 2 | **Nét vẽ rung (line boil)**: phóng to góc hộp ở `3.mp4 @0:00.5` qua 8 bước — vị trí nét dịch 1–3px, đầu nét "vượt" (overshoot) đổi hình dạng theo từng bước. Viền đầu nhân vật ở `1.mp4 @0:04` đổi độ dày/độ cong mỗi 2–3 khung. | Nét đứng im tuyệt đối. |
| 3 | **Nét bút lông có thuôn đầu**: lông mày hình lá (dày giữa, nhọn 2 đầu), mí trên đậm hơn mí dưới, miệng là nét cong thuôn. Viền đầu dày không đều (đáy/hông dày hơn đỉnh). | Nét canvas đều độ dày như bút bi. |
| 4 | **Đổ bóng đầu = 2 tông cắt cứng, bóng mang màu môi trường**: phần sáng nhận màu đèn (đèn ấm → đầu màu kem đào `#E8D5BF`; đèn trắng → `#ECEBE8`), phần tối mang màu không khí (đêm → xanh xám `#6C88AA`, phòng ấm → xám `#76787C`). Ranh giới sáng/tối gần như cắt cứng, thường là **bóng đổ thật** của khung cửa/vật thể quét ngang mặt. | Toon 4 dải màu cố định, không ăn màu môi trường. |
| 5 | **Biểu cảm đổi NHANH, không chậm rãi**: `1.mp4 @0:30` mắt từ lim dim → mở to chỉ trong **6 khung (0,2s)** với 2–3 hình trung gian. "Mượt" = có hình trung gian + giữ lâu sau khi đổi, KHÔNG phải nội suy chậm cả giây. | Nội suy dài liên tục → trông như morph phần mềm. |

---

## 1. Nhân vật người que

### Tỉ lệ (đo trên `2.mp4 @0:17`, `2.mp4 @2:14`)
- Đầu cao ≈ **45%** tổng chiều cao. Đường kính đầu ≈ 1,05 × chiều dài thân (cổ→hông).
- Đầu gần tròn (tỉ lệ ngang/dọc 1,00–1,04), cảm giác "vẽ tay" đến từ **viền dày mỏng + rung nét**, không phải méo hình.
- Tay/chân: nét đen mảnh (~2,5px ở cảnh trung, ~6–10px ở cảnh cận POV), có khuỷu/gối; **bàn tay là dấu ✕ nhỏ**; bàn chân là gạch ngang ngắn.
- Ngồi: gối gập hình chữ "Λ", hai tay đặt trên đùi hoặc ôm điện thoại trước ngực.

### Biến thể nhân vật (để phân biệt người)
- Đầu trọc trơn · 5–7 **chấm râu/tóc lởm chởm** (nét gạch đứng ngắn) trên đỉnh · 2–3 **sợi tóc cong** trên đỉnh · **kính tròn** · nhân vật phụ màu da khác nhẹ.

### Khuôn mặt (soi ở 1280×720)
- **Mắt "kính"**: hình bát lớn (mỗi mắt rộng ~30–35% đầu). Mí trên là nét **đậm, gần thẳng** (nghiêng theo cảm xúc); mí dưới là đường cong mảnh hơn. Đồng tử = **chấm đen nhỏ** (2–4% đầu).
- **Đồng tử bóng nước** (cảm động/khóc/vui chan chứa): đồng tử thành **viên thuốc trắng đứng nhỏ có viền đen** (`3.mp4 @1:03`, `@2:27`).
- **Lông mày**: nét lá thuôn 2 đầu, dài ~25% đầu.
- **Mũi**: 1 chấm xám rất nhạt hoặc không có.
- **Miệng**: cười nhẹ = cung thuôn; cười lớn = hình chữ D **đỏ sẫm `#7A2A24`** + lưỡi **hồng `#E07C70`**, viền mảnh; sốc = hình bầu dục đỏ sẫm; lo âu = **nét sóng `~~~`**; nghiến răng = **hộp trắng chia ô** (răng).
- **Mắt cười híp** = 2 dấu `> <` hoặc 2 cung ^ ^. Kèm **giọt lệ trắng viền đen** ở khóe khi cười chảy nước mắt.
- **Ký hiệu cảm xúc**: dấu gân đỏ "#" trên trán (tức), **"///" hồng ở má** (ngại/vui), giọt mồ hôi trắng-xanh viền đen 1–2 giọt (lo), dấu đỏ nhỏ trên trán.

### Chuyển động
- Ít động tác lớn; diễn bằng **mặt + nghiêng đầu + chớp mắt + liếc mắt**.
- Chớp mắt: 2–3 khung (mắt → nét cong → mắt).
- Đổi cảm xúc: 4–8 khung với 2–3 hình trung gian, đầu "nảy" nhẹ (squash) khi đổi.
- Luôn có chuyển động nền: đầu lắc lư nhẹ, thở.
- Đạo cụ xuất hiện "pop" (bong bóng tin nhắn thoại rơi chất đống dưới chân — `1.mp4 @0:53`).

---

## 2. Nét vẽ & chất liệu bối cảnh
- Bối cảnh 3D low-poly, **toàn bộ cạnh được đi nét nâu-đen**, nét có **overshoot**, nhiều nét chồng, dày mỏng không đều, **rung theo nhịp twos**.
- Bề mặt tô kiểu màu nước/gouache: chuyển màu mềm, vệt loang (tường thạch cao, gỗ).
- **Hạt giấy (paper grain)** phủ toàn khung, hạt đổi theo nhịp; nền 2D (thẻ chữ) là **giấy màu nước loang** (xanh rêu, xanh lam, cam đất, đỏ son).
- Bloom mạnh quanh nguồn sáng (cửa sổ, đèn), DOF làm mờ tiền cảnh/hậu cảnh, vignette nhẹ.

## 3. Màu sắc (bảng màu trích từ khung hình)
| Cảnh | Chủ đạo | Ghi chú |
|---|---|---|
| Hẻm chiều | cam đào `#E9B98A`, kem `#F2E2C6`, nâu `#8A5A3C` | ngược sáng, sương sáng cuối hẻm |
| Phòng đêm | xanh than `#1E2A3E`, xanh khói `#3E5370`, đèn vàng `#F2C27A` | cửa sổ thành phố có ô sáng vàng |
| Văn phòng/ga tàu | xám lạnh `#5E6670`, trắng huỳnh quang | DOF tiền cảnh |
| Thẻ chữ 2D | xanh rêu `#7E9690`, xanh lam `#6E8CA8`, cam đất `#B8743E`, đỏ son `#C2412E` | giấy loang, chữ thư pháp/serif đen |
- Độ bão hòa thấp (~0,8), highlight ấm, bóng tối ngả xanh/tím.

## 4. Ngôn ngữ máy quay & dựng phim
- **Không gò bó bối cảnh**: hẻm phố, phòng ngủ, văn phòng, ga tàu, rạp phim, nhà kho cái cân, phòng giặt, cầu thang, sân thượng, bờ sông, bếp, nhà tắm… mỗi câu thoại có thể đổi cảnh.
- Góc máy đa dạng: toàn cảnh xa (nhân vật bé xíu giữa hẻm), trung cảnh, **cận cực sát mặt** (mặt tràn khung, cắt mất cằm), **từ trên xuống** (đầu nhìn từ đỉnh), **POV tay cầm điện thoại** (2 tay nét bút lông từ dưới khung đi lên), **bóng đen khổng lồ trên tường** (bóng nhân vật hắt lên tường nhòe).
- Máy quay **không bao giờ đứng im**: luôn trôi/đẩy chậm; có cú **đẩy nhanh + mờ** để nhấn mạnh.
- Hiệu ứng nhấn: **vòng tròn âm thanh trắng lan tỏa**, **đường tốc độ tỏa tâm (manga)**, **chớp sáng trắng** chuyển cảnh, **hạt tròn đỏ cam** (bực bội), mưa, khói, bụi lấp lánh trong luồng sáng.
- Chèn **khung Polaroid** trên nền giấy kèm chữ, **thẻ chữ lớn thư pháp** trên giấy màu, **chữ dọc** bên phải, **letterbox đen** với tiêu đề.
- Nhịp: mỗi cảnh 2–5 giây, cắt theo nhịp câu nói.

---

## 5. Khám phá bổ sung từ `public/video/4.mp4` (*为什么真正的进步，往往伴随痛苦？* — 3:37)

Nghiên cứu 55 khung tổng quan + chuỗi khung đi bộ cận chân (`@1s`, `@9s`, `@85s`, `@196s–201s`) giải mã thêm 5 bí quyết giúp hình ảnh đẹp, mượt và tươi sáng vượt bậc:

### 5.1 Giải phẫu thân mảnh, cổ rõ & bàn chân chữ L chuẩn (KHẮC PHỤC LỖI "CHÂN NGỐ")
- **Độ mảnh nét tay/chân**: nét mực thanh mảnh gần bằng một nửa bản cũ (`r ≈ 0.010–0.0125`), bàn tay `✕` nhỏ gọn (`size = 0.072`, `r = 0.0085`).
- **Có khoảng cổ rõ ràng**: khớp vai (`shoulder.y ≈ 0.89`) nằm dưới đáy đầu (`~0.985`), để lộ một đoạn cổ mảnh khoảng `0.09m` giúp dáng người thanh thoát, không bị "mọc tay từ cằm".
- **Bàn chân chữ L hướng ra ngoài-về trước (`┘ └` / `└ └`) — TUYỆT ĐỐI KHÔNG vẽ thanh ngang `┴` đối xứng**:
  - Mỗi bàn chân bắt đầu **tại mắt cá chân (`ankle`)** và vươn ra ngoài-trước theo vector `[-0.115, footDrop, +0.095]` (chân trái) và `[+0.115, footDrop, +0.095]` (chân phải).
  - Chính diện / sau lưng → đọc chuẩn kiểu `┘ └` cực duyên; nhìn ngang (side profile) → cả hai bàn chân đều chỉ thẳng **về phía trước** theo hướng đi (`└ └`), không bao giờ bị chĩa ngược ra gót!
- **Bóng tiếp đất mềm (`contactShadow`)**: luôn có một hình tròn tối mờ (`opacity ≈ 0.24`, `LAYER_FX`) đặt sát mặt sàn `y = 0.008` ngay dưới chân nhân vật để bám đất chắc chắn.

### 5.2 Động học dáng đi tự nhiên (`walkPose` đo từ `4.mp4 @85s & @196s`)
- **Chân lăng (swing leg)**: đầu gối nhấc cao và **bẻ nhẹ ra ngoài + về trước**, mắt cá chân nhấc khỏi sàn (`ankleY` lên tới `0.13m`), **mũi bàn chân rủ chúc xuống (`footY ≈ -0.055`)** theo quán tính tự nhiên.
- **Chân trụ (stance leg)**: giữ gần thẳng, bàn chân **áp phẳng** trên mặt sàn `y = 0.015`.
- **Tay khép gọn sát hông**: khuỷu tay chỉ cong nhẹ (`x ≈ ±0.115`), cổ tay `✕` đung đưa ngược pha nhẹ nhàng quanh đùi (KHÔNG dang rộng kiểu cánh gà), thân nhún nhịp đôi nhẹ (`bounce ≈ 0.026m`) + đầu lắc nhẹ ngược pha.
- **Tư thế ngồi xổm chữ M (`POSES.squatDown`, `4.mp4 @197.5s`)**: hai gối mở rộng chữ M, khuỷu tay chìa sang hai bên, hai bàn tay `✕` khép lại đặt giữa hai gối.

### 5.3 Ánh sáng tươi sáng, trong trẻo & góc máy rộng thoáng hơn
- **Không để cảnh đêm bị tối bệt (muddy dark)**: cửa sổ ban đêm dùng bầu trời **xanh coban sáng trong (`#5A7EBD`)** + cao ốc xanh xám `#354662` + ô đèn vàng sáng `#FFE286`; tường trong phòng nhận ánh đèn hắt màu kem đào ấm `#C8AC92` (`ambient: 0.24–0.28`, `exposure: 1.12–1.15`, `saturation: 0.90–0.94`, `vignette: 0.26–0.34`).
- **Tông bóng 2 mảng sáng hơn trên mặt nhân vật**: nâng mức sáng vùng tối của `getTwoToneGradient` lên `[156, 164, 178]` để nửa mặt khuất sáng mang màu xanh lam nhạt / xám pastel thanh thoát đúng như `4.mp4 @1s & @197s`.
- **Góc máy lùi xa vừa phải để không gian thở**: toàn thân đặt camera cách `4.2–5.2m` (`fov: 42–46`) thấy trọn từ đầu tới bàn chân + bóng tiếp đất + bối cảnh rộng phía sau.

### 5.4 Ngôn ngữ dàn dựng đắt giá học từ `4.mp4`
- **Đám đông xám vô diện đối lập nhân vật chính trắng sáng (`4.mp4 @85s`)**: hàng chục NPC `isBlank` đầu xám lì (`#9BA0A8`) đi thành dòng dọc vạch vàng dẫn đường tàu điện ngầm, duy nhất nhân vật chính màu trắng kem (`#FAF8F4`) có gương mặt đi ngược chiều!
- **Thẻ luận điểm chia đôi màn hình (`SplitEditorialCard`, `4.mp4 @53s, @165s, @193s`)**: bảng đen bán trong (`rgba(11,12,16,0.90)`) trượt phủ 41–43% cạnh phải/trái ngay trên cảnh 3D đang chạy, có thanh nhấn cam đất + chữ serif lớn + dòng giải thích ngắn.
- **Nhân hóa cảm xúc thành "đám mây đen mắt chấm trắng" (`4.mp4 @161s–173s`)** và **cầu thang vươn thẳng lên trời hoàng hôn (`4.mp4 @117s, @217s`)**.

---

## 6. Phục hồi chất "đượm đượm buồn" nguyên bản từ đo đạc cả 4 video `1.mp4`–`4.mp4` (Engine v2.4)

Khi đẩy sáng quá tay ở bản thử nghiệm `LING_BRIGHT` (`ep20`), phim trở nên rực và bằng phẳng như hoạt hình tươi sáng, **đánh mất bầu không khí trầm lắng, hoài niệm, hơi đượm buồn ("đượm đượm buồn")** vốn là linh hồn của *灵魂手术刀Ling*. Đo đạc pixel định lượng trên toàn bộ 4 video gốc (`24 khung mẫu` trải đều `1.mp4`, `2.mp4`, `3.mp4`, `4.mp4`) vạch rõ đúng nguyên nhân và thông số vàng:

### 6.1 Bảng đo đạc pixel định lượng (`1.mp4`–`4.mp4` vs `ep20` quá sáng vs `ep21` v2.4)

| Nguồn | `meanL` (Độ sáng TB) | `p10` (Vùng tối) | `p50` (Trung bình) | `p90` (Vùng sáng) | `edge/center` (Vignette) | `R - B` (Độ ấm) | Nhận xét |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`1.mp4` gốc** | `0.372` | `0.129` | `0.353` | `0.624` | `0.604` | `+0.163` | Vàng hổ phách u hoài, biên tối sâu |
| **`2.mp4` gốc** | `0.326` | `0.115` | `0.298` | `0.601` | `0.652` | `+0.031` | Xám xanh mưa đêm cô đơn |
| **`3.mp4` gốc** | `0.421` | `0.285` | `0.397` | `0.631` | `0.759` | `+0.101` | Nâu cát ấm cổ điển, bão hòa thấp |
| **`4.mp4` gốc** | `0.361` | `0.159` | `0.324` | `0.600` | `0.524` | `+0.083` | Sáng trong nhưng vẫn trầm sâu (`p90=0.60`) |
| **TRUNG BÌNH 1–4** | **`0.370`** | **`0.172`** | **`0.343`** | **`0.614`** | **`0.635`** | **`+0.095`** | **CHUẨN VÀNG "ĐƯỢM ĐƯỢM BUỒN"** |
| `ep20` (`LING_BRIGHT`) | `0.486` (+31%!) | `0.240` | `0.469` | `0.776` | `0.753` | `+0.039` | Quá sáng, vignette quá nhẹ, mất hồn buồn |
| **`ep21` (`LING_CINEMA` v2.4)** | **`0.35–0.43` (ngày) / `0.12–0.21` (đêm)** | **`0.110`** | **`0.22–0.41`** | **`0.50–0.74`** | **`0.611`** | **Cân bằng theo cảnh** | **Khớp chính xác biên tối & chất điện ảnh gốc** |

### 6.2 Luật Sống Còn #1 về Nét Viền Mực Đen Trong Không Gian Linear (`Stage.tsx` v2.4)
- **TUYỆT ĐỐI KHÔNG đặt `inkc` lớn hơn `0.01` trong `inkFrag`!** Vì `inkFrag` chạy trong không gian **LINEAR HDR** (`HalfFloatType`) *trước* khi `finalFrag` áp dụng ACES + Gamma `pow(col, 1/2.2)`:
  - Nếu viết `vec3(0.085, 0.062, 0.055)` trong linear → sau gamma 2.2 sẽ bật sáng lên thành **`#5E4F49` (nâu đất sáng!)**, biến toàn bộ viền cây cối, bàn tủ, khung cửa trong cảnh tối thành viền màu nâu rất rẻ tiền (thậm chí sáng hơn cả tường đêm!).
  - **Giá trị CHUẨN DUY NHẤT**: `vec3 inkc = vec3(0.002, 0.002, 0.003);` → sau ACES + gamma cho ra **mực đen sâu sắc nét `#0A0A0D`** hệt như nét bút chì/bút mực trên cả 4 video gốc (`1.mp4`–`4.mp4`)!
  - Đồng thời bảo vệ nét mực đen khỏi bị lớp màu shadow (`cool * 0.085`) làm bạc bằng `float notInk = smoothstep(0.03, 0.13, l);` và giữ độ mảnh nét tinh tế `inkW = 2.35` (`smoothstep(0.16, 0.34, length(n2 - nc))`).

### 6.3 Sáu trụ cột phục hồi bầu không khí "đượm đượm buồn" (`engine/ling/moods.ts`)
1. **Hạ đèn môi trường & kéo sâu biên tối (`LING_CINEMA`)**: `ambient: 0.11–0.15`, `exposure: 0.88–1.00`, `shadowDepth: 0.14`, `vignette: 0.48–0.62`, `saturation: 0.78–0.84`, `paper: 1.32`, `grain: 0.048`.
2. **Hào quang mịn 3 vòng (`bloom: 0.36–0.58`) CHỈ kích hoạt trên nguồn sáng thật**: ngưỡng `smoothstep(0.92, 2.0, bl)` với 18 mẫu 3 vòng (`4.5 / 10.5 / 19.0 px`) giúp bóng đèn đường, ô cửa sổ vàng và cuối hẻm hoàng hôn tỏa quầng sáng mơ màng như máy quay phim 35mm, **tuyệt đối không tạo bóng ma quanh gối hay đầu nhân vật**.
3. **Bóng nửa mặt màu xanh xám lam (`[128, 140, 162]`)**: `OrganicStickman3D.tsx` giữ ranh giới 2-tone rõ nét giữa nửa mặt kem ấm và nửa mặt bóng xanh lam tĩnh lặng (chuẩn `1.mp4 @54s`, `2.mp4 @17s`, `4.mp4 @4s & @198s`).
4. **Bảng màu sơn bột trầm (`GOUACHE`)**: thay mọi màu vật thể tươi rực (đỏ tươi, xanh lá tươi, xanh dương sáng) bằng tông sơn bột đã pha xám/đất (`terracotta #8B4E44`, `dustyBlue #485E78`, `sageMuted #4E6658`, `woodDark #4E3C2F`, `creamMuted #D2C8B8`).
5. **Xóa phông quang học thật (`aperture: 0.32–0.48`)** để tiền cảnh/hậu cảnh tan mờ mềm mại tạo chiều sâu nội tâm thay vì nét phẳng toàn khung.
6. **Không bao giờ đặt `pointLight` mạnh sát mặt nhân vật**: màn hình điện thoại ban đêm chỉ dùng `phoneGlow ≤ 0.35`, `emissiveIntensity ≤ 0.90` để giữ nguyên nét vẽ mắt mũi và nửa bóng xanh trên má.

### 6.4 8 Bố cục & Góc quay "đượm buồn" kinh điển từ `1.mp4`–`4.mp4`
1. **Một ô cửa sáng duy nhất giữa tòa chung cư tối đen (`4.mp4 @11s`)**: mặt tiền chiếm 100% khung hình, duy nhất 1 phòng lùi sâu sáng vàng ấm với nhân vật bé xíu ngồi lặng bên bàn.
2. **Toàn cảnh cực xa dưới một ngọn đèn đường đêm (`2.mp4 @118s`)**: camera xa `5.2–5.8m`, nhân vật chỉ chiếm `< 12%` khung hình dưới nón sáng vàng giữa màn đêm rộng lớn.
3. **Góc máy qua vai (OTS) với bóng đầu tiền cảnh xóa phông cực lớn (`1.mp4 @28s`, `2.mp4 @212s`)**: đặt 1 nhân vật `isBack` sát ống kính ở 1/3 trái với `aperture: 0.48` làm khung mờ ôm lấy nhân vật chính sắc nét ở 1/3 phải.
4. **Đặt nhân vật lệch 1/3 dưới + khoảng trống nặng phía trên (`1.mp4 @54s`)**: nhường 65% diện tích cho hành lang sâu, trần nhà, hoặc bầu trời hoàng hôn.
5. **Hẻm / hành lang 1 điểm tụ hút sâu ngược sáng (`1.mp4 @54s`, `4.mp4 @198s`)**: nhân vật nhỏ dần hoặc bước chậm về phía camera từ cuối hẻm mờ sáng bloom.
6. **Vệt bóng đổ chéo cắt ngang phòng (`1.mp4 @14s`, `3.mp4 @40s`)**: ánh nắng cửa sổ xiên góc tạo mảng sáng/tối tương phản trực tiếp trên sàn và tường.
7. **Góc cao nhìn xuống cô lập giữa đám đông xám (`4.mp4 @85s`)**: camera cao `2.4–2.8m` chúc nhẹ xuống khiến nhân vật trắng duy nhất lọt thỏm giữa hàng chục NPC xám vô diện.
8. **Ánh màn hình xanh trong phòng tối (`1.mp4 @88s`, `4.mp4 @9s`)**: ánh sáng chính đến từ màn hình/cửa sổ xanh coban dịu, toàn bộ đồ đạc chìm trong bóng mượt có viền mực đen mảnh sắc nét.

---

## 7. Giải phẫu kiệt tác `public/video/5.mp4` (*规范性男性述情障碍* — 4:03.52, 83 khung toàn phim + 3 dải chuyển động tốc độ cao — Engine v2.5)

Đo đạc định lượng toàn phim `5.mp4` (`83` khung @3s): **`meanL = 0.346`, `p10 = 0.148`, `p50 = 0.307`, `p90 = 0.640`, `sat = 0.303`, `R - B = +0.087`** — trầm lắng, sâu sắc và điện ảnh hơn cả trung bình 1–4 (`0.370`). 5 đỉnh cao tay nghề tạo nên đẳng cấp "đáng đồng tiền bát gạo":

### 7.1 Đôi mắt "sống thật" — Chớp tự nhiên, đảo mắt & vi biểu cảm không lặp lại (`faceRig.ts` v2.5)
- **KHÔNG BAO GIỜ để nhân vật trừng mắt chết cứng!** Trong `5.mp4`, mắt nhân vật luôn chuyển động hữu cơ theo nhịp tâm lý:
  - **Chớp mắt tự nhiên (`applyNaturalEyeLife`)**: chu kỳ ngẫu nhiên theo `seed` mỗi `2.7–4.3s` (không bao giờ 2 nhân vật chớp cùng lúc!), mỗi lần chớp dứt khoát `~0.16s` (2–3 nét vẽ on twos), thi thoảng có **chớp đúp (double-blink)** lúc bối rối.
  - **Đảo tròng mắt theo bậc (`saccade`)**: mắt nhìn cố định `~1.5s` rồi khẽ liếc sang góc khác (không trôi mượt kiểu robot).
  - **Mắt bất đối xứng & mí khép dần theo khung hình (`5.mp4 @02:16–02:19`)**: hai mắt có thể to nhỏ chênh nhẹ (`eyeScaleL / eyeScaleR`), giọt mồ hôi thứ 2 trượt dần xuống má, mí trên hạ dần từ mở tròn → nặng nề.
  - **Sọc trầm cảm dọc trán (`gloom: 0..1`, `|||||||`)**: 9 nét bút dọc mảnh + lớp bóng xám lam trên trán (`5.mp4 @00:24, @01:57, @03:30`) tạo ngay cảm giác áp lực đè nặng.
  - **Phụ kiện định danh tối giản**: mũ lưỡi trai (`hat="cap"`), mũ phớt viền đỏ (`hat="fedora"`), tóc đuôi ngựa (`ponytail`), nơ bướm (`bowtie`), và ẩn dụ **lỗ hổng phát sáng trước ngực (`chestGap` / `"缺口"`)**.

### 7.2 Cây cối hội họa lớp màu nước (`PainterlyTree` — `5.mp4 @00:33, @02:36, @03:57`)
- **XÓA BỎ tư duy cây cầu tròn 3D cứng như nhựa!** Cây trong `5.mp4` là một tác phẩm hội họa:
  - Tán lá là **nhiều mảng màu nước/sơn bột gợn sóng xếp chồng mờ ảo** (vầng loang sáng mờ trên ngọn bắt ánh đèn đường/nắng chiều + tầng bóng xanh ô-liu trầm phía dưới).
  - **Nét mực viền mảnh, đứt đoạn, hơi chồng chéo tự do** (kiểu Grease Pencil vẽ tay) thay vì đường viền 3D tròn vo máy móc — mờ ở viền sáng, sắc ở cạnh bóng!
  - Thân cây mảnh & chạc chữ `Y` hiện thấp thoáng hữu cơ xuyên qua tầng tán dưới, đung đưa nhẹ theo gió.

### 7.3 Chi tiết kiến trúc như tranh minh họa vẽ tay (`UrbanApartmentFacade` — `5.mp4 @00:33, @01:54, @03:39`)
- Chỉ một khung cảnh phố/chung cư nhưng mọi tấc vuông đều có đời sống thật:
  - **Từng song sắt chuồng cọp cửa sổ**, chậu cây bé xíu trên bậu cửa, **từng cục nóng điều hòa có quạt tròn & ống thoát nước**.
  - **Quần áo phơi màu sơn bột trầm** (xanh bụi, đỏ gạch, vàng đất) vắt trên lan can từng tầng.
  - **Cửa cuốn sọc ngang tầng trệt** xen kẽ quầy tạp hóa nhỏ hắt ánh đèn vàng ấm.
  - **Dây điện võng chằng chịt trên bầu trời hẻm (`OverheadWires`)** + **lưới rào B40 sân bóng rổ tiền cảnh (`ChainLinkFence`)** tạo chiều sâu lớp lang cực nghệ.
  - **Kỹ thuật nét vẽ "vượt góc" (architectural overshoot)**: mọi đường thẳng ở cầu thang, khung cửa, ghế đá đều kéo dài quá góc `3–8 px`, nhìn như bản vẽ tay của họa sĩ kiến trúc thực thụ.

### 7.4 Ngôn ngữ quay phim sáng tạo & chuyển cảnh liền mạch (`5.mp4 @01:54, @02:36, @03:21, @03:56–04:06`)
- Không lặp đi lặp lại công thức pan/zoom đơn điệu:
  - **Góc cực thấp ống kính rộng (`fov: 62–68`)**: đặt máy sát đất ngước lên qua 3 cái đầu xám khổng lồ (có viền sáng nắng ấm ở mép!) đè bẹp nhân vật chính nhỏ bé ở giữa (`01:54–01:57`).
  - **Cần cẩu bay lên liên tục + chia bảng chữ cuối phim (`03:56–04:06`)**: máy quay từ cận cảnh 2 người bạn trò chuyện → bay vút lên cao bao quát cả sân bóng + hàng cây + dãy nhà → bảng chữ đen bên trái trượt nhẹ vào song song với khung cảnh đang chuyển động!
  - **Thu nhỏ cảnh 3D thành khung PiP bên trái (`PiPEditorialFrame`, `01:15, @02:33`)** để chuyển sang phân tích mà không cắt cứng.
  - **Zoom thẳng vào vật thể / gương / chớp sáng trắng (`ZoomCutTransition`, `03:21`)** để chuyển chương tự nhiên.

### 7.5 Tự do hoàn toàn trong trình bày chữ — 8 kiểu Typography khác nhau trong MỘT video (`fx2d.tsx` v2.5)
TUYỆT ĐỐI KHÔNG đóng khung cả phim vào 1 kiểu thẻ chữ duy nhất! `5.mp4` phối linh hoạt **8 bố cục chữ nghệ thuật**:
1. **Bảng tối bán trong bên phải + vạch dọc mảnh** (`SplitEditorialCard`, `00:24`).
2. **Nền màu nước hồng đất/ấm + chữ lớn bên trái + hình bóng 2D sân bóng tối giản bên phải** (`MinimalSilhouetteCard variant="left-bold"`, `00:39`).
3. **Khung cảnh 3D thu nhỏ PiP bên trái + cột chữ biên tập bên phải** (`PiPEditorialFrame`, `01:15`).
4. **Dải Letterbox điện ảnh trên/dưới với câu thơ nhỏ in ngay trong vạch đen** (`Letterbox`, `01:45, @03:33`).
5. **Chữ dọc hoành tráng bên phải + nền sương xanh lam loang + hình bóng nhân vật trước khung cửa trống + dòng chữ thì thầm dưới đường chân trời** (`MinimalSilhouetteCard variant="vertical-right"`, `02:09`).
6. **Cảnh 3D thu nhỏ bên trái + 2 cột chữ dọc song song (sáng/mờ) bên phải** (`PiPEditorialFrame vertical`, `02:33`).
7. **Nền đỏ thẫm sơn bột + 2 con dấu hình học (Tròn & Vuông) + bóng nhân vật đội mũ phớt** (`MinimalSilhouetteCard variant="crimson-stamps"`, `03:09`).
8. **Chữ mờ bóng ma nổi trực tiếp trong không gian 3D (`GhostWatermarkTitle`, `03:45`)** + **Bảng chia trái kết thúc đè trên cú crane bay lên (`04:03`)**.
