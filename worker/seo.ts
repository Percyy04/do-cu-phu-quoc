import { brand, brandLogo } from "../src/ui/brand.ts";
import { articles } from "../src/ui/articles.ts";
import {
  DEFAULT_DESCRIPTION,
  STATIC_PUBLIC_PAGES,
  availabilityUrl,
  buildBreadcrumbNode,
  buildLocalBusinessNode,
  buildStaticPageNodes,
} from "../src/ui/seo.ts";
import { money } from "../src/ui/money.ts";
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

  if (pathname in PRIVATE_PAGES || pathname.startsWith("/admin/")) {
    return {
      status: 200,
      title: PRIVATE_PAGES[pathname] ?? `Quản trị | ${brand}`,
      description: DEFAULT_DESCRIPTION,
      canonical: `${origin}${pathname}`,
      ogType: "website",
      ogImage: defaultImage,
      robots: "noindex, nofollow",
      jsonLd: [buildLocalBusinessNode(origin)],
      cacheControl: "no-store",
    };
  }

  const staticPage = STATIC_PUBLIC_PAGES[pathname];
  if (staticPage) {
    return {
      status: 200,
      title: staticPage.title,
      description: staticPage.description,
      canonical: `${origin}${pathname}`,
      ogType: "website",
      ogImage: defaultImage,
      robots: indexRobots,
      jsonLd: buildStaticPageNodes(
        origin,
        pathname,
        staticPage.title,
        staticPage.description,
      ),
      cacheControl:
        pathname === "/san-pham"
          ? "no-cache"
          : "public, max-age=60, stale-while-revalidate=300",
    };
  }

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
        `${product.name} (${product.category}, độ mới ${product.condition}) giá ${money(product.price)} tại ${product.location}. ${product.description}`.trim();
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
          buildBreadcrumbNode(origin, [
            ["Trang chủ", "/"],
            ["Sản phẩm", "/san-pham"],
            [product.name, `/san-pham/${encodeURIComponent(product.id)}`],
          ]),
        ],
        cacheControl: "no-cache",
      };
    }
  }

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
        buildBreadcrumbNode(origin, [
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

  return {
    status: 404,
    title: `Không tìm thấy trang | ${brand}`,
    description: DEFAULT_DESCRIPTION,
    canonical: `${origin}${pathname}`,
    ogType: "website",
    ogImage: defaultImage,
    robots: "noindex, nofollow",
    jsonLd: [buildLocalBusinessNode(origin)],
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

  return new HTMLRewriter()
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
}
