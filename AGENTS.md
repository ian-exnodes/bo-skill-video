# Bộ quy trình Team Video

Chỉ khi người dùng hoặc cấu hình riêng bật thử nghiệm nhiều workspace, đọc [hướng dẫn pilot](cross-workspace/README.md) trước. Trong chế độ này, ưu tiên giới hạn chỉ đọc, giữ cảnh và bàn giao ở đó khi có khác biệt. Khi sửa quy trình pilot, cập nhật tài liệu DEV theo mục bảo trì.

Gốc của bộ quy trình là thư mục chứa file này. Trên Cloud có thể là thư mục repo hiện tại hoặc thư mục con `bo-skill-video/`. Trên Desktop có thể là `~/.bo-skill-video/`. Dùng một checkout đã xác minh, không trộn hai bản.

## Khi người dùng gọi Team Video hoặc yêu cầu PDCA cho video

Đọc [.agents/skills/team-video/SKILL.md](.agents/skills/team-video/SKILL.md) và [pdca/README.md](pdca/README.md). Phiên chính là Supervisor. Khi có yêu cầu dùng subagent, giao phần độc lập theo mô tả trong `.codex/agents/`, chờ kết quả và tích hợp theo thứ tự. Trên Cloud đọc trực tiếp các tệp này. Nếu thiếu khả năng phân việc thì báo rõ và chạy tuần tự. Khi chỉ thử setup, dùng dữ liệu mẫu, không cần kết nối Drive.

## Khi thao tác với video hoặc Drive

Đọc lại các tệp cần thiết mỗi lần nhận yêu cầu. Bắt đầu bằng [quy trình HyperFrames](skills/quy-trinh-video-hyperframes/SKILL.md). Trên Cloud đọc thêm [PROMPT-CHATGPT.md](PROMPT-CHATGPT.md).

- [Preview](skills/hyperframes-preview-lan/SKILL.md) dùng thẻ web riêng trên Cloud, LAN chỉ trên máy local. Chỉ render khi người dùng yêu cầu.
- [Checkpoint](skills/checkpoint-drive-du-an-video/SKILL.md) quản lý người giữ cảnh, phiên bản và Nhật ký.
- [QA-QC](skills/qa-qc-video/SKILL.md) kiểm playback, đối chiếu tập và lưu hồ sơ đúng phạm vi.
- Khi cần, đọc [SFX](skills/sound-design-sfx/SKILL.md) hoặc [clip dọc](skills/xuat-video-ngan-9x16/SKILL.md).

Repo công khai. Không commit nội dung dự án, tên thành viên, link Drive, nhật ký chạy hay thông tin xác thực.
