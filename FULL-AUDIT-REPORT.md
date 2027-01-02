# FULL-AUDIT-REPORT — Đồ cũ Phú Quốc

- **URL:** https://do-cu-phu-quoc.dtphat2k4.workers.dev/
- **Ngày kiểm tra:** 2027-01-02
- **Phạm vi (Scope):** `full-site` (kết hợp bằng chứng HTTP trực tiếp + rà soát mã nguồn SPA/Worker)
- **Loại hình doanh nghiệp:** Local Service Business & E-commerce (thu mua & bán đồ cũ tại Phú Quốc)
- **Điểm tổng quan:** **30 / 100** *(Poor — chuẩn hóa trên 90% trọng số do thiếu đo lường CWV)* · **Score confidence: Low**

> **Lưu ý quan trọng:** Điểm số thấp chủ yếu đến từ **cờ `noindex` đang bật chủ đích** và hạ tầng SPA chưa có `robots.txt`, `sitemap.xml`, `canonical` và pre-render/meta theo từng route. Sau khi thay ảnh thật và gỡ `noindex`, điểm kỹ thuật sẽ tăng mạnh ngay.

---

## A) Audit Summary

### Điểm theo từng hạng mục (Chain-of-Thought Scoring)

| Hạng mục | Trọng số | Điểm | Tín hiệu tốt (+) | Điểm trừ (−) |
| --- | :---: | :---: | --- | --- |
| Technical SEO | 25% | **4/100** | HTTPS/HSTS/security headers đầy đủ; redirect `/do-cu` → `/san-pham` (`301`) giữ query; `lang="vi"` + viewport mobile; edge hosting nhanh (Cloudflare) | `noindex` chặn toàn site (Critical, −15); thiếu `robots.txt`/`sitemap.xml` và soft-404 trả `200 text/html` (Critical, −15); vỏ SPA rỗng giống hệt trên mọi URL (Warning, −5); thiếu `canonical` (Warning, −5). Base `4/(4+5)=44` − 40 = `4` |
| Content Quality | 20% | **50/100** | 10 bài viết gốc tiếng Việt bám sát địa phương; có SĐT/địa chỉ/giờ mở cửa rõ; đúng intent mua/thu mua | Còn dữ liệu test công khai (`Test cate`, `test products`, `Test Version 2`, `Shop Local Test`) (Warning, −5); lặp chữ `"THU MUA THU MUA"` ở heading trang chủ và thiếu thông tin tác giả/ngày cập nhật (Warning, −5). Base `3/5=60` − 10 = `50` |
| On-Page SEO | 15% | **35/100** | Slug tiếng Việt sạch; `useStoreSeo.ts` cập nhật `title`/`description`/`og:*` động; trang chủ có `<h1>` và internal link danh mục | 4 trang chính thiếu `<h1>` (`/thu-mua`, `/gioi-thieu`, `/quy-trinh`, `/lien-he`) (Warning, −5); thiếu `twitter:*`, `og:url`, `canonical` (Warning, −5); crawler không chạy JS thấy meta giống hệt nhau trên mọi URL (Warning, −5). Base `3/6=50` − 15 = `35` |
| Schema / Structured Data | 15% | **30/100** | `HomeGoodsStore` JSON-LD hợp lệ cú pháp (`validate_schema.py` exit 0); `Article` JSON-LD động trong `useStoreSeo.ts` | Thiếu `url`, `image`, `openingHoursSpecification`, `sameAs` và lệch `addressRegion` (`Kiên Giang` vs `Đặc khu Phú Quốc`) (Warning, −5); trang sản phẩm thiếu `Product` + `Offer` + `BreadcrumbList` (Warning, −5). Base `2/5=40` − 10 = `30` |
| Performance (CWV) | 10% | **Insufficient data** | Static asset nhẹ (ảnh lớn nhất `127.5 KB`), JS gzip ~`98 KB` (`index` + `Store`), có `preconnect` Google Fonts | Chưa đo được LCP/INP/CLS thật do môi trường thiếu thư viện Python `requests` cho `pagespeed.py` |
| Image Optimization | 10% | **50/100** | Toàn bộ ảnh tĩnh là WebP/SVG (< `130 KB`); ảnh tải lên tự nén WebP ở trình duyệt; có `loading="lazy"` | Thiếu `width`/`height` trên nhiều ảnh lazy (nguy cơ CLS, Warning, −5); nhiều thẻ sản phẩm dùng ảnh minh họa lệch nội dung (Warning, −5). Base `3/5=60` − 10 = `50` |
| AI Search Readiness (GEO) | 5% | **30/100** | Thông tin thực thể địa phương rõ ràng (SĐT, địa chỉ, khu vực); bài viết có cấu trúc H2 + Q&A rõ ý | Thiếu `llms.txt` và `robots.txt` cho AI crawlers (Warning, −5); HTML thô rỗng `<div id="root"></div>` cản crawler không chạy JS (Warning, −5). Base `2/5=40` − 10 = `30` |

