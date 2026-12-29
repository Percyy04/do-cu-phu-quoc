import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { browseCatalog, type Product } from "../domain/catalog.ts";
import { InquiryForm } from "./InquiryForm.tsx";
import { money } from "./money.ts";
import { StoreHeader } from "./StoreHeader.tsx";
import { catalogPath, navigation, readStoreRoute } from "./storeRoutes.ts";
import { useCatalog } from "./useCatalog.ts";
import { address, map, phone, telephone, zalo } from "./contact.ts";
import { articles } from "./articles.ts";
import "./storefront.css";

const slides = [
  {
    title: "Mua bán đồ cũ tại Phú Quốc",
    description:
      "Tìm nội thất, điện máy và gia dụng đã qua sử dụng. Xem giá và tình trạng trước khi hẹn xem hàng.",
    action: "Xem đồ đang bán",
    path: "/san-pham",
    image: "/banner.webp",
  },
  {
    title: "Có đồ cần thanh lý?",
    description:
      "Cho cửa hàng biết món đồ, tình trạng và khu vực. Hai bên hẹn xem đồ rồi thống nhất giá.",
    action: "Gửi đồ cần bán",
    path: "/thu-mua",
    image: "/chair.webp",
  },
  {
    title: "Hẹn xem đồ tại Phú Quốc",
    description: "Gọi hoặc nhắn Zalo để xác nhận món còn hàng trước khi đến.",
    action: "Xem chỉ đường",
    path: map,
    image: "/fridge.webp",
  },
] as const;

const buyingSteps = [
  ["Chọn món đồ", "Xem ảnh, giá và tình trạng trong danh mục."],
  ["Xác nhận còn hàng", "Gọi hoặc nhắn Zalo để hỏi về món bạn chọn."],
  [
    "Hẹn xem hoặc giao nhận",
    "Thống nhất thời gian và cách nhận hàng với cửa hàng.",
  ],
] as const;

const sellingSteps = [
  ["Gửi thông tin món đồ", "Gửi ảnh, mô tả tình trạng và khu vực qua Zalo."],
  ["Hẹn kiểm tra", "Cửa hàng liên hệ để hẹn xem đồ và định giá."],
  [
    "Thống nhất giá và bàn giao",
    "Hai bên chốt giá, thời gian và cách giao nhận.",
  ],
] as const;

const faqs = [
  [
    "Tôi có thể đến xem đồ trực tiếp tại Phú Quốc không?",
    `Có. Bạn nên gọi hoặc nhắn Zalo ${phone} để xác nhận món còn hàng trước khi ghé ${address}.`,
  ],
  [
    "Giá và tình trạng đồ cũ trên web có minh bạch không?",
    "Mỗi món đều ghi rõ giá bán, phần trăm độ mới, trạng thái còn hàng hay giữ chỗ và khu vực để bạn tham khảo trước khi hẹn xem.",
  ],
  [
    "Muốn thanh lý đồ cũ tại Phú Quốc thì gửi thông tin thế nào?",
    "Bạn chỉ cần chụp ảnh món đồ, nêu tình trạng sử dụng và khu vực rồi gửi qua mục Thu mua hoặc nhắn Zalo. Cửa hàng sẽ liên hệ hẹn xem và định giá.",
  ],
  [
    "Cửa hàng có hỗ trợ giao nhận hay tháo lắp không?",
    "Thời gian, cách vận chuyển và tháo lắp sẽ được hai bên thống nhất rõ ràng trước khi chốt mua hoặc bàn giao.",
  ],
] as const;

function TrustStrip() {
  return (
    <ul className="market-trust" aria-label="Cam kết cửa hàng">
      <li>
        <MapPin size={18} aria-hidden="true" />
        Xem hàng trực tiếp tại Phú Quốc
      </li>
      <li>
        <Tag size={18} aria-hidden="true" />
        Giá bán &amp; độ mới ghi rõ từng món
      </li>
      <li>
        <ShieldCheck size={18} aria-hidden="true" />
        Xác nhận còn hàng nhanh qua gọi &amp; Zalo
      </li>
    </ul>
  );
}

