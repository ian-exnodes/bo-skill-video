---
name: checkpoint-drive-du-an-video
description: Use when adding, editing, deleting, renaming or moving any file in a shared video project Drive folder, when downloading assets from it for a build, when reading or answering review notes for a scene, or when checking the Checkpoint and showing a screenshot of its 20 latest log entries.
---

# Checkpoint cho thư mục Drive dự án video

Mỗi dự án video có một thư mục Google Drive dùng chung (asset, kịch bản, thoại...). Bên trong có thư mục "Checkpoint" chứa một Google Sheet ghi lịch sử mọi thay đổi, để ai trong team cũng biết file nào mới, ai sửa, cảnh nào phải dựng lại.

Đọc lại skill này ở mỗi yêu cầu mới có đụng tới Drive hay sổ (Luật số 1 của `quy-trinh-video-hyperframes`).

## Tìm thư mục dự án và sổ Checkpoint
- Ưu tiên thư mục dự án đã xác minh trong task hoặc link dự án người dùng chỉ định. Nếu người dùng chỉ nêu tên dự án (ví dụ “check checkpoint Ma Xó”), dùng Drive gốc mặc định trong cấu hình riêng của environment (Start skill hoặc `AGENTS.md`) và kết nối Drive của người chạy để tìm thư mục con đúng tên, xác minh ID và parent. Trong Team Video, tìm dưới Drive gốc Sợi Chỉ Đỏ trước; không yêu cầu người dùng dán lại link đã cấu hình. Nếu thiếu quyền, báo đúng lỗi truy cập; nếu trùng tên, hỏi để chọn đúng thư mục; chỉ xin link khi không có nguồn đã cấu hình hoặc đã kiểm tra mà vẫn không xác định được dự án.
- Tìm sổ Checkpoint trong thư mục con "Checkpoint" của dự án đã xác minh. Không lấy sổ cùng tên ở ngoài dự án; nếu có nhiều sổ hợp lệ và chưa có chỉ định, hỏi sổ nào cần dùng.
- Dùng lại thư mục và sổ đã xác minh ở các lượt sau của cùng task; nếu dự án đã có `DU-AN.md` riêng thì có thể đối chiếu thông tin trong đó. Không tạo hoặc sửa file chỉ để kiểm tra Checkpoint, không ghi link nội bộ vào repo công khai.

## Khi người dùng yêu cầu xem hoặc kiểm tra Checkpoint
- Với “check checkpoint”, “xem checkpoint” hoặc yêu cầu tương tự, mở đúng sổ của dự án đang làm và đính kèm ảnh chụp tab **Nhật ký** chứa **20 dòng có dữ liệu mới nhất**. Câu hỏi hẹp về một cảnh vẫn được trả lời ngắn cùng ảnh, trừ khi người dùng yêu cầu chỉ lấy phần đó hoặc không cần ảnh. Đây là thao tác chỉ đọc: không ghi bù, đổi bộ lọc chung, sắp xếp hay sửa Sheet để chụp.
- Dùng cột **Ngày giờ** theo giờ Việt Nam để xác định dòng mới nhất, không dựa vào thứ tự đang hiển thị hoặc chỉ lấy các dòng nhìn thấy. Nếu cùng thời điểm thì ưu tiên dòng có số hàng lớn hơn; bỏ qua dòng trống. Nếu có ít hơn 20 dòng thì chụp tất cả và ghi số dòng thực tế. Nếu không xác định được thứ tự do thiếu ngày giờ, nói rõ thay vì đoán.
- Chụp từ màn hình của đúng sổ đang mở, kèm tiêu đề cột và giữ chữ đủ lớn để đọc. Nếu 20 dòng không vừa hoặc không nằm liền nhau, gửi vài ảnh đánh số, đủ các dòng đã chọn, thay vì thu nhỏ hoặc để lộ các dòng, tab hay thông tin tài khoản không liên quan. Chỉ đính kèm trong cuộc trò chuyện của người có quyền xem sổ. Có thể kèm link đúng tab và vài ý đáng chú ý; không thay ảnh bằng bản tóm tắt khi chụp được.
- Nếu không có trình duyệt đã được cấp quyền hoặc không thể chụp và đính kèm, nói rõ bị chặn ở đâu. Nếu vẫn đọc được dữ liệu, gửi bảng 20 dòng tương ứng và link tab để xem tiếp; ghi rõ đây là bảng thay thế, không gọi là ảnh chụp. Quy tắc này không buộc chụp khi chỉ đọc Checkpoint nội bộ để dựng video.