### Top 3 vấn đề lớn nhất
1. **`<meta name="robots" content="noindex" />` đang chặn Google index toàn bộ website** (`index.html:L10`).
2. **Thiếu `robots.txt`, `sitemap.xml`, `llms.txt` và Soft-404** (mọi URL không tồn tại đều trả `200 OK` kèm `index.html`).
3. **Vỏ SPA rỗng (`<div id="root"></div>`) & thiếu `<h1>` trên 4 trang dịch vụ chính**, khiến crawler không chạy JS (Zalo/FB/AI bots) đọc cùng một bộ meta trang chủ cho mọi trang.

### Top 3 cơ hội tăng trưởng nhanh
1. Thêm `public/robots.txt`, `public/llms.txt` và route động `/sitemap.xml` trong Worker (lấy trực tiếp sản phẩm đang bán từ D1 + 10 bài viết).
2. Sửa `SectionBar` / 4 trang thông tin để có đúng 1 `<h1>`, bổ sung `canonical` + `og:url` + `twitter:card` + `Product`/`Offer`/`BreadcrumbList` JSON-LD.
3. Gắn tên miền riêng (custom domain), xóa sản phẩm/danh mục test, sửa lỗi lặp `"THU MUA THU MUA"` và thay toàn bộ ảnh minh họa bằng ảnh thật trước khi gỡ `noindex`.

---

## B) Findings Table

