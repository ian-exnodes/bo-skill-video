# Thư mục cảnh của dự án video (HyperFrames)

Đây là một cảnh (`Canh-XX`, khung ngang 16:9) hoặc một clip ngắn (`Ngan-XX`, khung dọc 9:16) trong thư mục `Dựng/` của dự án video dùng chung. Giữ đúng khung của thư mục đang mở. Trước khi tính làm gì, và ở mỗi yêu cầu mới:

1. Gọi skill `quy-trinh-video-hyperframes` (Codex: `$quy-trinh-video-hyperframes`, Claude: `/quy-trinh-video-hyperframes`) và làm đúng "Luật số 1" trong đó: đọc lại skill, dòng đầu câu trả lời ghi `Đã đọc skill: ...`.
2. Chưa có skill trên máy: cài theo README của bộ skill `ian-exnodes/bo-skill-video` trên GitHub. Trên máy cloud: `git clone --depth 1 https://github.com/ian-exnodes/bo-skill-video bo-skill-video` rồi đọc `bo-skill-video/PROMPT-CHATGPT.md`.
3. Trước khi sửa: giữ cảnh và đọc góp ý đang chờ trong sổ Checkpoint (skill `checkpoint-drive-du-an-video`). Cảnh đang có tên người khác thì không sửa.
4. Chỉ xem: mở `watch.html`. Cần sửa: theo skill, không render mp4 khi chưa xuất final.
5. Trước khi ghi đè file trên Drive: nén bản cũ vào `_ban-cu/`. Không xoá file khi chưa hỏi người dùng.
