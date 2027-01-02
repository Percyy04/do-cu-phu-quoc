import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  ShoppingCart,
  X,
  ZoomIn,
} from "lucide-react";
import { productCategories, type Product } from "../../domain/catalog.ts";
import { ProductGrid } from "../components/ProductGrid.tsx";
import { address, displayPhone, telephone, zalo } from "../contact.ts";
import { InquiryForm } from "../InquiryForm.tsx";
import { money } from "../money.ts";
import { SectionBar } from "../SectionBar.tsx";
import { catalogPath, onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";

export function ProductDetailPage({
  item,
  allItems,
  categories,
  filters,
  preview,
  saved,
  toggleSaved,
  onAddToCart,
  href,
  onNavigate,
}: {
  item: Product;
  allItems: readonly Product[];
  categories: readonly string[];
  filters: string;
  preview: boolean;
  saved: boolean;
  toggleSaved: () => void;
  onAddToCart: (id: string, qty: number) => void;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  const [selectedImage, setSelectedImage] = useState(item.images[0]);
  const [qty, setQty] = useState(1);
  const [addedBanner, setAddedBanner] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  const photo = item.images.includes(selectedImage)
    ? selectedImage
    : item.images[0];

  const itemCats = productCategories(item);

  const related = allItems
    .filter(
      (candidate) =>
        candidate.id !== item.id &&
        candidate.status !== "Ẩn" &&
        productCategories(candidate).some((c) => itemCats.includes(c)),
    )
    .concat(
      allItems.filter(
        (candidate) =>
          candidate.id !== item.id &&
          candidate.status !== "Ẩn" &&
          !productCategories(candidate).some((c) => itemCats.includes(c)),
      ),
    )
    .slice(0, 4);

  const categoryTarget = catalogPath("", item.category);

  return (
    <>
      <nav className="bt-breadcrumb bt-pdp-crumb" aria-label="Đường dẫn">
        <a
          href={href("/")}
          onClick={(event) => onRouteClick(onNavigate, "/", event)}
        >
          Trang chủ
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={href("/san-pham" + filters)}
          onClick={(event) =>
            onRouteClick(onNavigate, "/san-pham" + filters, event)
          }
        >
          Sản phẩm
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={href(categoryTarget)}
          onClick={(event) => onRouteClick(onNavigate, categoryTarget, event)}
        >
          {item.category}
        </a>
      </nav>

      {addedBanner && (
        <div className="bt-added-banner" role="status">
          <span>
            <CheckCircle2 size={18} aria-hidden="true" /> “{item.name}” đã được
            thêm vào giỏ hàng.
          </span>
          <div className="bt-added-actions">
            <a
              className="bt-btn-green"
              href={href("/gio-hang")}
              onClick={(event) => onRouteClick(onNavigate, "/gio-hang", event)}
            >
              Xem giỏ hàng
            </a>
            <a
              className="bt-btn-zalo"
              href={href("/thanh-toan")}
              onClick={(event) =>
                onRouteClick(onNavigate, "/thanh-toan", event)
              }
            >
              Thanh toán Zalo
            </a>
          </div>
        </div>
      )}

      <div className="bt-pdp-layout">
        <div className="bt-pdp-gallery">
          <div className="bt-pdp-main-photo">
            <span
              className="bt-discount-circle"
              data-available={item.status === "Còn hàng"}
            >
              {item.status === "Còn hàng" ? item.condition : item.status}
            </span>
            <img src={photo} alt={item.name} width={520} height={420} />
            <button
              type="button"
              className="bt-zoom-btn"
              aria-label="Phóng to ảnh sản phẩm"
              onClick={() => setLightboxOpen(true)}
            >
              <ZoomIn size={18} />
            </button>
          </div>
          {item.images.length > 1 && (
            <div className="bt-pdp-thumbs">
              {item.images.map((image, idx) => (
                <button
                  type="button"
                  key={image}
                  aria-pressed={photo === image}
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image}
                    alt={`Ảnh ${idx + 1} của ${item.name}`}
                    width={72}
                    height={72}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bt-pdp-info">
          <h1>{item.name}</h1>
          <div className="bt-pdp-price-row">
            <strong className="bt-pdp-price">{money(item.price)}</strong>
            <span
              className="bt-stock-pill"
              data-available={item.status === "Còn hàng"}
            >
              {item.status}
            </span>
          </div>

          <div className="bt-dashed-box">
            <h3>Thông tin &amp; Cam kết sản phẩm</h3>
            <ul>
              <li>
                <b>Danh mục:</b> {itemCats.join(", ")}
              </li>
              <li>
                <b>Tình trạng / Độ mới:</b> {item.condition} ({item.status})
              </li>
              <li>
                <b>Khu vực xem hàng:</b> {item.location}, Phú Quốc
              </li>
              <li>
                <b>Xem &amp; kiểm tra:</b> Test hoạt động trực tiếp tại cửa hàng
                trước khi chốt mua.
              </li>
              <li>
                <b>Giao nhận:</b> Hỗ trợ vận chuyển tận nơi toàn đảo Phú Quốc
                (thống nhất phí rõ ràng).
              </li>
            </ul>
          </div>

          {item.status === "Còn hàng" ? (
            <div className="bt-pdp-cart-row">
              <div className="bt-qty" aria-label="Số lượng">
                <button
                  type="button"
                  aria-label="Giảm số lượng"
                  onClick={() => setQty((current) => Math.max(1, current - 1))}
                >
                  <Minus size={15} />
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  aria-label="Tăng số lượng"
                  onClick={() => setQty((current) => current + 1)}
                >
                  <Plus size={15} />
                </button>
              </div>
              <button
                type="button"
                className="bt-btn-green bt-add-cart-btn"
                onClick={() => {
                  onAddToCart(item.id, qty);
                  setAddedBanner(true);
                }}
              >
                <ShoppingCart size={18} aria-hidden="true" />
                Thêm vào giỏ hàng
              </button>
            </div>
          ) : (
            <p className="bt-inline-notice">
              Sản phẩm hiện đang ở trạng thái <b>{item.status}</b>. Liên hệ Zalo
              hoặc Hotline để hỏi các mẫu tương tự.
            </p>
          )}

          <div className="bt-pdp-cta-pair">
            <a
              className="bt-btn-zalo"
              href={zalo}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Chat Zalo tư vấn
            </a>
            <a className="bt-btn-orange" href={telephone}>
              <Phone size={17} aria-hidden="true" />
              {displayPhone}
            </a>
          </div>

          <button
            type="button"
            className="bt-save-btn"
            aria-pressed={saved}
            onClick={toggleSaved}
          >
            <Heart size={16} fill={saved ? "currentColor" : "none"} />
            {saved ? "Đã lưu vào danh sách quan tâm" : "Lưu món này"}
          </button>

          <div className="bt-pdp-meta">
            <span>
              Danh mục:{" "}
              {itemCats.map((cat, idx) => {
                const target = catalogPath("", cat);
                return (
                  <span key={cat}>
                    <a
                      href={href(target)}
                      onClick={(event) => onRouteClick(onNavigate, target, event)}
                    >
                      {cat}
                    </a>
                    {idx < itemCats.length - 1 ? ", " : ""}
                  </span>
                );
              })}
            </span>
            <span>Khu vực: {item.location}</span>
          </div>
        </div>

        <StoreSidebar
          products={allItems}
          categories={categories}
          href={href}
          onNavigate={onNavigate}
          showCategories={false}
          showCommitments
        />
      </div>

      <div className="bt-pdp-tabs-wrap">
        <div className="bt-tab-header">
          <span className="bt-tab-active">Mô tả chi tiết</span>
        </div>
        <div className="bt-pdp-desc-grid">
          <div className="bt-pdp-desc-body">
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <p>
              Khách hàng tại Phú Quốc có thể ghé trực tiếp địa chỉ{" "}
              <b>{address}</b> hoặc nhắn Zalo <b>{displayPhone}</b> để xem thêm
              ảnh thực tế và xác nhận còn hàng trước khi đến.
            </p>
          </div>
          {item.status === "Còn hàng" && (
            <div className="bt-pdp-inquiry">
              <h3>Hẹn xem món này</h3>
              <InquiryForm
                product={item.id}
                productName={item.name}
                productCategory={productCategories(item).join(", ")}
                preview={preview}
              />
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="bt-section">
          <SectionBar
            title="SẢN PHẨM TƯƠNG TỰ"
            icon={<Package size={18} />}
            moreHref={href(categoryTarget)}
            onMoreClick={() => onNavigate(categoryTarget)}
          />
          <ProductGrid items={related} href={href} onNavigate={onNavigate} />
        </section>
      )}

      {lightboxOpen && (
        <div
          className="bt-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Ảnh phóng to ${item.name}`}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="bt-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="bt-lightbox-close"
              aria-label="Đóng ảnh phóng to"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={22} />
            </button>
            <img src={photo} alt={item.name} width={520} height={420} />
          </div>
        </div>
      )}
    </>
  );
}