| Area | Severity | Confidence | Finding | Evidence | Fix |
| --- | :---: | :---: | --- | --- | --- |
| Technical / Indexing | 🔴 Critical | Confirmed | Thẻ `noindex` chặn lập chỉ mục toàn site | [index.html](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/index.html#L10): `<meta name="robots" content="noindex" />` (xác nhận live) | Giữ đến khi thay xong ảnh/dữ liệu thật và gắn domain riêng, sau đó đổi thành `index, follow` (và giữ `noindex` riêng cho `/admin`, `/gio-hang`, `/thanh-toan`) |
| Technical / Crawl | 🔴 Critical | Confirmed | Thiếu `robots.txt`, `sitemap.xml`, `llms.txt` (trả `200 text/html`) | Live `curl`: `/robots.txt`, `/sitemap.xml`, `/llms.txt` đều trả `200`, `text/html`, `2983` bytes | Tạo `public/robots.txt` (`Disallow: /admin`, `/api/`, khai báo `Sitemap:`), `public/llms.txt`, và route động `GET /sitemap.xml` trong `worker/index.ts` |
| Technical / HTTP Status | 🔴 Critical | Confirmed | Soft-404 cho URL không tồn tại | Live `curl`: `/nonexistent-404-test` trả `200 OK` (`text/html`, `2983` bytes) do `not_found_handling: "single-page-application"` | Với đường dẫn không khớp route hợp lệ, trả mã `404` (hoặc cấu hình route biết trước trong Worker cho HTML) |
| Technical / Rendering | ⚠️ Warning | Confirmed | HTML thô rỗng và meta giống hệt nhau trên mọi URL | Live `curl`: `/`, `/san-pham`, `/san-pham/fridge`, `/bai-viet` đều trả đúng `2983` bytes giống nhau | Dùng `HTMLRewriter` trong Cloudflare Worker để chèn sẵn `<title>`, `description`, `canonical`, `og:*` và JSON-LD cho route `/san-pham/:id`, `/bai-viet/:slug`, `/san-pham`, `/thu-mua` |
| On-Page / Canonical & Social | ⚠️ Warning | Confirmed | Thiếu `canonical`, `og:url`, `twitter:*` | Không tìm thấy `rel="canonical"`, `og:url`, `twitter:card` trong `index.html` và `useStoreSeo.ts` | Thêm `canonical`, `og:url`, `twitter:card="summary_large_image"`, `twitter:title`, `twitter:description`, `twitter:image` |
| On-Page / Headings | ⚠️ Warning | Confirmed | 4 trang chính không có `<h1>` | `BuybackPage`, `AboutPage`, `ProcessPage`, `ContactPage` ([InfoPages.tsx](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/src/ui/pages/InfoPages.tsx)) dùng `SectionBar` vốn render `<h2>` ([SectionBar.tsx](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/src/ui/SectionBar.tsx#L21)) | Thêm prop `as="h1"` vào `SectionBar` cho tiêu đề chính mỗi trang |
| Content / Copy & Hygiene | ⚠️ Warning | Confirmed | Lỗi lặp từ `"THU MUA THU MUA"` và còn dữ liệu test live | [HomePage.tsx](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/src/ui/pages/HomePage.tsx#L83): ``DỊCH VỤ MUA BÁN & THU MUA ${brand.toUpperCase()}``; D1/live còn `Test cate`, `test products`, `Test Version 2`, `Shop Local Test` | Đổi tiêu đề thành `DỊCH VỤ ${brand.toUpperCase()}` (hoặc `DỊCH VỤ MUA BÁN & THANH LÝ TẠI PHÚ QUỐC`); xóa dữ liệu test trên `/admin` |
| Schema / LocalBusiness | ⚠️ Warning | Confirmed | Schema `HomeGoodsStore` thiếu thuộc tính & lệch địa giới | [index.html](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/index.html#L37-L61) thiếu `url`, `image`, `openingHoursSpecification`, `sameAs`; ghi `Kiên Giang` trong khi `contact.ts` ghi `Đặc khu Phú Quốc` | Bổ sung `url`, `image`, giờ mở cửa (`Mo-Su 08:00-18:30`), `sameAs` (Zalo/Maps), và thống nhất địa chỉ với Google Business Profile |
| Schema / Product | ⚠️ Warning | Confirmed | Thiếu `Product` + `Offer` + `BreadcrumbList` trên trang sản phẩm | [useStoreSeo.ts](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/src/ui/hooks/useStoreSeo.ts#L56-L80) chỉ tạo JSON-LD cho `article`, không có cho `item` | Thêm `Product` (`name`, `image`, `description`, `itemCondition: UsedCondition`, `offers: { priceCurrency: "VND", price, availability }`) và `BreadcrumbList` |
| Images / CLS & Alt | ⚠️ Warning | Confirmed | Thiếu `width`/`height` trên nhiều ảnh lazy & ảnh minh họa lệch nội dung | `HeroSlider`, `HomePage`, `ArticleCardGrid`, `ProductDetailPage`, `StoreSidebar` thiếu `width`/`height`; nhiều thẻ sản phẩm dùng lại `/tip3.webp`, `/tip2.webp`, `/repair.webp` | Bổ sung `width`/`height` tương ứng tỉ lệ khung; thay bằng ảnh chụp thật khi mở bán |
| Security / Headers | ✅ Pass | Confirmed | Đầy đủ HTTPS, `HSTS`, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` | Kiểm tra live xác nhận cả HTML và API đều trả đủ 4 security headers | Duy trì |
| URL / Redirect | ✅ Pass | Confirmed | Redirect cũ `/do-cu` → `/san-pham` chuẩn `301` giữ query | Live `curl`: `/do-cu?q=tu+lanh` → `301 Location: /san-pham?q=tu+lanh` | Duy trì |
| Images / Format & Size | ✅ Pass | Confirmed | Ảnh nhẹ, định dạng hiện đại (WebP/SVG) | File lớn nhất `public/repair.webp` là `127.5 KB`, `logo.webp` `32.5 KB`, còn lại `< 23 KB` | Duy trì |
| Schema / FAQ Rule | ℹ️ Info | Confirmed | `FAQPage` JSON-LD trong bài viết vẫn hợp lệ | Google đã dừng FAQ rich results từ 07/05/2026; schema `FAQPage` hợp lệ vẫn giữ được nhưng không kỳ vọng hiển thị rich result | Giữ nguyên, không dựa vào FAQ rich result làm KPI |

---

## C) Prioritized Action Plan

Xem chi tiết thứ tự thực hiện và tiêu chí nghiệm thu tại [ACTION-PLAN.md](file:///C:/PROJECT/do_cu_phu_quoc/do-cu-phu-quoc/ACTION-PLAN.md).

---

## D) Unknowns & Environment Limitations

- **Core Web Vitals (LCP, INP, CLS) & PageSpeed score:** Chưa đo được vì Python `3.12.10` chưa cài `requests`, `beautifulsoup4`, `lxml` nên các script `pagespeed.py`, `fetch_page.py`, `parse_html.py`, `broken_links.py`, `readability.py` không chạy được (`Score confidence: Low` cho Performance).
- **Google Search Console / index thực tế / backlinks:** Chưa có dữ liệu từ GSC hoặc công cụ bên ngoài; không khẳng định về thứ hạng hay traffic.
- **Cách hoàn tất kiểm tra còn thiếu:** Cài `pip install -r .agents/skills/seo/requirements.txt` rồi chạy `pagespeed.py`, `broken_links.py`, và kiểm tra trực tiếp trên Google Search Console sau khi gắn custom domain.
