import { MessageCircle, Phone, RefreshCw } from "lucide-react";
import { displayPhone, telephone, zalo } from "../contact.ts";
import { processSteps } from "../data/storeContent.ts";
import { InquiryForm } from "../InquiryForm.tsx";
import { SectionBar } from "../SectionBar.tsx";
import { catalogPath, onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";
import { PriceGuideTable } from "../components/PriceGuideTable.tsx";
import { ServiceAreaSection } from "../components/ServiceAreaSection.tsx";
import type { InfoPageProps } from "./infoPageTypes.ts";

const buybackGuides = [
  [
    "thu-mua-may-lanh-cu-phu-quoc-gia-cao",
    "Thu mua máy lạnh cũ Phú Quốc – tháo dỡ gọn, báo giá rõ",
  ],
  [
    "thu-mua-tu-lanh-cu-phu-quoc-tan-noi",
    "Thu mua tủ lạnh cũ Phú Quốc tận nơi",
  ],
  [
    "thu-mua-may-giat-cu-phu-quoc-tan-nha",
    "Thu mua máy giặt cũ Phú Quốc tận nhà",
  ],
  [
    "thanh-ly-do-cu-quan-an-homestay-phu-quoc",
    "Thanh lý đồ cũ quán ăn, khách sạn & homestay Phú Quốc",
  ],
] as const;

export function BuybackPage({
  brand,
  items,
  categories,
  preview,
  href,
  onNavigate,
}: InfoPageProps) {
  return (
    <div className="bt-content-sidebar-layout">
      <article className="bt-main-column bt-reading">
        <SectionBar
          level={1}
          title="Thu mua đồ cũ tại Phú Quốc"
          icon={<RefreshCw size={18} />}
        />
        <p className="bt-lead-copy">
          Cần bán hoặc thanh lý đồ cũ tại <b>Đặc khu Phú Quốc</b>? Gửi ảnh máy
          lạnh, tủ lạnh, máy giặt, tủ đông, gia dụng, nội thất hoặc thiết bị
          quán ăn, homestay qua Zalo{" "}
          <a className="bt-green-link" href={telephone}>
            {displayPhone}
          </a>
          . <b>{brand}</b> sẽ trao đổi tình trạng thực tế và hẹn xem để định
          giá rõ ràng.
        </p>
        <div className="bt-why-actions">
          <a
            className="bt-btn-zalo"
            href={zalo}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" /> Gửi ảnh qua Zalo{" "}
            {displayPhone}
          </a>
          <a className="bt-btn-green" href={telephone}>
            <Phone size={17} aria-hidden="true" /> Gọi {displayPhone}
          </a>
        </div>

        <section className="bt-panel bt-mt">
          <h2>Các nhóm đồ cũ cửa hàng nhận thu mua</h2>
          <p>
            Nhận thu mua từ một món lẻ của gia đình, phòng trọ đến thanh lý trọn
            gói quán ăn, nhà hàng, khách sạn và homestay trên toàn đảo Phú Quốc:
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
                    Thu mua {cat.toLowerCase()}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                className="bt-green-link"
                href={href("/bai-viet/thanh-ly-do-cu-quan-an-homestay-phu-quoc")}
                onClick={(event) =>
                  onRouteClick(
                    onNavigate,
                    "/bai-viet/thanh-ly-do-cu-quan-an-homestay-phu-quoc",
                    event,
                  )
                }
              >
                Thanh lý trọn gói quán ăn &amp; homestay
              </a>
            </li>
          </ul>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Gửi gì để cửa hàng định giá nhanh?</h2>
          <ul>
            <li>
              <b>Ảnh rõ món đồ:</b> 2–3 ảnh gồm mặt trước, toàn thể và ảnh tem
              thông số hoặc model (nếu có).
            </li>
            <li>
              <b>Tình trạng thực tế:</b> máy còn chạy hay đã hỏng, vết trầy, lỗi
              đã biết và phụ kiện đi kèm (remote, ống nước, khay kính…).
            </li>
            <li>
              <b>Vị trí &amp; điều kiện lấy đồ:</b> khu vực tại Phú Quốc, tầng
              trệt hay lầu cao, lối đi rộng hay hẹp để chủ động phương án bốc
              xếp.
            </li>
          </ul>
          <p>
            Giá thu mua phụ thuộc vào model, độ mới và tình trạng thực tế. Giá
            cuối cùng và chi phí tháo lắp hoặc vận chuyển (nếu có) được hai bên
            thống nhất trước khi bàn giao.
          </p>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Để lại số để cửa hàng gọi lại</h2>
          <InquiryForm categories={categories} preview={preview} />
        </section>

        <section className="bt-panel bt-mt">
          <h2>Bảng giá bán &amp; thu mua tham khảo</h2>
          <p>
            Khung giá bên dưới chỉ mang tính tham khảo cho các nhóm hàng phổ
            biến. Để biết giá sát nhất cho món đồ của bạn, hãy gửi ảnh qua Zalo.
          </p>
          <PriceGuideTable href={href} onNavigate={onNavigate} />
        </section>

        <section className="bt-panel bt-mt">
          <h2>Quy trình thu mua 4 bước</h2>
          <ol className="bt-process-list">
            {processSteps.map((step) => (
              <li key={step.step}>
                <b>{step.step.replace(/^\d+\.\s*/, "")}:</b> {step.body}
              </li>
            ))}
          </ol>
          <div className="bt-about-links">
            <a
              href={href("/quy-trinh")}
              onClick={(event) => onRouteClick(onNavigate, "/quy-trinh", event)}
            >
              Xem chi tiết quy trình mua bán &amp; FAQ →
            </a>
          </div>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Hướng dẫn theo từng loại đồ cần bán</h2>
          <ul>
            {buybackGuides.map(([slug, title]) => {
              const path = "/bai-viet/" + slug;
              return (
                <li key={slug}>
                  <a
                    className="bt-green-link"
                    href={href(path)}
                    onClick={(event) => onRouteClick(onNavigate, path, event)}
                  >
                    {title}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <ServiceAreaSection
          brand={brand}
          title="Khu vực thu mua tận nơi & bản đồ cửa hàng"
          description="Cửa hàng hỗ trợ hẹn lịch xem đồ và thu mua tận nơi tại các khu vực trên đảo Phú Quốc:"
        />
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
