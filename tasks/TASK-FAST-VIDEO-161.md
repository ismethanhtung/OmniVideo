# FAST-VIDEO-161 — Đối chiếu phim mẫu và tinh chỉnh Animated Shorts
Owner Codex | Target Phase P1 | Status Done
Context: đối chiếu sáu video public/video với ep50–51.
Scope: cải thiện nhịp cắt mở đầu ep51 và phụ đề theo cụm lời đọc ở ep51–52.
Acceptance Criteria: ảnh đối chiếu tham chiếu có mốc, thay đổi trong composition đang dùng, test cue 15/30 fps, xuất đoạn ep51 có voice nếu render được.
Plan: lấy mẫu hình, đo nhịp cắt, chỉnh máy và cue, chạy test và xem render.
Rollback: hoàn tác riêng hai Episode và bộ cue dùng chung.

## Đối chiếu video
- Lấy tám khung phân bố theo thời lượng ở từng tệp trong public/video, xem với ep50 và ep51. Tệp 33497943985-1-192 dùng 2D màu sáng, tách khỏi hướng tham chiếu 3D.
- 1.mp4 khoảng 18s chuyển từ nội thất sang mặt nhìn thẳng; khoảng 63s đặt hai nhân vật hai bên bàn và luồng sáng dẫn mắt. 2.mp4 khoảng 21s dùng màn hình điện thoại như một cú chèn trực quan. 5.mp4 khoảng 18% thời lượng đặt khuôn mặt lớn lệch bên cạnh chữ và giữ nền tối lạnh.
- Quét ngưỡng scene change 0.24 trong 30s đầu cho thấy có mẫu cắt dày và có mẫu giữ cảnh lâu. Cải thiện dựa trên nhịp đổi ý, không ép cả tập vào một tần suất cắt.
- ep51 bản cũ 5.8s vẫn thấy cả quầy; 15.2s mặt nhỏ cạnh cửa sổ và phụ đề dài. Bản mới thêm hai góc cận và đưa thời điểm bắt đầu đường bay viên sỏi về lời kể. Màu sắc, texture và diễn xuất tay vẫn còn khoảng cách với mẫu.

## Evidence
- `node --test animated-shorts/scripts/test-narration-cues.mjs`: 3 pass, toàn bộ cue ep51–52 tại 15/30fps.
- Render Short51Master15 frame 0–254. FFmpeg decode pass: 17.00s, 1280×720, 15fps, âm thanh 48kHz dùng voice.wav hiện có. Xem ảnh A/B tại 1.4, 5.8, 10 và 15.2s.
- Test cũ ep51/52 dừng vì fixture đang dài 205.937/206.706 giây, trong khi assert cứng 180 giây. Xác nhận hai giá trị đã có trên HEAD.
