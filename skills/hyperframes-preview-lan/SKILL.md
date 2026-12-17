---
name: hyperframes-preview-lan
description: Use when opening a HyperFrames preview, reviewing or applying video feedback, editing a scene, or preparing an explicit MP4 export. On Cloud, prefer the native web preview.
---

# Xem thử HyperFrames trên web hoặc LAN, chỉ render khi xuất final

## Cần có trước
- Cảnh có `watch.html` chạy độc lập chỉ cần HTTP server phù hợp. Chỉ kiểm tra Node 22+ và HyperFrames khi dùng CLI để mở composition, dựng hoặc render (xem `quy-trinh-video-hyperframes`).
- Cần môi trường chạy lệnh như Codex Cloud, Codex Desktop hoặc Claude Code; **Màn hình làm việc** không phải điều kiện mở HTTP Preview.

## Trên máy cloud (ChatGPT web, Codex Cloud)
- **Mặc định bàn giao bằng thẻ “Xem trước trang web” (Web Preview) của chính task**, tức cổng HTTP Preview được chuyển tiếp qua HTTPS riêng. Áp dụng khi người dùng muốn xem cảnh, muốn góp ý trên video hoặc muốn sửa video. Không mặc định gửi stream “Màn hình làm việc”, `localhost`, IP LAN hay MP4. Có thể dùng trình duyệt nội bộ chỉ để tự kiểm tra playback hoặc chẩn đoán.
- Khi xem: mở đúng cảnh/bản Drive đã đối chiếu. Khi góp ý trên video: mở bản đó trước, trả góp ý kèm timecode và ghi rõ tính từ đầu cảnh hay bản ghép. Khi chỉnh: mở bản gốc trước để đối chiếu, sau khi sửa mở lại bản mới bằng cùng cơ chế, kiểm tra đoạn sửa và hai đầu nối, gửi thẻ của bản mới. Nếu tái sử dụng URL, làm mới và kiểm bản mới trước khi bàn giao.
- Làm theo [cách mở HTTP Preview](../../PROMPT-CHATGPT.md#2-xem-bản-dựng-và-góp-ý): giữ server chạy trong phạm vi cảnh, gắn đúng cổng cho task, mở đúng `/watch.html` hoặc đường dẫn Studio. Kiểm tra mở, phát, tạm dừng/tua và âm thanh nếu có. HTTP 200 trong VM hoặc stream Desktop chạy không chứng minh thẻ phía người dùng phát được; chưa tự kiểm được thì nói rõ bước nào đã kiểm, không nói đã phát thành công.
- **Giữ preview chạy qua các lượt Cloud.** Khi Cloud Runtime có cơ chế quản lý service/khởi động lại khi resume, dùng cơ chế chính thức đó để đăng ký HTTP server của cảnh trên cổng đã nối, thay vì chỉ chạy tiến trình nền của một lệnh. Nếu thẻ báo `503` hoặc task vừa thức lại, kiểm tra HTTP `GET` vào player và asset chính từ trong VM; thấy PID hoặc cổng mở vẫn chưa đủ. Nếu server của chính task đóng kết nối hoặc không trả HTTP, khởi động lại đúng service trên cùng cổng, kiểm tra lại từ lượt lệnh độc lập, rồi mở lại thẻ chính thức để thử phát/tua. Nếu server trả `200` mà thẻ vẫn `503`, báo lỗi ở đường chuyển tiếp, không sửa nguồn Drive, đổi cổng mò, hay chuyển sang MP4.
- Ưu tiên thẻ thật do Codex cung cấp. Nếu giao diện không cho hiện thẻ nhưng có link HTTPS riêng chính thức của task, gửi link đó làm phương án kế tiếp và nói rõ. Nếu không có cả hai hoặc gặp 403/503, chẩn đoán server/cổng/cầu nối theo hướng dẫn Cloud; báo lỗi thực tế, không tự tạo tunnel công khai, không đổi MP4. Người khác dùng task riêng có quyền Drive hoặc mở bản Drive theo quy trình, không chia URL riêng của task.
- Script `lan-preview.mjs` và các luật link LAN bên dưới chỉ dành cho Desktop/LAN; không dùng LAN làm đường bàn giao trên Cloud.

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
