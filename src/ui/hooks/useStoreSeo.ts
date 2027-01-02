import { useEffect } from "react";
import type { Product } from "../../domain/catalog.ts";
import type { Article } from "../articles.ts";
import { money } from "../money.ts";
import { navigation } from "../storeRoutes.ts";

export function useStoreSeo({
  brand,
  pathname,
  selected,
  item,
  article,
}: {
  brand: string;
  pathname: string;
  selected: string;
  item?: Product;
  article?: Article;
}) {
  useEffect(() => {
    const label =
      pathname === "/gio-hang"
        ? "Giỏ hàng"
        : pathname === "/thanh-toan"
          ? "Thanh toán qua Zalo"
          : article
            ? article.title
            : item
              ? item.name
              : (navigation.find(([path]) => path === selected)?.[1] ??
                "Không tìm thấy");

    const pageTitle =
      selected === "/"
        ? `${brand} | Mua bán đồ cũ tại Phú Quốc`
        : `${label} | ${brand}`;
    const pageDesc = article
      ? article.summary
      : item
        ? `${item.name} (${item.category}, độ mới ${item.condition}) giá ${money(item.price)} tại ${item.location}. ${item.description}`
        : `Mua bán và thu mua máy lạnh, tủ lạnh, máy giặt, nội thất và đồ gia dụng cũ uy tín tại Phú Quốc. Giá công khai, kiểm tra trực tiếp.`;

    const origin = location.origin;
    const canonicalUrl = `${origin}${pathname}`;
    const imageUrl = article
      ? new URL(article.image, origin).toString()
      : item?.images[0]
        ? new URL(item.images[0], origin).toString()
        : `${origin}/logo.webp`;

    document.title = pageTitle;
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonicalUrl);
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", pageDesc);
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", canonicalUrl);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", pageTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", pageDesc);
    document
      .querySelector('meta[property="og:image"]')
      ?.setAttribute("content", imageUrl);
    document
      .querySelector('meta[property="og:type"]')
      ?.setAttribute(
        "content",
        article ? "article" : item ? "product" : "website",
      );
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", pageTitle);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", pageDesc);
    document
      .querySelector('meta[name="twitter:image"]')
      ?.setAttribute("content", imageUrl);

    const scriptId = "bt-ld-json";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    const availability =
      item?.status === "Còn hàng"
        ? "https://schema.org/InStock"
        : item?.status === "Giữ chỗ"
          ? "https://schema.org/LimitedAvailability"
          : "https://schema.org/SoldOut";
    const schema = article
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: article.title,
              description: article.summary,
              keywords: article.keyword,
              image: [imageUrl],
              inLanguage: "vi",
              author: { "@type": "Organization", name: brand },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${origin}/` },
                { "@type": "ListItem", position: 2, name: "Bài viết hữu ích", item: `${origin}/bai-viet` },
                { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: article.faqs.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a },
              })),
            },
          ],
        }
      : item
        ? {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Product",
                name: item.name,
                description: pageDesc,
                image: item.images.map((img) => new URL(img, origin).toString()),
                category: item.category,
                itemCondition: "https://schema.org/UsedCondition",
                offers: {
                  "@type": "Offer",
                  priceCurrency: "VND",
                  price: item.price,
                  availability,
                  url: canonicalUrl,
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${origin}/` },
                  { "@type": "ListItem", position: 2, name: "Sản phẩm", item: `${origin}/san-pham` },
                  { "@type": "ListItem", position: 3, name: item.name, item: canonicalUrl },
                ],
              },
            ],
          }
        : null;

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
}
