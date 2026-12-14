---
name: quy-trinh-video-hyperframes
description: Use when making or editing a video, motion graphic or 2D/2.5D animated scene with HyperFrames from a team's shared Drive assets and script.
---

# Quy trình làm video bằng HyperFrames (bộ skill dùng chung của team)

Bộ này gồm 3 skill dùng cùng nhau:
- `quy-trinh-video-hyperframes` (skill này): các bước từ kịch bản tới bản xem thử.
- `hyperframes-preview-lan`: mở bản xem thử, chia link LAN, chỉ render khi xuất final.
- `checkpoint-drive-du-an-video`: ghi mọi thay đổi file trong thư mục Drive dự án.

## Kiểm tra cài đặt (bắt buộc, làm đầu tiên)
Chạy và kiểm từng mục. Thiếu mục nào thì dừng lại, chỉ người dùng đúng lệnh cài bên dưới, chờ họ cài xong rồi mới làm tiếp. Không tự cài thay họ.
0. Cập nhật bộ skill: chạy `node ~/.bo-skill-video/cap-nhat.mjs --quiet` (Windows: `node %USERPROFILE%\.bo-skill-video\cap-nhat.mjs --quiet`).
   - Không in gì: đang là bản mới nhất, làm tiếp.
   - In `CAP_NHAT: ...`: đã có bản mới. Đọc lại SKILL.md của cả 3 skill trong `~/.bo-skill-video/skills/` rồi mới làm tiếp, và báo người dùng một dòng các thay đổi (dòng `Thay đổi:`).
   - In `CAP_NHAT_LOI: ...`: không cập nhật được (mất mạng...). Vẫn làm tiếp bằng bản đang có, nhắc người dùng một dòng.
   - Báo không có file: máy chưa cài theo cách mới; chỉ người dùng lệnh cài trong README của bộ skill.
1. `node --version` phải từ v22 trở lên. Thiếu: tải bản LTS ở https://nodejs.org rồi mở lại app.
2. `npx --yes hyperframes --version` phải in ra số phiên bản. Lỗi: kiểm tra mạng và Node 22.
3. Skill chính của HyperFrames (`hyperframes`, `hyperframes-cli`, `media-use`...) đã có trong app đang dùng. Thiếu: người dùng chạy `npx hyperframes skills` trong terminal, rồi mở cuộc trò chuyện mới.
4. App đang dùng có quyền chạy lệnh trên máy (Claude Code / tab Code của Claude Desktop, hoặc Codex). Đang ở khung chat thường thì báo người dùng chuyển sang một trong hai, vì chat thường không dựng hay mở bản xem thử được.

## Rules
1. Đọc skill `hyperframes` (của HyperFrames) trước khi viết hay sửa composition.
2. Asset và kịch bản lấy từ thư mục Drive dự án. Trước khi dựng, đọc sổ Checkpoint để biết file nào mới (skill `checkpoint-drive-du-an-video`). Dùng đúng asset người dùng đưa, không thay bằng nhân vật hay nền có sẵn.
3. Nếu thiếu ý để làm video (thể loại, độ dài, khung hình, thoại, nhạc...) thì hỏi gộp một lần trước khi làm.
4. Lên storyboard trước khi dựng: từng cảnh làm gì, chuyển động gì, SFX gì, chữ gì. Gửi người dùng duyệt rồi mới dựng.
5. Video hoạt hình nhân vật chỉ làm 2D hoặc 2.5D (cắt lớp, parallax, đổi pose, chuyển động nhẹ khi đứng yên); không làm 3D.
6. Mỗi dự án một thư mục HyperFrames riêng (`npx hyperframes init <tên>` nếu chưa có). Ghi nguồn SFX/nhạc và giấy phép vào file `NGUON.md` trong project.
7. Âm thanh: giọng nói rõ hơn nền; nền tự giảm khi có lời; cả bài khoảng −14 LUFS, đỉnh không quá −1 dB.
8. Chất lượng quan trọng hơn tốc độ.
9. Dựng xong: soát bằng `npx hyperframes check`, rồi mở bản xem thử và chia link theo skill `hyperframes-preview-lan`. Không render mp4 nếu chưa được yêu cầu xuất final.
10. Nhận góp ý theo lô. Trả lời kèm 3 danh sách: đã sửa / chưa sửa (lý do) / cần người dùng quyết.
11. File nào trong thư mục Drive bị thêm, sửa, xoá, đổi tên, di chuyển thì ghi Checkpoint ngay.
12. Không xoá file hay dọn ổ đĩa khi chưa hỏi người dùng.
