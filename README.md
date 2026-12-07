# AUTO OLM — giao diện gốc + đăng nhập OLM tích hợp

## Đã ghép
- Giữ giao diện, video, menu điều hướng, hướng dẫn và ghi chú từ `auto-olm-static.zip`.
- Thêm màn hình đăng nhập, kiểm tra phiên và đăng xuất từ `Html-Olm-main.zip`.
- Thêm Netlify Functions và cấu hình định tuyến `/login`, `/session`, `/logout`.
- Đăng nhập ở ngay trên trang hiện tại, không mở tab/trang OLM khác.

## Triển khai
1. Giải nén toàn bộ ZIP và đưa các tệp lên GitHub.
2. Kết nối repository với Netlify.
3. Build command để trống; Publish directory: `public`; Functions directory: `netlify/functions` (đã khai báo trong `netlify.toml`).
4. Deploy lại sau khi cấu hình.

## Lưu ý quan trọng về đăng nhập
- Form gửi thông tin đăng nhập tới Netlify Function của chính website, sau đó function thử xác thực với `https://olm.vn`. Không nhập mật khẩu trên bản deploy nếu bạn chưa kiểm soát và xác minh domain Netlify/GitHub của mình.
- Luồng backend hiện mô phỏng form/CSRF của OLM; OLM có thể thay đổi API, CSRF hoặc cơ chế xác thực. Vì vậy không thể đảm bảo đăng nhập thành công chỉ bằng sửa ZIP.
- Nếu hiện lỗi CSRF/API không tương thích, cần cập nhật backend theo luồng đăng nhập chính thức hiện tại của OLM; không có cách sửa chắc chắn khi OLM chưa cung cấp endpoint tương thích.
- Không chia sẻ mật khẩu, cookie hoặc tệp `.env` công khai.
- Các chức năng tự động lấy đáp án riêng tư và tự động nộp bài vẫn bị vô hiệu hóa trong backend nguồn.
