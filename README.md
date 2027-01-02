# Thu mua đồ cũ Trần Thảo

Trang chủ ở `/`. Catalog ở `/san-pham`, chi tiết ở `/san-pham/:id`, thu mua ở `/thu-mua` và thông tin liên hệ ở `/lien-he`. Đường dẫn cũ `/do-cu` chuyển đến catalog. Khách có thể yêu cầu gọi lại hoặc gửi thông tin để cửa hàng định giá. Quản trị xử lý yêu cầu tại `/admin`.

Sửa thông tin liên hệ trong `src/ui/contact.ts`. Slider dùng ảnh tạm trong `public/`. Chạy `npm run standalone` để tạo `dist/Do-cu-Phu-Quoc.html` với đường dẫn dạng hash. GitHub Pages triển khai bản này bằng dữ liệu mẫu. Bản demo có liên kết điện thoại, Zalo và Maps. Biểu mẫu gửi yêu cầu cần máy chủ.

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
| Agentic SEO (`seo`) | [Bhanunamikaze/Agentic-SEO-Skill](https://github.com/Bhanunamikaze/Agentic-SEO-Skill/tree/1f90376321eb94259fc453c535c022cd0a518f76) | MIT |

Impeccable có thể tải engine và kiểm tra checksum ở lần chạy đầu. UI UX Pro Max và Agentic SEO cần Python 3 (riêng một số script của `seo` cần cài thêm gói từ `.agents/skills/seo/requirements.txt`).

## Chạy với kho SQLite riêng

Tạo thư mục dữ liệu nằm ngoài `dist/`. `DB_PATH` trỏ tới file SQLite trong thư mục đó. Khi muốn khởi tạo kho trống, đặt `SEED_SAMPLE_PRODUCTS=false` trước lần đầu tiên mở file. Tùy chọn này không xóa sản phẩm hoặc yêu cầu đã có. Danh mục mặc định vẫn được tạo để có thể thêm sản phẩm ngay.

```bash
mkdir -p data
export DB_PATH="$PWD/data/marketplace.db"
export SEED_SAMPLE_PRODUCTS=false
read -rs -p "Mật khẩu quản trị: " ADMIN_PASSWORD
export ADMIN_PASSWORD
npm ci
npm run build
npm start
```

Mở `http://localhost:3000` và `http://localhost:3000/admin`. Mật khẩu cần ít nhất 12 ký tự. Dùng `/healthz` để kiểm tra tiến trình. Khi sao lưu để chuyển máy hoặc migration, dừng máy chủ rồi sao chép file SQLite. File này chứa số điện thoại, yêu cầu, sản phẩm và ảnh đã tải lên, nên lưu riêng khỏi Git.

Ở môi trường production, ứng dụng yêu cầu đường dẫn tuyệt đối cho `DB_PATH` và mật khẩu quản trị. Dùng ổ đĩa bền vững và đặt ứng dụng sau HTTPS. Chỉ dùng `TRUST_PROXY=1` khi có đúng một proxy tin cậy trước ứng dụng và cổng Node.js không truy cập trực tiếp từ Internet.

## Triển khai trên Cloudflare Workers (Gói Free)

Cấu hình nằm tại `wrangler.jsonc`, mã Worker nằm trong `worker/` và schema D1 nằm trong `migrations/`.

```bash
# 1. Đăng nhập Cloudflare
npx wrangler login

# 2. Tạo D1 database (lấy database_id điền vào wrangler.jsonc)
npx wrangler d1 create do-cu-phu-quoc-db

# 3. Tạo R2 bucket lưu ảnh sản phẩm
npx wrangler r2 bucket create do-cu-phu-quoc-images

# 4. Chạy migration schema + 10 danh mục mặc định
npm run db:migrate:remote

# 5. (Tùy chọn) Chuyển dữ liệu từ requests.db hiện có lên D1 + R2
npm run export:d1
npx wrangler d1 execute do-cu-phu-quoc-db --remote --file tmp-d1/import.sql
# Windows: .\tmp-d1\upload-r2.ps1   |   macOS/Linux: bash tmp-d1/upload-r2.sh
# Xóa thư mục tmp-d1/ sau khi hoàn tất để tránh lưu dữ liệu khách trên máy.

# 6. Đặt mật khẩu quản trị (tối thiểu 12 ký tự)
npx wrangler secret put ADMIN_PASSWORD

# 7. Build và triển khai
npm run deploy
```

Xem 50 yêu cầu gần nhất trên production bằng `npm run inbox:remote`. Chạy thử cục bộ với `npm run db:migrate:local` rồi `npm run dev:cf`.

> Trước khi triển khai tự động qua GitHub Actions (`.github/workflows/deploy-cloudflare.yml`), thêm `CLOUDFLARE_API_TOKEN` và `CLOUDFLARE_ACCOUNT_ID` vào Repository Secrets rồi bỏ comment phần `push` trong file workflow.

## SEO cho tên miền chính thức (Node SSR)

`npm run build` tạo bản trình duyệt trong `dist/` và bản render máy chủ trong `dist-server/`. Triển khai cả hai cùng máy chủ Node và thư mục dữ liệu SQLite bền vững. GitHub Pages tiếp tục dùng bản HTML demo từ `npm run standalone` và luôn giữ `noindex`.

Trước khi mở index, duyệt tên, địa chỉ, giờ mở cửa, chính sách và ảnh trên bản thật. Dùng sản phẩm thật và ẩn các SKU mẫu nếu cơ sở dữ liệu cũ còn chứa chúng. Sau đó đặt các biến môi trường production:

- `SITE_URL` là origin HTTPS chính thức, không có thư mục con hay query.
- `SEO_INDEXABLE=true` chỉ sau khi duyệt dữ liệu. Nếu còn sản phẩm mẫu hiển thị, toàn bộ cửa hàng vẫn `noindex`.
- `SEO_APPROVED_ARTICLES` chứa các slug đã duyệt, phân cách bằng dấu phẩy. Để trống nếu chưa duyệt. Chỉ những bài này được đưa vào sitemap. Kiểm tra nội dung, ngày xuất bản và quyền sử dụng ảnh trước khi duyệt.

Kiểm tra HTML của `/thu-mua`, danh mục, chi tiết và bài viết khi tắt JavaScript. Kiểm tra `/robots.txt` và `/sitemap.xml`, rồi gửi sitemap vào Search Console của tên miền chính thức. URL có bộ lọc, giỏ hàng và trang quản trị không nằm trong sitemap.

Bản có máy chủ phát sự kiện `storefront:action` với `action` và `context` cho lượt bấm Zalo và yêu cầu đã lưu thành công. Tích hợp bộ đo khi có tài khoản analytics. Sự kiện không chứa số điện thoại, nội dung biểu mẫu hoặc URL có query. Lượt bấm Zalo khác với cuộc trò chuyện đã bắt đầu. Sau khi mở index, dùng 28 ngày đầu để đo lượt hiển thị, click, yêu cầu và hiệu năng mobile làm mốc.
