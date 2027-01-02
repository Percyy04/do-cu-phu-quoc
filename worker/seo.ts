import { brand, brandLogo } from "../src/ui/brand.ts";
import { articles } from "../src/ui/articles.ts";
import { address, map } from "../src/ui/contact.ts";
import { processFaqs } from "../src/ui/data/storeContent.ts";
import type { Product } from "../src/domain/catalog.ts";

export interface PageSeo {
  status: 200 | 404;
  title: string;
  description: string;
  canonical: string;
  ogType: "website" | "article" | "product";
  ogImage: string;
  robots: string;
  jsonLd: Record<string, unknown>[];
  cacheControl: string;
}

const DEFAULT_DESCRIPTION =
  "Xem đồ nội thất, gia dụng và điện máy đã qua sử dụng tại Phú Quốc. Gửi yêu cầu thu mua để cửa hàng liên hệ định giá.";

const STATIC_PUBLIC_PAGES: Record<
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
    description:
      "Thu mua máy lạnh, tủ lạnh, máy giặt, nội thất, đồ quán ăn và homestay cũ tận nơi tại Phú Quốc. Gửi ảnh qua Zalo 0982.631.746 để hẹn xem và định giá.",
    breadcrumb: "Thu mua",
  },
  "/gioi-thieu": {
    title: `Giới thiệu | ${brand}`,
    description: `${brand} mua bán và thu mua đồ cũ, điện lạnh, gia dụng, nội thất tại Ấp 7, Cây Thông Ngoài, Phú Quốc. Gọi/Zalo 0982.631.746 để hẹn xem hàng.`,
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
      "Bảng giá 2026, kinh nghiệm chọn mua, thanh lý và bảo quản máy lạnh, tủ lạnh, máy giặt cũ tại vùng biển Phú Quốc.",
    breadcrumb: "Bài viết hữu ích",
  },
  "/lien-he": {
    title: `Liên hệ | ${brand}`,
    description: `Liên hệ ${brand} tại ${address}. Hotline/Zalo 0982.631.746, hỗ trợ 08:00 – 18:30 mỗi ngày.`,
    breadcrumb: "Liên hệ",
  },
};

const PRIVATE_PAGES: Record<string, string> = {
  "/admin": `Quản trị | ${brand}`,
  "/gio-hang": `Giỏ hàng | ${brand}`,
  "/thanh-toan": `Thanh toán qua Zalo | ${brand}`,
};

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function safeJsonLd(graph: Record<string, unknown>[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replaceAll("</", "<\\/");
}

function toIsoDate(dmy: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dmy.trim());
  if (!match) return null;
  return `${match[3]}-${match[2]}-${match[1]}`;
}

function absoluteUrl(pathOrUrl: string, origin: string): string {
  try {
    return new URL(pathOrUrl, origin).toString();
  } catch {
    return `${origin}${brandLogo}`;
  }
}

function formatVnd(price: number): string {
  return `${price.toLocaleString("vi-VN")} ₫`;
}

function availabilityUrl(status: Product["status"]): string {
  if (status === "Còn hàng") return "https://schema.org/InStock";
  if (status === "Giữ chỗ") return "https://schema.org/LimitedAvailability";
  return "https://schema.org/SoldOut";
}

function breadcrumb(origin: string, items: Array<[string, string]>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name,
      item: `${origin}${path}`,
    })),
  };
}

function localBusinessNode(origin: string): Record<string, unknown> {
  return {
    "@type": "HomeGoodsStore",
    "@id": `${origin}/#store`,
    name: brand,
    url: `${origin}/`,
    image: `${origin}${brandLogo}`,
    logo: `${origin}${brandLogo}`,
    description:
      "Cửa hàng thu mua và bán lại nội thất, gia dụng và điện máy đã qua sử dụng tại Phú Quốc.",
    telephone: "+84982631746",
    priceRange: "₫₫",
    areaServed: {
      "@type": "Place",
      name: "Phú Quốc",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ấp 7, Cây Thông Ngoài",
      addressLocality: "Phú Quốc",
      addressRegion: "Kiên Giang",
      addressCountry: "VN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 10.23723316192627,
      longitude: 103.98365783691406,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "18:30",
      },
    ],
    sameAs: [map],
  };
}

