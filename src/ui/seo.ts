import type { Product } from "../domain/catalog.ts";
import type { Article } from "./articles.ts";
import { brand, brandLogo } from "./brand.ts";
import { address, geo, map, phone } from "./contact.ts";
import { navigation } from "./storeRoutes.ts";

export type SeoConfig = {
  origin: string;
  enabled: boolean;
  approvedArticles: string[];
  sampleIds: string[];
};

export type StoreSnapshot = { path: string; items: Product[]; seo: SeoConfig };

const descriptions: Record<string, string> = {
  "/": "Mua bán và thu mua nội thất, gia dụng và điện máy đã qua sử dụng tại Phú Quốc. Gọi hoặc nhắn Zalo để hẹn xem đồ và trao đổi giá.",
  "/thu-mua":
    "Cần bán đồ cũ ở Phú Quốc? Gửi ảnh, tình trạng và khu vực qua Zalo 0982631746 để cửa hàng trao đổi về giá và hẹn xem.",
  "/san-pham":
    "Xem danh mục đồ cũ tại Phú Quốc, so sánh giá, tình trạng và khu vực trước khi hẹn xem.",
  "/quy-trinh":
    "Tìm hiểu các bước mua, gửi đồ cần thanh lý và hẹn xem hàng với cửa hàng tại Phú Quốc.",
  "/gioi-thieu":
    "Tìm hiểu cửa hàng Thu mua đồ cũ Trần Thảo tại Phú Quốc và các nhóm hàng đã qua sử dụng.",
  "/lien-he": `Liên hệ Thu mua đồ cũ Trần Thảo tại ${address}. Gọi hoặc nhắn Zalo ${phone} để hẹn xem đồ.`,
  "/bai-viet":
    "Hướng dẫn kiểm tra đồ cũ, chuẩn bị đồ cần thanh lý và hẹn giao nhận tại Phú Quốc.",
};
const privatePaths: Record<string, string> = {
  "/gio-hang": "Giỏ hàng",
  "/thanh-toan": "Thanh toán qua Zalo",
};

export function pageSeo(
  route: URL,
  config?: SeoConfig,
  item?: Product,
  article?: Article,
) {
  const path = route.pathname.replace(/\/$/, "") || "/";
  const label =
    article?.title ??
    item?.name ??
    navigation.find(([url]) => url === path)?.[1] ??
    privatePaths[path];
  const found = !!label;
  const title =
    path === "/"
      ? `${brand} | Mua bán đồ cũ tại Phú Quốc`
      : `${label ?? "Không tìm thấy trang"} | ${brand}`;
  const description =
    article?.summary ??
    (item
      ? `${item.name} tại ${item.location}. ${item.description}`
      : (descriptions[path] ?? descriptions["/"]));
  const publicPage = Object.hasOwn(descriptions, path) || !!item || !!article;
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
    graph.push({
      "@type": "HomeGoodsStore",
      "@id": storeId,
      name: brand,
      url: config.origin + "/",
      image: config.origin + brandLogo,
      telephone: "+84" + phone.slice(1),
      hasMap: map,
      geo: { "@type": "GeoCoordinates", ...geo },
      areaServed: "Phú Quốc",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ấp 7, Cây Thông Ngoài",
        addressLocality: "Đặc khu Phú Quốc",
        addressCountry: "VN",
      },
    });
    if (path !== "/") {
      const parts = [{ name: "Trang chủ", item: config.origin + "/" }];
      if (item)
        parts.push({ name: "Sản phẩm", item: config.origin + "/san-pham" });
      if (article)
        parts.push({
          name: "Bài viết hữu ích",
          item: config.origin + "/bai-viet",
        });
      parts.push({ name: label, item: canonical });
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: parts.map((part, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...part,
        })),
      });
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
          availability:
            item.status === "Còn hàng"
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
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