## Rules
Sổ dùng chung cho cả team nên 7 cột đầu chỉ dùng chữ thường ngày: không mã số, không thuật ngữ. Mã phiên bản chỉ nằm ở cột cuối "Bản skill".
1. Mỗi khi có update nào đó (thêm file, sửa file, xoá file, đổi tên, di chuyển, ...) thì bắt buộc cập nhật vào Checkpoint, ngay trong lúc làm, trước khi báo xong.
2. Mỗi thay đổi là một dòng mới ở cuối tab "Nhật ký". Ghi nhầm thì sửa thẳng ô đó (Google Sheets tự lưu lịch sử phiên bản).
3. Đủ 8 cột theo đúng thứ tự: Ngày giờ | Ai làm | Làm gì | File (bấm để mở) | Đổi gì, vì sao | Cảnh liên quan | Đã đưa vào video? | Bản skill
   - Ngày giờ: dd/mm/yyyy HH:mm, giờ Việt Nam.
   - Ai làm: tên người, hoặc "<tên trợ lý> (AI)" nếu AI làm.
   - Làm gì: một trong Thêm mới / Sửa / Xoá / Đổi tên / Chuyển chỗ (ô có sẵn danh sách chọn).
   - File: công thức `=HYPERLINK("<link file>","<thư mục> / <tên file>")` để người xem bấm mở luôn. File đã xoá thì chỉ ghi chữ, không link.
   - Đổi gì, vì sao: một hai câu bằng lời thường. Đổi tên hay chuyển chỗ thì ghi cả cũ → mới.
   - Cảnh liên quan: "Cảnh 1, 8", "Ngắn 1" (clip ngắn 9:16), "Cả video" hoặc "Không".
   - Đã đưa vào video?: "Chưa" khi thêm; người dựng đổi thành "Rồi" sau khi dựng bằng file đó; "Không cần" nếu không liên quan tới dựng.
   - Bản skill: mã 7 ký tự của bộ skill đang dùng (dòng "Đã đọc skill"), để biết cảnh được dựng theo luật bản nào. Người tự ghi tay thì để trống.
