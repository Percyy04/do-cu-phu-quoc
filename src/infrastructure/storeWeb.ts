import type { Express } from "express";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type { Product } from "../domain/catalog.ts";
import { articles } from "../ui/articles.ts";
import { brand } from "../ui/brand.ts";
import { pageSeo, type SeoConfig, type StoreSnapshot } from "../ui/seo.ts";
import { navigation, storeUrl } from "../ui/storeRoutes.ts";
import { products as samples } from "./catalog.ts";

function websiteOrigin() {
  try {
    const url = new URL(process.env.SITE_URL ?? "");
    return url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
      ? url.origin
      : "";
  } catch {
    return "";
  }
}

const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );
const scriptJson = (value: unknown) =>
  JSON.stringify(value).replaceAll("<", "\\u003c");

function head(seo: ReturnType<typeof pageSeo>) {
  return [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}">`,
    `<meta name="robots" content="${seo.indexable ? "index,follow" : "noindex"}">`,
    '<meta property="og:locale" content="vi_VN">',
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${escape(brand)}">`,
    `<meta property="og:title" content="${escape(seo.title)}">`,
    `<meta property="og:description" content="${escape(seo.description)}">`,
    seo.canonical &&
      `<link rel="canonical" href="${escape(seo.canonical)}"><meta property="og:url" content="${escape(seo.canonical)}">`,
    seo.image && `<meta property="og:image" content="${escape(seo.image)}">`,
    seo.schema &&
      `<script id="bt-ld-json" type="application/ld+json">${scriptJson(seo.schema)}</script>`,
  ]
    .filter(Boolean)
    .join("\n");
}

export async function mountStoreWeb(
  app: Express,
  publicCatalog: () => Product[],
) {
  const template = readFileSync("dist/index.html", "utf8");
  const renderer = pathToFileURL(resolve("dist-server/entry-server.js")).href;
  const { renderStore } = (await import(renderer)) as {
    renderStore: (snapshot: StoreSnapshot) => string;
  };
  const origin = websiteOrigin();
  const sampleIds = samples.map(({ id }) => id);
  const approvedArticles = (process.env.SEO_APPROVED_ARTICLES ?? "")
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean);
  const requested =
    process.env.NODE_ENV === "production" &&
    process.env.SEO_INDEXABLE === "true";
  if (requested && !origin)
    throw new Error(
      "SITE_URL must be an absolute HTTPS website origin when SEO_INDEXABLE=true.",
    );
  function config(items: Product[]): SeoConfig {
    return {
      origin,
      sampleIds,
      approvedArticles,
      enabled:
        requested &&
        !!origin &&
        !items.some(({ id }) => sampleIds.includes(id)),
    };
  }

  app.get("/robots.txt", (_, res) => {
    const seo = config(publicCatalog());
    res
      .type("text/plain")
      .send(
        "User-agent: *\nAllow: /\n" +
          (seo.enabled ? `Sitemap: ${seo.origin}/sitemap.xml\n` : ""),
      );
  });
  app.get("/sitemap.xml", (_, res) => {
    const items = publicCatalog();
    const seo = config(items);
    if (!seo.enabled) return res.sendStatus(404);
    const pages = [
      ...navigation.map(([path]) => pageSeo(storeUrl(path), seo)),
      ...items.map((item) =>
        pageSeo(
          storeUrl("/san-pham/" + encodeURIComponent(item.id)),
          seo,
          item,
        ),
      ),
      ...articles.map((article) =>
        pageSeo(storeUrl("/bai-viet/" + article.slug), seo, undefined, article),
      ),
    ];
    res.type("application/xml").send(
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        pages
          .filter((page) => page.indexable && page.canonical)
          .map((page) => `<url><loc>${escape(page.canonical!)}</loc></url>`)
          .join("") +
        "</urlset>",
    );
  });
  app.get(/.*/, (req, res) => {
    if (
      req.path === "/api" ||
      req.path.startsWith("/api/") ||
      !req.accepts("html") ||
      /\.[^/]+$/.test(req.path)
    )
      return res.sendStatus(404);
    const items = publicCatalog();
    const route = storeUrl(req.originalUrl);
    const path = route.pathname.replace(/\/$/, "") || "/";
    const item = items.find(
      ({ id }) => path === "/san-pham/" + encodeURIComponent(id),
    );
    const article = articles.find(({ slug }) => path === "/bai-viet/" + slug);
    const snapshot = {
      path: route.pathname + route.search,
      items,
      seo: config(items),
    };
    const seo = pageSeo(route, snapshot.seo, item, article);
    const html = template
      .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, () => head(seo))
      .replace(
        '<div id="root"></div>',
        () =>
          `<div id="root">${renderStore(snapshot)}</div><script id="store-snapshot" type="application/json">${scriptJson(snapshot)}</script>`,
      );
    res.status(seo.status).type("html").send(html);
  });
}
