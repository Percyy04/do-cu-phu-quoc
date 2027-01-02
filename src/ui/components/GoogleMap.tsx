import { MapPin, ExternalLink } from "lucide-react";
import { address, geo, map } from "../contact.ts";

export function GoogleMap({
  brand,
  variant = "card",
  zoom = 15,
}: {
  brand: string;
  variant?: "footer" | "card";
  zoom?: number;
}) {
  const embedSrc = `https://maps.google.com/maps?q=${geo.latitude},${geo.longitude}&z=${zoom}&output=embed`;
  const frameTitle = `Bản đồ chỉ đường đến ${brand}`;

  if (variant === "footer") {
    return (
      <div className="bt-footer-map">
        <iframe
          title={frameTitle}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    );
  }

  return (
    <div className="bt-map-card">
      <div className="bt-map-head">
        <div>
          <strong>
            <MapPin size={16} aria-hidden="true" /> {address}
          </strong>
          <small>Gọi hoặc nhắn Zalo trước khi ghé để xác nhận món còn hàng và giờ mở cửa.</small>
        </div>
        <a
          className="bt-btn-outline"
          href={map}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={15} aria-hidden="true" /> Mở chỉ đường
        </a>
      </div>
      <div className="bt-map-frame">
        <iframe
          title={frameTitle}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
