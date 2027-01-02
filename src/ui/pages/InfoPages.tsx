import {
  Award,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
} from "lucide-react";
import type { Product } from "../../domain/catalog.ts";
import { PriceGuideTable } from "../components/PriceGuideTable.tsx";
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
          as="h1"
          title="THU MUA MÁY LẠNH, TỦ LẠNH, MÁY GIẶT & ĐỒ GIA DỤNG CŨ PHÚ QUỐC"
          icon={<RefreshCw size={18} />}
        />
        <p className="bt-lead-copy">
          Nhận thu mua lại máy lạnh cũ, tủ lạnh cũ, máy giặt cũ, đồ gia dụng, nội
          thất, đồ quán ăn, nhà hàng và homestay trên toàn đảo Phú Quốc. Gửi
          thông tin bên dưới hoặc nhắn Zalo để nhận báo giá nhanh.
        </p>
        <div className="bt-panel">
          <h2>Gửi thông tin đồ cần thanh lý</h2>
          <InquiryForm preview={preview} />
        </div>
        <div className="bt-panel bt-mt">
          <h2>Bảng giá bán &amp; thu mua tham khảo</h2>
          <PriceGuideTable linkCategories={false} />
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
          as="h1"
          title={`GIỚI THIỆU ${brand.toUpperCase()}`}
          icon={<Award size={18} />}
        />
        <p>
          <b>{brand}</b> là địa chỉ chuyên mua bán và thu mua nội thất, điện
          lạnh, gia dụng và điện tử đã qua sử dụng tại Đặc khu Phú Quốc.
        </p>
        <p>
          Mọi sản phẩm đăng bán đều có ảnh thực tế, giá niêm yết công khai,
          thông tin rõ về độ mới và khu vực. Khách hàng có thể ghé xem trực tiếp
          tại cửa hàng hoặc đặt giữ nhanh qua giỏ hàng Zalo.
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
          as="h1"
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
          as="h1"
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
            <b>Giờ làm việc:</b> Thứ 2 – Chủ nhật: 08:00 – 18:30 (Hỗ trợ hẹn
            ngoài giờ qua Zalo)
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
