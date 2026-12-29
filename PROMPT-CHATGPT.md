# Làm video trên ChatGPT web (Codex Cloud + Màn hình làm việc)

Nếu đã bật thử nghiệm nhiều workspace, áp dụng [quy trình pilot](cross-workspace/README.md) trước các bước dưới đây. Với HTML độc lập, chỉ xem hoặc nhận xét trong chat thì không cài CLI và không ghi sổ. Không ghi đè bản chính trong pilot.

Khi đã mở repo trong Cloud, dùng chính checkout hiện tại sau khi đối chiếu với main. Các đường dẫn bắt đầu bằng `bo-skill-video/` bên dưới tính từ thư mục cha của repo. Nếu đang đứng tại gốc repo, bỏ tiền tố đó và dùng `git rev-parse --short HEAD`. Không clone lồng nhau. Khi gọi Team Video, đọc [.agents/skills/team-video/SKILL.md](.agents/skills/team-video/SKILL.md) và [hướng dẫn PDCA](pdca/README.md). Chạy thử phân vai trên dữ liệu mẫu không yêu cầu Drive hay HyperFrames.

File này dành cho trợ lý chạy trên máy cloud của ChatGPT web, khi người dùng không cài gì trên máy họ. Người dùng dán một câu ngắn kiểu:

> Dự án: [tên thư mục Drive dự án]. Tên mình để ghi sổ: [tên]. Việc: [việc muốn làm, để trống thì chỉ kiểm tra setup]. Chạy `git clone --depth 1 https://github.com/ian-exnodes/bo-skill-video bo-skill-video`, đọc `bo-skill-video/PROMPT-CHATGPT.md` và làm theo.

Dùng tiếng Việt, lời thường. Làm việc trong Codex Cloud và Màn hình làm việc của chat, dùng kết nối Google Drive của chat.

## Luật số 1: đọc skill trước khi tính làm gì
- Trước khi lên kế hoạch hay làm bất cứ việc gì, và lại một lần nữa ở **mỗi yêu cầu mới** sau đó, mở và đọc lại SKILL.md của skill liên quan trong `bo-skill-video/skills/`.
- Dòng đầu mỗi câu trả lời: `Đã đọc skill: <tên skill> (bản <mã 7 ký tự>)`. Mã: `git -C bo-skill-video rev-parse --short HEAD`.
- Skill và lời dặn của người dùng khác nhau thì hỏi trước khi làm.

## 0. Lấy luật của team (mỗi chat mới làm lại, vì máy cloud bắt đầu trống)
- Thư mục home của máy cloud thường chỉ đọc, nên không chạy lệnh cài `cap-nhat.mjs`. Bộ skill đã nằm ở `./bo-skill-video` (người dùng dặn clone); chưa có thì clone như câu trên. Báo người dùng mã bản đang dùng.
- Đọc `quy-trinh-video-hyperframes` để chọn skill theo yêu cầu. Khi được nhờ xuất Shorts, Reels, TikTok, “tóp tóp” hoặc clip 9:16, đọc `xuat-video-ngan-9x16` trước khi chuẩn bị bản xuất; chỉ render khi người dùng yêu cầu xuất. Khi cần SFX đọc `sound-design-sfx`; sau khi chỉnh cảnh hoặc trước render MP4 đọc `qa-qc-video`. Chỉ xem preview/Checkpoint không cần QA/QC đầy đủ. Chỗ nào skill nói "Google Drive bản máy tính", "Terminal", "link LAN" hay `~/.bo-skill-video` thì làm theo cách cloud trong file này.
- Khi mở preview, dựng hoặc sửa thật, kiểm tra `node --version` (từ 22 trở lên) và `npx --yes hyperframes --version`, rồi `npx --yes hyperframes skills` và đọc skill `hyperframes`. Lỗi thì báo người dùng rồi dừng.

