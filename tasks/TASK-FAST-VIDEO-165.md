# FAST-VIDEO-165 — Con cáo và chùm nho

P1 · Animated Shorts · Codex · Done · Feature

Thay bản 51 giây bằng câu chuyện hoàn chỉnh dựa trên cấu trúc ep49–52.
Chỉ cập nhật sour-grapes. Giữ nguyên các tập tham khảo và cấu hình voice. Không cài thêm công cụ.

## Tiêu chí và kế hoạch

- Đối chiếu 4 tập mẫu và [cách dựng mẫu 6](../docs/domains/animated-shorts-reference-6-direction.md).
- Viết lại 4 hồi, mỗi hồi 6 cảnh. Dựng cáo, xưởng gốm, gia đình và tiệm khóa. Dài trên 3 phút.
- Dùng các thiết lập góc máy, ánh sáng, cử chỉ và nhịp phụ đề riêng. Tập tự chạy từ entry riêng ở 15 fps.
- Kiểm timeline, khớp lời với máy quay, chuẩn auteur, TypeScript và 2 bảng ảnh. Xuất H.264, giải mã kiểm tra và xác nhận thư viện đọc được tập.

## Dấu mốc hình ảnh

| Giây | Điểm nhìn | Chuyển động và ý nghĩa |
| --- | --- | --- |
| 0 | Men xanh dưới kính | Đưa mắt từ kệ vào lòng bát. Trở lại cùng màu ấy qua lỗ chìa khóa. |
| 17 | Mảnh lịch xé | Lần lượt thử màu. Trên nền bàn ấy, tờ đơn mang dấu từ chối che lên bảng màu. |
| 43 | Kệ gốm mất màu | Đèn lịm dần khi bố lần đầu chê men đục. |
| 60 | Khoảng cách giữa mõm cáo và chùm nho | Cú nhảy sau cao hơn. Cả hai lần đều hụt. |
| 75 | Nho rơi thành bát | Nối chuyện ngụ ngôn với ký ức của người cha. |
| 122 | Tờ giấy | Máy theo nét vẽ, rồi chuyển lên gương mặt bố khi con úp giấy. |
| 132 | Thuyền giấy | Dấu từ chối trên đơn cũ đi theo bố đến tận câu nói với con gái. |
| 160 | Cửa tiệm | Góc nhìn cũ, chìa khóa thay gốm. Máy tiến qua vòng đồng vào ký ức. |
| 187 | Bàn xoay | Bát méo, con an ủi, người cha xin thêm đất. |

## Kiểm chứng

Từ thư mục animated-shorts, dùng node --test scripts/test-sour-grapes.mjs và node scripts/verify-auteur-standard.mjs sour-grapes.
Hai composition SourGrapes và SourGrapesStills đặt tại src/sour-grapes/index.tsx.
Bản im lặng dùng timeline.ts. Cần căn lại phụ đề nếu tạo giọng thật.

- 5/5 tests tập, 16/16 tests repository và runner, guard:version và kiểm auteur đều qua. 600, 668, 614, 622 dòng thực chất.
- TypeScript strict riêng qua. Toàn dự án animated-shorts còn 3 lỗi khai báo kiểu ở src/unsaid/index.tsx.
- Hai bảng ảnh, 24 cảnh, 586 từ. Kiểm 16 khung trên MP4 sau sửa tay lật giấy. FFmpeg giải mã đủ 3225 khung không lỗi, H.264 1280×720, 15 fps, 215 giây, không audio. Thư viện đọc đúng 1 video và 2 bảng ảnh.
