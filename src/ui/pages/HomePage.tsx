import {
  Award,
  CheckCircle2,
  Clock,
  MessageCircle,
  Newspaper,
  Package,
  Phone,
  RefreshCw,
  Sparkles,
  Zap,
} from "lucide-react";
import type { Product } from "../../domain/catalog.ts";
import { articles } from "../articles.ts";
import { BrandMarquee } from "../BrandMarquee.tsx";
import { ArticleCardGrid } from "../components/ArticleCardGrid.tsx";
import { PriceGuideTable } from "../components/PriceGuideTable.tsx";
import { ProductGrid } from "../components/ProductGrid.tsx";
import { address, displayPhone, telephone, zalo } from "../contact.ts";
import {
  advantages,
  processSteps,
  serviceCards,
  whyUsPoints,
} from "../data/storeContent.ts";
import { SectionBar } from "../SectionBar.tsx";
import { catalogPath, onRouteClick } from "../storeRoutes.ts";

export function HomePage({
  brand,
  categories,
  featured,
  status,
  href,
  onNavigate,
}: {
  brand: string;
  categories: readonly string[];
  featured: readonly Product[];
  status: "ready" | "loading" | "error";
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  return (
    <>
      <section className="bt-seo-intro">
        <h1>
          {brand.toUpperCase()} – MUA BÁN &amp; THU MUA ĐỒ CŨ TẠI NHÀ PHÚ QUỐC
        </h1>
        <p className="bt-quick-links">
          {categories.map((cat, idx) => (
            <span key={cat}>
              <a
                href={href(catalogPath("", cat))}
                onClick={(event) =>
                  onRouteClick(onNavigate, catalogPath("", cat), event)
                }
              >
                {cat}
              </a>
              {idx < categories.length - 1 ? " – " : ""}
            </span>
          ))}
          {" – "}
          <a
            href={href("/thu-mua")}
            onClick={(event) => onRouteClick(onNavigate, "/thu-mua", event)}
          >
            Thu mua đồ cũ trọn gói
          </a>
        </p>
        <p className="bt-seo-desc">
          Cửa hàng chuyên thu mua và thanh lý máy lạnh, tủ lạnh, máy giặt, nội thất và đồ gia dụng đã qua sử dụng tại Phú Quốc.
          Hỗ trợ kiểm tra hàng trực tiếp, báo giá rõ ràng, giao nhận nhanh tận nơi.
        </p>
        <p className="bt-seo-hotline">
          Hotline &amp; Zalo: <a href={telephone}>{displayPhone}</a> — Địa chỉ:{" "}
          {address}
        </p>
      </section>

      <section className="bt-section" aria-labelledby="sec-services">
        <SectionBar
          id="sec-services"
          title={`DỊCH VỤ TẠI ${brand.toUpperCase()}`}
          icon={<RefreshCw size={18} />}
          moreHref={href("/thu-mua")}
          onMoreClick={() => onNavigate("/thu-mua")}
        />
        <div className="bt-service-grid">
          {serviceCards.map((card) => (
            <article key={card.title} className="bt-service-card">
              <a
                className="bt-service-photo"
                href={href(card.path)}
                onClick={(event) => onRouteClick(onNavigate, card.path, event)}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  width={380}
                  height={240}
                  loading="lazy"
                />
              </a>
              <div className="bt-service-body">
                <h3>
                  <a
                    href={href(card.path)}
                    onClick={(event) =>
                      onRouteClick(onNavigate, card.path, event)
                    }
                  >
                    {card.title}
                  </a>
                </h3>
                <p>{card.summary}</p>
                <ul>
                  {card.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bt-section" aria-labelledby="sec-products">
        <SectionBar
          id="sec-products"
          title="HÀNG ĐỒ CŨ THANH LÝ & GIÁ BÁN MỚI NHẤT"
          icon={<Package size={18} />}
          moreHref={href("/san-pham")}
          onMoreClick={() => onNavigate("/san-pham")}
        />
        {featured.length > 0 ? (
          <ProductGrid items={featured} href={href} onNavigate={onNavigate} />
        ) : (
          <p className="bt-inline-notice" role="status">
            {status === "loading"
              ? "Đang tải sản phẩm..."
              : status === "error"
                ? "Chưa tải được danh mục sản phẩm."
                : "Chưa có sản phẩm còn hàng."}
          </p>
        )}
      </section>

      <section className="bt-section" aria-labelledby="sec-price-guide">
        <SectionBar
          id="sec-price-guide"
          title="BẢNG GIÁ BÁN & THU MUA ĐỒ CŨ THAM KHẢO"
          icon={<Zap size={18} />}
          moreHref={href("/thu-mua")}
          moreLabel="Gửi đồ báo giá"
          onMoreClick={() => onNavigate("/thu-mua")}
        />
        <PriceGuideTable href={href} onNavigate={onNavigate} />
        <p className="bt-price-note">
          * Giá thực tế tùy vào hãng, đời máy và độ mới. Gọi hoặc gửi ảnh qua Zalo{" "}
          <a className="bt-green-link" href={telephone}>
            {displayPhone}
          </a>{" "}
          để nhận báo giá chính xác trong vài phút.
        </p>
      </section>

      <section className="bt-section" aria-labelledby="sec-advantages">
        <SectionBar
          id="sec-advantages"
          title={`ƯU ĐIỂM CỦA ${brand.toUpperCase()}`}
          icon={<Award size={18} />}
        />
        <div className="bt-adv-grid">
          {advantages.map((adv) => (
            <article key={adv.title} className="bt-adv-card">
              <h3>{adv.title}</h3>
              <p>{adv.body}</p>
              <img
                src={adv.image}
                alt={adv.title}
                width={380}
                height={320}
                loading="lazy"
              />
            </article>
          ))}
        </div>
      </section>

      <section className="bt-section" aria-labelledby="sec-process">
        <SectionBar
          id="sec-process"
          title="QUY TRÌNH MUA BÁN & THU MUA (4 BƯỚC)"
          icon={<Clock size={18} />}
          moreHref={href("/quy-trinh")}
          onMoreClick={() => onNavigate("/quy-trinh")}
        />
        <ol className="bt-process-grid">
          {processSteps.map((item) => (
            <li key={item.step} className="bt-process-card">
              <h3>{item.step}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bt-section" aria-labelledby="sec-why">
        <SectionBar
          id="sec-why"
          title={`VÌ SAO KHÁCH HÀNG CHỌN ${brand.toUpperCase()}`}
          icon={<Sparkles size={18} />}
        />
        <div className="bt-why-split">
          <div className="bt-why-photo">
            <img
              src="/repair.webp"
              alt={`Kho hàng và dịch vụ thu mua ${brand}`}
              width={1536}
              height={698}
              loading="lazy"
            />
          </div>
          <div className="bt-why-copy">
            <ul>
              {whyUsPoints.map((point) => (
                <li key={point}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="bt-why-actions">
              <a className="bt-btn-green" href={telephone}>
                <Phone size={17} aria-hidden="true" />
                Gọi ngay {displayPhone}
              </a>
              <a
                className="bt-btn-zalo"
                href={zalo}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Nhắn Zalo báo giá
              </a>
            </div>
          </div>
        </div>
      </section>

      <BrandMarquee />

      <section className="bt-section" aria-labelledby="sec-news">
        <SectionBar
          id="sec-news"
          title="TIN TỨC - KINH NGHIỆM"
          icon={<Newspaper size={18} />}
          moreHref={href("/bai-viet")}
          moreLabel={`Xem tất cả (${articles.length} bài)`}
          onMoreClick={() => onNavigate("/bai-viet")}
        />
        <ArticleCardGrid
          posts={articles.slice(0, 4)}
          href={href}
          onNavigate={onNavigate}
        />
      </section>
    </>
  );
}
