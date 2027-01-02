import { useEffect } from "react";
import type { Product } from "../../domain/catalog.ts";
import type { Article } from "../articles.ts";
import { pageSeo, type SeoConfig } from "../seo.ts";

export function useStoreSeo({
  route,
  item,
  article,
  config,
}: {
  route: URL;
  item?: Product;
  article?: Article;
  config?: SeoConfig;
}) {
  useEffect(() => {
    const seo = pageSeo(route, config, item, article);
    document.title = seo.title;
    for (const [name, value] of [
      ["description", seo.description],
      ["robots", seo.indexable ? "index, follow" : "noindex, nofollow"],
    ]) {
      document
        .querySelector(`meta[name="${name}"]`)
        ?.setAttribute("content", value);
    }
    for (const [name, value] of [
      ["type", article ? "article" : item ? "product" : "website"],
      ["title", seo.title],
      ["description", seo.description],
      ["image", seo.image],
      ["url", seo.canonical],
    ] as const) {
      let meta = document.querySelector(`meta[property="og:${name}"]`);
      if (!value) {
        meta?.remove();
        continue;
      }
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", "og:" + name);
        document.head.append(meta);
      }
      meta.setAttribute("content", value);
    }
    for (const [name, value] of [
      ["title", seo.title],
      ["description", seo.description],
      ["image", seo.image],
    ] as const) {
      if (!value) continue;
      let meta = document.querySelector(`meta[name="twitter:${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "twitter:" + name);
        document.head.append(meta);
      }
      meta.setAttribute("content", value);
    }
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!seo.canonical) canonical?.remove();
    else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.append(canonical);
      }
      canonical.setAttribute("href", seo.canonical);
    }
    let script = document.getElementById("bt-ld-json");
    if (!seo.schema) script?.remove();
    else {
      if (!script) {
        script = document.createElement("script");
        script.id = "bt-ld-json";
        script.setAttribute("type", "application/ld+json");
        document.head.append(script);
      }
      script.textContent = JSON.stringify(seo.schema);
    }
  }, [route, item, article, config]);
}
