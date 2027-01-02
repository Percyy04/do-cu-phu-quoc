import { CheckCircle2, Headphones, MessageCircle, Phone } from "lucide-react";
import type { Product } from "../domain/catalog.ts";
import { displayPhone, telephone, zalo } from "./contact.ts";
import { money } from "./money.ts";
import { catalogPath, onRouteClick } from "./storeRoutes.ts";

export function StoreSidebar({
  products,
  categories,
  activeCategory,
  href,
  onNavigate,
  showCategories = true,
  showCommitments = false,
}: {
  products: readonly Product[];
  categories?: readonly string[];
  activeCategory?: string;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
  showCategories?: boolean;
  showCommitments?: boolean;
}) {
  const recent = products
    .filter((item) => item.status !== "Ẩn")
    .slice(0, 5);

  function go(path: string, event: React.MouseEvent<HTMLAnchorElement>) {
    onRouteClick(onNavigate, path, event);
  }

  return (
    <aside className="bt-sidebar" aria-label="Hỗ trợ và danh mục">
      <div className="bt-hotline-box">
        <div className="bt-hotline-head">
          <Headphones size={18} aria-hidden="true" />
          <span>CHÚNG TÔI LUÔN Ở ĐÂY ĐỂ HỖ TRỢ BẠN</span>
        </div>
        <div className="bt-hotline-body">
          <p className="bt-hotline-label">Hotline tư vấn &amp; thu mua</p>
          <a className="bt-hotline-number" href={telephone}>
            {displayPhone}
          </a>
          <p className="bt-hotline-note">
            Phục vụ 08:00 – 18:30 (Tất cả các ngày trong tuần tại Phú Quốc)
          </p>
          <div className="bt-hotline-actions">
            <a className="bt-btn-green" href={telephone}>
              <Phone size={15} aria-hidden="true" /> Gọi ngay
            </a>
            <a
              className="bt-btn-zalo"
              href={zalo}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" /> Nhắn Zalo
            </a>
          </div>
        </div>
      </div>

      {showCommitments && (
        <div className="bt-widget">
          <h3 className="bt-widget-title">CAM KẾT CỬA HÀNG</h3>
          <ul className="bt-commit-list">
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Kiểm tra thực tế tại cửa hàng trước khi chốt</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Giá công khai, rõ tình trạng và độ mới từng món</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Hỗ trợ giao nhận tận nơi toàn đảo Phú Quốc</span>
            </li>
            <li>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>Thu mua tận nhà, định giá nhanh qua Zalo</span>
            </li>
          </ul>
        </div>
      )}

      {showCategories && categories && categories.length > 0 && (
        <div className="bt-widget">
          <h3 className="bt-widget-title">DANH MỤC SẢN PHẨM</h3>
          <ul className="bt-cat-list">
            <li>
              <a
                href={href("/san-pham")}
                aria-current={!activeCategory ? "true" : undefined}
                onClick={(event) => go("/san-pham", event)}
              >
                Tất cả sản phẩm
              </a>
            </li>
            {categories.map((name) => {
              const target = catalogPath("", name);
              return (
                <li key={name}>
                  <a
                    href={href(target)}
                    aria-current={activeCategory === name ? "true" : undefined}
                    onClick={(event) => go(target, event)}
                  >
                    {name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {recent.length > 0 && (
        <div className="bt-widget">
          <h3 className="bt-widget-title">SẢN PHẨM MỚI VỀ</h3>
          <ul className="bt-recent-list">
            {recent.map((item) => {
              const target = `/san-pham/${encodeURIComponent(item.id)}`;
              return (
                <li key={item.id}>
                  <a
                    href={href(target)}
                    onClick={(event) => go(target, event)}
                  >
                    <img
                      src={item.images[0]}
                      alt=""
                      width={64}
                      height={64}
                      loading="lazy"
                    />
                    <div>
                      <span className="bt-recent-name">{item.name}</span>
                      <strong>{money(item.price)}</strong>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </aside>
  );
}