export function buildSitemapXml(
  origin: string,
  visibleProducts: readonly Product[],
): string {
  const entries: Array<{ loc: string; lastmod?: string }> = [];

  for (const path of Object.keys(STATIC_PUBLIC_PAGES)) {
    entries.push({ loc: `${origin}${path}` });
  }

  for (const article of articles) {
    const lastmod = toIsoDate(article.date) ?? undefined;
    entries.push({
      loc: `${origin}/bai-viet/${encodeURIComponent(article.slug)}`,
      lastmod,
    });
  }

  for (const product of visibleProducts) {
    if (product.status === "Ẩn") continue;
    entries.push({
      loc: `${origin}/san-pham/${encodeURIComponent(product.id)}`,
    });
  }

  const urls = entries
    .map(({ loc, lastmod }) =>
      lastmod
        ? `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
        : `  <url>\n    <loc>${escapeXml(loc)}</loc>\n  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export async function resolvePageSeo(
  url: URL,
  findProductById: (id: string) => Promise<Product | null>,
  siteIndexable: boolean,
): Promise<PageSeo> {
  const origin = url.origin;
  const pathname = url.pathname.replace(/\/$/, "") || "/";
  const indexRobots = siteIndexable ? "index, follow" : "noindex, nofollow";
  const defaultImage = `${origin}${brandLogo}`;

  // Private routes (always noindex)
  if (pathname in PRIVATE_PAGES || pathname.startsWith("/admin/")) {
    return {
      status: 200,
      title: PRIVATE_PAGES[pathname] ?? `Quản trị | ${brand}`,
      description: DEFAULT_DESCRIPTION,
      canonical: `${origin}${pathname}`,
      ogType: "website",
      ogImage: defaultImage,
      robots: "noindex, nofollow",
      jsonLd: [localBusinessNode(origin)],
      cacheControl: "no-store",
    };
  }

  // Static public pages
  const staticPage = STATIC_PUBLIC_PAGES[pathname];
  if (staticPage) {
    const graph: Record<string, unknown>[] =
      pathname === "/"
        ? [
            localBusinessNode(origin),
            {
              "@type": "WebSite",
              "@id": `${origin}/#website`,
              name: brand,
              url: `${origin}/`,
            },
          ]
        : pathname === "/gioi-thieu"
          ? [
              localBusinessNode(origin),
              {
                "@type": "AboutPage",
                name: staticPage.title,
                description: staticPage.description,
                url: `${origin}${pathname}`,
                about: { "@id": `${origin}/#store` },
                mainEntity: { "@id": `${origin}/#store` },
              },
              breadcrumb(origin, [
                ["Trang chủ", "/"],
                [staticPage.breadcrumb ?? staticPage.title, pathname],
              ]),
            ]
          : pathname === "/thu-mua"
            ? [
                localBusinessNode(origin),
                {
                  "@type": "Service",
                  name: `Thu mua đồ cũ tận nơi tại Phú Quốc — ${brand}`,
                  serviceType: "Thu mua đồ cũ tận nơi",
                  description: staticPage.description,
                  url: `${origin}${pathname}`,
                  areaServed: { "@type": "Place", name: "Phú Quốc" },
                  provider: { "@id": `${origin}/#store` },
                },
                breadcrumb(origin, [
                  ["Trang chủ", "/"],
                  [staticPage.breadcrumb ?? staticPage.title, pathname],
                ]),
              ]
            : pathname === "/quy-trinh"
              ? [
                  localBusinessNode(origin),
                  {
                    "@type": "WebPage",
                    name: staticPage.title,
                    description: staticPage.description,
                    url: `${origin}${pathname}`,
                    about: { "@id": `${origin}/#store` },
                  },
                  {
                    "@type": "FAQPage",
                    mainEntity: processFaqs.map(([q, a]) => ({
                      "@type": "Question",
                      name: q,
                      acceptedAnswer: { "@type": "Answer", text: a },
                    })),
                  },
                  breadcrumb(origin, [
                    ["Trang chủ", "/"],
                    [staticPage.breadcrumb ?? staticPage.title, pathname],
                  ]),
                ]
              : [
                  localBusinessNode(origin),
                  breadcrumb(origin, [
                    ["Trang chủ", "/"],
                    [staticPage.breadcrumb ?? staticPage.title, pathname],
                  ]),
                ];
    return {
      status: 200,
      title: staticPage.title,
      description: staticPage.description,
      canonical: `${origin}${pathname}`,
      ogType: "website",
      ogImage: defaultImage,
      robots: indexRobots,
      jsonLd: graph,
      cacheControl:
        pathname === "/san-pham"
          ? "no-cache"
          : "public, max-age=60, stale-while-revalidate=300",
    };
  }

  // Product detail route
  const productMatch = /^\/san-pham\/([^/]+)$/.exec(pathname);
  if (productMatch) {
    let id = "";
    try {
      id = decodeURIComponent(productMatch[1]);
    } catch {
      id = "";
    }
    const product = id ? await findProductById(id) : null;
    if (product && product.status !== "Ẩn") {
      const canonical = `${origin}/san-pham/${encodeURIComponent(product.id)}`;
      const images = product.images.map((img) => absoluteUrl(img, origin));
      const description =
        `${product.name} (${product.category}, độ mới ${product.condition}) giá ${formatVnd(product.price)} tại ${product.location}. ${product.description}`.trim();
      return {
        status: 200,
        title: `${product.name} | ${brand}`,
        description: description.slice(0, 160),
        canonical,
        ogType: "product",
        ogImage: images[0] ?? defaultImage,
        robots: indexRobots,
        jsonLd: [
          {
            "@type": "Product",
            name: product.name,
            description,
            image: images,
            category: product.category,
            itemCondition: "https://schema.org/UsedCondition",
            offers: {
              "@type": "Offer",
              priceCurrency: "VND",
              price: product.price,
              availability: availabilityUrl(product.status),
              url: canonical,
              seller: { "@id": `${origin}/#store` },
            },
          },
          breadcrumb(origin, [
            ["Trang chủ", "/"],
            ["Sản phẩm", "/san-pham"],
            [product.name, `/san-pham/${encodeURIComponent(product.id)}`],
          ]),
        ],
        cacheControl: "no-cache",
      };
    }
  }

  // Article detail route
  const articleMatch = /^\/bai-viet\/([^/]+)$/.exec(pathname);
  if (articleMatch) {
    const slug = articleMatch[1];
    const article = articles.find((a) => a.slug === slug);
    if (article) {
      const canonical = `${origin}/bai-viet/${encodeURIComponent(article.slug)}`;
      const isoDate = toIsoDate(article.date);
      const imageUrl = absoluteUrl(article.image, origin);
      const graph: Record<string, unknown>[] = [
        {
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          keywords: article.keyword,
          image: [imageUrl],
          inLanguage: "vi",
          ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
          author: { "@type": "Organization", name: brand },
          publisher: {
            "@type": "Organization",
            name: brand,
            logo: { "@type": "ImageObject", url: defaultImage },
          },
          mainEntityOfPage: canonical,
        },
        breadcrumb(origin, [
          ["Trang chủ", "/"],
          ["Bài viết hữu ích", "/bai-viet"],
          [article.title, `/bai-viet/${encodeURIComponent(article.slug)}`],
        ]),
      ];
      if (article.faqs.length > 0) {
        graph.push({
          "@type": "FAQPage",
          mainEntity: article.faqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        });
      }
      return {
        status: 200,
        title: `${article.title} | ${brand}`,
        description: article.summary,
        canonical,
        ogType: "article",
        ogImage: imageUrl,
        robots: indexRobots,
        jsonLd: graph,
        cacheControl: "public, max-age=60, stale-while-revalidate=300",
      };
    }
  }

  // Real HTTP 404 for unknown routes / deleted or hidden products
  return {
    status: 404,
    title: `Không tìm thấy trang | ${brand}`,
    description: DEFAULT_DESCRIPTION,
    canonical: `${origin}${pathname}`,
    ogType: "website",
    ogImage: defaultImage,
    robots: "noindex, nofollow",
    jsonLd: [localBusinessNode(origin)],
    cacheControl: "no-store",
  };
}

export function renderSeoHtml(assetResponse: Response, seo: PageSeo): Response {
  const headers = new Headers(assetResponse.headers);
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("cache-control", seo.cacheControl);
  if (seo.robots.includes("noindex")) {
    headers.set("x-robots-tag", seo.robots);
  } else {
    headers.delete("x-robots-tag");
  }

  const transformed = new HTMLRewriter()
    .on("title", {
      element(el) {
        el.setInnerContent(seo.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", seo.description);
      },
    })
    .on('meta[name="robots"]', {
      element(el) {
        el.setAttribute("content", seo.robots);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", seo.canonical);
      },
    })
    .on('meta[property="og:type"]', {
      element(el) {
        el.setAttribute("content", seo.ogType);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", seo.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", seo.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", seo.canonical);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute("content", seo.ogImage);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", seo.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", seo.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute("content", seo.ogImage);
      },
    })
    .on('script[type="application/ld+json"]', {
      element(el) {
        el.setInnerContent(safeJsonLd(seo.jsonLd), { html: true });
      },
    })
    .transform(
      new Response(assetResponse.body, {
        status: seo.status,
        headers,
      }),
    );

  return transformed;
}
