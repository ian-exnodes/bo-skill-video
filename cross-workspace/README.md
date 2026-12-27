# Team Video trên nhiều workspace

Chỉ bật khi được yêu cầu. Mỗi thành viên dùng Cloud và kết nối Drive riêng theo quyền được cấp. Dùng chung nguồn Drive, quy trình và sổ theo tập. Không cần quyền ghi GitHub cho người dựng. Repo công khai chỉ chứa mã và ví dụ giả. Không đưa cấu hình riêng, tên người, ID nội bộ, log, asset, bản dựng hay thông tin xác thực vào checkout.

## Bắt đầu một lần ở mỗi workspace

Dán đoạn sau vào hướng dẫn riêng của môi trường, thay các chỗ trong ngoặc. Khi chưa cấu hình sổ thử, chỉ xem.

> Bật thử nghiệm nhiều workspace. Dùng repo ian-exnodes/bo-skill-video, nhánh [pilot/cross-workspace khi đang thử, main sau khi hợp nhất]. Mỗi task mới kiểm tra HEAD thật, đọc AGENTS.md, cross-workspace/README.md, PROMPT-CHATGPT.md và các SKILL.md cần thiết. Drive gốc [thư mục]. Thư mục DEV [thư mục]. Sổ thử [sổ]. Dùng quyền của chính tôi. Nếu chỉ xem, mở HTML trong Web Preview của task này. Chỉ ghi vào vùng thử khi tôi giao rõ. Không xuất MP4 hay ghi đè nguồn.

- Trong checkout sạch chạy `node cross-workspace/check.mjs pilot/cross-workspace` với Node ≥22. Sau khi hợp nhất, bỏ tham số để kiểm main. Không reset công việc đang dở. Nếu Cloud chặn Git, dùng GitHub connector đọc HEAD nhánh và cây tại đúng SHA, lấy file vào thư mục mới, đối chiếu Git blob SHA từng file dùng. Không lấy mã commit của repo tạm. Không xác minh được thì dừng và nêu lỗi.
- Chạy `node --test pdca/test.mjs cross-workspace/test.mjs`. Không cần token, Drive hoặc npm cho test. Muốn sửa composition thì chuẩn bị HyperFrames, GSAP, FFmpeg và chạy `bash pdca/check-cloud.sh` theo hướng dẫn PDCA. Không dùng kết quả test Node để kết luận video phát được.
- Mở Drive đúng thư mục gốc, tập, cảnh, phiên bản và sổ theo ID cùng parent. Đọc hướng dẫn cảnh. Không tự chọn sổ gần giống, chuyển đổi Excel hoặc thay quyền. Chỉ dùng sổ Google Sheets dành riêng cho thử nghiệm có hàng cố định. Nếu sổ chính chưa xác nhận, chỉ xem nguồn thật và chỉ thử ghi trên mẫu.

## Xem và nhận xét

“Xem cảnh 3” hoặc “Góp ý ở giây 12” chỉ đọc. Tải đủ HTML và asset tương đối vào thư mục riêng, kiểm đường dẫn và nguồn tin cậy. Chọn watch.html hoặc đúng HTML có phiên bản được chỉ định. Chỉ phục vụ thư mục xem, ví dụ `python3 -m http.server 8766 --directory "$DRAFT"`. Áp dụng HTTP Previews của task vào chat và mở đường dẫn HTML qua HTTPS riêng. Không chia sẻ URL task, mở tunnel hay tự render. Kiểm hình, phát, dừng, tua và tiếng trên link thật nếu là video. Báo riêng nếu mới kiểm HTTP. HTML độc lập không cần HyperFrames. Không ghi Góp ý, Nhật ký hay Usage khi chỉ xem hoặc nhận xét trong chat.

## Nhận và trả cảnh thử

Cả nhóm phải dùng cùng sổ và quy tắc này. Khóa theo **ID thư mục cảnh gốc** đã xác minh, kể cả khi sửa các shot khác nhau. Không trộn với người sửa sổ thủ công. Không sắp hàng, chèn dòng hay đổi tên vùng khi đang giữ. Đây là phối hợp giữa người được cấp quyền, không thay thế phân quyền.

