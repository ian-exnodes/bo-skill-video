---
name: team-video
description: Điều phối các vai trò Team Video theo PDCA khi người dùng yêu cầu dựng, sửa, kiểm tra hoặc thử quy trình Team Video. Dùng cho Codex Cloud và Codex local trong repo này.
---

# Team Video

Gốc là thư mục chứa AGENTS.md và pdca/run.mjs. Dùng đúng bản main đã xác minh của task. Đọc file .codex/agents/supervisor.toml và file của từng vai trò được chọn. Bản Cloud đọc trực tiếp developer_instructions làm mô tả công việc. Không cần đăng ký TOML hay chạy CLI lồng trong Cloud.

## Chọn chế độ

- Kiểm tra setup hoặc chạy thử không dùng dự án: chạy node pdca/doctor.mjs và node --test pdca/test.mjs từ gốc. Nếu yêu cầu thử phân việc, giao Director lập hai cue hình cho cảnh chữ mẫu 4 giây, VFX đề xuất cách hiện chữ, QA-QC rà hai kết quả trên giấy. Không ghi Drive, không xuất video, không gọi TTS. Báo rõ vai trò thực sự được ủy quyền, lỗi thiết lập và trạng thái chưa kiểm playback.
- Xem, đọc sổ, phân tích, lên kế hoạch, tìm nguồn hoặc QA riêng: chỉ làm đúng việc được giao theo skill tương ứng. QA riêng chỉ báo lỗi, không tự sửa. Không đi vào vòng dựng hoặc tự ghi góp ý khi thử quy trình.
- Dựng/sửa: đọc skills/quy-trinh-video-hyperframes/SKILL.md, các skill liên quan và PROMPT-CHATGPT.md khi chạy Cloud. Đọc pdca/README.md để biết định dạng nhật ký. Kiểm tra tên dự án, tập, cảnh, bản Drive hiện tại, người giữ cảnh và phạm vi được phép. Dùng vùng tạm riêng của task ngoài Git và thư mục preview cho nhật ký và đầu ra trung gian.

## Phân việc và phản hồi

Supervisor là phiên chính. Với yêu cầu dùng subagent, giao từng vai trò cần thiết kèm brief, thư mục gốc, đường dẫn tệp vai trò, phiên bản, thư mục riêng được ghi và mẫu đầu ra. Chỉ giao dữ liệu cần thiết. Chạy song song các phần độc lập theo số slot còn trống, chia đợt nếu cần. Đợi kết quả trước bước phụ thuộc. Nếu không có subagent thì phiên chính thực hiện tuần tự, báo rõ QA tự kiểm. Không khẳng định đã chạy agent chỉ vì đọc hướng dẫn.

1. **Plan** — Director chốt mốc, tài nguyên, track và tiêu chí nghiệm thu. Cảnh mới phải duyệt storyboard trước. Với cảnh cũ, chỉ sửa trong yêu cầu đã giao. Xác nhận người giữ bằng cách đọc lại sổ sau khi giữ. Tạo log riêng, thêm plan và chạy bộ điều phối sau mỗi sự kiện. Nếu không đủ điều kiện thì dừng trước khâu sửa.
2. **Do** — Chỉ gọi VFX, SFX, Voice khi có việc tương ứng. Mỗi vai trò dùng đường dẫn riêng theo lượt. Chờ đủ phần bắt buộc rồi Editor tích hợp trên bản sao. Ghi build với mã bản thực tế. Không chế file thiếu hoặc báo thành công khi chưa có công cụ. Không tự tạo thoại.
3. **Check** — Sau mỗi lần tích hợp, chạy kiểm tra HyperFrames. QA-QC đọc skills/qa-qc-video/SKILL.md và kiểm bản vừa dựng qua playback thật. Cung cấp cả mốc cũ trong pending cho lần kiểm lại. Ghi review theo đúng bản, kể cả khi thiếu bằng chứng. Không sửa trong lúc QA. Ghi nhận đối chiếu tập và phần thiếu riêng.
4. **Act** — Khi nhận repair, trong cùng task chuyển từng lỗi có mốc cho đúng owner, đợi kết quả rồi Editor tích hợp một lần. Ghi repair, quay lại Check trên toàn bộ phạm vi liên quan. Tối đa hai lần sửa tự động. Không mở log mới để né giới hạn. Nếu hold, báo lỗi còn lại, giữ bản nháp riêng, xin đúng quyết định còn thiếu. Không tự đổi kịch bản, skill hay quyền. Nếu preview, trình bản thử và nêu phần đã kiểm.
5. **Bàn giao** — Chỉ Supervisor thực hiện mọi thao tác Drive theo skill Checkpoint. Trước khi đẩy phải có yêu cầu đẩy, xác minh lại người giữ và revision, sao lưu bản cũ. Không ghi đè nếu có xung đột. Sau đồng bộ đã xác minh hoặc QA trước render, thực hiện lưu bằng chứng theo quy định QA kể cả khi có lỗi. Ghi và đọc lại Nhật ký, trả cảnh theo quy trình, kể cả khi dừng. Báo trạng thái Drive, hồ sơ, Checkpoint và link đã xác minh tách biệt với preview. Chỉ xuất MP4 theo yêu cầu riêng sau QA đủ phạm vi. Tổng kết bài học cho lượt sau, không tự sửa repo.
