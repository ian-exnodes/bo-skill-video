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
   - In `CAP_NHAT_BI_CHAN: ...`, hoặc lệnh báo lỗi quyền (Operation not permitted, Permission denied, read-only, sandbox): app đang chạy lệnh trong vùng cách ly nên không ghi được ra ngoài thư mục dự án. Không được lặng lẽ làm tiếp bằng bản cũ. Chạy lại đúng lệnh đó một lần với quyền ngoài vùng cách ly: Codex thì xin người dùng duyệt chạy ngoài sandbox; Claude Code thì xin quyền chạy lệnh ngoài sandbox. Người dùng không duyệt hoặc vẫn lỗi: dừng lại, nhờ họ dán `node ~/.bo-skill-video/cap-nhat.mjs` vào Terminal, chờ họ báo xong rồi đọc lại các SKILL.md và làm tiếp.
   - In `CAP_NHAT_LOI: ...`: không cập nhật được. Nếu app đang chạy trong vùng cách ly (Codex thường chặn cả mạng), làm như dòng trên. Nếu thật sự mất mạng thì vẫn làm tiếp bằng bản đang có, nhắc người dùng một dòng.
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
6. Mỗi cảnh một thư mục project HyperFrames riêng, đặt trong thư mục `Dựng/Canh-XX` của thư mục Drive dự án (cảnh mới thì tạo `Canh-XX` mới, `npx hyperframes init` trong đó). Ghi nguồn SFX/nhạc và giấy phép vào file `NGUON.md` trong project.
7. Âm thanh: giọng nói rõ hơn nền; nền tự giảm khi có lời; cả bài khoảng −14 LUFS, đỉnh không quá −1 dB.
8. Chất lượng quan trọng hơn tốc độ.
9. Dựng xong: soát bằng `npx hyperframes check`, rồi mở bản xem thử và chia link theo skill `hyperframes-preview-lan`. Không render mp4 nếu chưa được yêu cầu xuất final.
10. Nhận góp ý theo lô. Trả lời kèm 3 danh sách: đã sửa / chưa sửa (lý do) / cần người dùng quyết.
11. File nào trong thư mục Drive bị thêm, sửa, xoá, đổi tên, di chuyển thì ghi Checkpoint ngay.
12. Không xoá file hay dọn ổ đĩa khi chưa hỏi người dùng.

## Làm tiếp trên bản dựng chung (thay cho gửi mp4)
Team không chuyền nhau file mp4 (render lâu, sửa từng khung rất cực). Thứ được chia sẻ là chính thư mục project trong `Dựng/Canh-XX`, ai cũng mở xem thử và sửa tiếp được.
1. Giữ cảnh trước khi sửa: ghi tên và giờ vào tab "Ai đang giữ cảnh" của sổ Checkpoint. Cảnh đang có tên người khác thì không sửa, báo người dùng hỏi người đó. Sửa xong: ghi Nhật ký rồi xoá tên để trả cảnh.
2. Mở để sửa: cài Google Drive bản máy tính; thư mục dự án do người khác chia sẻ thì trên web Drive bấm chuột phải → "Sắp xếp" → "Thêm lối tắt vào Drive" để nó hiện trong ổ Drive trên máy. Mở Claude Code hoặc Codex ngay trong thư mục `Canh-XX` đó.
3. Chỉ xem: tải cả thư mục cảnh về. Project có file `watch.html` chạy độc lập thì bấm đúp là xem được, không cần cài gì; không có thì nhờ Claude Code/Codex mở bản xem thử theo skill `hyperframes-preview-lan`.
4. Nếu đã dựng ở một thư mục khác trên máy (không phải thư mục Drive), mỗi lần sửa xong phải đẩy lại cả project lên `Dựng/Canh-XX` và ghi Nhật ký; bản trên Drive chỉ là ảnh chụp lúc đẩy.
5. Mỗi thư mục cảnh có file `CACH-MO.txt` hướng dẫn bằng lời thường cách xem và cách sửa cho người không rành kỹ thuật.
6. Không chép các thư mục tạm lên Drive: `.hyperframes/`, `node_modules/`, `.thumbnails`, `.waveform-cache`, `review/`. Không xoá chúng trên máy người khác.
7. Không render mp4 khi chưa xuất final.
