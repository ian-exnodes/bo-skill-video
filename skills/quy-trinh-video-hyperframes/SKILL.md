---
name: quy-trinh-video-hyperframes
description: Use when opening or reviewing a shared Drive HyperFrames preview, or making or editing a video, motion graphic or 2D/2.5D animated scene from a team's shared Drive assets and script.
---

# Quy trình làm video bằng HyperFrames (bộ skill dùng chung của team)

Bộ này gồm 6 skill, chọn theo việc:
- `quy-trinh-video-hyperframes` (skill này): các bước từ kịch bản tới bản xem thử.
- `hyperframes-preview-lan`: bàn giao bằng thẻ Xem trước trang web trên Cloud, hoặc link LAN trên máy local; chỉ render khi xuất final.
- `checkpoint-drive-du-an-video`: ghi mọi thay đổi file trong thư mục Drive dự án, giữ cảnh, sổ góp ý.
- `sound-design-sfx`: gợi ý nguồn SFX, từ khóa và kiểm giấy phép.
- `qa-qc-video`: kiểm sau chỉnh cảnh hoặc trước render MP4, trả góp ý theo timecode.

- `xuat-video-ngan-9x16`: chuẩn bị và xuất MP4 dọc cho Shorts, Reels và TikTok.

## Chọn thêm skill khi cần
- Khi xem preview, góp ý dựa trên video hoặc chỉnh cảnh: đọc [hyperframes-preview-lan](../hyperframes-preview-lan/SKILL.md). Trên Cloud mở thẻ **Xem trước trang web** đúng cảnh. Khi chỉnh, xem bản gốc để đối chiếu và gửi preview mới sau khi sửa; khi góp ý, kèm mốc thời gian. Đọc tiến độ/góp ý đã ghi sẵn mà không cần xem video thì vẫn chỉ đọc Checkpoint.
- Hỏi nguồn SFX hoặc task thật sự cần tiếng mới/thay thế: đọc [sound-design-sfx](../sound-design-sfx/SKILL.md) và gợi ý Freesound, Mixkit, BBC Sound Effects cho người đang làm.
- Sau khi chỉnh một cảnh hoặc trước khi render MP4: đọc [qa-qc-video](../qa-qc-video/SKILL.md), xem bản thật và trả góp ý theo timecode. Chỉ xem preview hoặc Checkpoint thì không chạy QA/QC đầy đủ.

- Xuất video ngắn cho YouTube Shorts, Instagram/Facebook Reels, TikTok hoặc “tóp tóp”: đọc [xuat-video-ngan-9x16](../xuat-video-ngan-9x16/SKILL.md). Chỉ render MP4 dọc khi người dùng yêu cầu xuất; xem hoặc dựng thử thì dùng preview.

## Luật số 1: đọc skill trước khi tính làm gì
- Trước khi lên kế hoạch hay làm bất cứ việc gì, và lại một lần nữa ở **mỗi yêu cầu mới** của người dùng trong cùng cuộc trò chuyện, mở và đọc lại SKILL.md của skill liên quan (skill này, cộng `checkpoint-drive-du-an-video` khi đụng tới Drive hay sổ, `hyperframes-preview-lan` khi mở bản xem thử hay render).
- Dòng đầu mỗi câu trả lời ghi: `Đã đọc skill: <tên các skill> (bản <mã 7 ký tự>)`. Mã lấy bằng `git -C <thư mục bộ skill> rev-parse --short HEAD`, hoặc file `.phien-ban` nếu máy không có git.
- Người dùng nhắn "đọc lại skill trước rồi làm" nghĩa là bạn đã bỏ bước này: đọc lại rồi làm lại yêu cầu đó từ đầu.
- Skill và lời dặn của người dùng khác nhau thì hỏi trước khi làm.

