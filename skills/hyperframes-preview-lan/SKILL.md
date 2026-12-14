---
name: hyperframes-preview-lan
description: Use when showing a HyperFrames video for review, sharing a preview link with teammates on the same network, or when someone asks to render or export an mp4.
---

# Xem thử HyperFrames qua mạng LAN, chỉ render khi xuất final

## Cần có trước
- Node 22 trở lên và HyperFrames (xem skill `quy-trinh-video-hyperframes`, mục "Kiểm tra cài đặt"). Thiếu thì dừng lại và chỉ người dùng cách cài, không tự làm tiếp.
- Skill này chỉ chạy được trong app có quyền chạy lệnh trên máy: Claude Code (tab Code trong Claude Desktop, hoặc terminal) hoặc Codex (app hoặc terminal). Khung chat thường của Claude hay ChatGPT không mở được bản xem thử.

## Rules
1. Luôn xuất preview thay vì render mp4. Chỉ render mp4 khi cần xuất bản final, tức là người dùng nói rõ "render", "xuất final" hoặc "xuất mp4".
2. Khi mở port thì đưa đường dẫn mà những người trong mạng LAN đều có thể review được. Chạy:
   `node ~/.bo-skill-video/skills/hyperframes-preview-lan/scripts/lan-preview.mjs <thư mục project> [cổng, mặc định 3002]` (Windows: `%USERPROFILE%\.bo-skill-video\...`)
   Script bật bản xem thử chạy nền với `HYPERFRAMES_PREVIEW_HOST=0.0.0.0` (cho máy khác cùng mạng vào) và in 2 link:
   - `http://localhost:<cổng>` cho người đang dùng máy;
   - `http://<IP LAN>:<cổng>` để gửi cho teammate cùng mạng (cùng wifi văn phòng). IP có thể đổi, nên lấy lại mỗi lần gửi.
3. Trước khi gửi link: tự mở link LAN (ví dụ `curl -I http://<IP LAN>:<cổng>`) phải ra mã 200. Ra 403 hoặc không vào được thì chạy lại script; vẫn lỗi thì báo người dùng kèm thông báo lỗi.
4. Gửi cả 2 link, ghi rõ: người xem phải đang dùng cùng mạng và máy chạy bản xem thử phải đang bật.
5. Không chạy `npx hyperframes preview` trơn để chia link LAN: mặc định nó chỉ mở trên chính máy đó và chặn máy khác (lỗi 403 "host is not allowed").
6. Soát nhẹ trước khi gửi: `npx hyperframes check` trong thư mục project. Chỉ chụp vài khung hình (`npx hyperframes snapshot --at 1,5,9`) khi cần xem một chỗ cụ thể; không chụp kiểm từng frame vì tốn thời gian và token.
7. Xem xong thì tắt: `npx hyperframes preview --stop` trong thư mục project.
8. Khi được phép render: `npx hyperframes render` trong thư mục project, báo đường dẫn file mp4, độ dài và độ phân giải.
