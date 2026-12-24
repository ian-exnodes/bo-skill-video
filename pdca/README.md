# Dùng Team Video trên Codex Cloud

## Bắt đầu một task

Chọn **Work in → Cloud** trên web hoặc desktop, hoặc **Codex** trên điện thoại. Chọn môi trường chứa repo `ian-exnodes/bo-skill-video` nhánh `main`. Mỗi người dùng tài khoản của mình. Dán câu dưới đây để kiểm tra lần đầu.

> Team Video, đọc AGENTS.md và .agents/skills/team-video/SKILL.md. Kiểm tra setup, đối chiếu HEAD với main trên GitHub và thử phân việc bằng subagent với cảnh chữ mẫu. Báo vai trò nào thực sự chạy. Không dùng Drive, không render.

Khi làm việc, thay phần trong ngoặc bằng dữ liệu riêng trong chat.

> Team Video, dùng các subagent cần thiết theo PDCA. Dự án [link Drive], tập [mã], cảnh [mã], người giữ [tên]. Sửa [mốc và yêu cầu]. Cho QA-QC kiểm lại và sửa lỗi kỹ thuật trong phạm vi đã giao tối đa hai vòng. Chỉ gửi preview, chưa đẩy bản dựng, không xuất MP4.

Chỉ muốn xem thì nói “Team Video, chỉ mở preview cảnh [mã] từ [link]”. Chỉ muốn đánh giá thì nói “Team Video, chỉ QA-QC cảnh [mã], liệt kê lỗi theo timecode, không sửa”.

## Chuẩn bị cho nhóm

1. Trên web hoặc desktop mở **Settings → Codex Cloud → Environments**. Chọn **… → Edit** ở môi trường hiện có hoặc **Create environment**. Thêm repo trên. Cấu hình để mỗi task đọc AGENTS.md ở gốc repo. Không cài bộ Desktop vào Cloud.
2. Yêu cầu bước setup chuẩn bị Node 22+, Git, FFmpeg/ffprobe và HyperFrames CLI cùng skill HyperFrames. Giữ cấu hình preview đang dùng. Từ gốc repo chạy các lệnh sau. Hai lệnh đầu không dùng mạng, không đụng dự án. Lệnh cuối kiểm tra CLI đã cài theo quy trình dựng.
   ```sh
   node pdca/doctor.mjs
   node --test pdca/test.mjs
   npx --no-install hyperframes --version
   ```
   Kiểm tra trình duyệt thật trong VM Linux trước khi publish bằng `bash pdca/check-cloud.sh /duong/dan/gsap.min.js`. Chuẩn bị Chromium hoạt động được, HyperFrames và GSAP trong bước cài đặt. Có thể dùng `npm install --no-save --package-lock=false hyperframes@0.10.68 gsap@3.15.0` tại gốc repo này nếu chưa có, rồi chạy `bash pdca/check-cloud.sh`. Script tạo cảnh chữ chuyển động 4 giây trong thư mục tạm và dọn sau khi kiểm. Nếu Chromium chỉ có lệnh khởi chạy nhưng thiếu binary, cài bản đầy đủ và kiểm tra đường dẫn trình duyệt trước khi chạy lại. Không lưu đường dẫn tạm của một task vào cấu hình chung.

   Core chỉ kiểm tra Node và tệp. null nghĩa là chưa xác nhận. cachedMain là bản tham chiếu cục bộ, cần so với main thật qua GitHub. Nếu lệch, kiểm tra thay đổi trong task, lấy checkout sạch đúng main mà không xoá việc dở. Đừng coi kết quả test là xác nhận Drive, playback hay quyền của thành viên.