## Bạn đang chạy ở đâu
| Chỗ chạy | Thư mục bộ skill | Mở bản xem thử | Lấy và đẩy file Drive |
|---|---|---|---|
| Claude Code / tab Code của Claude Desktop, Codex app hay terminal (trên máy) | `~/.bo-skill-video` | link LAN theo `hyperframes-preview-lan` | thư mục Google Drive bản máy tính |
| Codex Cloud (web, mobile hoặc desktop chọn Cloud) | Bộ skill cloud đã xác minh của task | Thẻ **Xem trước trang web**, dùng HTTPS từ HTTP Previews của đúng task ([hướng dẫn Cloud](../../PROMPT-CHATGPT.md#2-xem-bản-dựng-và-góp-ý)) | kết nối Google Drive của chat |

Khung chat thường không có quyền chạy lệnh (không có Codex Cloud hay tab Code) thì không dựng được: báo người dùng chuyển sang một trong các chỗ trên.

## Xem tiến độ hoặc đọc góp ý: chỉ đọc, không cập nhật

Nếu người dùng chỉ hỏi tiến độ, người giữ cảnh hoặc góp ý đang chờ: mở sổ Checkpoint theo skill `checkpoint-drive-du-an-video` và trả lời từ sổ. Không chạy updater, `git pull`, Node, HyperFrames hay preview; không yêu cầu quyền ghi hoặc sửa sổ. Nếu không mở được sổ, báo đúng lỗi truy cập sổ, không yêu cầu cập nhật skill để thử khắc phục.

## Kiểm tra cài đặt khi mở preview, dựng hoặc sửa

- **Desktop:** đọc và dùng bộ skill đang cài. Không chạy updater hay `git pull` trong các yêu cầu làm việc thường ngày, và không xin quyền ngoài sandbox chỉ để cập nhật skill. Báo bản đã đọc theo Luật số 1, không khẳng định mới nhất nếu chưa đối chiếu.
- **Cài hoặc cập nhật Desktop** là việc riêng: chỉ hướng dẫn khi người dùng yêu cầu, skill thật sự thiếu, hoặc bản đang có thiếu chức năng cần cho việc được giao. Không chặn việc khác vẫn làm được. Mac: `node "$HOME/.bo-skill-video/cap-nhat.mjs"`. Windows PowerShell: `node "$env:USERPROFILE\.bo-skill-video\cap-nhat.mjs"`. Chưa có file thì dùng mục Cài trong README. Không tự cấp thêm quyền để chạy updater.
- **Codex Cloud:** với việc mở preview, dựng hoặc sửa, tiếp tục setup theo `PROMPT-CHATGPT.md`: lấy bộ skill vào workspace nếu chưa có, đọc các `SKILL.md` cần thiết ở `bo-skill-video/skills/`, dùng `./bo-skill-video` thay cho `~/.bo-skill-video`. Không chạy bộ cài Desktop. Với việc chỉ đọc Checkpoint, không cần tải HyperFrames hay kiểm tra runtime.

Chỉ kiểm tra runtime nếu thao tác sắp làm cần nó. Với preview HTML có sẵn, làm theo skill preview và dùng server phù hợp; không cài HyperFrames chỉ để đọc sổ. Khi cần dùng HyperFrames CLI, kiểm tra:
1. `node --version` phải từ v22 trở lên. Thiếu: tải bản LTS ở https://nodejs.org rồi mở lại app.
2. `npx --yes hyperframes --version` phải in ra số phiên bản. Lỗi: kiểm tra mạng và Node 22.
3. Skill chính của HyperFrames (`hyperframes`, `hyperframes-cli`, `media-use`...) đã có trong app đang dùng. Thiếu: người dùng chạy `npx hyperframes skills` trong terminal, rồi mở cuộc trò chuyện mới. Trên máy cloud thì tự chạy `npx --yes hyperframes skills` trong workspace rồi đọc skill `hyperframes` vừa tải.
4. App đang dùng có quyền chạy lệnh (xem bảng "Bạn đang chạy ở đâu").

## Kiểm tra đúng bản cảnh trước khi mở hoặc sửa (Desktop)

- Khi mở Codex Desktop, chọn `$quy-trinh-video-hyperframes` từ danh sách skill để gọi rõ ràng. Nếu không thấy, dừng trước khi mở project: kiểm tra cài đặt skill theo README, rồi mở lại Codex nếu skill chưa hiện.
- Thư mục đang mở, Git worktree, bản export hay bản đã tải lần trước **không phải nguồn chuẩn**. Nguồn chuẩn của team là đúng thư mục dự án được người dùng chỉ trên Google Drive, dưới `Dựng/Canh-XX` hoặc `Dựng/Ngan-XX`. Không tự chọn thư mục trùng tên hay dùng bản local vì tiện hơn.
- Mỗi yêu cầu mới: xác định link/ID thư mục Drive của đúng cảnh; kiểm tra bản hiện có trên Drive bằng nguồn đã được cấp quyền (Drive web hoặc kết nối Drive). Dùng thư mục Google Drive for desktop đã đồng bộ và khớp bản đó, hoặc lấy **cả thư mục cảnh** mới vào thư mục làm việc riêng để giữ đường dẫn tương đối. So các file sẽ dùng, gồm `watch.html`, composition và asset liên quan, với bản trên Drive (ưu tiên đối chiếu checksum khi có). Không dùng timestamp trên máy hay việc preview mở được làm bằng chứng đã đồng bộ.
- Trước khi mở preview hoặc sửa, báo ba thứ: **skill + phiên bản**, **link thư mục cảnh trên Drive + dấu hiệu đối chiếu bản**, **đường dẫn tuyệt đối đang dùng**. Chưa xác minh được Drive, còn pending sync, hoặc bản đang mở không khớp thì dừng; không tự chạy bản cũ. Nếu bản local có sửa chưa đẩy, giữ nguyên và dùng thư mục khác để xem bản Drive. Chỉ xem thì không ghi Drive, không ghi sổ Checkpoint, không render MP4.

## Rules
1. Đọc skill `hyperframes` (của HyperFrames) trước khi viết hay sửa composition.
2. Asset và kịch bản lấy từ thư mục Drive dự án. Trước khi dựng, đọc sổ Checkpoint để biết file nào mới và góp ý nào đang chờ (skill `checkpoint-drive-du-an-video`). Dùng đúng asset người dùng đưa, không thay bằng nhân vật hay nền có sẵn.
3. Nếu thiếu ý để làm video (thể loại, độ dài, thoại, nhạc...) thì hỏi gộp một lần trước khi làm. Khung hình theo mục "Khung hình" bên dưới, không cần hỏi lại.
4. Lên storyboard trước khi dựng: từng cảnh làm gì, chuyển động gì, SFX gì, chữ gì. Gửi người dùng duyệt rồi mới dựng.
5. Video hoạt hình nhân vật chỉ làm 2D hoặc 2.5D (cắt lớp, parallax, đổi pose, chuyển động nhẹ khi đứng yên); không làm 3D.
6. Mỗi cảnh một thư mục project HyperFrames riêng, đặt trong thư mục `Dựng/Canh-XX` của thư mục Drive dự án (cảnh mới thì tạo `Canh-XX` mới, `npx hyperframes init` trong đó; clip ngắn, khi được yêu cầu, thì `Dựng/Ngan-XX`). Ghi nguồn SFX/nhạc và giấy phép vào file `NGUON.md` trong project. Chép `mau-thu-muc-canh/AGENTS.md` và `mau-thu-muc-canh/CLAUDE.md` của bộ skill vào thư mục cảnh mới; nếu `init` đã tạo hai file này thì chèn nội dung mẫu lên đầu, giữ phần cũ bên dưới.
7. Âm thanh: bắt buộc tách Visual, BGM, SFX và Voice-over theo mục "Track độc lập" bên dưới. Mặc định để trống Voice-over cho team cung cấp; không tự tạo giọng AI/TTS. Khi có giọng thật, giọng nói rõ hơn nền; nền tự giảm khi có lời; cả bài khoảng −14 LUFS, đỉnh không quá −1 dB.
8. Chất lượng quan trọng hơn tốc độ.
9. Sau khi chỉnh cảnh: QA/QC phần đổi theo `qa-qc-video`, trả góp ý theo timecode. Dựng xong: soát bằng `npx hyperframes check`, rồi mở bản xem thử và chia link theo skill `hyperframes-preview-lan`. Không render mp4 nếu chưa được yêu cầu xuất final.
10. Nhận góp ý theo lô, từ tab "Góp ý" của sổ Checkpoint và từ chat. Trả lời kèm 3 danh sách: đã sửa / chưa sửa (lý do) / cần người dùng quyết, và cập nhật cột "Trạng thái" của từng dòng góp ý.
11. File nào trong thư mục Drive bị thêm, sửa, xoá, đổi tên, di chuyển thì ghi Checkpoint ngay.
12. Không xoá file hay dọn ổ đĩa khi chưa hỏi người dùng.
13. Trong lúc làm, ghi lại mọi quyết định thiết kế mà người dùng đang phụ trách chưa chỉ định. Khi bàn giao, liệt kê phương án đã chọn và các phương án thay thế cho từng quyết định.
14. Mỗi cảnh dựng mới hoặc chỉnh sửa phải được đồng bộ vào đúng thư mục cảnh trên Google Drive trước khi báo xong. Đối chiếu bản trên Drive với bản vừa làm và ghi từng file đã thay đổi vào sổ Checkpoint theo skill `checkpoint-drive-du-an-video`.

## Track độc lập (bắt buộc cho mọi cảnh và clip ngắn)

- **Visual:** giữ riêng hình ảnh, animation và timeline; thời lượng cảnh theo storyboard đã duyệt. Preview phải chạy được khi tất cả track âm thanh trống hoặc tắt; không dùng thời gian phát của file audio làm đồng hồ chính.
- **BGM:** nhạc nền riêng, để trống nếu chưa có nhạc được duyệt.
- **SFX:** hiệu ứng và ambience riêng, không chứa lời dẫn hay thoại. Ghi nguồn/giấy phép trong `NGUON.md`.
- **Voice-over:** để trống mặc định, team sẽ cung cấp file giọng thật sau. Không tự sinh, thu giả hay chèn giọng AI/TTS kể cả bản nháp, trừ khi người dùng yêu cầu rõ ràng. Không suy diễn nội dung thoại ngoài kịch bản.
- Lưu asset từng track riêng theo tên nhất quán, ví dụ `assets/scene03-bgm.mp3`, `assets/scene03-sfx.mp3`, `assets/scene03-voice.mp3` (track chưa có nội dung dùng slot trống hoặc file im lặng được ghi rõ). Mỗi track có start, duration, track index riêng và gain/mute độc lập. Không nhúng voice vào BGM/SFX hay dùng file mix chung làm nguồn duy nhất.
- Khi nhận voice của team, chỉ thay/nhập track Voice-over, căn offset theo storyboard và timeline hiện hữu; không đổi visual hoặc SFX nếu chưa được duyệt. Preview cho phép nghe riêng, tắt/bật và chỉnh âm lượng từng track; seek/pause/resume đồng bộ với timeline kể cả khi thiếu audio.
- Với cảnh cũ đã trộn voice vào một file: giữ bản mix cũ để đối chiếu, không tự xoá hay ghi đè. Tìm stem gốc; nếu không có, báo rõ hạn chế, dựng lại SFX sạch khi cần và ghi nguồn. Không gọi SFX tái tạo là stem gốc.
- Trước bàn giao: kiểm tra chạy đủ thời lượng khi Voice-over trống, không phát giọng AI, BGM/SFX không lẫn thoại, thay voice không đổi visual, phát/tạm dừng/tua đúng mốc và file track riêng tồn tại. Đẩy các file đã đổi lên đúng thư mục cảnh Drive theo quy tắc giữ cảnh, lưu bản cũ và ghi Checkpoint; chỉ mix chung khi xuất final theo yêu cầu.

## Khung hình: clip full 16:9, clip ngắn 9:16 khi được yêu cầu
Mặc định chỉ làm clip full. Clip ngắn là phần tùy chọn: người dùng yêu cầu thì mới làm. Dự án nào người dùng dặn khác thì theo lời dặn.

| | Clip full | Clip ngắn |
|---|---|---|
| Đăng ở | YouTube | TikTok, YouTube Shorts, Instagram/Facebook Reels |
| Khung | ngang 16:9, 1920×1080 | dọc 9:16, 1080×1920 |
| Độ dài | theo kịch bản | 15 đến 60 giây là mốc của team; theo yêu cầu và kiểm giới hạn nền tảng nếu cần |
| Thư mục | `Dựng/Canh-XX`, mỗi cảnh một thư mục | `Dựng/Ngan-XX`, mỗi clip một thư mục |
| Tạo project | `npx hyperframes init --resolution landscape` | `npx hyperframes init --resolution portrait` |

1. **Chỉ làm clip ngắn khi người dùng yêu cầu.** Chưa yêu cầu thì không chọn đoạn, không tạo `Ngan-XX`, không dựng; xuất xong clip full là xong việc. Người dùng yêu cầu lúc nào cũng được, nhưng chỉ lấy từ cảnh đã được duyệt. Clip full chưa xuất final thì báo một câu: cảnh gốc sửa sau đó thì clip ngắn có thể phải sửa theo. Các mục 2 đến 7 chỉ áp dụng khi đã có yêu cầu này.
2. **Kiểm hình trước khi dựng.** Khung dọc cần nền cao từ 1920 px trở lên: nền 1920×1080 cắt ra khung dọc chỉ còn khoảng 608×1080, phóng lên sẽ mờ. Nền không đủ cao, hoặc nhân vật dính liền nền, thì báo người dùng cần vẽ thêm gì trước khi dựng.
3. **Chọn đoạn.** Gửi người dùng bảng đề xuất để duyệt: tên clip, lấy từ cảnh nào, giây nào, dài bao lâu, 2 giây đầu có gì để giữ người xem, câu kết. Mỗi clip phải xem riêng vẫn hiểu, không cắt ngang câu thoại, cuối clip mời xem clip full. Duyệt xong mới dựng.
4. **Sắp lại bố cục cho khung dọc.** Dùng lại hình, tiếng và nhịp của cảnh gốc; đặt lại vị trí nhân vật, nền, chữ và chuyển động máy quay. Không cắt giữa khung ngang cho nhanh, không chèn viền đen hay nền mờ trên dưới, trừ khi người dùng đồng ý.
5. **Vùng an toàn.** Nút bấm và chú thích của app che mất một phần khung. Mặt nhân vật và chữ quan trọng nằm cách mép trên 290 px, mép dưới 670 px, trái 120 px, phải 190 px (trên khung 1080×1920). Nền vẫn phủ kín khung. Chữ to hơn bản ngang để đọc được trên điện thoại.
6. **Không sửa thư mục cảnh gốc khi làm clip ngắn.** Chép file cần dùng sang `Ngan-XX`. Ghi vào `NGUON.md` của clip: lấy từ cảnh nào, giây nào, bản ngày giờ nào, cùng nguồn âm thanh. Cảnh gốc bị sửa sau đó thì báo người dùng clip ngắn nào bị ảnh hưởng.
7. **Giữ cảnh, góp ý, ghi sổ, cất bản cũ** làm y như một cảnh; trong sổ Checkpoint ghi là "Ngắn 1", "Ngắn 2"...
8. **Xuất final khi người dùng yêu cầu.** Mỗi clip một file riêng: `<tên dự án>_full_16x9.mp4`, `<tên dự án>_ngan-01_9x16.mp4`. Xuất xong kiểm lại kích thước và độ dài. `render --resolution` chỉ đổi độ nét trong cùng tỉ lệ, không biến 16:9 thành 9:16.
9. **Trước khi đăng:** soạn sẵn phần ghi nguồn âm thanh từ `NGUON.md` để dán vào mô tả của từng clip, cả clip full lẫn clip ngắn. Có âm thanh giấy phép phi thương mại (NC) thì nhắc người dùng không bật kiếm tiền, hoặc thay âm thanh đó. Trợ lý không tự đăng.

## Làm tiếp trên bản dựng chung (thay cho gửi mp4)
Team không chuyền nhau file mp4 (render lâu, sửa từng khung rất cực). Thứ được chia sẻ là chính thư mục project trong `Dựng/Canh-XX`, ai cũng mở xem thử và sửa tiếp được.
1. Giữ cảnh trước khi sửa: ghi tên và giờ vào tab "Ai đang giữ cảnh" của sổ Checkpoint. Cảnh đang có tên người khác thì không sửa, báo người dùng hỏi người đó (cảnh giữ quá 4 giờ không có dòng Nhật ký mới thì nhắc người dùng là có thể đã bị quên). Sửa xong: ghi Nhật ký rồi xoá tên để trả cảnh.
2. Mở để sửa trên máy: cài Google Drive bản máy tính; thư mục dự án do người khác chia sẻ thì trên web Drive bấm chuột phải → "Sắp xếp" → "Thêm lối tắt vào Drive" để nó hiện trong ổ Drive trên máy. Mở Claude Code hoặc Codex ngay trong thư mục `Canh-XX` đó. Trên máy cloud: tải thư mục cảnh qua kết nối Drive vào workspace, giữ nguyên cây thư mục.
3. Chỉ xem: trên Cloud dùng thẻ **Xem trước trang web** của task; trên máy local tải cả thư mục cảnh về và mở `watch.html` nếu nó chạy độc lập, hoặc dùng skill `hyperframes-preview-lan`.
4. Nếu đã dựng ở một thư mục khác (không phải thư mục Drive, kể cả workspace trên máy cloud), mỗi lần sửa xong phải đẩy lại các file đã đổi lên `Dựng/Canh-XX` và ghi Nhật ký; bản trên Drive chỉ là ảnh chụp lúc đẩy.
5. **Giữ bản cũ trước khi đẩy:** ngay trước khi ghi đè file nào trên Drive, nén các file sắp bị ghi đè (bản đang nằm trên Drive) thành một file `Canh-XX/_ban-cu/<yyyy-mm-dd HHmm> truoc khi <việc ngắn>.zip` và ghi Nhật ký dòng đó. Ghi đè đúng file cũ (cập nhật nội dung), không tải lên thành file mới cùng tên. Người dùng nhờ "quay về bản lúc …": giữ cảnh, nén bản hiện tại vào `_ban-cu/` như trên, giải nén file zip mốc đó đè lên, ghi Nhật ký. Không xoá file trong `_ban-cu/` khi chưa hỏi.
6. Mỗi thư mục cảnh có file `CACH-MO.txt` hướng dẫn bằng lời thường cách xem và cách sửa.
7. Không chép các thư mục tạm lên Drive: `.hyperframes/`, `node_modules/`, `.thumbnails`, `.waveform-cache`, `review/`. Không xoá chúng trên máy người khác.
8. Không render mp4 khi chưa xuất final.
