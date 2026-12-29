# Điện lạnh Đảo Ngọc · Phú Quốc

Trang chủ React + Tailwind tại / giới thiệu dịch vụ tại nhà, báo giá tham khảo và hàng thanh lý. Mục tiêu là liên hệ trực tiếp qua điện thoại hoặc Zalo. Chạy `npm run standalone` để tạo dist/Dien-lanh-Dao-Ngoc.html chứa ảnh, phông chữ và dữ liệu mẫu, không cần máy chủ. Bản React tại / đọc sản phẩm còn hàng từ SQLite, bỏ qua ghế sofa mẫu. Máy lạnh minh họa chỉ được thêm khi khởi tạo kho mới.

Thay thông tin mẫu trong src/ui/home/content.ts, Home.tsx và index.html trước khi công khai, gồm số điện thoại, liên kết, địa chỉ, giá tham chiếu và cam kết dịch vụ. Ảnh thợ và bài viết là ảnh minh họa AI.

Cửa hàng thu mua và bán lại tại /do-cu. Người mua chọn món để yêu cầu gọi lại. Người bán gửi mô tả để hẹn định giá. Không có thanh toán hoặc đăng tin công khai.

## Chạy dự án

Dùng Node.js 24 và npm. Chạy `npm ci`, sau đó `npm run dev`. Kiểm tra bằng `npm test` và `npm run build`. Chạy bản build bằng `npm start` trên cổng PORT (mặc định 3000).

API POST /api/requests ghi vào SQLite. Đặt DB_PATH trên ổ bền vững ngoài thư mục web. Mặc định là requests.db. Chạy `npm run inbox` tại máy chủ để đọc 50 yêu cầu gần nhất. Chỉ cấp quyền đọc cho người phụ trách. Không đưa dữ liệu khách vào Git hay log chia sẻ.

## Quản trị tại /admin

Đặt ADMIN_PASSWORD trong môi trường của tiến trình máy chủ, tối thiểu 12 ký tự. Dùng mật khẩu ngẫu nhiên riêng. Không đưa vào mã nguồn hoặc biến VITE_*. Trong Bash có thể chạy như sau để tránh lưu mật khẩu trong lịch sử lệnh.

```bash
read -rs -p "Mật khẩu quản trị: " ADMIN_PASSWORD
export ADMIN_PASSWORD
npm run dev
```

Truy cập /admin trên cùng địa chỉ cửa hàng. Không có mật khẩu mặc định. Nếu thiếu cấu hình, API từ chối đăng nhập. Một tài khoản quản trị dùng phiên cookie HttpOnly, SameSite Strict trong 8 giờ. Khi triển khai, đặt NODE_ENV=production để bật Secure và chạy sau HTTPS. Phiên nằm trong RAM, chỉ hỗ trợ một tiến trình. Khởi động lại để hủy mọi phiên sau khi đổi mật khẩu. Không dùng Vite dev làm máy chủ công khai.

- Sản phẩm cho phép 1–6 ảnh, tối đa 5 MB và 25 megapixel mỗi ảnh. Chọn ngôi sao để đưa ảnh lên đầu. Ảnh được chuyển thành WebP trong SQLite. URL ảnh có thể truy cập công khai, kể cả khi sản phẩm ẩn. Chỉ tải ảnh được phép công bố. Ảnh rời quá 24 giờ được dọn lúc khởi động hoặc tải ảnh khác.
- Còn hàng nhận yêu cầu mua. Giữ chỗ và Đã bán vẫn hiện trên web nhưng khóa tư vấn mua. Ẩn gỡ khỏi danh sách công khai. Xóa sản phẩm giữ tên trong lịch sử yêu cầu.
- Đổi tên danh mục cập nhật các mặt hàng trong cùng giao dịch. Chỉ xóa được danh mục trống.
- Yêu cầu phân biệt thu mua và tư vấn mua. Tìm theo số điện thoại hoặc nội dung, bấm Chi tiết để đổi tiến độ và ghi chú nội bộ. Bấm Làm mới để xem yêu cầu vừa đến.

Sao lưu DB_PATH khi dừng máy chủ trước lần nâng cấp đầu. Ứng dụng tự thêm bảng và giữ yêu cầu cũ. Không tải dữ liệu khách vào môi trường phát triển. Dung lượng bản sao lưu bao gồm cả ảnh.

## Tổ chức mã

- domain chứa Product và tìm kiếm tiếng Việt.
- application kiểm tra dữ liệu trước khi ghi qua giao diện Inbox. Không phụ thuộc React, Express hay SQLite.
- infrastructure cung cấp danh mục mẫu và API với SQLite. catalog.ts chỉ cung cấp dữ liệu khởi tạo. Sau lần chạy đầu tiên, dùng trang quản trị để thay đổi hàng hóa.
- ui chứa giao diện và biểu mẫu. main.tsx cấu hình tên thương hiệu và truyền danh mục vào Store.

## Kế hoạch triển khai

1. Duyệt tên, nhận diện, ảnh thật, giá, địa bàn giao nhận và chính sách kiểm hàng. Xác nhận thông tin liên hệ trước khi bật gọi nhanh hoặc Zalo.
2. Nếu có nhiều nhân viên, bổ sung tài khoản cá nhân, phân quyền và phân công xử lý yêu cầu.
3. Trước khi mở cho khách, cấu hình HTTPS, giới hạn theo IP sau proxy tin cậy, sao lưu và kiểm thử khôi phục SQLite. Chốt thời hạn lưu số điện thoại, quy trình xóa và thông báo quyền riêng tư.
4. Thêm URL sản phẩm, metadata, sitemap và nội dung địa phương đã kiểm chứng. Gỡ noindex sau khi thay toàn bộ ảnh minh họa AI và dữ liệu mẫu. Kiểm thử lại trên điện thoại.

## Kỹ năng phát triển

Các kỹ năng nằm trong `.agents/skills/` và chỉ dùng khi phát triển. Xem [AGENTS.md](AGENTS.md) để biết cách áp dụng. Bản sao kèm giấy phép từ các phiên bản sau.

| Kỹ năng | Nguồn | Giấy phép |
| --- | --- | --- |
| Ponytail | [dietrichgebert/ponytail](https://github.com/dietrichgebert/ponytail/tree/c01848810e995f356b91dfcf5d1d24fa8c5dda67/skills/ponytail) | MIT |
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable/tree/627cccb231eb9d83bd38ef8bcdbbae0fca7d3048/.agents/skills/impeccable) | Apache-2.0 |
| UI UX Pro Max | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/336a501bafa5d34c3d91f39b45d35636d410252b/.claude/skills/ui-ux-pro-max) | MIT |

Impeccable có thể tải engine và kiểm tra checksum ở lần chạy đầu. UI UX Pro Max cần Python 3.
