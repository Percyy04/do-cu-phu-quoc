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

    document.title = pageTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", pageDesc);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", pageTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", pageDesc);

    const scriptId = "bt-ld-json";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    const schema = article
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: article.title,
              description: article.summary,
              keywords: article.keyword,
              inLanguage: "vi",
              author: { "@type": "Organization", name: brand },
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
