# AUTO OLM — Free static edition

Giao diện học tập tĩnh, không có backend, không xử lý mật khẩu OLM.

## Đăng nhập OLM.VN hoạt động thế nào
- Trang nhúng thẳng `https://olm.vn/login` trong một khung (iframe) và kèm nút
  "Mở trang đăng nhập OLM.VN trong tab mới".
- Khi bạn gõ tài khoản/mật khẩu, dữ liệu đi **trực tiếp tới olm.vn**, không đi
  qua máy chủ nào của trang này. Trang không có backend để nhận, chuyển tiếp
  hay lưu lại thông tin đăng nhập.
- Một số website (gồm cả OLM.VN) chủ động chặn hiển thị trang đăng nhập trong
  iframe để chống giả mạo (clickjacking). Nếu khung bị trống/báo lỗi, đây là
  hành vi bảo mật bình thường từ phía OLM — hãy dùng nút "Mở tab mới", nó luôn
  hoạt động vì đưa bạn thẳng tới olm.vn.

## Triển khai
1. Giải nén ZIP, đưa thư mục `public/` (toàn bộ nội dung web tĩnh) lên bất kỳ
   dịch vụ hosting tĩnh nào: Netlify, Vercel, Cloudflare Pages, GitHub Pages…
2. Không cần cấu hình biến môi trường hay function nào — không còn backend.
3. Trên Netlify: Publish directory = `public` (đã khai báo sẵn trong
   `netlify.toml`).

## Cấu trúc
- `public/index.html`: trang chính — Hero, khối Đăng nhập OLM.VN, và 3 tab:
  Hướng dẫn / Tự động làm bài / Lấy đáp án.
- `public/assets/video.mp4`: video nền, tự phát không tiếng, lặp, không có
  điều khiển và không nhận thao tác chạm.
- Tab "Tự động làm bài" có trình đọc Response JSON của
  `list-courseware-of-student`: bạn tự dán JSON lấy từ Rest API Inspector của
  trình duyệt để xem tên bài, môn, khóa học, lớp, trạng thái và liên kết OLM.
  Việc đọc diễn ra hoàn toàn trên trình duyệt của bạn; trang không gửi JSON đó
  đi đâu cả, và trình đọc bỏ qua danh sách thành viên/định danh cá nhân.
- Tab "Lấy đáp án" chỉ là nơi dán/sao chép đề bài để tự ôn tập — không tự động
  truy xuất đáp án riêng tư hay nộp bài hộ.

## Những gì trang này KHÔNG làm (có chủ đích)
- Không có máy chủ trung gian nhận/lưu/giả danh đăng nhập OLM.
- Không tự động làm bài hoặc nộp bài thay người học.
- Không truy xuất đáp án riêng tư hoặc dữ liệu học sinh khác ngoài những gì
  bạn tự dán vào.

## Chi phí
Hosting tĩnh (Netlify/Vercel/Cloudflare Pages…) đều có gói miễn phí với giới
hạn sử dụng. "Miễn phí" không có nghĩa là không giới hạn.
