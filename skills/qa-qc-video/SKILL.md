---
name: qa-qc-video
description: Use only when checking an edited video scene before handoff or preparing to render a video to MP4. Review actual playback and report video and audio findings with timecodes.
---

# QA/QC video theo timecode

## Khi chạy
- **Chỉnh một cảnh:** sau khi có bản sửa, xem đoạn đã chỉnh, đoạn trước/sau và điểm nối liên quan. Trên Cloud dùng bản mới trong **Xem trước trang web** theo skill `hyperframes-preview-lan`; không suy ra QA đạt từ thẻ hiện hoặc HTTP 200. Khi cần, phát hết cảnh để phát hiện lỗi lan sang chỗ khác. Nếu trùng với bước chuẩn bị render, kiểm theo phạm vi rộng hơn một lần, không lặp cùng kết quả.
- **Chuẩn bị render MP4:** xem đúng phiên bản dự kiến xuất, phát từ đầu đến cuối với mix dự kiến. Đối chiếu brief, các cảnh/góp ý đã duyệt và thông số xuất trước khi gọi render.
- **Không tự chạy QA/QC đầy đủ** khi chỉ mở preview, chỉ đọc Checkpoint, tìm SFX hoặc cập nhật trạng thái. Kiểm kỹ thuật tối thiểu của player (mở, phát, tua, tiếng) vẫn thuộc skill preview, không phải QA/QC nội dung.

## Kiểm theo bản thật
Xác nhận đúng cảnh hoặc bản ghép, ghi cách nhận biết phiên bản. Dùng playback của chính bản đó; xem/ nghe các mốc nghi vấn lần nữa, có thể soi khung hình và waveform nếu có. Không render MP4 chỉ để QA. Nếu không mở được playback hoặc không nghe được mix, ghi rõ đầu mục nào **chưa kiểm**, không suy từ mã nguồn, frame tĩnh hay HTTP 200.

| Đầu mục | Cách kiểm |
|---|---|
| Hook và nhịp | Ở mở đầu bản ghép: hook xuất hiện tại đâu, đủ rõ chưa, có vào chậm không? Nếu chỉ chỉnh cảnh giữa phim, không kết luận thiếu hook toàn phim; chỉ đánh giá nhịp vào cảnh và điểm nhấn liên quan. |
| Chuyển động và điểm nối | So giật, nhảy hình, lặp khung, đứng/đen bất thường, cắt lệch nhịp, asset mất hoặc tải trễ. Xem lại mốc để phân biệt lỗi timeline với preview bị giật do máy hoặc mạng; không khẳng định lỗi nguồn nếu chưa tái hiện. |
| Im lặng và mix | Nghe khoảng mất tiếng, ngắt ambience, vào/ra tiếng đột ngột, méo rè, BGM/SFX lấn lời, thoại/tiếng lệch hình. Ghi khoảng bắt đầu–kết thúc và phân biệt im lặng có chủ đích, VO chờ team hoặc audio thiếu ngoài dự kiến. |
| Hình và chữ | Kiểm continuity nhân vật/bối cảnh, lỗi layer/crop, chữ che mặt hoặc khó đọc, chính tả và dấu tiếng Việt, timing của phụ đề. Với clip dọc kiểm vùng dễ bị UI che nếu có. |
| Sẵn sàng xuất | Đúng thứ tự cảnh, thời lượng, tỉ lệ và độ phân giải dự kiến; không còn asset thiếu hoặc file tạm nghe/nhìn thấy. Đây là kiểm trước render, không phải xác nhận file MP4 đã xuất. |

## Trả góp ý
- Nêu tên bản, phạm vi và đồng hồ mốc **từ đầu cảnh** hoặc **từ đầu bản ghép**. Với cảnh ghép ghi thêm tên cảnh nếu biết. Dùng `MM:SS → MM:SS` cho khoảng và một mốc cho sự kiện chớp; chỉ thêm phần lẻ giây khi đo được.
- Đưa lỗi cần sửa trước render lên đầu. Mỗi dòng: **Mốc | Mức (Chặn render / Nên sửa / Cần xác minh) | Hiện tượng quan sát | Đề xuất sửa**. Ví dụ: `00:18 → 00:21 | Nên sửa | Nền tắt đột ngột sau câu thoại | Nối lại ambience bằng fade ngắn nếu không chủ ý im`.
- Nếu phát hiện lỗi làm sai bản xuất (thiếu hình/tiếng bắt buộc, playback hỏng, sai bản), hoặc hạng mục thiết yếu chưa kiểm được, không báo sẵn sàng render; ghi lý do và bước tiếp theo. Nếu đạt, nêu phần đã xem/đã nghe và “không thấy lỗi trong phạm vi đã kiểm”. Không bịa timecode cho phần chưa xem.
- QA/QC trả góp ý trong chat. Không tự sửa ngoài phạm vi được giao, ghi góp ý lên Drive, đổi Checkpoint hoặc render nếu người dùng chưa yêu cầu hành động đó.
