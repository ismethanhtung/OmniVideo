# [x] FAST-AUDIO-195 E Là Không Thể
Phase / Target Phase P1 | Domain Audio | Task Type Content | Owner Codex | Status Done | Priority P1

Context & Scope: làm nhạc đệm từ bản live Anh Quân Idol trong thư viện. Giữ nguyên nguồn, không sửa ứng dụng.
Acceptance Criteria: MP3 stereo cùng thời lượng, giảm giọng, Music Studio nhận diện.
Technical Plan: xác minh bản thu, tách giọng, xuất và kiểm tra.
Test Plan & Observability: đo mức giọng tách, peak và thời lượng, kiểm tra danh sách.
Risks & Rollback: có thể còn vang giọng. Gỡ tệp mới.
Deliverables & Changelog Note: bản đệm E Là Không Thể.
[Testing](../docs/governance/testing-rules.md)

Execution Notes & Test Evidence 2026-12-14
- UVR MDX Inst HQ 3 local. RMS nguồn 0.158, đệm 0.100, phần tách 0.116. Kênh giữa giảm 5 dB ở 45–70s trước cân âm, intro lệch 0.02 dB. Chưa nghe kiểm chứng phần vang.
- FFmpeg -xerror pass, số mẫu trùng nguồn 253.714s stereo 44100 Hz, peak -1.30 dBFS. listMusicTracks nhận E-La-Khong-The-Anh-Quan-Idol-Chon-Tim-Show-Beat.mp3.
