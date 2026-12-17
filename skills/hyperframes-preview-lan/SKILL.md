---
name: hyperframes-preview-lan
description: Use when showing a HyperFrames video for review, sharing a preview link with teammates on the same network, or when someone asks to render or export an mp4.
---

# Xem thử HyperFrames qua mạng LAN, chỉ render khi xuất final

## Cần có trước
- Node 22 trở lên và HyperFrames (xem skill `quy-trinh-video-hyperframes`, mục "Kiểm tra cài đặt"). Thiếu thì dừng lại và chỉ người dùng cách cài, không tự làm tiếp.
- Skill này cần app có quyền chạy lệnh: Claude Code (tab Code trong Claude Desktop, hoặc terminal), Codex (app hoặc terminal), hoặc ChatGPT web có Codex Cloud và "Màn hình làm việc". Khung chat thường không có quyền chạy lệnh thì không mở được bản xem thử.

## Trên máy cloud (ChatGPT web, Codex Cloud)
- Trên Codex Cloud, không gửi link LAN. Mở HTML qua **HTTP Previews** của đúng task và cổng server, theo mục **Xem bản dựng và góp ý** của [PROMPT-CHATGPT.md](../../PROMPT-CHATGPT.md). Chỉ dùng `localhost` khi Chrome và server cùng môi trường và đã xác minh mở được; nếu 403 hoặc không thấy HTTP Previews, báo chỗ kẹt, không tự chuyển sang MP4.
- Người khác muốn xem thì đẩy bản đã sửa lên `Dựng/Canh-XX` trên Drive (theo `quy-trinh-video-hyperframes`), họ tải về và mở `watch.html`.
- Script `lan-preview.mjs` nằm ở `./bo-skill-video/skills/hyperframes-preview-lan/scripts/` thay cho `~/.bo-skill-video/...`.
- Các luật bên dưới vẫn áp dụng, trừ phần link LAN.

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
8. Khi được phép render: kiểm bản dự kiến xuất theo [qa-qc-video](../qa-qc-video/SKILL.md), trả góp ý theo timecode và xử lý lỗi chặn trước khi chạy `npx hyperframes render` trong thư mục project, báo đường dẫn file mp4, độ dài và độ phân giải.