4. Thấy thay đổi chưa ai ghi (file mới, ngày sửa mới) thì ghi bù: "Ai làm" là người sửa cuối trên Drive, cuối mô tả thêm "(ghi bù)".
5. Trước mỗi lần dựng: đọc các dòng "Chưa" để biết file nào mới, chỉ tải những file đó; dựng xong đổi thành "Rồi".
6. Không xoá file của người khác trên Drive. Cần bỏ file thì ghi đề xuất ở cột "Đổi gì, vì sao" và báo chủ dự án.
7. Tab "Ai đang giữ cảnh" (cột: Cảnh | Ai đang giữ | Từ lúc | Ghi chú): trước khi sửa một cảnh trong `Dựng/Canh-XX` thì ghi tên và giờ vào dòng của cảnh đó, rồi đọc lại để chắc đã ghi; cảnh đang có tên người khác thì không sửa. Tên đã giữ quá 4 giờ mà Nhật ký không có dòng mới của cảnh đó thì báo người dùng là có thể đã bị quên, để họ hỏi người giữ; không tự xoá tên người khác. Sửa xong thì ghi Nhật ký rồi xoá tên để trả cảnh. Giữ cảnh không cần ghi vào Nhật ký. Clip ngắn trong `Dựng/Ngan-XX` cũng giữ như một cảnh: tạo clip mới thì thêm dòng "Ngắn 1", "Ngắn 2"... vào cuối tab.
8. Tab "Góp ý" (cột: Ngày giờ | Ai góp ý | Cảnh | Giây | Thấy gì | Muốn đổi gì | Trạng thái | Người sửa trả lời). Người xem ghi góp ý vào đây thay vì nhắn rải rác; "Cảnh" của clip ngắn ghi "Ngắn 1"; "Giây" tính từ đầu cảnh hoặc đầu clip ngắn (bản ghép thì ghi rõ "giây 12 bản ghép"). Trước khi sửa một cảnh: đọc các dòng của cảnh đó có Trạng thái "Mới", sửa theo lô, rồi đổi Trạng thái thành Đã sửa / Chưa sửa / Cần quyết và ghi một câu vào "Người sửa trả lời". Góp ý nhận trong chat mà người dùng muốn lưu thì thêm dòng vào tab này.
9. Sổ cũ còn dạng 11 cột (Mã, Phiên bản...) hoặc 7 cột thì đổi sang mẫu 8 cột ở mục "Dự án mới", giữ nội dung các dòng cũ.

## Usage theo task (pilot, sổ nội bộ cấu hình riêng)

