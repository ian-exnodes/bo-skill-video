---
name: checkpoint-drive-du-an-video
description: Use when adding, editing, deleting, renaming or moving any file in a shared video project Drive folder, or when downloading assets from it for a build.
---

# Checkpoint cho thư mục Drive dự án video

Mỗi dự án video có một thư mục Google Drive dùng chung (asset, kịch bản, thoại...). Bên trong có thư mục "Checkpoint" chứa một Google Sheet ghi lịch sử mọi thay đổi, để ai trong team cũng biết file nào mới, ai sửa, cảnh nào phải dựng lại.

## Tìm thư mục dự án và sổ Checkpoint
- Link thư mục Drive dự án do người dùng đưa (người quản lý gửi riêng cho team, không ghi trong bộ skill này vì bộ skill để công khai). Chưa có link thì hỏi người dùng trước khi làm.
- Sổ Checkpoint là Google Sheet nằm trong thư mục con "Checkpoint" của thư mục dự án.
- Có link rồi thì lưu vào file `DU-AN.md` trong thư mục project HyperFrames trên máy (tên dự án, link thư mục, link sổ) để lần sau dùng lại. Không đưa link này lên repo công khai nào.

## Rules
1. Mỗi khi có update nào đó (thêm file, sửa file, xoá file, đổi tên, di chuyển, ...) thì bắt buộc cập nhật vào Checkpoint, ngay trong lúc làm, trước khi báo xong.
2. Mỗi thay đổi là một dòng mới ở cuối sổ. Không sửa hay xoá dòng cũ; ghi nhầm thì thêm dòng mới ghi "Sửa CP-xxxx: ...".
3. Đủ 11 cột theo đúng thứ tự: Mã | Thời gian (giờ VN) | Người làm | Hành động | Thư mục | Tên file | Link | Phiên bản | Mô tả thay đổi | Ảnh hưởng cảnh | Ê-kíp đã đồng bộ.
   - Mã: CP-0001, CP-0002… tăng dần, đọc dòng cuối để lấy số kế tiếp.
   - Thời gian: dd/mm/yyyy HH:mm, giờ Việt Nam.
   - Người làm: tên người, hoặc "<tên trợ lý AI> (bot)" nếu AI làm.
   - Hành động: một trong Thêm / Sửa / Xoá / Đổi tên / Di chuyển.
   - Thư mục: đường dẫn tính từ thư mục gốc dự án (ví dụ "Background/BG01-Can-bep-dem/Lop-giay").
   - Phiên bản: v1 cho file mới; sửa thì tăng v2, v3…; Xoá ghi "—".
   - Mô tả thay đổi: thay gì, vì sao, một hai câu. Đổi tên/di chuyển ghi cả tên/chỗ cũ → mới.
   - Ảnh hưởng cảnh: cảnh nào phải dựng lại (ví dụ "Cảnh 01, 08"), "Toàn bộ" hoặc "Không".
   - Ê-kíp đã đồng bộ: "Chưa" khi thêm; người dựng đổi thành "Đã – <tên bản preview>" sau khi dựng bằng file đó; "Không cần" nếu không liên quan tới dựng.
4. Thấy thay đổi chưa ai ghi (file mới, ngày sửa mới) thì ghi bù, Người làm để tên người sửa cuối trên Drive, cuối mô tả thêm "(ghi bù)".
5. Trước mỗi lần dựng: đọc các dòng "Chưa" để biết file nào mới, chỉ tải những file đó; dựng xong cập nhật cột cuối.
6. Không xoá file của người khác trên Drive. Cần bỏ file thì ghi đề xuất cho chủ dự án.

## Cách ghi theo từng app
- Có công cụ ghi Google Sheets (ví dụ connector Google Sheets trong Claude): thêm dòng vào cuối bảng, rồi đọc lại để chắc đã ghi.
- Không ghi được vào Sheet (Codex, ChatGPT, hoặc chưa kết nối Google): in ra dòng cần thêm dưới dạng các ô cách nhau bằng tab, trong một khối code, và nhắc người dùng dán vào dòng trống đầu tiên của sổ Checkpoint. Chưa dán thì chưa coi là xong.
- Máy có Google Drive bản desktop: đọc và tải asset từ thư mục đồng bộ trên máy, không tải lại file đã có.

## Dự án mới
Tạo thư mục "Checkpoint" trong thư mục dự án, tạo Google Sheet cùng 11 cột như trên, gửi link cho team qua kênh nội bộ, rồi dùng chung các luật trên.
