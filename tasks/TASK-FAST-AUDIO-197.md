# FAST-AUDIO-197 — Acoustic violin cover thử
Owner Codex | Target Phase P1 | Status Done
Scope: trích giai điệu bản live và dựng demo từ tiếng đàn có sẵn.
Acceptance Criteria: MP3 demo có violin và phần đệm, Music Studio nhận.
Plan: phân tích phổ, dựng lại cao độ và hợp âm, kiểm tra MP3.
Test Plan: giải mã và kiểm tra thông số, xác nhận thư viện.
Rollback: gỡ riêng MP3 demo. Rủi ro: nhận nhầm nốt khi nhạc cụ chồng giọng.

Evidence: FFmpeg decode -xerror và Music Studio registry pass. Demo 48 giây, 124 đoạn nốt ước lượng. Chưa đối chiếu từng nốt.

Đã gỡ tệp demo theo yêu cầu và xác nhận tệp không còn trong thư viện.
