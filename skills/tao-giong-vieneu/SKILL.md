---
name: tao-giong-vieneu
description: Generate a draft Vietnamese voice-over WAV with a built-in VieNeu preset in Team Video Codex Cloud, only when explicitly asked to generate narration or dialogue.
---

# Tạo giọng nháp VieNeu trong Team Video

- Chỉ chạy khi người dùng yêu cầu tạo giọng. Preview, QA, chỉnh cảnh, hỏi tiến độ hoặc thiếu voice không tự kích hoạt TTS. Không chạy HyperFrames hay render MP4 chỉ để tạo WAV.
- Dùng đúng lời thoại hoặc kịch bản đã chỉ định và preset trong catalog VieNeu v0.2.1. Kiểm tra bằng `./vieneu voices --json` từ thư mục `$HOME/.local/share/team-video/vieneu/v0.2.1` trước khi gọi. Đức Trí là `duc_tri`. Không tự đổi preset, không clone hoặc tải mẫu giọng của người thật.
- Lưu lời thoại UTF-8 trong workspace của task, gọi `bash <đường-dẫn-skill>/scripts/speak.sh <preset-id> <text-file> <wav-mới>`. Dùng thư mục output riêng, chọn tên có cảnh và phiên bản nếu có. Trả file WAV để nghe/tải và ghi tên preset, VieNeu v0.2.1 Turbo Q8, 48 kHz. Không in lại lời thoại ra log hoặc đưa nội dung lên dịch vụ TTS bên ngoài.
- Không tự chèn vào timeline, ghi đè giọng thu hoặc đẩy lên Drive. Chỉ làm phần đó nếu được yêu cầu rõ; kiểm tra đúng cảnh, giữ voice thành track riêng và dùng skill checkpoint khi ghi Drive.
- Nếu báo chưa chuẩn bị, báo lỗi và xác minh đang ở task mới của environment đã publish. Không tự mở mạng, tự chạy cài đặt hoặc chuyển sang dịch vụ khác.

## Dành cho người quản lý khi setup Cloud

Chạy `bash <đường-dẫn-skill>/scripts/install.sh` từ snapshot skill đang thử trong giai đoạn setup. Script pin binary và model, tự thử một WAV tổng hợp trước khi đánh dấu sẵn sàng. Repo công khai chỉ chứa mã và hướng dẫn; không commit model, audio, script thoại, link Drive nội bộ hoặc secrets.

Miền dự kiến cho setup: `github.com`, `release-assets.githubusercontent.com`, `huggingface.co`, `cas-bridge.xethub.hf.co`, `cdn-lfs.hf.co`, `us.aws.cdn.hf.co`. Nếu gặp HTTP 403, ghi hostname thực tế và kiểm tra policy hiệu lực của đúng máy Cloud; không bật Internet không giới hạn. Lưu setup vào cấu hình, publish sau khi kiểm thử; kiểm tra task mới tạo WAV không tải thêm, và test tài khoản teammate. Không ghép vào startup vô điều kiện.
