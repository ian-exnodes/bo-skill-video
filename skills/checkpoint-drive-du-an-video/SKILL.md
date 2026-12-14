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
Team phần lớn không rành kỹ thuật, nên sổ chỉ dùng chữ thường ngày: không mã số, không số phiên bản, không thuật ngữ.
1. Mỗi khi có update nào đó (thêm file, sửa file, xoá file, đổi tên, di chuyển, ...) thì bắt buộc cập nhật vào Checkpoint, ngay trong lúc làm, trước khi báo xong.
2. Mỗi thay đổi là một dòng mới ở cuối tab "Nhật ký". Ghi nhầm thì sửa thẳng ô đó (Google Sheets tự lưu lịch sử phiên bản).
3. Đủ 7 cột theo đúng thứ tự: Ngày giờ | Ai làm | Làm gì | File (bấm để mở) | Đổi gì, vì sao | Cảnh liên quan | Đã đưa vào video?
   - Ngày giờ: dd/mm/yyyy HH:mm, giờ Việt Nam.
   - Ai làm: tên người, hoặc "<tên trợ lý> (AI)" nếu AI làm.
   - Làm gì: một trong Thêm mới / Sửa / Xoá / Đổi tên / Chuyển chỗ (ô có sẵn danh sách chọn).
   - File: công thức `=HYPERLINK("<link file>","<thư mục> / <tên file>")` để người xem bấm mở luôn. File đã xoá thì chỉ ghi chữ, không link.
   - Đổi gì, vì sao: một hai câu bằng lời thường. Đổi tên hay chuyển chỗ thì ghi cả cũ → mới.
   - Cảnh liên quan: "Cảnh 1, 8", "Cả video" hoặc "Không".
   - Đã đưa vào video?: "Chưa" khi thêm; người dựng đổi thành "Rồi" sau khi dựng bằng file đó; "Không cần" nếu không liên quan tới dựng.
4. Thấy thay đổi chưa ai ghi (file mới, ngày sửa mới) thì ghi bù: "Ai làm" là người sửa cuối trên Drive, cuối mô tả thêm "(ghi bù)".
5. Trước mỗi lần dựng: đọc các dòng "Chưa" để biết file nào mới, chỉ tải những file đó; dựng xong đổi thành "Rồi".
6. Không xoá file của người khác trên Drive. Cần bỏ file thì ghi đề xuất ở cột "Đổi gì, vì sao" và báo chủ dự án.
7. Tab "Ai đang giữ cảnh" (cột: Cảnh | Ai đang giữ | Từ lúc | Ghi chú): trước khi sửa một cảnh trong `Dựng/Canh-XX` thì ghi tên và giờ vào dòng của cảnh đó; cảnh đang có tên người khác thì không sửa. Sửa xong thì ghi Nhật ký rồi xoá tên để trả cảnh. Giữ cảnh không cần ghi vào Nhật ký.
8. Sổ cũ còn dạng 11 cột (Mã, Phiên bản...) thì đổi sang mẫu 7 cột ở mục "Dự án mới", giữ nội dung các dòng cũ.

## Cách ghi theo từng app
- Có công cụ ghi Google Sheets (ví dụ connector Google Sheets trong Claude): thêm dòng vào cuối bảng, rồi đọc lại để chắc đã ghi.
- Không ghi được vào Sheet (Codex, ChatGPT, hoặc chưa kết nối Google): in ra dòng cần thêm dưới dạng các ô cách nhau bằng tab, trong một khối code, và nhắc người dùng dán vào dòng trống đầu tiên của tab "Nhật ký". Chưa dán thì chưa coi là xong.
- Máy có Google Drive bản desktop: đọc và tải asset từ thư mục đồng bộ trên máy, không tải lại file đã có.

## Dự án mới
Tạo thư mục "Checkpoint" trong thư mục dự án và một Google Sheet trong đó:
- Tab "Nhật ký": 7 cột như trên, dòng tiêu đề in đậm và cố định; cột "Làm gì" và "Đã đưa vào video?" có danh sách chọn; ô "Chưa" tô vàng, ô "Rồi" tô xanh.
- Tab "Ai đang giữ cảnh": 4 cột như luật 7, mỗi cảnh một dòng; tiêu đề in đậm và cố định; tô vàng dòng có người đang giữ.
- Tab "Đọc trước": 5 đến 6 dòng giải thích cách ghi bằng lời thường (như các luật trên), có một dòng nhắc giữ cảnh trước khi sửa.
- Thư mục "Dựng" trong thư mục dự án, mỗi cảnh một thư mục con `Canh-XX` chứa project HyperFrames của cảnh đó.
Gửi link cho team qua kênh nội bộ, rồi dùng chung các luật trên.