function FaqSection() {
  return (
    <section className="market-section" aria-labelledby="market-faq-title">
      <h2 id="market-faq-title">Câu hỏi thường gặp</h2>
      <div className="market-faq">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ProcessSteps({
  steps,
}: {
  steps: readonly (readonly [string, string])[];
}) {
  return (
    <ol className="market-process-steps">
      {steps.map(([title, description]) => (
        <li key={title}>
          <b>{title}</b>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  );
}

function TradeSteps({ href }: { href: (path: string) => string }) {
  return (
    <div className="market-columns">
      <section className="market-panel">
        <h3>Mua đồ cũ</h3>
        <ProcessSteps steps={buyingSteps} />
        <a className="market-secondary" href={href("/san-pham")}>
          Xem đồ đang bán <ArrowRight size={18} />
        </a>
      </section>
      <section className="market-panel">
        <h3>Bán đồ cũ</h3>
        <ProcessSteps steps={sellingSteps} />
        <a className="market-secondary" href={href("/thu-mua")}>
          Gửi đồ cần bán <ArrowRight size={18} />
        </a>
      </section>
    </div>
  );
}

function ArticleGrid({ href }: { href: (path: string) => string }) {
  return (
    <div className="market-articles">
      {articles.map(({ slug, category, title, summary }) => (
        <article key={slug} className="market-panel">
          <small>{category}</small>
          <h3>
            <a href={href(`/bai-viet/${slug}`)}>{title}</a>
          </h3>
          <p>{summary}</p>
          <a
            className="market-back"
            href={href(`/bai-viet/${slug}`)}
            aria-label={`Đọc bài: ${title}`}
          >
            Đọc bài <ArrowRight size={16} />
          </a>
        </article>
      ))}
    </div>
  );
}

function ContactActions() {
  return (
    <div className="market-actions">
      <a className="primary" href={telephone}>
        <Phone size={18} /> Gọi {phone}
      </a>
      <a className="market-secondary" href={zalo}>
        <MessageCircle size={18} /> Nhắn Zalo
      </a>
    </div>
  );
}

function Slider({ href }: { href: (path: string) => string }) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  function move(delta: number) {
    setIndex((current) => (current + delta + slides.length) % slides.length);
  }
  return (
    <section
      className="market-slider"
      aria-label="Giới thiệu cửa hàng"
      aria-roledescription="băng chuyền"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="market-slide" data-first={index === 0} aria-live="polite">
        <div className="slide-copy">
          <p className="market-location">
            <MapPin size={16} /> PHÚ QUỐC
          </p>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          <a
            className="primary"
            href={slide.path === map ? map : href(slide.path)}
          >
            {slide.action}
            <ArrowRight size={18} />
          </a>
        </div>
        <img src={slide.image} alt="" />
      </div>
      <div className="slide-controls">
        <button aria-label="Ảnh trước" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        {slides.map(({ title }, number) => (
          <button
            className="slide-dot"
            key={title}
            aria-label={title}
            aria-pressed={number === index}
            onClick={() => setIndex(number)}
          >
            <span />
          </button>
        ))}
        <button aria-label="Ảnh tiếp theo" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

function ProductGrid({
  items,
  href,
  filters = "",
}: {
  items: Product[];
  href: (path: string) => string;
  filters?: string;
}) {
  return (
    <div className="market-grid">
      {items.map((item) => (
        <a
          className="market-card"
          key={item.id}
          href={href(`/san-pham/${encodeURIComponent(item.id)}${filters}`)}
        >
          <div className="market-photo">
            <span
              className="market-stock"
              data-available={item.status === "Còn hàng"}
            >
              {item.status}
            </span>
            <img
              loading="lazy"
              src={item.images[0]}
              alt=""
              width={400}
              height={300}
            />
          </div>
          <div className="market-card-copy">
            <small>
              {item.category} · Độ mới {item.condition}
            </small>
            <h3>{item.name}</h3>
            <strong>{money(item.price)}</strong>
            <span className="market-location">
              <MapPin size={15} />
              {item.location}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}

function ProductDetails({
  item,
  preview,
  saved,
  toggleSaved,
}: {
  item: Product;
  preview: boolean;
  saved: boolean;
  toggleSaved: () => void;
}) {
  const [selectedImage, setSelectedImage] = useState(item.images[0]);
  const photo = item.images.includes(selectedImage)
    ? selectedImage
    : item.images[0];
  return (
    <article className="market-detail">
      <div className="market-gallery">
        <img src={photo} alt={item.name} />
        {item.images.length > 1 && (
          <div className="thumbnails">
            {item.images.map((image, index) => (
              <button
                key={image}
                aria-pressed={photo === image}
                onClick={() => setSelectedImage(image)}
              >
                <img alt={`Xem ảnh ${index + 1}`} src={image} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="market-detail-copy">
        <h1>{item.name}</h1>
        <div className="market-detail-price">
          <strong>{money(item.price)}</strong>
          <span
            className="market-stock"
            data-available={item.status === "Còn hàng"}
          >
            {item.status}
          </span>
        </div>
        <dl className="market-specs">
          <div>
            <dt>Danh mục</dt>
            <dd>{item.category}</dd>
          </div>
          <div>
            <dt>Độ mới</dt>
            <dd>{item.condition}</dd>
          </div>
          <div>
            <dt>Khu vực</dt>
            <dd>{item.location}</dd>
          </div>
        </dl>
        <p className="market-detail-desc">{item.description}</p>
        <ContactActions />
        <button
          className="market-secondary market-save"
          aria-pressed={saved}
          onClick={toggleSaved}
        >
          <Heart size={18} fill={saved ? "currentColor" : "none"} />{" "}
          {saved ? "Đã lưu món này" : "Lưu món này"}
        </button>
        {item.status !== "Còn hàng" && (
          <p className="notice">
            Bạn có thể hỏi cửa hàng về món tương tự qua điện thoại hoặc Zalo.
          </p>
        )}
        {item.status === "Còn hàng" && (
          <div className="market-panel">
            <h2>Hẹn xem món này</h2>
            <InquiryForm product={item.id} preview={preview} />
          </div>
        )}
      </div>
    </article>
  );
}

export function Store({
  brand,
  preview,
}: {
  brand: string;
  preview?: Product[];
}) {
  const [route, setRoute] = useState(() => readStoreRoute(!!preview));
  const { items, status, refresh } = useCatalog(preview);
  const main = useRef<HTMLElement>(null);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem("saved") ?? "[]");
      return Array.isArray(value)
        ? value.filter((id): id is string => typeof id === "string")
        : [];
    } catch {
      return [];
    }
  });
  function toggleSaved(id: string) {
    const next = saved.includes(id)
      ? saved.filter((value) => value !== id)
      : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem("saved", JSON.stringify(next));
    } catch {
      // The selection is still available for this page when storage is blocked.
    }
  }
  const pathname = route.pathname.replace(/\/$/, "") || "/";
  const productRoute = /^\/san-pham\/([^/]+)$/.exec(pathname);
  const query = route.searchParams.get("q") ?? "";
  const category = route.searchParams.get("category") ?? "";
  const categories = [...new Set(items.map((item) => item.category))];
  const item =
    productRoute &&
    items.find((item) => encodeURIComponent(item.id) === productRoute[1]);
  const articleRoute = /^\/bai-viet\/([^/]+)$/.exec(pathname);
  const article =
    articleRoute && articles.find(({ slug }) => slug === articleRoute[1]);
  const selected = productRoute
    ? "/san-pham"
    : articleRoute
      ? "/bai-viet"
      : pathname;
  const href = (path: string) => (preview ? "#" + path : path);
  function navigate(path: string, keepScroll = false) {
    if (preview) {
      location.hash = "#" + path;
      return;
    }
    history.pushState(null, "", path);
    setRoute(readStoreRoute(false));
    if (!keepScroll) window.scrollTo(0, 0);
  }

  useEffect(() => {
    function change() {
      setRoute(readStoreRoute(!!preview));
      if (preview) {
        window.scrollTo(0, 0);
        main.current?.focus({ preventScroll: true });
      }
    }
    const eventName = preview ? "hashchange" : "popstate";
    window.addEventListener(eventName, change);
    return () => window.removeEventListener(eventName, change);
  }, [preview]);

  useEffect(() => {
    const label = article
      ? article.title
      : item
        ? item.name
        : (navigation.find(([path]) => path === selected)?.[1] ??
          "Không tìm thấy");
    const pageTitle =
      selected === "/"
        ? `Mua bán đồ cũ tại Phú Quốc | ${brand}`
        : `${label} | ${brand}`;
    const pageDesc = article
      ? article.summary
      : item
        ? `${item.name} (${item.category}, độ mới ${item.condition}) giá ${money(item.price)} tại ${item.location}. ${item.description}`
        : selected === "/san-pham"
          ? `Danh mục đồ nội thất, điện lạnh, gia dụng cũ đang bán tại Phú Quốc. Xem giá công khai và tình trạng từng món.`
          : selected === "/thu-mua"
            ? `Gửi thông tin và ảnh đồ cũ cần thanh lý tại Phú Quốc để cửa hàng liên hệ hẹn xem và định giá.`
            : `Xem đồ nội thất, gia dụng và điện máy đã qua sử dụng tại Phú Quốc. Gửi yêu cầu thu mua để cửa hàng liên hệ định giá.`;

    document.title = pageTitle;
    const setMeta = (selector: string, content: string) => {
      document.querySelector(selector)?.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', pageDesc);
    setMeta('meta[property="og:title"]', pageTitle);
    setMeta('meta[property="og:description"]', pageDesc);

    const scriptId = "store-ld-json";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    let schema: Record<string, unknown> | null = null;

    if (item) {
      const availability =
        item.status === "Còn hàng"
          ? "https://schema.org/InStock"
          : item.status === "Giữ chỗ"
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/SoldOut";
      schema = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: item.name,
        category: item.category,
        description: item.description,
        image: item.images,
        itemCondition: "https://schema.org/UsedCondition",
        offers: {
          "@type": "Offer",
          priceCurrency: "VND",
          price: item.price,
          availability,
        },
      };
    } else if (article) {
      schema = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.summary,
        inLanguage: "vi",
        author: { "@type": "Organization", name: brand },
      };
    } else if (pathname === "/" || pathname === "/quy-trinh") {
      schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      };
    }

    if (schema) {
      if (!script) {
        script = document.createElement("script");
        script.id = scriptId;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(schema);
    } else if (script) {
      script.remove();
    }
  }, [article, brand, item, pathname, selected]);

  const unavailable =
    status !== "ready" && (pathname === "/san-pham" || !!productRoute);
  const popular = items
    .filter(({ status }) => status === "Còn hàng")
    .slice(0, 4);
  const onlySaved = route.searchParams.get("saved") === "1";
  const inStock = route.searchParams.get("stock") === "1";
  const sortParam = route.searchParams.get("sort");
  const sort =
    sortParam === "price-asc" || sortParam === "price-desc" ? sortParam : "";
  const activeFilters = !!(query || category || onlySaved || inStock || sort);
  function filterPath(changes: Record<string, string> = {}) {
    const params = new URLSearchParams();
    const values = {
      q: query,
      category,
      saved: onlySaved ? "1" : "",
      stock: inStock ? "1" : "",
      sort,
      ...changes,
    };
    for (const [key, value] of Object.entries(values)) {
      if (value) params.set(key, value);
    }
    return params.size ? `?${params}` : "";
  }
  const results = browseCatalog(items, {
    query,
    category,
    inStock,
    sort,
  }).filter((product) => !onlySaved || saved.includes(product.id));

  return (
    <div className="market">
      <StoreHeader
        brand={brand}
        categories={categories}
        href={href}
        onNavigate={(path) => navigate(path)}
        query={query}
        selected={selected}
      />
      <main id="noi-dung" className="wrap market-main" ref={main} tabIndex={-1}>
        {preview && (
          <p className="market-demo-note">
            Bản demo dùng ảnh và thông tin sản phẩm mẫu.
          </p>
        )}
        {pathname === "/gioi-thieu" ? (
          <article className="market-panel market-reading">
            <h1>Giới thiệu {brand}</h1>
            <p>
              Cửa hàng thu mua và bán lại nội thất, gia dụng và điện máy đã qua
              sử dụng tại Phú Quốc.
            </p>
            <p>
              Bạn có thể xem giá và tình trạng từng món trong danh mục rồi liên
              hệ hẹn xem. Nếu có đồ cần thanh lý, hãy gửi thông tin và ảnh để
              cửa hàng trao đổi về việc định giá.
            </p>
            <p>
              <b>Địa chỉ:</b> {address}
            </p>
            <ContactActions />
          </article>
        ) : pathname === "/quy-trinh" ? (
          <>
            <div className="page-intro">
              <h1>Quy trình mua bán đồ cũ</h1>
            </div>
            <TradeSteps href={href} />
            <FaqSection />
          </>
        ) : pathname === "/bai-viet" ? (
          <>
            <div className="page-intro">
              <h1>Bài viết hữu ích</h1>
              <p>Cách kiểm tra đồ cũ, chuẩn bị thanh lý và hẹn giao nhận.</p>
            </div>
            <ArticleGrid href={href} />
          </>
        ) : article ? (
          <>
            <nav className="market-breadcrumb" aria-label="Đường dẫn">
              <a href={href("/")}>Trang chủ</a>
              <span aria-hidden="true">/</span>
              <a href={href("/bai-viet")}>Bài viết hữu ích</a>
              <span aria-hidden="true">/</span>
              <span>{article.category}</span>
            </nav>
            <article className="market-panel market-reading">
              <small>{article.category}</small>
              <h1>{article.title}</h1>
              <p className="article-intro">{article.summary}</p>
              {article.sections.map(([title, body]) => (
                <section key={title}>
                  <h2>{title}</h2>
                  <p>{body}</p>
                </section>
              ))}
              <a className="market-secondary" href={href(article.action[1])}>
                {article.action[0]} <ArrowRight size={18} />
              </a>
            </article>
          </>
        ) : pathname === "/" ? (
          <>
            <Slider href={href} />
            <TrustStrip />
            <section className="market-section">
              <h2>Mua theo danh mục</h2>
              <div className="market-chips">
                {categories.map((name) => (
                  <a key={name} href={href(catalogPath("", name))}>
                    {name}
                  </a>
                ))}
              </div>
            </section>
            <section className="market-section">
              <div className="market-heading">
                <h2>Đồ cũ đang bán</h2>
                <a href={href("/san-pham")}>
                  Xem tất cả <ArrowRight size={16} />
                </a>
              </div>
              <ProductGrid items={popular} href={href} />
              {!popular.length && (
                <p role="status">
                  {status === "loading"
                    ? "Đang tải sản phẩm…"
                    : status === "error"
                      ? "Chưa tải được danh mục."
                      : "Chưa có sản phẩm còn hàng."}
                </p>
              )}
            </section>
            <section
              className="market-section market-process"
              aria-labelledby="market-process-title"
            >
              <h2 id="market-process-title">Quy trình mua bán đồ cũ</h2>
              <TradeSteps href={href} />
            </section>
            <section className="market-section">
              <div className="market-heading">
                <h2>Bài viết hữu ích</h2>
                <a href={href("/bai-viet")}>
                  Xem tất cả bài viết <ArrowRight size={16} />
                </a>
              </div>
              <ArticleGrid href={href} />
            </section>
            <FaqSection />
          </>
        ) : unavailable ? (
          <section className="market-panel" role="status">
            <h1>Sản phẩm</h1>
            {status === "loading" ? (
              <p>Đang tải danh mục…</p>
            ) : (
              <>
                <p>Chưa tải được danh mục.</p>
                <button className="market-secondary" onClick={refresh}>
                  Thử lại
                </button>
              </>
            )}
          </section>
        ) : pathname === "/san-pham" ? (
          <>
            <div className="page-intro">
              <h1>{onlySaved ? "Đồ đã lưu" : "Danh mục đồ cũ"}</h1>
              <p role="status">
                {query ? `Kết quả cho “${query}” · ` : ""}
                {results.length} sản phẩm
              </p>
            </div>
            <div className="market-chips" aria-label="Lọc danh mục">
              {["", ...categories].map((name) => {
                const target = "/san-pham" + filterPath({ category: name });
                return (
                  <a
                    key={name}
                    href={href(target)}
                    aria-current={name === category ? "true" : undefined}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey)
                        return;
                      event.preventDefault();
                      navigate(target, true);
                    }}
                  >
                    {name || "Tất cả"}
                  </a>
                );
              })}
              <a
                href={href(
                  "/san-pham" + filterPath({ saved: onlySaved ? "" : "1" }),
                )}
                aria-current={onlySaved ? "true" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  event.preventDefault();
                  navigate(
                    "/san-pham" + filterPath({ saved: onlySaved ? "" : "1" }),
                    true,
                  );
                }}
              >
                {saved.length ? `Đồ đã lưu (${saved.length})` : "Đồ đã lưu"}
              </a>
              {activeFilters && (
                <a
                  href={href("/san-pham")}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey)
                      return;
                    event.preventDefault();
                    navigate("/san-pham", true);
                  }}
                >
                  Xóa bộ lọc
                </a>
              )}
            </div>
            <div className="market-filter-bar">
              <label>
                <input
                  type="checkbox"
                  checked={inStock}
                  onChange={(event) =>
                    navigate(
                      "/san-pham" +
                        filterPath({
                          stock: event.target.checked ? "1" : "",
                        }),
                      true,
                    )
                  }
                />
                Chỉ hiện món còn hàng
              </label>
              <label>
                Sắp xếp
                <select
                  value={sort}
                  onChange={(event) =>
                    navigate(
                      "/san-pham" + filterPath({ sort: event.target.value }),
                      true,
                    )
                  }
                >
                  <option value="">Mặc định</option>
                  <option value="price-asc">Giá thấp đến cao</option>
                  <option value="price-desc">Giá cao đến thấp</option>
                </select>
              </label>
            </div>
            <ProductGrid items={results} href={href} filters={filterPath()} />
            {!results.length && (
              <p className="notice" role="status">
                {onlySaved
                  ? "Không có món đã lưu phù hợp."
                  : "Không tìm thấy sản phẩm phù hợp."}
              </p>
            )}
          </>
        ) : item ? (
          <>
            <nav className="market-breadcrumb" aria-label="Đường dẫn">
              <a href={href("/")}>Trang chủ</a>
              <span aria-hidden="true">/</span>
              <a href={href("/san-pham" + filterPath())}>Sản phẩm</a>
              <span aria-hidden="true">/</span>
              <a href={href(catalogPath("", item.category))}>{item.category}</a>
            </nav>
            <a className="market-back" href={href("/san-pham" + filterPath())}>
              <ArrowLeft size={18} /> Quay lại danh mục
            </a>
            <ProductDetails
              key={item.id}
              item={item}
              preview={!!preview}
              saved={saved.includes(item.id)}
              toggleSaved={() => toggleSaved(item.id)}
            />
          </>
        ) : pathname === "/thu-mua" ? (
          <>
            <div className="page-intro">
              <h1>Thu mua đồ cũ tại Phú Quốc</h1>
              <p>Nội thất, gia dụng và điện máy đã qua sử dụng.</p>
            </div>
            <div className="market-columns">
              <section className="market-panel">
                <h2>Gửi đồ cần bán</h2>
                <InquiryForm preview={!!preview} />
              </section>
              <section className="market-panel">
                <h2>Quy trình thu mua</h2>
                <ProcessSteps steps={sellingSteps} />
                <ContactActions />
              </section>
            </div>
          </>
        ) : pathname === "/lien-he" ? (
          <>
            <div className="page-intro">
              <h1>Liên hệ {brand}</h1>
              <p>Hẹn xem hàng hoặc trao đổi về đồ cần thanh lý.</p>
            </div>
            <div className="market-columns">
              <section className="market-panel">
                <h2>Điện thoại và Zalo</h2>
                <p>Cùng một số để gọi và nhắn tin.</p>
                <ContactActions />
              </section>
              <section className="market-panel">
                <h2>Vị trí tại Phú Quốc</h2>
                <p>{address}</p>
                <a className="primary" href={map}>
                  <MapPin size={18} /> Mở Google Maps
                </a>
              </section>
            </div>
          </>
        ) : (
          <section className="market-panel">
            <h1>
              Không tìm thấy{" "}
              {productRoute ? "sản phẩm" : articleRoute ? "bài viết" : "trang"}
            </h1>
            <p>
              {productRoute
                ? "Món đồ này không còn hiển thị."
                : "Liên kết bạn mở không có trong cửa hàng."}
            </p>
            <div className="market-actions">
              <a className="primary" href={href("/san-pham")}>
                Xem danh mục
              </a>
              <a className="market-secondary" href={href("/")}>
                Về trang chủ
              </a>
            </div>
          </section>
        )}
      </main>
      <footer className="market-footer">
        <div className="wrap">
          <div className="market-footer-brand">
            <strong>{brand}</strong>
            <small>
              {preview
                ? "Bản demo với dữ liệu mẫu"
                : "Mua bán nội thất, gia dụng và điện máy cũ tại Phú Quốc"}
            </small>
          </div>
          <div className="market-footer-links">
            <a href={telephone}>
              <Phone size={17} />
              {phone}
            </a>
            <a href={zalo}>
              <MessageCircle size={17} />
              Zalo
            </a>
            <a href={map}>
              <MapPin size={17} />
              {address}
            </a>
          </div>
        </div>
      </footer>
      <aside className="market-mobile-actions" aria-label="Liên hệ nhanh">
        <a href={telephone}>
          <Phone size={18} /> Gọi điện
        </a>
        <a href={zalo}>
          <MessageCircle size={18} /> Zalo
        </a>
      </aside>
    </div>
  );
}