1. Xác minh tài khoản, quyền ghi, tiêu đề, hàng duy nhất và hai ô trống thật (không công thức) trong “Ai đang giữ cảnh”. Nếu bận, chỉ xem. Tạo JSON riêng bên ngoài repo theo mẫu. `sheet` là gid số của tab. `row` và `column` tính từ 1, cột là ô người giữ, giờ ở ngay bên phải.
2. Chạy `node cross-workspace/lock.mjs claim "$CURRENT" "$OWNER"`. Lưu riêng phần `receipt` trước khi gửi. Gửi nguyên `batch` qua Google Sheets batch_update_spreadsheet, không tách yêu cầu, không tự dán ô. Đối chiếu ID trả về với receipt và đọc lại tên, giờ, cảnh. Nếu lỗi, trùng tên vùng, timeout hoặc không khớp thì dừng, đối soát trước khi thử lại. Không phát lại yêu cầu nhận cũ.
3. Trước khi sửa, tải bản mới, chụp mã nguồn theo bước dưới và làm trên bản sao. Đọc lại người giữ, giờ, đúng dòng và nguồn trước khi bàn giao. Nếu có thay đổi, giữ bản cục bộ và báo xung đột.
4. Khi xong hoặc được yêu cầu dừng, báo việc chưa bàn giao. Lấy JSON hiện tại từ sổ và thư mục đã xác minh, chạy `node cross-workspace/lock.mjs release "$CURRENT" "$RECEIPT"`. Gửi toàn bộ kết quả trong một batch, đọc lại hai ô trống. Phải kiểm ID bằng updateNamedRange trước deleteNamedRange vì xóa ID thiếu có thể không báo lỗi. Mất receipt hay khóa quá 4 giờ thì liên hệ người giữ hoặc quản trị viên. Không tự lấy lại.

```json
{"book":"sample_book","scene":"sample_folder","sheet":0,"row":6,"column":3,"owner":"","time":""}
```

## Bàn giao và nhận lại

Dùng thư mục riêng ngoài checkout, không chạy mã lạ. Chỉ lấy file cần thiết từ nguồn và draft theo cùng quy tắc. Duyệt nội dung trước khi chia sẻ, loại lịch sử, cache, tệp ẩn, khóa và dữ liệu riêng. Không dùng symlink. Không đặt manifest trong thư mục preview.

```bash
# A — SOURCE là bản tải mới, DRAFT là bản sao để sửa. Lưu BASE trước khi sửa.
BASE=$(node cross-workspace/handoff.mjs base "$SOURCE") || exit 1
# Sau khi kiểm bản sửa, so lại với lần tải độc lập FRESH
test "$BASE" = "$(node cross-workspace/handoff.mjs base "$FRESH")" || exit 1
node cross-workspace/handoff.mjs make "$DRAFT" "$MANIFEST" "$SCENE" "$SHA" "$BASE" "$TASK" watch.html
# B — tải độc lập bản nháp, manifest và nguồn hiện tại. Lấy DIGEST qua kênh tin cậy.
node cross-workspace/handoff.mjs verify "$DRAFT" "$MANIFEST" "$SCENE" "$SHA" "$DIGEST" "$FRESH"
```

- SCENE là ID cảnh gốc, SHA là 40 ký tự đã xác minh. TASK là mã bàn giao riêng, không dùng URL task. MANIFEST là đường dẫn file JSON mới. Có thể thay watch.html bằng đường dẫn HTML đúng phiên bản.
- Chỉ khi được giao bàn giao, tải lên vùng nháp nội bộ mới, tách khỏi nguồn. Tải lại và verify trước khi báo xong. Gửi link Drive và digest SHA-256 qua kênh đã xác minh. Không suy digest từ manifest nhận được. Mã băm phát hiện thay đổi nội dung, không xác nhận danh tính hay đảm bảo ghi có điều kiện.
- B kiểm đúng người gửi, file ID, tài khoản và SHA đã ghim của lần bàn giao. Nếu nhánh đã đổi, kiểm lại commit cũ từ GitHub cho việc đọc hoặc yêu cầu bàn giao lại. Chỉ mở entry sau verify. Sai nguồn, thiếu file, lỗi quyền hoặc khác mã thì dừng.
- Mẫu chỉ ghi sổ thử. Nếu sau này bật bàn giao cho tập thật, ghi mỗi thay đổi đúng một lần vào Nhật ký 8 cột của tập đã xác minh, mã 7 ký tự cuối dòng lấy từ 7 ký tự đầu SHA. Usage theo cấu hình riêng. Chỉ người phụ trách có thể duyệt đưa vào nguồn bằng quy trình riêng ngoài pilot.

## Nghiệm thu và bảo trì

Dùng hai tài khoản, hai workspace, cùng một mẫu. A nhận, B bị chặn khi cùng cảnh nhưng vẫn xem được, A trả, B nhận, lệnh trả cũ của A phải thất bại. B tải và xác minh bản nháp rồi tự mở preview. Thử thay một file trên bản sao, verify phải từ chối. Cuối cùng trả cảnh và kiểm sổ. Ghi rõ bằng chứng nào đã kiểm bằng tài khoản thật.

Khi sửa quy trình, cập nhật tại chỗ tiến độ và kế hoạch, tài liệu kỹ thuật và hướng dẫn dùng trong DEV đã cấu hình. Kiểm ID tài liệu, đọc bản mới, bảo toàn ghi chú thủ công, ghi có kiểm tra revision và đọc lại. Ghi commit, kết quả, giới hạn và bước tiếp. Không có quyền thì báo phần chưa đồng bộ. Không ghi dữ liệu nội bộ về GitHub.
