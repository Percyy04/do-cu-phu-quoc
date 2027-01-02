import type { Product } from "../domain/catalog.ts";
import type { Article } from "./articles.ts";
import { brand, brandLogo } from "./brand.ts";
import { address, displayPhone, geo, map, phone } from "./contact.ts";
import { processFaqs } from "./data/storeContent.ts";

export type SeoConfig = {
  origin: string;
  enabled: boolean;
  approvedArticles: string[];
  sampleIds: string[];
};

export type StoreSnapshot = { path: string; items: Product[]; seo: SeoConfig };

export const DEFAULT_DESCRIPTION =
  "Mua bán và thu mua nội thất, gia dụng và điện máy đã qua sử dụng tại Phú Quốc. Gọi hoặc nhắn Zalo để hẹn xem đồ và trao đổi giá.";

export const STATIC_PUBLIC_PAGES: Record<
  string,
  { title: string; description: string; breadcrumb?: string }
> = {
  "/": {
    title: `${brand} | Mua bán đồ cũ tại Phú Quốc`,
    description: DEFAULT_DESCRIPTION,
  },
  "/san-pham": {
    title: `Sản phẩm | ${brand}`,
    description:
      "Danh mục máy lạnh, tủ lạnh, máy giặt, nội thất và đồ gia dụng cũ tại Phú Quốc. Giá công khai, kiểm tra trực tiếp trước khi mua.",
    breadcrumb: "Sản phẩm",
  },
  "/thu-mua": {
    title: `Thu mua đồ cũ tận nơi | ${brand}`,
    description: `Thu mua máy lạnh, tủ lạnh, máy giặt, nội thất, đồ quán ăn và homestay cũ tận nơi tại Phú Quốc. Gửi ảnh qua Zalo ${displayPhone} để hẹn xem và định giá.`,
    breadcrumb: "Thu mua",
  },
  "/gioi-thieu": {
    title: `Giới thiệu | ${brand}`,
    description: `${brand} mua bán và thu mua đồ cũ, điện lạnh, gia dụng, nội thất tại Ấp 7, Cây Thông Ngoài, Phú Quốc. Gọi/Zalo ${displayPhone} để hẹn xem hàng.`,
    breadcrumb: "Giới thiệu",
  },
  "/quy-trinh": {
    title: `Quy trình mua bán & Câu hỏi thường gặp | ${brand}`,
    description:
      "Quy trình 4 bước mua bán, thu mua đồ cũ tận nơi và giải đáp câu hỏi thường gặp tại Phú Quốc. Minh bạch giá, xem hàng trực tiếp trước khi chốt.",
    breadcrumb: "Quy trình mua bán",
  },
  "/bai-viet": {
    title: `Bài viết hữu ích | ${brand}`,
    description:
      "Kinh nghiệm chọn mua, bảng giá tham khảo, thanh lý và bảo quản máy lạnh, tủ lạnh, máy giặt cũ tại vùng biển Phú Quốc.",
    breadcrumb: "Bài viết hữu ích",
  },
  "/lien-he": {
    title: `Liên hệ | ${brand}`,
    description: `Liên hệ ${brand} tại ${address}. Gọi hoặc nhắn Zalo ${displayPhone} để xác nhận giờ mở cửa và hẹn xem đồ.`,
    breadcrumb: "Liên hệ",
  },
};

const privatePaths: Record<string, string> = {
  "/gio-hang": "Giỏ hàng",
  "/thanh-toan": "Thanh toán qua Zalo",
};

export function availabilityUrl(status: Product["status"]): string {
  if (status === "Còn hàng") return "https://schema.org/InStock";
  if (status === "Giữ chỗ") return "https://schema.org/LimitedAvailability";
  return "https://schema.org/SoldOut";
}

export function buildLocalBusinessNode(origin: string): Record<string, unknown> {
  return {
    "@type": "HomeGoodsStore",
    "@id": `${origin}/#store`,
    name: brand,
    url: `${origin}/`,
    image: `${origin}${brandLogo}`,
    logo: `${origin}${brandLogo}`,
    description:
      "Cửa hàng thu mua và bán lại nội thất, gia dụng và điện máy đã qua sử dụng tại Phú Quốc.",
    telephone: "+84" + phone.slice(1),
    priceRange: "₫₫",
    hasMap: map,
    sameAs: [map],
    areaServed: { "@type": "Place", name: "Phú Quốc" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ấp 7, Cây Thông Ngoài",
      addressLocality: "Đặc khu Phú Quốc",
      addressCountry: "VN",
    },
    geo: { "@type": "GeoCoordinates", ...geo },
  };
}

export function buildBreadcrumbNode(
  origin: string,
  items: ReadonlyArray<readonly [string, string]>,
): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, itemPath], idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name,
      item: itemPath.startsWith("http") ? itemPath : `${origin}${itemPath}`,
    })),
  };
}

