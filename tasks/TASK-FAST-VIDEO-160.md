# FAST-VIDEO-160 — Demo 2D Qua cửa quên mất
Owner Codex | Target Phase P1 | Status In Progress
Scope: đoạn ngang 45–60 giây, nhân vật thiết kế riêng, minh họa theo câu, ZeroTTS chuẩn nếu model cục bộ khả dụng.
Acceptance Criteria: MP4 45–60 giây, chữ đọc được, hoạt họa theo từng ý, giọng 1.zip đúng cấu hình; không tải mới.
Plan: viết và thử giọng offline, dựng SVG, render và kiểm tra.
Test Plan: kiểm tra timeline bằng test, xác minh MP4 và xem contact sheet.
Rollback: gỡ thư mục demo và bản render. Rủi ro: cache model vắng mặt.

Evidence: 2 timeline tests pass. Remotion rendered 52.00s at 1280×720 30 fps. FFmpeg full decode pass. Reviewed a six-scene contact sheet.
Voice pending: offline ZeroTTS cannot resolve zeroweight-ai/ZeroTTS (LocalEntryNotFoundError). 1.zip exists. No model or package downloaded. Caption-only preview published locally.
