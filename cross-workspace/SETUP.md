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
> [tên tập] chỉ xem. Dùng Web Preview riêng của task, không tự xuất MP4 hay sửa quyền. Không ghi Drive trừ khi tôi yêu cầu thử trong thư mục [thư mục thử] thuộc DEV. Khi tôi nói “Kiểm tra Team Video”, chạy bash cross-workspace/install-cloud.sh --check ở gốc repo, báo nhánh, SHA, phiên bản HyperFrames và GSAP cùng quyền đọc DEV và [tên tập]. Thiếu một trong hai gói thì báo FAIL, yêu cầu sửa môi trường và Republish. Không ghi, không nhận cảnh.

## 3. Chuẩn bị Cloud Environment
Mở **Work in → Cloud → Select environment → Create environment**. Có thể đi từ **Settings → Codex Cloud → Environments**. Chọn repo **ian-exnodes/bo-skill-video**, bấm **Get started** và yêu cầu trong phiên thiết lập như sau.

> Chuẩn bị Cloud Environment Team Video từ ian-exnodes/bo-skill-video. Xác minh và dùng nhánh pilot/cross-workspace trong checkout sạch, giữ nguyên main. Chuẩn bị Node.js từ 22, npm, Git, Python 3, FFmpeg và FFprobe. Bắt buộc cài cả HyperFrames 0.10.68 và GSAP 3.15.0. Từ gốc repo, chạy và lưu vào Install script lệnh bash cross-workspace/install-cloud.sh trên một dòng riêng. Nếu không tìm thấy script, kiểm tra lại nhánh. Script phải cài gói còn thiếu, kiểm tra CLI và GSAP, chuẩn bị Chrome và chạy cảnh mẫu. Nếu lệnh trả mã khác 0, sửa lỗi và chạy lại. Không báo đạt hoặc đề nghị Publish khi thiếu một trong hai gói hay cảnh mẫu chưa đạt. Báo hai phiên bản và kết quả cảnh mẫu. Không đưa dữ liệu dự án hoặc token vào bản lưu.

## 4. Kiểm tra trước khi Publish
Chạy từ gốc checkout pilot ngay trong bước cài của môi trường. Lưu lệnh này trong Install script. Đảm bảo lỗi được trả về cho bước thiết lập, không bỏ qua mã thoát.

```bash
bash cross-workspace/install-cloud.sh
```

- Script kiểm tra bản cục bộ, dùng npm cài bộ HyperFrames 0.10.68 và GSAP 3.15.0 khi thiếu hoặc sai phiên bản, kiểm CLI và phép nội suy GSAP. Chuẩn bị Chrome rồi chạy kiểm tra cảnh mẫu 4 giây của PDCA. Cần quyền tải gói và trình duyệt nếu chưa có trong cache.
- Chỉ Publish nếu lệnh thoát 0 và có dòng PASS cho cả công cụ lẫn cảnh mẫu. Dòng PASS riêng của thư viện chưa đủ. Nếu lỗi, sửa nguyên nhân và chạy lại. Chỉ xem HTML không xác nhận setup thành công.
- Kiểm tra quyền và tệp, giữ môi trường riêng, không lưu token hay dữ liệu dự án. Bấm **Publish** và đợi **Environment published**. Với môi trường cũ, chọn **Edit**, cập nhật Install script, chạy lại rồi **Republish**. Script không điều khiển nút Publish của nền tảng.

## 5. Thử từ task mới
Vào Project Team Video, tạo chat mới, chọn **Work in → Cloud** và môi trường **Team Video**. Chỉ gõ **Kiểm tra Team Video**. Đối chiếu nhánh, SHA thật, quyền đọc và công cụ theo [quy trình pilot](README.md). Lặp lại ở một chat mới thứ hai không kèm prompt hay link. Nếu không nhận hướng dẫn, kiểm tra Project đang mở và môi trường đã chọn. Nếu giao diện không hỗ trợ cả hai, báo giới hạn trước khi xác nhận dùng lại.

Sau đó yêu cầu xem một cảnh chỉ đọc. Kiểm hình, phát, dừng, tua, tiếng trên HTTPS của chính task. Phân biệt kiểm tra truy cập, xem và dựng. Không coi một lần xem hoặc một tài khoản là nghiệm thu hai workspace. Không yêu cầu nhận cảnh để kiểm tra setup.

## Khi thay đổi
- Mỗi task có thư mục làm việc riêng. Tiếp tục đúng task cũ để giữ bản sửa chưa bàn giao.
- Đổi cấu hình hoặc công cụ đã cài thì Edit, kiểm tra và Republish, sau đó thử ở task mới. Đổi hướng dẫn riêng thì sửa Project Instructions.
- Kiểm phiên bản quy trình mỗi task. Nếu đổi nhánh mặc định sau khi tích hợp, cập nhật tên nhánh trong cấu hình đã lưu. Không đổi mã ghim của bản bàn giao cũ.
- [Hướng dẫn Project](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) và [Cloud Environment](https://learn.chatgpt.com/docs/environments/cloud-environments).
