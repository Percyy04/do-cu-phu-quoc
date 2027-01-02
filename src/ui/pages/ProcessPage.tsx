import { Clock } from "lucide-react";
import { address, displayPhone, telephone } from "../contact.ts";
import { processFaqs, processSteps } from "../data/storeContent.ts";
import { SectionBar } from "../SectionBar.tsx";
import { onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";
import { ServiceAreaSection } from "../components/ServiceAreaSection.tsx";
import type { InfoPageProps } from "./infoPageTypes.ts";

export function ProcessPage({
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
          title="QUY TRÌNH MUA BÁN & CÂU HỎI THƯỜNG GẶP"
          icon={<Clock size={18} />}
        />
        <p className="bt-lead-copy">
          Dưới đây là các bước mua đồ cũ thanh lý và gửi yêu cầu thu mua tại{" "}
          <b>{brand}</b> ({address}). Mọi thông tin về tình trạng, giá và chi
          phí giao nhận (nếu có) đều được thống nhất trước khi bàn giao.
        </p>

        <section className="bt-mt">
          <h2>Quy trình mua bán 4 bước</h2>
          <ol className="bt-process-grid bt-process-2col">
            {processSteps.map((step) => (
              <li key={step.step} className="bt-process-card">
                <h3>{step.step}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Dành cho khách mua đồ cũ tại Phú Quốc</h2>
          <ol className="bt-process-list">
            <li>
              <b>Chọn món trên website:</b> xem giá tham khảo, độ mới, trạng
              thái (Còn hàng / Giữ chỗ / Đã bán) và khu vực trong mục Sản phẩm.
            </li>
            <li>
              <b>Xác nhận tình trạng qua điện thoại hoặc Zalo:</b> nhắn Zalo{" "}
              <a className="bt-green-link" href={telephone}>
                {displayPhone}
              </a>{" "}
              hoặc gửi đơn từ Giỏ hàng để giữ lịch xem món còn hàng.
            </li>
            <li>
              <b>Kiểm tra trực tiếp trước khi mua:</b> khuyến khích ghé cửa hàng
              xem ngoại hình, phụ kiện và kiểm tra hoạt động thực tế.
            </li>
            <li>
              <b>Thống nhất giao nhận:</b> chốt giá cuối cùng và chi phí vận
              chuyển/tháo lắp (nếu cần giao tận nơi tại Phú Quốc) trước khi bàn
              giao.
            </li>
          </ol>
          <div className="bt-about-links">
            <a
              href={href("/san-pham")}
              onClick={(event) => onRouteClick(onNavigate, "/san-pham", event)}
            >
              Xem danh mục sản phẩm →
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
              Kinh nghiệm kiểm tra tủ lạnh cũ →
            </a>
          </div>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Lưu ý khi gửi đồ cần thanh lý</h2>
          <ul>
            <li>
              Chụp rõ mặt trước, tem thông số/model và các vết trầy hoặc lỗi đã
              biết để hai bên trao đổi giá sát thực tế.
            </li>
            <li>
              Nêu rõ khu vực tại Phú Quốc (Dương Đông, An Thới, Cây Thông Ngoài,
              …) và điều kiện di chuyển nếu đồ đặt ở lầu cao hoặc hẻm hẹp.
            </li>
            <li>
              Với số lượng lớn (phòng trọ, quán ăn, homestay), liên hệ sớm qua
              Zalo để sắp xếp lịch khảo sát và bốc xếp thuận tiện.
            </li>
          </ul>
          <div className="bt-about-links">
            <a
              href={href("/thu-mua")}
              onClick={(event) => onRouteClick(onNavigate, "/thu-mua", event)}
            >
              Gửi yêu cầu thu mua ngay →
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
              Tham khảo bảng giá đồ cũ →
            </a>
          </div>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Câu hỏi thường gặp</h2>
          <div className="bt-faq-list">
            {processFaqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <ServiceAreaSection
          brand={brand}
          ctaLink={{ label: "Gửi đồ cần thanh lý", path: "/thu-mua" }}
          href={href}
          onNavigate={onNavigate}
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