export function buildStaticPageNodes(
  origin: string,
  pathname: string,
  title: string,
  description: string,
): Record<string, unknown>[] {
  const storeId = `${origin}/#store`;
  const url = `${origin}${pathname}`;
  const staticPage = STATIC_PUBLIC_PAGES[pathname];
  const nodes: Record<string, unknown>[] = [buildLocalBusinessNode(origin)];

  if (pathname === "/") {
    nodes.push({
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      name: brand,
      url: `${origin}/`,
    });
    return nodes;
  }

  if (pathname === "/gioi-thieu") {
    nodes.push({
      "@type": "AboutPage",
      name: title,
      description,
      url,
      about: { "@id": storeId },
      mainEntity: { "@id": storeId },
    });
  } else if (pathname === "/thu-mua") {
    nodes.push({
      "@type": "Service",
      name: `Thu mua đồ cũ tận nơi tại Phú Quốc — ${brand}`,
      serviceType: "Thu mua đồ cũ tận nơi",
      description,
      url,
      areaServed: { "@type": "Place", name: "Phú Quốc" },
      provider: { "@id": storeId },
    });
  } else if (pathname === "/quy-trinh") {
    nodes.push(
      {
        "@type": "WebPage",
        name: title,
        description,
        url,
        about: { "@id": storeId },
      },
      {
        "@type": "FAQPage",
        mainEntity: processFaqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    );
  }

  nodes.push(
    buildBreadcrumbNode(origin, [
      ["Trang chủ", "/"],
      [staticPage?.breadcrumb ?? title, pathname],
    ]),
  );
  return nodes;
}

export function pageSeo(
  route: URL,
  config?: SeoConfig,
  item?: Product,
  article?: Article,
) {
  const path = route.pathname.replace(/\/$/, "") || "/";
  const staticMeta = STATIC_PUBLIC_PAGES[path];
  const label =
    article?.title ??
    item?.name ??
    staticMeta?.breadcrumb ??
    privatePaths[path] ??
    (path === "/" ? "Trang chủ" : undefined);
  const found = !!label || path === "/";
  const title =
    path === "/"
      ? STATIC_PUBLIC_PAGES["/"].title
      : (staticMeta?.title ?? `${label ?? "Không tìm thấy trang"} | ${brand}`);
  const description =
    article?.summary ??
    (item
      ? `${item.name} tại ${item.location}. ${item.description}`
      : (staticMeta?.description ?? DEFAULT_DESCRIPTION));
  const publicPage = Object.hasOwn(STATIC_PUBLIC_PAGES, path) || !!item || !!article;
  const canonical =
    config?.origin && publicPage ? config.origin + path : undefined;
  const indexable =
    !!config?.enabled &&
    publicPage &&
    !route.search &&
    (!article || config.approvedArticles.includes(article.slug)) &&
    (!item || !config.sampleIds.includes(item.id));
  const image =
    config?.origin && publicPage
      ? new URL(
          item?.images[0] ?? (article && indexable ? article.image : brandLogo),
          config.origin,
        ).href
      : undefined;
  const graph: Record<string, unknown>[] = [];

  if (canonical && config) {
    const storeId = config.origin + "/#store";
    if (staticMeta && !item && !article) {
      graph.push(...buildStaticPageNodes(config.origin, path, title, description));
    } else {
      graph.push(buildLocalBusinessNode(config.origin));
      const parts: Array<[string, string]> = [["Trang chủ", "/"]];
      if (item) parts.push(["Sản phẩm", "/san-pham"]);
      if (article) parts.push(["Bài viết hữu ích", "/bai-viet"]);
      parts.push([label, canonical]);
      graph.push(buildBreadcrumbNode(config.origin, parts));
    }
    if (indexable && article) {
      graph.push({
        "@type": "Article",
        headline: article.title,
        description,
        image,
        inLanguage: "vi",
        mainEntityOfPage: canonical,
        publisher: { "@id": storeId },
      });
    }
    if (indexable && item && item.price > 0 && item.images.length > 0) {
      graph.push({
        "@type": "Product",
        name: item.name,
        description,
        image,
        sku: item.id,
        offers: {
          "@type": "Offer",
          url: canonical,
          priceCurrency: "VND",
          price: item.price,
          itemCondition: "https://schema.org/UsedCondition",
          availability: availabilityUrl(item.status),
          seller: { "@id": storeId },
        },
      });
    }
  }
  return {
    status: found ? 200 : 404,
    title,
    description,
    canonical,
    image,
    indexable,
    schema: graph.length
      ? { "@context": "https://schema.org", "@graph": graph }
      : undefined,
  };
}
