import { CheckCircle2, Clock, ShieldCheck, Truck, Zap } from "lucide-react";
import { brandLogo } from "../brand.ts";
import { address, displayPhone, telephone } from "../contact.ts";
import { serviceAreas } from "../data/storeContent.ts";
import { catalogPath, onRouteClick } from "../storeRoutes.ts";

export function StoreFooter({
  brand,
  categories,
  href,
  onNavigate,
}: {
  brand: string;
  categories: readonly string[];
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  return (
    <>
      <section className="bt-trust-band" aria-label="Cam kết dịch vụ">
        <div className="wrap bt-trust-grid">
          <div className="bt-trust-cell">
            <Truck size={24} aria-hidden="true" />
            <span>Giao Nhận Tận Nhà Tiện Lợi</span>
          </div>
          <div className="bt-trust-cell">
            <ShieldCheck size={24} aria-hidden="true" />
            <span>Kiểm Tra Hàng Rõ Ràng</span>
          </div>
          <div className="bt-trust-cell">
            <Clock size={24} aria-hidden="true" />
            <span>Tư Vấn Qua Điện Thoại &amp; Zalo</span>
          </div>
          <div className="bt-trust-cell">
            <CheckCircle2 size={24} aria-hidden="true" />
            <span>Giá Cả Minh Bạch Uy Tín</span>
          </div>
        </div>
      </section>

      <footer className="bt-footer">
        <div className="wrap bt-footer-grid">
          <div className="bt-footer-col bt-footer-about">
            <h3>
              <Zap size={16} aria-hidden="true" /> VỀ CHÚNG TÔI
            </h3>
            <a
              className="bt-footer-brand"
              href={href("/")}
              onClick={(event) => onRouteClick(onNavigate, "/", event)}
            >
              <img src={brandLogo} alt="" width={64} height={64} loading="lazy" />
              <span>{brand}</span>
            </a>
            <p>
              <b>Địa chỉ:</b> {address}
            </p>
            <p>
              <b>Hotline / Zalo:</b>{" "}
              <a href={telephone}>{displayPhone}</a>
            </p>
            <p className="bt-footer-subhead">Khu vực phục vụ tại Phú Quốc:</p>
            <ul>
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div className="bt-footer-col">
            <h3>
              <Zap size={16} aria-hidden="true" /> DANH MỤC &amp; DỊCH VỤ
            </h3>
            <ul>
              <li>
                <a
                  href={href("/san-pham")}
                  onClick={(event) => onRouteClick(onNavigate, "/san-pham", event)}
                >
                  Tất cả đồ cũ thanh lý
                </a>
              </li>
              {categories.map((cat) => {
                const target = catalogPath("", cat);
                return (
                  <li key={cat}>
                    <a
                      href={href(target)}
                      onClick={(event) => onRouteClick(onNavigate, target, event)}
                    >
                      {cat} Phú Quốc
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={href("/thu-mua")}
                  onClick={(event) => onRouteClick(onNavigate, "/thu-mua", event)}
                >
                  Thu mua đồ cũ tận nơi
                </a>
              </li>
              <li>
                <a
                  href={href("/gio-hang")}
                  onClick={(event) => onRouteClick(onNavigate, "/gio-hang", event)}
                >
                  Giỏ hàng &amp; Đặt giữ
                </a>
              </li>
            </ul>
          </div>

          <div className="bt-footer-col">
            <h3>
              <Zap size={16} aria-hidden="true" /> THÔNG TIN
            </h3>
            <ul>
              {[
                ["/gioi-thieu", "Giới thiệu cửa hàng"],
                ["/quy-trinh", "Quy trình mua bán"],
                ["/bai-viet", "Bài viết hữu ích"],
                ["/lien-he", "Liên hệ & Chỉ đường"],
              ].map(([path, label]) => (
                <li key={path}>
                  <a
                    href={href(path)}
                    onClick={(event) => onRouteClick(onNavigate, path, event)}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="bt-footer-hours">
              <strong>GIỜ LÀM VIỆC:</strong>
              <br />
              Liên hệ để xác nhận giờ mở cửa
              <br />
              (Hẹn ngoài giờ vui lòng nhắn Zalo)
            </p>
          </div>
        </div>

        <div className="bt-footer-map">
          <iframe
            title={`Bản đồ cửa hàng ${brand}`}
            src="https://maps.google.com/maps?q=10.23723316192627,103.98365783691406&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="bt-copyright">
          <div className="wrap">
            Hotline: {displayPhone} © Bản quyền thuộc về {brand}
          </div>
        </div>
      </footer>
    </>
  );
}
