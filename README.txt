POSE CAMERA v1.0 — PWA camera hỗ trợ tạo dáng

Chạy thử trên PC Windows:
1. Giải nén ZIP, mở thư mục chứa index.html.
2. Mở CMD tại thư mục và chạy: py -m http.server 8080
3. Mở Chrome/Edge tại http://localhost:8080, nhấn Mở camera và cấp quyền.

Dùng trên điện thoại:
1. Đưa tất cả file (không cần README) lên một hosting tĩnh HTTPS như GitHub Pages.
2. Mở URL HTTPS của trang bằng Safari (iPhone) hoặc Chrome (Android).
3. iPhone: Chia sẻ > Thêm vào MH chính. Android: menu > Cài đặt ứng dụng/Thêm vào màn hình chính nếu có.
4. Nhấn Mở camera và cấp quyền. Chọn ảnh JPG/PNG, chỉnh độ trong suốt và kích thước.
5. Kéo bằng một ngón, phóng to/thu nhỏ bằng hai ngón. Khóa để tránh kéo nhầm.
6. Chụp bằng nút tròn. Nhấn thumbnail góc trái để xem/lưu JPG hoặc dùng bảng chia sẻ hệ thống (nếu hỗ trợ).

Lưu ý:
- HTTP qua IP LAN thường không có quyền camera; cần HTTPS khi dùng điện thoại.
- Ảnh mẫu chỉ làm lớp hướng dẫn. Ảnh chụp lấy từ luồng video, crop theo khung đang thấy, không có mẫu/lưới. Chất lượng phụ thuộc camera và trình duyệt, không phải chế độ ảnh full-resolution của camera native.
- Ảnh không gửi lên server. Ảnh mẫu và ảnh chụp gần nhất tồn tại trong phiên; hãy lưu ảnh trước khi đóng hoặc tải lại trang.
- Không dùng thư viện bên ngoài, không cần tài khoản hay API. Sau lần tải thành công, service worker có thể cache app để mở ngoại tuyến.
