# VSTEP Sprint B1

[Ôn tập trên GitHub Pages](https://hachngochai.github.io/VSTEP-TRAIN/)

Website luyện Nghe, Đọc, Viết và Nói VSTEP bậc 3 trên máy tính và điện thoại. Lịch ôn từ 23 đến 27/12/2026 tính theo giờ Việt Nam. Bạn vẫn có thể mở từng bài sau ngày thi.

## Nội dung

- 20 bài luyện theo kỹ năng, độc lập với một đề thi thử có đồng hồ riêng cho từng kỹ năng.
- 61 câu Nghe và 60 câu Đọc tính cả luyện tập và thi thử. Có đáp án, lời giải tiếng Việt và sổ tay câu sai. Phần Nghe dùng giọng tổng hợp tiếng Anh.
- 6 đề Viết có đếm từ, dàn ý và bài mẫu. 10 phần Nói có câu hỏi bằng âm thanh, ghi âm và tiêu chí tự đánh giá.
- Các bài do dự án biên soạn dựa trên [cấu trúc VSTEP.3–5 do HUST giới thiệu](https://clc.hust.edu.vn/vstep/cau-truc-de-thi-vstep-va-so-sanh-voi-bai-thi-toeic-ielts-aptis/). Kết quả dùng để tự ôn, không thay thế điểm thi chính thức.

## Sử dụng

Chọn **Luyện tập** để làm từng bài hoặc **Thi thử** để làm đề có giới hạn thời gian. Mỗi đoạn nghe trong chế độ thi thử chỉ được phát một lần. Bạn có thể nghỉ giữa hai kỹ năng. Thời gian vẫn tiếp tục chạy nếu bạn thoát giữa chừng trong một kỹ năng thi thử.

Ứng dụng lưu tiến độ và bài viết bằng localStorage, lưu bản ghi âm bằng IndexedDB trên trình duyệt hiện tại. Không có máy chủ nhận bài làm. Trình duyệt cần cho phép micro khi người học muốn ghi âm. Xóa dữ liệu trang sẽ xóa tiến độ trên thiết bị đó.

## Chạy và triển khai

Website tĩnh dùng HTML, CSS và JavaScript. Không có bước biên dịch. Có thể chạy cục bộ bằng `python3 -m http.server 8000` tại thư mục gốc và mở `http://localhost:8000/`. Trên GitHub Pages, nguồn xuất bản là thư mục gốc của nhánh `main`.

Phông chữ Inter sử dụng [SIL Open Font License](fonts/OFL.txt). Âm thanh luyện tập được tổng hợp từ văn bản tiếng Anh bằng Flite.
