import {
  Award,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
} from "lucide-react";
import type { Product } from "../../domain/catalog.ts";
import { address, displayPhone, map, telephone, zalo } from "../contact.ts";
import {
  faqs,
  processFaqs,
  processSteps,
  serviceAreas,
} from "../data/storeContent.ts";
import { InquiryForm } from "../InquiryForm.tsx";
import { SectionBar } from "../SectionBar.tsx";
import { catalogPath, onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";
import { GoogleMap } from "../components/GoogleMap.tsx";
import { PriceGuideTable } from "../components/PriceGuideTable.tsx";

type SharedProps = {
  brand: string;
  items: readonly Product[];
  categories: readonly string[];
  preview: boolean;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
};

export function BuybackPage({
  brand,
  items,
  categories,
  preview,
  href,
  onNavigate,
}: SharedProps) {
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
          <InquiryForm preview={preview} />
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
            {[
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
            ].map(([slug, title]) => {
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

        <section className="bt-panel bt-mt">
          <h2>Khu vực thu mua tận nơi &amp; bản đồ cửa hàng</h2>
          <p>
            Cửa hàng hỗ trợ hẹn lịch xem đồ và thu mua tận nơi tại các khu vực
            trên đảo Phú Quốc:
          </p>
          <ul className="bt-area-list">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <GoogleMap brand={brand} variant="card" />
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

export function AboutPage({
  brand,
  items,
  categories,
  href,
  onNavigate,
}: SharedProps) {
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
          <h2>Khu vực phục vụ &amp; thu mua tại Phú Quốc</h2>
          <p>
            Cửa hàng đặt tại khu vực Cây Thông Ngoài, thuận tiện đón khách từ
            trung tâm Dương Đông và nhận lịch hẹn xem đồ, thu mua tận nơi trên
            toàn đảo:
          </p>
          <ul className="bt-area-list">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </section>

        <section className="bt-panel bt-mt">
          <h2>Địa chỉ cửa hàng &amp; bản đồ chỉ đường</h2>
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
          <GoogleMap brand={brand} variant="card" />
          <div className="bt-why-actions bt-mt">
            <a className="bt-btn-green" href={telephone}>
              <Phone size={17} aria-hidden="true" /> Gọi {displayPhone}
            </a>
            <a
              className="bt-btn-zalo"
              href={zalo}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Nhắn Zalo
            </a>
            <a
              className="bt-btn-outline"
              href={href("/san-pham")}
              onClick={(event) => onRouteClick(onNavigate, "/san-pham", event)}
            >
              Xem đồ cũ đang bán
            </a>
          </div>
        </section>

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

export function ProcessPage({
  brand,
  items,
  categories,
  href,
  onNavigate,
}: SharedProps) {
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

        <section className="bt-panel bt-mt">
          <h2>Khu vực phục vụ &amp; bản đồ cửa hàng</h2>
          <ul className="bt-area-list">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <GoogleMap brand={brand} variant="card" />
          <div className="bt-why-actions bt-mt">
            <a className="bt-btn-green" href={telephone}>
              <Phone size={17} aria-hidden="true" /> Gọi {displayPhone}
            </a>
            <a
              className="bt-btn-zalo"
              href={zalo}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Nhắn Zalo
            </a>
            <a
              className="bt-btn-outline"
              href={href("/thu-mua")}
              onClick={(event) => onRouteClick(onNavigate, "/thu-mua", event)}
            >
              Gửi đồ cần thanh lý
            </a>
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

export function ContactPage({
  brand,
  items,
  categories,
  preview,
  href,
  onNavigate,
}: SharedProps) {
  return (
    <div className="bt-content-sidebar-layout">
      <div className="bt-main-column">
        <SectionBar
          level={1}
          title={`LIÊN HỆ ${brand.toUpperCase()}`}
          icon={<Phone size={18} />}
        />
        <div className="bt-panel">
          <h2>Thông tin liên hệ trực tiếp</h2>
          <p>
            <b>Địa chỉ:</b> {address}
          </p>
          <p>
            <b>Hotline / Zalo:</b>{" "}
            <a className="bt-green-link" href={telephone}>
              {displayPhone}
            </a>
          </p>
          <p>
            <b>Giờ làm việc:</b> Gọi hoặc nhắn Zalo để xác nhận trước khi ghé.
          </p>
          <h3>Khu vực phục vụ &amp; thu mua tại Phú Quốc</h3>
          <ul className="bt-area-list">
            {serviceAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
          <div className="bt-why-actions">
            <a className="bt-btn-green" href={telephone}>
              <Phone size={17} aria-hidden="true" /> Gọi ngay
            </a>
            <a
              className="bt-btn-zalo"
              href={zalo}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Nhắn Zalo
            </a>
            <a
              className="bt-btn-outline"
              href={map}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={17} aria-hidden="true" /> Mở Google Maps
            </a>
          </div>
          <GoogleMap brand={brand} variant="card" />
        </div>
        <div className="bt-panel bt-mt">
          <h2>Gửi tin nhắn / Yêu cầu thu mua</h2>
          <InquiryForm preview={preview} />
        </div>
      </div>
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

export function NotFoundPage({
  href,
  onNavigate,
}: {
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  return (
    <section className="bt-panel">
      <h1>Không tìm thấy trang</h1>
      <p>
        Liên kết bạn truy cập không có trong cửa hàng hoặc sản phẩm không còn
        hiển thị.
      </p>
      <div className="bt-why-actions">
        <a
          className="bt-btn-green"
          href={href("/san-pham")}
          onClick={(event) => onRouteClick(onNavigate, "/san-pham", event)}
        >
          Xem danh mục sản phẩm
        </a>
        <a
          className="bt-btn-outline"
          href={href("/")}
          onClick={(event) => onRouteClick(onNavigate, "/", event)}
        >
          Về trang chủ
        </a>
      </div>
    </section>
  );
}
