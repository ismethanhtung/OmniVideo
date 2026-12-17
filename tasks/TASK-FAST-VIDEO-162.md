# FAST-VIDEO-162 — Chỗ trống bên cạnh
Owner Codex | Target Phase P1 | Status Review
Scope: đoạn thử 16:9 3D tâm lý, cùng engine với các mẫu public/video/1–5.mp4, bối cảnh và kịch bản riêng.
Acceptance Criteria: xuất đoạn độc lập, thử voice ZeroTTS 1.zip offline, đọc được phụ đề, kiểm tra khung cận và khoảng trống ghế.
Plan: viết theo nhịp cảnh, dựng phòng và diễn xuất, xuất hai ảnh preview, render video.
Test Plan: test timeline và caption, giải mã MP4 và kiểm hình ở các góc máy.
Rollback: gỡ riêng thư mục unsaid và bản render. Rủi ro: ZeroTTS có thể thiếu cache.

Visual direction: tham chiếu nhóm stickman 3D, căn phòng riêng với ánh đèn vàng chọi mưa xanh, dựng toàn cảnh → máy thấp → cận mặt → cận đạo cụ → hai người. Đoạn thử độc lập, chưa thêm vào danh sách tập phát hành.
Voice: lệnh chuẩn chạy offline với 1.zip, 1.2x, seed 42, cfgScale 1, sentenceSilence 0.2, normalizeVi. LocalEntryNotFoundError do thiếu cached snapshot. Chưa có voice.wav, không tải model/package.
Test: test-unsaid 2 pass, strict TypeScript check cho entry của đoạn thử pass.

Render evidence: 45.87s, 688 frames, 1280×720 @ 15 fps, FFmpeg full decode pass. Visually inspected eight final frames across preview_sheet_1 and preview_sheet_2. Voice criterion remains blocked offline.
