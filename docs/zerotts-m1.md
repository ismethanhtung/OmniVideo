# ZeroTTS trên MacBook Air M1 · P1-AUDIO-203

[ZeroTTS Voice Lab](http://localhost:3000/zerotts-voice-lab) dùng tiến trình cục bộ để tái sử dụng model giữa các lượt. Lượt đầu có chi phí nạp model, sau 15 phút không dùng tiến trình tự thoát. Animated Shorts vẫn dùng một tiến trình cho toàn tập và không cần server. Hàng đợi trong một module Node không khóa các chương trình khác. Tránh chạy nhiều tập hoặc render video cùng lúc nếu cần giảm nhiệt.

SDK zerotts 0.1.2 trong .venv dùng gói đặc trưng giọng đã tạo. Chọn đúng 1.zip. Để so với giọng mẫu, có thể nghe thử 1× trong lab. Tập phim vẫn 1.2×, normalizeVi, seed 42, CFG 1.0, nghỉ 0.2 giây, 48 kHz. Tăng CFG trên 1 kích hoạt thêm nhánh tính toán mỗi khung. Tăng tốc độ phát bằng atempo sau tổng hợp không giảm lượng suy luận.

Runner ưu tiên snapshot mặc định trong cache Hugging Face, sau đó bản ZeroTTS đã tải ở .vendor/vieneu/zero nếu có zero.ready, cuối cùng dùng cơ chế tải của SDK. Bản cục bộ chỉ kèm preset maichi và hỗ trợ gói tùy chỉnh. Dùng đường dẫn model riêng nếu cần phiên bản khác. Cache mặc định không tự kiểm tra phiên bản mới mỗi lượt.

## Đo ngày 16/12/2026

M1 8 GiB, ONNX Runtime 1.30, 1.zip, tham số tập phim. So sánh time.monotonic và time.process_time trong Python sau khi nạp model, gồm xử lý WAV. Thời gian CPU cộng qua các luồng Python và ONNX, không tính tiến trình con FFmpeg. Đo tuần tự, nice +10 và giám sát nhiệt, RAM trong bài đo. Không suy ra nhiệt độ hoặc mức điện tiêu thụ từ thời gian CPU.

| Đoạn | Chờ cũ → mới | CPU cũ → mới | SHA256 tiền tố cả hai |
|---|---|---|---|
| 1,869 s, trung bình 2 lượt mỗi cấu hình | 1,661 → 1,442 s | 8,076 → 2,237 s | 91d58e323324 |
| 3,345 s, 1 lượt mỗi cấu hình | 2,911 → 2,866 s | 14,391 → 4,337 s | d666fdd08cfc |

Đoạn đầu dùng câu “Một buổi sáng bình yên, tôi pha một tách trà.” Đoạn sau thêm “Ngoài hiên, mưa vừa tạnh.” Nạp model khoảng 3,5–4,4 s. Thử 2 luồng chờ bận nhanh hơn chút trên câu ngắn nhưng tốn CPU hơn 2 luồng ngủ. Chọn 2 luồng ngủ. Chưa đánh giá độ giống bằng người nghe hoặc chạy tải dài. [Benchmark của nhà phát triển](https://huggingface.co/zeroweight-ai/ZeroTTS) dùng 8 luồng và bỏ hai lần đầu.
