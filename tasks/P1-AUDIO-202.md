# P1-AUDIO-202 — Tạo giọng VieNeu trực tiếp từ MP3
- [x] DoR completed
- [x] Scope locked
- [x] Implementation completed
- [x] Tests added
- [x] Docs updated
- [x] Changelog updated
- [x] Ready for review
- [x] Done

Phase / Target Phase P1 · Domain Audio · Type Feature · Owner Codex · Status Done · Priority High

## Context & scope
[Lab](../docs/vieneu-lab.md) cần luồng độc lập từ MP3. Không thay đổi mặc định video hoặc ZeroTTS.
## Acceptance Criteria
Chọn và nghe đoạn 3–7 giây, lưu giọng bằng VieNeu mà không cần văn bản hay ZIP, dùng lại đọc câu mới và tải WAV. Giữ giám sát tải.
## Technical Plan
Tách bước mã hóa mẫu, bổ sung giao diện từng bước, kiểm tra lại luồng đọc.
## Test Plan
Kiểm tra API, giới hạn đoạn, mẫu lỗi, lưu và đọc lại, TypeScript, version guard.
## Observability
Phản hồi lỗi và thời gian, RAM.
## Risks & rollback
Mẫu có nhạc làm giảm chất lượng. Có thể khôi phục luồng lab trước.
## Deliverables / Changelog Note
Cập nhật lab, API, worker và hướng dẫn.
## Execution Notes / Test Evidence
Dùng task standard do thiếu template.

## Scope update · Ready → In Progress
Người dùng nghe rè. AC bổ sung xác minh biên độ trước/sau ghi WAV, xử lý mẫu và đổi tốc độ, sửa lỗi có bằng chứng, giữ các giới hạn tải. Test bổ sung tín hiệu quá biên, so sánh công suất và mẫu thô.

## Evidence · 2026-12-16
- Changed src/features/audio/vieneu-voice-lab-panel.tsx, src/app/api/audio/vieneu/{route,route.test}.ts, scripts/{vieneu-lab.py,vieneu-models.py,test_vieneu.py,vieneu-smoke.mjs}, docs/vieneu-lab.md, package.json, package-lock.json, board and [changelog 0.11.171](../changelog/changelog.md).
- Targeted Vitest 46/46 and Python 5/5 incl. invalid enrollment, edge trimming, peak, heat, memory, timeout. TypeScript, ESLint (legacy config warning), guard:version pass.
- Browser verified SDK WAV selection, name and duration. HTTP smoke with SDK sample converted to MP3 passed enrollment with denoise, saved voice reuse, A/B WAV 48 kHz, cancellation, concurrency and deletion. Last enrollment 4.65 s 565 MiB, read 2.06 s 444 MiB.
- Diagnostic Nano 16 at 1×/1.2× no saturation. Raw and upsampled samples at matching times correlate >0.99999. AI denoise on output correlated 0.999997 with original, so kept only on input. Original short Nano/Zero comparison 4–8 kHz relative energy −19.60 vs −23.28 dB. Optional EQ on saved Nano example −19.12 to −21.80 dB, equal length.
- User's exact problematic WAV was unavailable. Measurements cannot establish perceived quality or a unique cause. A/B checked via HTTP, no listening or sustained stress test.
