import { MessageCircle, Phone } from "lucide-react";
import { displayPhone, telephone, zalo } from "../contact.ts";
import { serviceAreas } from "../data/storeContent.ts";
import { onRouteClick } from "../storeRoutes.ts";
import { GoogleMap } from "./GoogleMap.tsx";

export function ServiceAreaSection({
  brand,
  title = "Khu vực phục vụ & bản đồ cửa hàng",
  description,
  ctaLink,
  href,
  onNavigate,
}: {
  brand: string;
  title?: string;
  description?: string;
  ctaLink?: { label: string; path: string };
  href?: (path: string) => string;
  onNavigate?: (path: string) => void;
}) {
  return (
    <section className="bt-panel bt-mt">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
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
        {ctaLink && href && onNavigate && (
          <a
            className="bt-btn-outline"
            href={href(ctaLink.path)}
            onClick={(event) => onRouteClick(onNavigate, ctaLink.path, event)}
          >
            {ctaLink.label}
          </a>
        )}
      </div>
    </section>
  );
}
