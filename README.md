# Bộ skill làm video bằng HyperFrames

**Thử nghiệm tùy chọn** · [Thiết lập một lần](cross-workspace/SETUP.md) và [dùng các Codex Cloud riêng, cùng xem và bàn giao bản nháp](cross-workspace/README.md). Không thay đổi chế độ mặc định.

Dùng cho **Claude Code** (cả tab **Code** trong Claude Desktop) và **Codex** (ChatGPT). Cài một lần rồi dùng bản đã cài. Cập nhật riêng khi cần, không phải trước mỗi việc video.

Gồm 6 skill:
- **quy-trinh-video-hyperframes**: các bước từ kịch bản tới bản xem thử, kèm kiểm tra cài đặt.
- **hyperframes-preview-lan**: mặc định dùng **Xem trước trang web** trên Cloud khi xem, góp ý trên video hoặc chỉnh cảnh; link LAN chỉ dùng local. Chỉ xuất MP4 khi được yêu cầu.
- **checkpoint-drive-du-an-video**: thêm, sửa, xoá file nào trong thư mục Drive dự án đều ghi vào sổ Checkpoint.

- **sound-design-sfx**: gợi ý Freesound, Mixkit, BBC Sound Effects khi cần tiếng mới.
- **xuat-video-ngan-9x16**: xuất MP4 dọc 1080×1920 cho YouTube Shorts, Instagram/Facebook Reels, TikTok hoặc “tóp tóp” khi được yêu cầu.
- **qa-qc-video**: kiểm chất lượng sau khi chỉnh một cảnh hoặc trước render MP4, trả góp ý theo timecode.

## Team Video trên Codex Cloud

[Hướng dẫn dùng 7 vai trò và kiểm tra setup](pdca/README.md) · [Quy trình PDCA](.agents/skills/team-video/SKILL.md)

Chọn Cloud với repo này trên main. Dán “Team Video, đọc AGENTS.md, kiểm tra setup và thử phân việc bằng subagent trên cảnh chữ mẫu, không dùng Drive”. Phiên chính điều phối Director, Editor, VFX, SFX, Voice và QA-QC theo nhu cầu. Chế độ PDCA nằm trong repo, không cần cài bộ Desktop khi dùng Cloud.

## Cài (mỗi máy Desktop một lần)
1. Cài **Node 22 trở lên**: tải bản LTS ở https://nodejs.org rồi cài như phần mềm bình thường.
2. Mở **Terminal** (Mac) hoặc **PowerShell** (Windows), dán một dòng này rồi Enter:
   ```
   node -e "fetch('https://raw.githubusercontent.com/ian-exnodes/bo-skill-video/main/cap-nhat.mjs').then(r=>r.text()).then(t=>import('data:text/javascript,'+encodeURIComponent(t)))"
   ```
   Lệnh này tải bộ skill về `~/.bo-skill-video`, chép các skill vào Claude và Codex, rồi cài **HyperFrames** và skill của HyperFrames. Có câu hỏi thì chọn mặc định. Không cần tài khoản GitHub; máy có git thì nó dùng git, không có thì tải bản nén.
3. Mở cuộc trò chuyện **mới** rồi gõ: `kiểm tra cài đặt quy trình video`.

Đã cài bản zip cũ thì vẫn làm bước 2 một lần, bản mới sẽ ghi đè lên bản cũ.

## Mở đúng chỗ trong app
| Bạn dùng | Mở ở đâu |
|---|---|
| Claude Desktop | Tab **Code**, chọn thư mục dự án video |
| Claude Code trong terminal | Gõ `claude` trong thư mục dự án |
| Codex (ChatGPT) | App **Codex** hoặc gõ `codex` trong terminal |
| ChatGPT web (không cài gì) | Chat có **Codex Cloud** và **Màn hình làm việc**, bật kết nối Google Drive. Xem `PROMPT-CHATGPT.md` |

Khung chat không có quyền chạy lệnh thì không dựng video hay mở bản xem thử được.

## Luôn gọi skill trước
Mỗi yêu cầu mới, gõ `$quy-trinh-video-hyperframes` (Codex) hoặc `/quy-trinh-video-hyperframes` (Claude) ở đầu câu. Mở trợ lý ngay trong thư mục `Canh-XX` thì file `AGENTS.md` / `CLAUDE.md` trong đó tự nhắc việc này. Câu trả lời nào không mở đầu bằng `Đã đọc skill: ...` thì nhắn: "Đọc lại skill trước rồi làm."

## Cập nhật
- Không chạy updater trong các yêu cầu làm việc thường ngày. Đọc tiến độ và góp ý chỉ cần truy cập sổ Checkpoint.
- Khi muốn cập nhật: Mac dùng `node "$HOME/.bo-skill-video/cap-nhat.mjs"`; Windows PowerShell dùng `node "$env:USERPROFILE\.bo-skill-video\cap-nhat.mjs"`.

## Người quản lý: ra bản mới
Sửa file trong `~/.bo-skill-video/skills/` (cài bằng git), rồi commit và push lên nhánh `main`. Desktop cần chạy cập nhật khi muốn đổi bản. Với Cloud, mở task mới và đối chiếu mã bản với main.
Không ghi link Drive, email hay thông tin riêng vào repo này vì repo để công khai. Codex dùng `~/.agents/skills`, Claude dùng `~/.claude/skills`. Bộ cập nhật chuyển bản Codex cũ trong `~/.codex/skills` ra thư mục sao lưu nếu đối chiếu thấy đúng bản do team cài. Nếu báo `GIU_BAN_RIENG`, bản khác nội dung hoặc chưa xác minh được sẽ được giữ nguyên; kiểm tra đường dẫn trước khi dọn tay.

## Thư mục cảnh mới
Chép `mau-thu-muc-canh/AGENTS.md` và `mau-thu-muc-canh/CLAUDE.md` vào mỗi thư mục `Dựng/Canh-XX` hoặc `Dựng/Ngan-XX` (trợ lý tự làm khi tạo cảnh mới).

## Khung hình
Clip full khung ngang 16:9 để đăng YouTube, nằm trong `Dựng/Canh-XX`. Clip ngắn khung dọc 9:16 cho TikTok và YouTube Shorts là tùy chọn: khi nào cần thì nhờ trợ lý, trợ lý không tự làm. Clip ngắn nằm trong `Dựng/Ngan-XX`. Chi tiết ở mục "Khung hình" của `quy-trinh-video-hyperframes`.

## Cách dùng hằng ngày
- Khi cần clip ngắn: "chọn giúp 3 đoạn làm clip ngắn 9:16 từ clip full, gửi mình duyệt trước".
- Ví dụ: "làm cảnh 02 theo kịch bản trong thư mục Drive <link>". Link thư mục Drive dự án do người quản lý gửi riêng. Trợ lý gửi storyboard để bạn duyệt, trên Cloud dùng thẻ Xem trước trang web của task. Nếu dựng trên máy cá nhân thì gửi 2 link: `http://localhost:3002` (trên máy bạn) và `http://192.168.x.x:3002` (cho teammate cùng wifi; máy bạn phải đang bật).
- Tự chia link mà không cần trợ lý: `node ~/.bo-skill-video/skills/hyperframes-preview-lan/scripts/lan-preview.mjs <thư mục project>`.
