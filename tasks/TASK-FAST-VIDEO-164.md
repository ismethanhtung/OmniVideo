# FAST-VIDEO-164 — Hai phim thử May rủi đạo đức và Con cáo và chùm nho
Owner Codex | Target Phase P1 | Status Done
Context: hai đề tài được chọn để thử Animated Shorts theo hướng mẫu 6 và nền ep42–48.
Scope: hai đoạn trình diễn 3D có lời dẫn dạng phụ đề, bối cảnh thiết kế riêng, không cần voice; không tải hoặc cài gì.
Acceptance Criteria: hai MP4 phát được, mỗi bản có diễn biến riêng, ngôn ngữ hình ảnh theo mẫu, từ hai ảnh kiểm khung trở xuống, code độc lập.
Plan: đối chiếu thiết kế từng phim, dựng độc lập, kiểm tra theo cảnh và xuất MP4, xác nhận thư viện có thể đọc nếu hỗ trợ.
Test Plan: test timeline, kiểm TypeScript các entry, kiểm bằng FFmpeg và đọc các khung từ MP4 cuối.
Rollback: gỡ các thư mục hai bản thử và artifact tương ứng. Rủi ro: nhịp phụ đề chưa thể xác nhận theo voice.

Evidence:
- May rủi đạo đức: 7 cảnh, 49.60s, 744 frames, 1280×720/15fps H.264, 34 MiB.
- Màu men cũ: 8 cảnh, 51.00s, 765 frames, 1280×720/15fps H.264, 24 MiB.
- TypeScript strict cho hai entry; 7 tests timeline/metadata; 16 tests repository/runner. Kiểm toàn bộ bằng FFmpeg -xerror, không có audio, hai tập và hai sheet mỗi tập được repository nhận diện.
- Kiểm 12 khung trên mỗi MP4 cuối: matched split, chuyển sang aftermath, quay lại vạch trắng; men mất màu, cửa kính trở lại, tay ở bàn xoay và bố cục hai người. Bản thử dùng phụ đề theo thời gian dựng, chưa đánh giá theo nhịp lời đọc. Mỗi phim là composition độc lập. Không tải thêm gì.
