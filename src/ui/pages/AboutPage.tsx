import { Award } from "lucide-react";
import { address, displayPhone, telephone } from "../contact.ts";
import { faqs } from "../data/storeContent.ts";
import { SectionBar } from "../SectionBar.tsx";
import { catalogPath, onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";
import { ServiceAreaSection } from "../components/ServiceAreaSection.tsx";
import type { InfoPageProps } from "./infoPageTypes.ts";

export function AboutPage({
  brand,
  items,
  categories,
  href,
  onNavigate,
}: InfoPageProps) {
  return (
    <div className="bt-content-sidebar-layout">
      <article className="bt-main-column bt-reading">
        <SectionBar
          level={1}
          title={`GIỚI THIỆU ${brand.toUpperCase()}`}
          icon={<Award size={18} />}
        />
        <p className="bt-lead-copy">
          <b>{brand}</b> là cửa hàng chuyên mua bán và thu mua đồ cũ, điện
          lạnh, gia dụng, nội thất và điện tử đã qua sử dụng tại{" "}
          <b>Đặc khu Phú Quốc</b>. Địa chỉ xem hàng trực tiếp tại{" "}
          <b>{address}</b>, liên hệ nhanh qua Hotline hoặc Zalo{" "}
          <a className="bt-green-link" href={telephone}>
            {displayPhone}
          </a>
          .
        </p>
        <p>
          Website được xây dựng để người dân, phòng trọ, quán ăn, nhà hàng và
          homestay trên đảo dễ xem trước hình ảnh, giá tham khảo, độ mới và khu
          vực của từng món trước khi ghé xem hoặc đặt giữ qua Zalo. Khi cần
          thanh lý đồ không còn sử dụng, khách có thể gửi ảnh và mô tả tình trạng
          để cửa hàng trao đổi giá minh bạch và hẹn xem tận nơi.
        </p>

        <section className="bt-panel bt-mt">
          <h2>{brand} mua bán những nhóm hàng nào?</h2>
          <p>
            Cửa hàng tập trung vào các nhóm thiết bị và nội thất thiết thực cho
            nhu cầu sinh hoạt, cho thuê và kinh doanh tại Phú Quốc — từ mua lẻ
            từng món đến nhận thanh lý trọn gói:
          </p>
          <ul className="bt-about-grid">
            {categories.map((cat) => {
              const target = catalogPath("", cat);
              return (
                <li key={cat}>
                  <a
                    className="bt-green-link"
                    href={href(target)}
                    onClick={(event) => onRouteClick(onNavigate, target, event)}
                  >
                    {cat} tại Phú Quốc
                  </a>
                </li>
              );
            })}
            <li>
              <a
                className="bt-green-link"
                href={href("/thu-mua")}
                onClick={(event) => onRouteClick(onNavigate, "/thu-mua", event)}
              >
                Thu mua đồ cũ trọn gói (nhà ở, quán ăn, homestay)
              </a>
            </li>
          </ul>
          <div className="bt-about-links">
            <a
              href={href("/san-pham")}
              onClick={(event) => onRouteClick(onNavigate, "/san-pham", event)}
            >
              Xem tất cả sản phẩm đang bán →
            </a>
            <a
              href={href("/thu-mua")}
              onClick={(event) => onRouteClick(onNavigate, "/thu-mua", event)}
            >
              Gửi đồ cần thanh lý →
            </a>
          </div>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Cách cửa hàng làm việc &amp; minh bạch thông tin</h2>
          <p>
            Thay vì đăng giá mập mờ hoặc để khách mất công đi lại khi hàng đã
            bán, mọi món trên website đều ghi rõ tình trạng hiện tại (Còn hàng,
            Giữ chỗ hoặc Đã bán) cùng thông tin cơ bản để bạn chủ động cân nhắc:
          </p>
          <ul>
            <li>
              <b>Thông tin rõ từng món:</b> hiển thị ảnh, giá bán tham khảo, độ
              mới ước tính và khu vực tại Phú Quốc ngay trên trang chi tiết.
            </li>
            <li>
              <b>Kiểm tra trực tiếp trước khi chốt:</b> khách được khuyến khích
              ghé cửa hàng xem và kiểm tra hoạt động thực tế trước khi mua.
            </li>
            <li>
              <b>Báo giá thu mua rõ ràng:</b> giá thu mua phụ thuộc vào model,
              đời máy, ngoại hình và tình trạng thực tế sau khi hai bên xem hàng.
            </li>
            <li>
              <b>Thống nhất chi phí trước khi giao nhận:</b> mọi chi phí vận
              chuyển hoặc tháo lắp (nếu có) đều được trao đổi trước khi bàn giao.
            </li>
          </ul>
          <div className="bt-about-links">
            <a
              href={href("/quy-trinh")}
              onClick={(event) => onRouteClick(onNavigate, "/quy-trinh", event)}
            >
              Xem quy trình mua bán 4 bước →
            </a>
            <a
              href={href("/bai-viet/bang-gia-ban-va-thu-mua-do-cu-phu-quoc")}
              onClick={(event) =>
                onRouteClick(
                  onNavigate,
                  "/bai-viet/bang-gia-ban-va-thu-mua-do-cu-phu-quoc",
                  event,
                )
              }
            >
              Bảng giá đồ cũ Phú Quốc →
            </a>
            <a
              href={href("/bai-viet/kinh-nghiem-mua-tu-lanh-cu-phu-quoc")}
              onClick={(event) =>
                onRouteClick(
                  onNavigate,
                  "/bai-viet/kinh-nghiem-mua-tu-lanh-cu-phu-quoc",
                  event,
                )
              }
            >
              Kinh nghiệm chọn tủ lạnh cũ →
            </a>
          </div>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Địa chỉ cửa hàng</h2>
          <p>
            <b>Tên cửa hàng:</b> {brand}
            <br />
            <b>Địa chỉ:</b> {address}
            <br />
            <b>Hotline / Zalo:</b>{" "}
            <a className="bt-green-link" href={telephone}>
              {displayPhone}
            </a>
            <br />
            <b>Giờ làm việc:</b> Liên hệ qua điện thoại hoặc Zalo để xác nhận
            trước khi ghé xem hàng.
          </p>
        </section>

        <ServiceAreaSection
          brand={brand}
          title="Khu vực phục vụ & bản đồ chỉ đường"
          description="Cửa hàng đặt tại khu vực Cây Thông Ngoài, thuận tiện đón khách từ trung tâm Dương Đông và nhận lịch hẹn xem đồ, thu mua tận nơi trên toàn đảo:"
          ctaLink={{ label: "Xem đồ cũ đang bán", path: "/san-pham" }}
          href={href}
          onNavigate={onNavigate}
        />

        <section className="bt-panel bt-mt">
          <h2>Câu hỏi thường gặp</h2>
          <div className="bt-faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </article>
      <StoreSidebar
        products={items}
        categories={categories}
        href={href}
        onNavigate={onNavigate}
        showCommitments
      />
    </div>
  );
}