## 1. Setup và tìm đúng bản
- Tìm thư mục Drive dự án người dùng nêu. Bản dựng nằm trong `Dựng/Canh-XX` (clip full 16:9) và `Dựng/Ngan-XX` (clip ngắn 9:16, chỉ có khi người dùng đã yêu cầu). Tra các thư mục kịch bản, nhân vật, đạo cụ, nền khi việc cần đến.
- Mở sổ Checkpoint trong thư mục con `Checkpoint`. Đọc tab "Đọc trước", tab "Ai đang giữ cảnh", các dòng mới nhất của "Nhật ký" và các góp ý "Mới" trong tab "Góp ý" liên quan đến việc được giao. Đọc `AGENTS.md` và `CACH-MO.txt` trong thư mục cảnh nếu có.
- Tải thư mục cảnh vào workspace, giữ nguyên cây thư mục, tên file và đường dẫn tương đối. Đã có bản làm việc trên cloud thì kiểm tra thay đổi cục bộ trước khi lấy bản mới.
- Người dùng chỉ nhờ setup: báo đã truy cập được những gì, còn thiếu kết nối, quyền hay file nào. Setup và xem thử chỉ cần quyền đọc.

## 2. Xem bản dựng và góp ý
- Mặc định dùng thẻ **Xem trước trang web** (Web Preview) của đúng Codex Cloud task khi xem cảnh, góp ý dựa trên video hoặc chỉnh sửa. Không lấy **Màn hình làm việc** làm cách gửi cho người xem. Khi sửa, mở bản gốc trước và bàn giao preview của bản mới; khi góp ý, kèm thẻ và timecode. Đọc góp ý đã có trong sổ mà không cần xem video thì chỉ đọc Checkpoint.
- Giữ preview HTML, không render MP4 chỉ để xem thử. Nếu cảnh có `watch.html`, chạy HTTP server trong đúng thư mục cảnh trên VM của task, giữ tiến trình chạy và ghi lại cổng thật (ví dụ `8766`). Chỉ phục vụ thư mục cảnh, không phục vụ cả workspace. Khi cần kiểm composition/timeline, dùng `npx hyperframes preview` và lấy cổng mà lệnh báo.
- Kiểm tra `watch.html` và asset chính trả HTTP 200 từ trong VM. Sau đó mở **HTTP Previews** của chính task, thêm cổng server nếu chưa có, chọn **Apply to this chat**, rồi mở `/watch.html` qua link HTTPS riêng do task cấp. Nếu đang dùng HyperFrames Studio thì mở đường dẫn Studio tương ứng. Link đó chỉ dành cho người dùng của task, không dùng để chia sẻ cả team. Kiểm tra playback/tua/tiếng khi có thể; HTTP 200 nội bộ không xác nhận người nhận mở được thẻ. [Hướng dẫn Codex Cloud](https://learn.chatgpt.com/docs/environments/cloud-environments#preview-an-app-or-connect-over-ssh).
- Chỉ dùng `localhost` trực tiếp khi Chrome và server cùng môi trường mạng, và đã mở thành công từ chính Chrome đó. Nếu VM trả 200 nhưng Chrome báo `ERR_CONNECTION_REFUSED`, kiểm tra server còn chạy và cổng đã được nối; đừng mặc định sai số cổng hoặc đổi cổng thử liên tục. File 200 trong VM không chứng minh trình duyệt xem được.
- Ưu tiên thẻ preview chính thức của task. Nếu không hiện thẻ nhưng có link HTTPS chính thức của task, gửi link đó. Nếu thiếu **HTTP Previews** hoặc link HTTPS bị 403/503, kiểm tra server, cổng thật, quyền và cài đặt của task; không dùng đường vòng để vượt kiểm soát truy cập, không bật tunnel công khai. Nếu không có kênh preview được hỗ trợ, báo rõ chỗ kẹt; vẫn giữ HTML và toàn bộ asset để mở trong cùng môi trường hoặc qua web preview nội bộ đã được phép. Không tự xuất MP4.
- Trước khi báo xem được: xác minh hình hiện thật, bấm Phát tua được và kiểm tra audio trên chính link dùng để xem. Giữ tab ở cảnh hoặc giây đang bàn.
- Góp ý ghi theo `cảnh | giây | thấy gì | muốn đổi gì`, nói rõ giây tính từ đầu cảnh hay đầu bản ghép. Người dùng chỉ nhờ review thì ghi góp ý vào tab "Góp ý" (Trạng thái "Mới") và tóm lại trong chat. Người dùng bảo áp dụng thì làm mục 3.

## 3. Nhận cảnh, sửa hoặc dựng cảnh mới
- Trước khi sửa hay dựng: giữ cảnh theo skill checkpoint (ghi tên, giờ Việt Nam, đọc lại). Người khác đang giữ thì báo tên họ, chỉ làm việc đọc.
- Làm trên bản trong workspace. Bám đúng góp ý được giao, kiểm cả đoạn trước và sau điểm sửa. Có cả composition và `watch.html` thì cập nhật cả hai.
- Thêm, đổi tên, chuyển hay bỏ file nào thì kiểm composition, script, âm thanh, đường dẫn nào đang dùng file đó. Không tự xoá file trên Drive: hỏi người dùng, chỉ rõ đúng file.
- Dựng cảnh mới: đọc kịch bản của cảnh, xem đoạn kết cảnh trước, lên storyboard và gửi người dùng duyệt trước khi dựng. Chỉ 2D/2.5D. Clip ngắn chỉ làm khi người dùng yêu cầu, theo mục "Khung hình" của skill `quy-trinh-video-hyperframes`: chọn đoạn, gửi duyệt, sắp lại bố cục dọc trong `Dựng/Ngan-XX`. Thư mục cảnh mới có `AGENTS.md` và `CLAUDE.md` chép từ `bo-skill-video/mau-thu-muc-canh/`.

## 4. Kiểm tra, đẩy lên Drive và trả cảnh
- Trước khi đẩy: `npx hyperframes check`, mở lại bản dựng từ đầu, kiểm các đoạn vừa đổi. Báo ngắn đã đổi gì, file nào sẽ cập nhật. Người dùng giao rõ "đẩy lên" thì đẩy khi kiểm đạt; chỉ giao sửa hay dựng thử thì mở preview cho họ xem trước.
- Ngay trước khi ghi Drive: kiểm lại người giữ cảnh, so bản trên Drive với bản đã lấy lúc đầu. File đích có thay đổi mới thì không ghi đè, báo xung đột.
- Giữ bản cũ: nén các file sắp bị ghi đè (bản đang trên Drive) vào `Canh-XX/_ban-cu/<yyyy-mm-dd HHmm> truoc khi <việc>.zip`. Rồi ghi đè đúng file cũ, không tải lên thành file mới cùng tên. Không đẩy thư mục tạm (`.hyperframes`, `node_modules`, `.thumbnails`, `.waveform-cache`, `review`). Đọc lại Drive để chắc file lên đúng chỗ; lỗi một phần thì báo file nào đã lên, file nào còn thiếu.
- Không ghi được lên Drive: nén các file đã đổi thành 1 zip, đưa người dùng link tải, ghi rõ từng file kéo vào thư mục nào trên Drive web.
- Sổ Checkpoint: ghi thẳng qua kết nối Google Drive (Nhật ký đủ 8 cột, cập nhật Trạng thái góp ý, trả cảnh), ghi xong đọc lại và gửi link tới đúng dòng. Chỉ khi báo lỗi quyền ghi thì in sẵn dòng (các ô cách nhau bằng tab) để người dùng tự dán.
- Trả cảnh khi bàn giao xong hoặc khi người dùng bảo dừng. Còn bản sửa chưa đẩy thì báo nơi lưu và việc còn dở trước khi trả. Báo link Drive của bản đã đẩy và cách xem.
- Chỉ xuất mp4 hoặc đổi quyền chia sẻ khi người dùng giao riêng việc đó.
