import { MapPin, MessageCircle, Phone } from "lucide-react";
import { address, displayPhone, map, telephone, zalo } from "../contact.ts";
import { serviceAreas } from "../data/storeContent.ts";
import { InquiryForm } from "../InquiryForm.tsx";
import { SectionBar } from "../SectionBar.tsx";
import { StoreSidebar } from "../StoreSidebar.tsx";
import { GoogleMap } from "../components/GoogleMap.tsx";
import type { InfoPageProps } from "./infoPageTypes.ts";

export function ContactPage({
  brand,
  items,
  categories,
  preview,
  href,
  onNavigate,
}: InfoPageProps) {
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
          <InquiryForm categories={categories} preview={preview} />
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
