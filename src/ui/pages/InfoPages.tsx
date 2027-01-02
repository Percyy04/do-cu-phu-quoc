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
import { faqs, processSteps, serviceAreas } from "../data/storeContent.ts";
import { InquiryForm } from "../InquiryForm.tsx";
import { SectionBar } from "../SectionBar.tsx";
import { onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";

type SharedProps = {
  brand: string;
  items: readonly Product[];
  categories: readonly string[];
  preview: boolean;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
};

export function BuybackPage({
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
          title="Thu mua đồ cũ tại Phú Quốc"
          icon={<RefreshCw size={18} />}
        />
        <p className="bt-lead-copy">
          Muốn bán đồ cũ tại Phú Quốc? Gửi ảnh máy lạnh, tủ lạnh, máy giặt, gia
          dụng hoặc nội thất qua Zalo {displayPhone}. Cửa hàng sẽ trao đổi về
          tình trạng và hẹn xem để định giá.
        </p>
        <div className="bt-why-actions">
          <a className="bt-btn-zalo" href={zalo}>
            <MessageCircle size={17} aria-hidden="true" /> Gửi ảnh qua Zalo{" "}
            {displayPhone}
          </a>
        </div>
        <section className="bt-panel bt-mt">
          <h2>Gửi gì để cửa hàng định giá?</h2>
          <ul>
            <li>
              Tên món đồ và 2–3 ảnh rõ, gồm ảnh toàn món, ảnh tem hoặc model nếu
              có.
            </li>
            <li>
              Tình trạng hoạt động, vết trầy hoặc lỗi đã biết và phụ kiện còn
              lại.
            </li>
            <li>
              Khu vực tại Phú Quốc và điều kiện lấy đồ nếu ở lầu cao hoặc lối đi
              hẹp.
            </li>
          </ul>
          <p>
            Giá cuối cùng và chi phí giao nhận, nếu có, được hai bên thống nhất
            trước khi bàn giao.
          </p>
        </section>
        <div className="bt-panel bt-mt">
          <h2>Để lại số để cửa hàng gọi lại</h2>
          <InquiryForm preview={preview} />
        </div>
        <div className="bt-panel bt-mt">
          <h2>Quy trình thu mua 4 bước</h2>
          <ol className="bt-process-list">
            {processSteps.map((step) => (
              <li key={step.step}>
                <b>{step.step}:</b> {step.body}
              </li>
            ))}
          </ol>
        </div>
        <section className="bt-panel bt-mt">
          <h2>Hướng dẫn theo món cần bán</h2>
          <ul>
            {[
              ["thu-mua-may-lanh-cu-phu-quoc-gia-cao", "Bán máy lạnh cũ"],
              ["thu-mua-tu-lanh-cu-phu-quoc-tan-noi", "Bán tủ lạnh cũ"],
              ["thu-mua-may-giat-cu-phu-quoc-tan-nha", "Bán máy giặt cũ"],
            ].map(([slug, title]) => {
              const path = "/bai-viet/" + slug;
              return (
                <li key={slug}>
                  <a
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
        <p>
          <b>{brand}</b> là địa chỉ chuyên mua bán và thu mua nội thất, điện
          lạnh, gia dụng và điện tử đã qua sử dụng tại Đặc khu Phú Quốc.
        </p>
        <p>
          Trang sản phẩm có ảnh, giá tham khảo và thông tin rõ về độ mới và khu
          vực. Khách hàng có thể ghé xem trực tiếp tại cửa hàng hoặc đặt giữ
          nhanh qua giỏ hàng Zalo.
        </p>
        <p>
          <b>Địa chỉ cửa hàng:</b> {address}
        </p>
        <div className="bt-why-actions">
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
        </div>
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
  items,
  categories,
  href,
  onNavigate,
}: SharedProps) {
  return (
    <div className="bt-content-sidebar-layout">
      <div className="bt-main-column">
        <SectionBar
          level={1}
          title="QUY TRÌNH MUA BÁN & CÂU HỎI THƯỜNG GẶP"
          icon={<Clock size={18} />}
        />
        <ol className="bt-process-grid bt-process-2col">
          {processSteps.map((step) => (
            <li key={step.step} className="bt-process-card">
              <h3>{step.step}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="bt-faq-list">
          <h2>Câu hỏi thường gặp</h2>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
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