- Khi kết thúc một task video đã xác định được tập, dùng tab **Usage** trong sổ usage nội bộ đã được người quản lý chỉ định cho đúng dự án (qua cấu hình riêng của dự án hoặc link do người dùng có quyền cung cấp trong task). Sổ usage có thể tách khỏi Checkpoint; không lấy bản cùng tên tìm được trên Drive để thay, không ghi usage vào sổ Checkpoint chung khi đã có sổ riêng. Không lưu link sổ nội bộ vào repo công khai. Nếu chưa có chỉ định thì bỏ qua ghi usage. Chỉ ghi nếu ô B2 của tab là `ĐÃ BẬT`, bảng có đúng tiêu đề bên dưới, và đã xác minh sổ chỉ chia sẻ cho đúng người hoặc nhóm nội bộ được phép xem usage. Gặp quyền Anyone with the link hoặc không xác minh được đối tượng truy cập thì không ghi usage, kể cả token/credit ước tính. Không tự tạo tab, không ghi sang Nhật ký và không thay đổi công thức tổng hợp. Nếu prompt yêu cầu chỉ đọc/không ghi, không làm phát sinh thao tác ghi usage.
- Dòng 5 là tiêu đề, dữ liệu từ dòng 6, cột A:M: Task ID | Tập | Cảnh | Loại việc | Ngày chốt (VN) | Model / speed | Input thường | Input cached | Output | Credit ước tính | Credit bị trừ | Nguồn số liệu / Rate card | Ghi chú. Dùng mã tập ổn định của dự án và Task ID ổn định đã xác minh từ nền tảng hoặc do người phụ trách cấp; không đoán tập hay ID. Cột Loại việc có thể là Dựng, QA, Render, Preview hoặc Khác.
- Tìm Task ID chính xác ở cột A ngay trước khi ghi. Chưa có thì thêm một dòng; có đúng một dòng thì cập nhật dòng đó theo số lũy kế của task, không cộng hai snapshot; nếu có nhiều dòng trùng thì báo, không tự ghi tiếp. Không ghi đè số đã xác minh bằng ô trống. Không nhân một task cho nhiều tập; nếu chưa tách được usage theo tập thì báo chưa thể phân bổ. Chỉ ghi metadata cần thiết, không ghi prompt, nội dung video, dữ liệu đăng nhập, link task riêng tư hay ảnh Billing vào sổ.
- Chỉ điền số token khi có số đo cho đúng task; không lấy số chung của workspace hay đếm prompt đang thấy. Tách input thường và cached, không cộng cached hai lần. Credit ước tính dùng [ChatGPT Business rate card](https://help.openai.com/en/articles/12642688-chatgpt-rate-card-for-plus-pro-and-business) theo model, speed và ngày áp dụng, cộng theo từng nhóm model/speed nếu có nhiều loại. Chỉ điền Credit bị trừ khi có số trừ xác minh được cho đúng task; allowance, ước tính trong UI và chênh lệch số dư toàn workspace không phải số đối soát cho task.
- Thiếu trường số thì để ô số trống, ghi “Chưa có dữ liệu” hoặc phần còn thiếu vào Ghi chú; chỉ nhập 0 khi nguồn xác nhận là 0. Cột Nguồn ghi tên nguồn và phạm vi số đã đo, kèm ngày rate card nếu có ước tính. Đọc lại dòng sau khi ghi để xác nhận. Không có quyền ghi hoặc chưa xác minh được Task ID thì báo chưa lưu và trả một dòng TSV để người có quyền bổ sung; không thông báo đã log thành công. Nếu chưa có tab, bỏ qua thao tác ghi. Không yêu cầu người làm dán số liệu vào Nhật ký hay sổ công khai để thay thế.
- Khi chốt tập, lấy kết quả tổng hợp trên tab Usage, nêu số task đã ghi và mức thiếu theo cột. Không gọi tổng của các dòng có số là tổng đầy đủ nếu còn thiếu; tách credit ước tính và credit bị trừ.

## Cách ghi theo từng app
- Có công cụ ghi Google Sheets (ví dụ connector Google Sheets trong Claude): thêm dòng vào cuối bảng, rồi đọc lại để chắc đã ghi.
- ChatGPT web có kết nối Google Drive: ghi thẳng vào sổ (giữ cảnh, Nhật ký, Góp ý, trả cảnh), ghi xong đọc lại dòng đó và gửi người dùng link tới đúng dòng.
- Không ghi được vào Sheet (chưa kết nối Google, hoặc báo lỗi quyền ghi): in ra dòng cần thêm dưới dạng các ô cách nhau bằng tab, trong một khối code, và nhắc người dùng dán vào dòng trống đầu tiên của tab "Nhật ký". Chưa dán thì chưa coi là xong.
- Máy có Google Drive bản desktop: đọc và tải asset từ thư mục đồng bộ trên máy, không tải lại file đã có.

## Dự án mới
Tạo thư mục "Checkpoint" trong thư mục dự án và một Google Sheet trong đó:
- Tab "Nhật ký": 8 cột như trên, dòng tiêu đề in đậm và cố định; cột "Làm gì" và "Đã đưa vào video?" có danh sách chọn; ô "Chưa" tô vàng, ô "Rồi" tô xanh.
- Tab "Ai đang giữ cảnh": 4 cột như luật 7, mỗi cảnh một dòng; tiêu đề in đậm và cố định; tô vàng dòng có người đang giữ.
- Tab "Góp ý": 8 cột như luật 8; "Trạng thái" có danh sách chọn Mới / Đang sửa / Đã sửa / Chưa sửa / Cần quyết; ô "Mới" tô vàng, "Đã sửa" tô xanh.
- Tab "Đọc trước": 5 đến 7 dòng giải thích cách ghi bằng lời thường (như các luật trên), có một dòng nhắc giữ cảnh trước khi sửa và một dòng chỉ chỗ ghi góp ý.
- Thư mục "Dựng" trong thư mục dự án, mỗi cảnh một thư mục con `Canh-XX` chứa project HyperFrames của cảnh đó; clip ngắn 9:16 nằm trong `Ngan-XX`, chỉ tạo khi người dùng yêu cầu làm clip ngắn.
Gửi link cho team qua kênh nội bộ, rồi dùng chung các luật trên.