3. Xem lại tệp, kết nối và bí mật trước khi chia sẻ. Không đưa dữ liệu dự án, bản giữ cảnh, khoá, tài khoản cá nhân hay model riêng vào ảnh môi trường dùng chung. Lưu và **Publish** hoặc **Republish** khi đổi cấu hình. Trong workspace Enterprise có quyền chia sẻ, chọn **Privacy → Who can use → workspace** nếu phạm vi đó phù hợp. Nếu workspace rộng hơn nhóm được phép, không mở rộng quyền chỉ để chạy thử. Nếu không có lựa chọn chia sẻ, từng thành viên có thể dùng môi trường cá nhân chứa cùng repo hoặc Default environment có quyền lấy repo.
4. Mỗi thành viên mở task mới và chạy câu kiểm tra. Kiểm tra riêng kết nối GitHub và quyền đọc/ghi Drive bằng tài khoản thành viên, cùng khả năng phát và tua một cảnh mẫu được phép. Task cũ giữ trạng thái riêng. Không chuyển link HTTPS riêng của task thành đường dẫn chung của nhóm. Không cần Mac cá nhân chạy để duy trì task Cloud.
5. TOML trong [thư mục vai trò](../.codex/agents/) có thể dùng làm custom agent cho Codex local ở repo này. Trên Cloud, [hướng dẫn điều phối](../.agents/skills/team-video/SKILL.md) dùng nội dung tệp để giao việc cho subagent sẵn có. Nếu không có, chạy tuần tự. Team Video không cài máy chủ liên tục hoặc tự cấp quyền. Muốn dùng VieNeu-TTS phải có runtime, model, quyền dùng và yêu cầu rõ ràng.

[Tài liệu môi trường](https://learn.chatgpt.com/docs/environments/cloud-environments) · [Tài liệu subagent](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Nhật ký điều phối cho Supervisor

Dùng một tệp JSON riêng ở thư mục tạm ngoài Git cho mỗi cảnh và brief. Chạy `node pdca/run.mjs "$LOG"` sau khi thêm từng sự kiện, với LOG là đường dẫn tệp. Công cụ đọc lại chuỗi sự kiện, kiểm điều kiện và trả bước tiếp theo cho Supervisor. Nó không tự gọi AI, kiểm hình/tiếng, ghi Drive hay xác minh lời khai. Mã thoát 0 có bước tiếp theo, 1 dữ liệu sai, 2 dừng chờ xử lý. Không dùng mã 0 để tự động render hoặc đẩy. Khi dừng, bảo toàn log, kiểm tra lại quyền và bản nguồn trước khi tiếp tục.

Ví dụ giả lập trong [example.json](example.json) minh họa một lần phát hiện SFX lệch, sửa rồi kiểm lại. Chạy `node pdca/run.mjs pdca/example.json` sẽ trả preview. Không dùng các giá trị mẫu làm bằng chứng thật.

| Bước trả về | Việc cần làm trước khi thêm sự kiện cùng tên |
|---|---|
| plan | Director ghi scope, tracks chỉ gồm vfx, sfx, voice nếu cần. approved và lockVerified chỉ đúng khi đã xác minh thực tế. |
| build | Đợi các track, Editor tích hợp cuối cùng. version là mã bản cụ thể từ manifest nội dung đã dựng, gồm cả asset. |
| review | QA trả đúng version, coverage, evidence tham chiếu quan sát thật, played, audioChecked, checkPassed và issues. Sau sửa cần rechecked cho mốc cũ. Với cảnh câm, xác nhận chủ đích và kiểm tra không có tiếng ngoài ý muốn. |
| repair | Chuyển pending cho owner, tích hợp lại rồi ghi base, version mới và change. |
| hold | Dừng tự sửa, báo reason và pending. Chỉ tiếp tục khi điều kiện thiếu đã được giải quyết và kiểm lại. |
| preview | Báo phạm vi đã kiểm và notes. Không đồng nghĩa đã xuất hoặc đã lưu. |

Mỗi issue có at (mốc từ đầu cảnh hoặc bản ghép), detail (mức độ, hiện tượng, đề xuất), kind. Dùng fix cho lỗi cần sửa kèm owner (editor, vfx, sfx hoặc voice) và inScope. Dùng decision khi cần người duyệt hoặc chưa xác minh, note cho nhận xét không chặn. Khi chưa xem được, ghi played=false, không bịa mốc. Giữ riêng nhận xét so tập theo quy định QA. maxFixes mặc định 2, cho phép giảm đến 0.
