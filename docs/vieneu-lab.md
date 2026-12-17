# VieNeu Voice Lab · P1-AUDIO-201 / P1-AUDIO-202 / P1-AUDIO-204

Mở [lab trên máy](http://localhost:3000/vieneu-voice-lab) trong OmniVideo. Chỉ dùng trên máy cá nhân, tránh công khai server hoặc chuyển tiếp qua proxy. Khi khởi động mới có thể dùng `npm run dev -- --hostname 127.0.0.1`. Không cần mở thêm cổng. Lab không thay đổi cấu hình Animated Shorts.

## Nghe và lưu

1. Thả MP3 hoặc WAV tối đa 12 MiB. Chọn 3–7 giây có một người nói rõ, ít vang, không nhạc, với nhịp và cảm xúc bạn muốn tái tạo. Nghe đoạn đã chọn trước khi lưu. Dùng giọng bạn có quyền sử dụng.
2. Lab chỉ dùng Turbo CPU FP32. Tạo giọng từ mẫu gốc trước. Turbo dùng SDK để xử lý mẫu rồi mã hóa đặc trưng người nói và mã âm thanh tham chiếu. Nếu bản thu có nhiễu nền, lưu thêm một giọng từ đúng đoạn đó với tùy chọn khử nhiễu và so sánh. Giọng Turbo cũ dùng lại được, nhưng cần tạo lại từ file nguồn để áp dụng đường xử lý mới. Giọng Nano cũ được giữ trên đĩa và ẩn khỏi lab.
3. Thử đọc lại chính câu trong đoạn mẫu ở tốc độ 1×, rồi thử câu mới. Mặc định 2 luồng. Ở 1×, lab ghi WAV PCM 48 kHz trực tiếp. Tốc độ khác dùng FFmpeg atempo. Mỗi yêu cầu nạp model một lần rồi giải phóng.
4. Nếu nghe gắt, bật Nghe A/B và thử một câu ngắn. Với WAV tối đa 12 giây, bản B giảm 3,5 dB quanh 5,8 kHz, Q 1,2 trên cùng bản đọc A. Đây là tùy chọn cân bằng âm sắc, có thể làm phụ âm kém rõ và không sửa được lỗi phát âm hoặc méo từ model. Có thể tải riêng từng bản. Kết quả gần nhất của mỗi engine chỉ tồn tại trong tab.
5. Có thể mở mục so sánh ZeroTTS để đọc riêng với 1.zip. VieNeu không cần ZIP. RTF là thời gian worker gồm nạp model chia thời lượng WAV.

Thư viện nằm trong .vendor/vieneu/voices, chứa đặc trưng giọng nhạy cảm theo từng model, không mã hóa riêng. Bấm Xóa giọng đã chọn để xóa. Tệp tạm run-* được dọn sau yêu cầu, có thể còn nếu server tắt đột ngột. Giọng cũ vẫn dùng được với A/B. Muốn khử nhiễu đầu vào cho giọng cũ cần chính tệp gốc.

## Giới hạn tải

Một tác vụ mỗi lần trong lab. Worker chạy nice +10, kiểm tra mỗi 250 ms. Ngưỡng RAM khả dụng ban đầu theo psutil là 1600 MiB cho Turbo, 1550 cho ZeroTTS. Tự dừng nếu còn dưới 400 MiB, tổng RSS worker đo được vượt 2048 MiB, macOS báo serious/critical qua NSProcessInfo, hoặc hết 120 giây. Có chốt dừng từ Node sau 130 giây. Luồng ONNX là số luồng nội bộ mỗi phiên, không phải trần CPU hệ thống. Các ngưỡng là biện pháp giảm tải theo mẫu đo, không đảm bảo máy luôn mát. Tránh chạy cùng render, ZeroTTS ở tab khác hoặc tác vụ nặng. Bấm Dừng khi cần.

## Khôi phục môi trường mới

Trên macOS Apple Silicon, từ gốc repo đã cài Node dependencies, có Python 3 và ZeroTTS ở .venv. Chỉ chạy cho môi trường mới, không ghi đè .vendor/vieneu đang chứa giọng. Cần mạng khi tải. Các lệnh không cài vào Python hệ thống.

```sh
python3 -m venv .vendor/vieneu-tools
.vendor/vieneu-tools/bin/pip install uv==0.13.16
export UV_CACHE_DIR="$PWD/.vendor/vieneu-cache"
export UV_PYTHON_INSTALL_DIR="$PWD/.vendor/vieneu-python"
.vendor/vieneu-tools/bin/uv venv --python 3.12 .vendor/vieneu
.vendor/vieneu-tools/bin/uv pip install --python .vendor/vieneu/bin/python --no-deps -r scripts/vieneu-requirements.txt
.vendor/vieneu/bin/python scripts/vieneu-models.py denoise
.vendor/vieneu/bin/python scripts/vieneu-models.py turbo
.vendor/vieneu/bin/python scripts/vieneu-models.py zero
```

SDK [VieNeu](https://github.com/pnnbao97/VieNeu-TTS) 3.8.7 ghim commit, chỉ cài thư viện CPU cần thiết. Model tải từ Hugging Face theo phiên bản hiện hành tại lúc cài. Khi chạy, worker bật HF_HUB_OFFLINE. Model ZeroTTS trong lab độc lập cache của quy trình cũ.

## Bộ Setting Chuẩn Đã Chốt (`scripts/vieneu-golden-preset.json`)

Cấu hình mặc định chính thức cho VieNeu v3 Turbo (Kiến trúc **4-Pillar Uniformity Engine**, đo thực tế trên Mac M1: **RTF ~0.41**, **RAM đỉnh ~1345–1435 MiB**, **1 lượt duy nhất**, độ đồng nhất xuyên suốt giữa các đoạn **> 90,5%**, biên độ cao độ `F0` chỉ **6,6 Hz**):

- **Giọng mẫu mặc định**: `tốt` (`.vendor/vieneu/voices/20da802f-9fbd-47aa-b2b3-cf8a87c911c2/reference.npz`, `6.72s`, `clean: true`, `VAD 30s x-vector + LUFS-20`).
- **Tạo giọng mẫu (Enrollment)**: đoạn tròn câu `6–8s` + **VAD x-vector toàn tệp (tối đa 30s)** + chuẩn hóa **LUFS-20** (`active RMS 0.10`, `peak ≤ 0.88`). Hỗ trợ **Đặt làm giọng chuẩn** trực tiếp từ bất kỳ đoạn nào đã tạo.
- **Tổng hợp (4-Pillar Uniformity · Strict 1-Pass)**:
  - `mode = "v3turbo"`, `precision = "fp32"`, `48000 Hz`, `threads = 3`, `speed = 1.0×`
  - **Split-RVQ Timbre Lock**: kênh ngữ điệu `ch=0` (`Temp 0.55 / K 18 / P 0.88 / Rep 1.08`), 15 kênh âm sắc `ch=1..15` (`Temp 0.24 / K 8 / P 0.75 / Rep 1.00`)
  - **Hybrid Chunk-1 RVQ Anchor**: tự động neo `30% đầu mẫu gốc + 70% mã RVQ thực của Đoạn 1` cho mọi đoạn `2..N`
  - **Zero-Phase 3-Band Spectral Tilt (`±1.6 dB`) + 75% Active RMS Lock** theo Đoạn 1 + fade mép `10 ms`
  - `gap_s = 0.48s`, `seed = 42`, `calm_punct = true`, `merge_lines = true` (tách hội thoại 2 nhân vật), `master = true` (Studio Master nhẹ)
  - Dùng streaming codec `decode_step.onnx` (`codec_browser_onnx_meta.json`) để giữ RAM phẳng không phình theo độ dài văn bản.

## Kiểm tra

```sh
.vendor/vieneu/bin/python scripts/test_vieneu.py
node_modules/.bin/vitest run --maxWorkers=1 src/app/api/audio/vieneu/route.test.ts src/components/layout/navigation.test.ts src/components/layout/content-router.test.ts src/features/audio/zerotts-voice-lab-panel.test.ts
# Có server localhost:3000, chạy thử với mẫu SDK VieNeu chuyển thành MP3
node scripts/vieneu-smoke.mjs
```
