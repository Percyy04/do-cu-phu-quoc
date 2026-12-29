import {
  ArrowUp,
  Headphones,
  MessageCircle,
  Phone,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { telephone, zalo } from "./contact.ts";
import { onRouteClick } from "./storeRoutes.ts";

export function FloatingWidgets({
  href,
  onNavigate,
}: {
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  function go(path: string, event: React.MouseEvent<HTMLAnchorElement>) {
    onRouteClick(onNavigate, path, event);
  }

  return (
    <>
      <aside className="bt-float-right" aria-label="Công cụ nhanh">
        <a
          href={href("/san-pham")}
          onClick={(event) => go("/san-pham", event)}
        >
          <ShoppingBag size={20} aria-hidden="true" />
          <span>Sản phẩm</span>
        </a>
        <a href={href("/thu-mua")} onClick={(event) => go("/thu-mua", event)}>
          <RefreshCw size={20} aria-hidden="true" />
          <span>Thu mua</span>
        </a>
        <a href={zalo} target="_blank" rel="noreferrer">
          <MessageCircle size={20} aria-hidden="true" />
          <span>Tư vấn</span>
        </a>
        <a href={href("/lien-he")} onClick={(event) => go("/lien-he", event)}>
          <Headphones size={20} aria-hidden="true" />
          <span>Liên hệ</span>
        </a>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Lên đầu trang"
        >
          <ArrowUp size={20} aria-hidden="true" />
          <span>Lên đầu</span>
        </button>
      </aside>

      <aside className="bt-mobile-bar" aria-label="Liên hệ nhanh">
        <a
          className="bt-mobile-zalo"
          href={zalo}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Chat Zalo
        </a>
        <a className="bt-mobile-call" href={telephone}>
          <Phone size={18} aria-hidden="true" />
          Gọi ngay
        </a>
      </aside>
    </>
  );
}
