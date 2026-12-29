# Đồ cũ Phú Quốc

Bản thử nghiệm cửa hàng thu mua và bán lại tại Phú Quốc. Người mua chọn món để yêu cầu gọi lại. Người bán gửi mô tả để hẹn định giá. Không có thanh toán hoặc đăng tin công khai.

## Chạy dự án

Dùng Node.js 24 và npm. Chạy `npm ci`, sau đó `npm run dev`. Kiểm tra bằng `npm test` và `npm run build`. Chạy bản build bằng `npm start` trên cổng PORT (mặc định 3000).

API POST /api/requests ghi vào SQLite. Đặt DB_PATH trên ổ bền vững ngoài thư mục web. Mặc định là requests.db. Chạy `npm run inbox` tại máy chủ để đọc 50 yêu cầu gần nhất. Chỉ cấp quyền đọc cho người phụ trách. Không đưa dữ liệu khách vào Git hay log chia sẻ.

## Tổ chức mã

- domain chứa Product và tìm kiếm tiếng Việt.
- application kiểm tra dữ liệu trước khi ghi qua giao diện Inbox. Không phụ thuộc React, Express hay SQLite.
- infrastructure cung cấp danh mục mẫu và API với SQLite. Thay dữ liệu trong catalog.ts, đặt ảnh WebP theo id trong public.
- ui chứa giao diện và biểu mẫu. main.tsx cấu hình tên thương hiệu và truyền danh mục vào Store.

## Kế hoạch triển khai

1. Duyệt tên, nhận diện, ảnh thật, giá, địa bàn giao nhận và chính sách kiểm hàng. Xác nhận thông tin liên hệ trước khi bật gọi nhanh hoặc Zalo.
2. Thêm quản trị có xác thực để đăng ảnh, cập nhật trạng thái còn hàng, giữ chỗ, đã bán và phân công xử lý yêu cầu. Chặn yêu cầu mới cho món đã bán tại API.
3. Trước khi mở cho khách, cấu hình HTTPS, giới hạn theo IP sau proxy tin cậy, sao lưu và kiểm thử khôi phục SQLite. Chốt thời hạn lưu số điện thoại, quy trình xóa và thông báo quyền riêng tư.
4. Thêm URL sản phẩm, metadata, sitemap và nội dung địa phương đã kiểm chứng. Gỡ noindex sau khi thay toàn bộ ảnh minh họa AI và dữ liệu mẫu. Kiểm thử lại trên điện thoại.
