---
name: xuat-video-ngan-9x16
description: Use when the user asks to create or export a vertical short for YouTube Shorts, Instagram or Facebook Reels, TikTok, or "tóp tóp". Render portrait MP4 only on an explicit export request; never publish automatically.
---

# Xuất video ngắn dọc 9:16

## Khi nào dùng
- “Xuất/render YouTube Short(s)”, “xuất Reel(s)”, “xuất TikTok/tóp tóp” hoặc “xuất clip ngắn 9:16” là yêu cầu render MP4 dọc. Chỉ hỏi khi chưa xác định được dự án, clip hoặc đoạn cần xuất sau khi đã đối chiếu ngữ cảnh và Drive đã cấu hình. Một yêu cầu xuất nhiều nền tảng có thể dùng cùng một master nếu không có yêu cầu khác nhau.
- “Xem preview”, “chọn đoạn”, “cắt/dựng clip” hoặc chỉ nhắc tên nền tảng không phải yêu cầu render. Khi đó bàn giao preview theo [skill preview](../hyperframes-preview-lan/SKILL.md). YouTube thường hoặc clip full vẫn theo bố cục dự án, không tự chuyển dọc.

## Chuẩn bị bản dọc
1. Xác minh đúng dự án, phiên bản nguồn và phạm vi clip. Ưu tiên bản dọc đã duyệt trong `Dựng/Ngan-XX`. Nếu lấy từ bản ngang và đoạn chưa được chốt, đề xuất cảnh và timecode để duyệt trước; không tự chọn đoạn rồi render. Nếu người dùng đã chỉ rõ đoạn/cảnh, không hỏi lại.
2. Dựng composition **1080 × 1920, 9:16** trước khi render. Sắp lại nhân vật, camera, caption và đồ họa để điểm chính không bị crop hoặc bị UI che; dùng vùng an toàn của team theo [quy trình HyperFrames](../quy-trinh-video-hyperframes/SKILL.md#khung-hình-clip-full-169-clip-ngắn-916-khi-được-yêu-cầu) làm mốc, và xem overlay thực tế nếu có. Không kéo méo, thêm viền đen hoặc chỉ đổi cờ độ phân giải trên bản ngang. Làm trên bản riêng, giữ nguyên bản nguồn và theo Checkpoint nếu thay đổi Drive được phép.
3. Nếu đề bài cần cắt ngắn hơn, giữ hook, câu thoại trọn và điểm kết rõ; không tự chia/tua nhanh để ép thời lượng. Nếu có hạn thời lượng cụ thể của nền tảng, xác minh theo hướng dẫn chính thức lúc xuất, không giả định ba nền tảng chung giới hạn. Kiểm nguồn và license âm thanh cho nền tảng đích; báo track không rõ quyền nếu có.

## QA, render và bàn giao
1. Chạy [QA/QC](../qa-qc-video/SKILL.md) trên đúng bản dọc trước khi render: phát từ đầu đến cuối; ưu tiên hook, caption/vùng an toàn, khung hình, đoạn im lặng hoặc nền lấn lời. Trả lỗi theo timecode tính từ đầu clip. Không render khi còn lỗi chặn hoặc chưa kiểm được hình/tiếng cần thiết.
2. Render bằng HyperFrames từ composition dọc đã kiểm. Mặc định bàn giao **MP4, H.264, AAC nếu có audio**, giữ FPS của dự án nếu người dùng không dặn khác. Một clip một file: `<du-an>_ngan-01_9x16.mp4`; thêm hậu tố nền tảng chỉ khi thực sự xuất bản khác nhau. Không ghi đè bản cũ.
3. Kiểm file xuất thực tế bằng `ffprobe` hoặc công cụ tương đương: kích thước hiển thị 1080×1920, không xoay sai, thời lượng đúng đoạn đã chốt, video và audio đúng dự kiến. Mở thử đầu, giữa, cuối và kiểm lại tiếng. Nếu chưa kiểm được, báo rõ phần còn thiếu, không nói đã đạt. Gửi file hoặc link được phép xem, kèm kích thước và thời lượng. **Không tự upload hay đăng lên YouTube, Instagram, Facebook hoặc TikTok.**
