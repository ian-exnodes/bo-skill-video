# Thiết lập Team Video một lần trên mỗi workspace

Dành cho nhánh thử nghiệm. Mỗi người dùng tài khoản có quyền truy cập của mình. Không cần quyền ghi GitHub. Giữ link dự án, tên người, thông tin đăng nhập và tệp nội bộ ngoài repo công khai.

## 1. Kết nối tài khoản
Trên web hoặc desktop, vào workspace sẽ làm việc. Kết nối Drive và GitHub khi được yêu cầu. Mở thử thư mục DEV và kiểm tra đúng tài khoản. Nếu thiếu quyền, dừng ở phần đó và báo người phụ trách. Không đổi chia sẻ.

## 2. Lưu quy tắc trong Project
Tạo hoặc mở ChatGPT Project tên **Team Video**, vào **… → Project settings → Instructions**. Thay các phần trong ngoặc vuông theo cấu hình riêng, lưu đoạn dưới một lần. Giữ các hướng dẫn khác đã có. Project chỉ áp dụng hướng dẫn cho chat trong Project.

> Bật Team Video nhiều workspace. Trả lời bằng tiếng Việt. Mỗi task mới xác minh HEAD của nhánh pilot/cross-workspace tại ian-exnodes/bo-skill-video qua GitHub. Đọc AGENTS.md, cross-workspace/README.md, PROMPT-CHATGPT.md và quy trình liên quan tại đúng SHA. Nếu checkout cũ, lấy bản sạch riêng, giữ nguyên việc đang dở. Không xác minh được thì báo lỗi, không tự dùng bản cũ.
>
> Dùng Drive của tôi. Gốc [link gốc nội bộ]
>
> DEV [link DEV nội bộ]
>
> [tên tập] chỉ xem. Dùng Web Preview riêng của task, không tự xuất MP4 hay sửa quyền. Không ghi Drive trừ khi tôi yêu cầu thử trong thư mục [thư mục thử] thuộc DEV. Khi tôi nói “Kiểm tra Team Video”, báo nhánh, SHA, quyền đọc DEV và [tên tập], công cụ sẵn có và phần chưa kiểm. Không ghi, không nhận cảnh.

## 3. Chuẩn bị Cloud Environment
Mở **Work in → Cloud → Select environment → Create environment**. Có thể đi từ **Settings → Codex Cloud → Environments**. Chọn repo **ian-exnodes/bo-skill-video**, bấm **Get started** và yêu cầu trong phiên thiết lập như sau.

> Chuẩn bị Cloud Environment riêng tên Team Video cho repo ian-exnodes/bo-skill-video. Kiểm tra nhánh pilot/cross-workspace từ GitHub trong checkout sạch, giữ nguyên main. Chuẩn bị Node.js từ 22, Python 3, Git, FFmpeg, FFprobe, HyperFrames và GSAP theo nhu cầu dựng. Ghi lại những bước cài đã kiểm vào Install script. Kiểm tra phiên bản và báo riêng mức sẵn sàng cho xem HTML và dựng video. Chỉ dùng dữ liệu mẫu. Không tải dữ liệu dự án, lưu token, sửa repo hay ghi Drive. Báo rõ lỗi hoặc phần chưa kiểm trước khi tôi Publish.

## 4. Lưu và Publish
Kiểm báo cáo, xem lại file và quyền trước khi Publish. Ưu tiên môi trường riêng, không đưa tài sản dự án hay thông tin đăng nhập vào bản chụp môi trường. Chỉ cần HTML độc lập cùng tài nguyên và server để thử xem. Thiếu HyperFrames hoặc GSAP thì chưa xác nhận dựng được. Lưu thay đổi, bấm **Publish**, đợi **Environment published**. Nếu không thấy tùy chọn tạo hoặc xuất bản, kiểm tra quyền workspace.

## 5. Thử từ task mới
Vào Project Team Video, tạo chat mới, chọn **Work in → Cloud** và môi trường **Team Video**. Chỉ gõ **Kiểm tra Team Video**. Đối chiếu nhánh, SHA thật, quyền đọc và công cụ theo [quy trình pilot](README.md). Lặp lại ở một chat mới thứ hai không kèm prompt hay link. Nếu không nhận hướng dẫn, kiểm tra Project đang mở và môi trường đã chọn. Nếu giao diện không hỗ trợ cả hai, báo giới hạn trước khi xác nhận dùng lại.

Sau đó yêu cầu xem một cảnh chỉ đọc. Kiểm hình, phát, dừng, tua, tiếng trên HTTPS của chính task. Phân biệt kiểm tra truy cập, xem và dựng. Không coi một lần xem hoặc một tài khoản là nghiệm thu hai workspace. Không yêu cầu nhận cảnh để kiểm tra setup.

## Khi thay đổi
- Mỗi task có thư mục làm việc riêng. Tiếp tục đúng task cũ để giữ bản sửa chưa bàn giao.
- Đổi cấu hình hoặc công cụ đã cài thì Edit, kiểm tra và Republish, sau đó thử ở task mới. Đổi hướng dẫn riêng thì sửa Project Instructions.
- Kiểm phiên bản quy trình mỗi task. Nếu đổi nhánh mặc định sau khi tích hợp, cập nhật tên nhánh trong cấu hình đã lưu. Không đổi mã ghim của bản bàn giao cũ.
- [Hướng dẫn Project](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) và [Cloud Environment](https://learn.chatgpt.com/docs/environments/cloud-environments).
