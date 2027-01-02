# ACTION-PLAN — Đồ cũ Phú Quốc

Danh sách công việc ưu tiên theo **Impact → Effort**, dựa trên kết quả kiểm toán tại [FULL-AUDIT-REPORT.md](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/FULL-AUDIT-REPORT.md).

---

## 1. Immediate Blockers (chặn Google / cần xử lý trước khi chạy thật)

1. **[ ] Dọn dữ liệu test & sửa lỗi lặp chữ trên trang chủ**
   - Xóa `Test cate`, `test products`, `Test Version 2`, `Shop Local Test` trong `/admin`.
   - Sửa [HomePage.tsx](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/src/ui/pages/HomePage.tsx#L83): bỏ lặp `"THU MUA THU MUA"`.
   - Thay các ảnh minh họa lệch nội dung (máy lạnh, máy giặt dùng tạm cho bếp từ, tủ gỗ, bàn ăn) bằng ảnh chụp thật.

2. **[ ] Gắn tên miền riêng (Custom Domain) & thống nhất NAP**
   - Gắn domain riêng trên Cloudflare Workers trước khi mở index để tránh tích lũy SEO trên subdomain `*.workers.dev`.
   - Cập nhật `og:image`, `url`, `canonical` sang domain mới và đồng bộ `addressRegion` giữa `index.html` và `src/ui/contact.ts` theo đúng Google Business Profile.

3. **[ ] Gỡ `noindex` sau khi hoàn tất mục 1 & 2**
   - Đổi [index.html](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/index.html#L10) sang `index, follow`.
   - Đặt `X-Robots-Tag: noindex, nofollow` trong `public/_headers` cho `/admin`, `/admin/*`, `/gio-hang`, `/thanh-toan`.

---

## 2. Quick Wins (hiệu quả cao, làm nhanh trong 1 buổi)

4. **[ ] Tạo `public/robots.txt`**
   - Cho phép crawl nội dung công khai, chặn `/admin` và `/api/`.
   - Ghi rõ dòng `Sitemap: https://<domain>/sitemap.xml` và quản lý AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Bytespider, CCBot) theo nhu cầu.

5. **[ ] Thêm endpoint động `GET /sitemap.xml` trong `worker/index.ts`**
   - Xuất XML gồm trang chủ, `/san-pham`, `/thu-mua`, `/gioi-thieu`, `/quy-trinh`, `/bai-viet`, `/lien-he`, 10 bài viết trong `articles.ts`, và toàn bộ sản phẩm đang hiển thị (`status != 'Ẩn'`) lấy từ D1.
   - Đưa `/sitemap.xml` vào `run_worker_first` trong `wrangler.jsonc`.

6. **[ ] Tạo `public/llms.txt` cho AI Search (GEO)**
   - Tóm tắt ngắn gọn tên cửa hàng, địa chỉ, SĐT/Zalo, giờ làm việc, khu vực phục vụ và link các trang danh mục/bài viết chính.

7. **[ ] Thêm `<h1>` cho 4 trang dịch vụ chính**
   - Thêm prop `as?: "h1" | "h2"` vào [SectionBar.tsx](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/src/ui/SectionBar.tsx) và truyền `as="h1"` ở `BuybackPage`, `AboutPage`, `ProcessPage`, `ContactPage`.

8. **[ ] Bổ sung `canonical`, `og:url`, `twitter:*` & Schema `Product` / `Offer` / `BreadcrumbList`**
   - Cập nhật [index.html](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/index.html) (`HomeGoodsStore` thêm `url`, `image`, `openingHoursSpecification`, `sameAs`).
   - Cập nhật [useStoreSeo.ts](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/src/ui/hooks/useStoreSeo.ts) để tự cập nhật `canonical`, `og:url`, `twitter:*` và sinh JSON-LD `Product` + `Offer` + `BreadcrumbList` cho `/san-pham/:id`.

9. **[ ] Thêm `width` và `height` cho ảnh lazy để tránh CLS**
   - Bổ sung vào `HeroSlider`, `HomePage`, `ArticleCardGrid`, `ProductDetailPage`, `StoreSidebar`.

---

## 3. Strategic Improvements (tăng trưởng bền vững)

10. **[ ] Inject meta/SEO phía edge bằng `HTMLRewriter` & xử lý đúng HTTP `404`**
    - Trong Worker, với HTML request đến `/san-pham/:id` và `/bai-viet/:slug`, inject `<title>`, `description`, `canonical`, `og:title`, `og:image` và JSON-LD thẳng vào HTML thô để Zalo/Facebook/AI bots đọc được ngay không cần chạy JS.
    - Trả mã `404` thật cho đường dẫn không tồn tại thay vì Soft-404 (`200`).

11. **[ ] Đo lường & theo dõi thật**
    - Cài `pip install -r .agents/skills/seo/requirements.txt` và chạy `pagespeed.py` (mobile/desktop) + `broken_links.py`.
    - Đăng ký **Google Search Console**, nộp `/sitemap.xml` và tạo/tối ưu **Google Business Profile** tại Ấp 7, Cây Thông Ngoài, Phú Quốc.
    - Cân nhắc tạo thêm landing page dịch vụ theo khu vực trọng điểm (chỉ 3–5 trang nội dung riêng như Dương Đông, An Thới, Bãi Trường — không tạo hàng loạt trang trùng lặp).
