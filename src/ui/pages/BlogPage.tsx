import { ArrowRight, MessageCircle, Newspaper } from "lucide-react";
import type { Product } from "../../domain/catalog.ts";
import { articles, type Article } from "../articles.ts";
import { ArticleCardGrid } from "../components/ArticleCardGrid.tsx";
import { displayPhone, zalo } from "../contact.ts";
import { SectionBar } from "../SectionBar.tsx";
import { onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";

export function BlogListPage({
  items,
  categories,
  activeCategory,
  href,
  onNavigate,
}: {
  items: readonly Product[];
  categories: readonly string[];
  activeCategory: string;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  const articleCategories = [...new Set(articles.map((post) => post.category))];
  const filtered = activeCategory
    ? articles.filter((post) => post.category === activeCategory)
    : articles;

  return (
    <div className="bt-content-sidebar-layout">
      <div className="bt-main-column">
        <SectionBar
          level={1}
          title="BÀI VIẾT HỮU ÍCH – KINH NGHIỆM MUA BÁN ĐỒ CŨ PHÚ QUỐC"
          icon={<Newspaper size={18} />}
        />
        <div className="bt-filter-strip">
          <div className="bt-filter-chips" aria-label="Lọc chủ đề bài viết">
            <a
              className="bt-chip-link"
              href={href("/bai-viet")}
              aria-current={!activeCategory ? "true" : undefined}
              onClick={(event) => onRouteClick(onNavigate, "/bai-viet", event)}
            >
              Tất cả ({articles.length})
            </a>
            {articleCategories.map((cat) => {
              const target = `/bai-viet?cat=${encodeURIComponent(cat)}`;
              return (
                <a
                  key={cat}
                  className="bt-chip-link"
                  href={href(target)}
                  aria-current={activeCategory === cat ? "true" : undefined}
                  onClick={(event) => onRouteClick(onNavigate, target, event)}
                >
                  {cat}
                </a>
              );
            })}
          </div>
        </div>
        <ArticleCardGrid
          posts={filtered}
          href={href}
          onNavigate={onNavigate}
          columns={2}
        />
      </div>
      <StoreSidebar
        products={items}
        categories={categories}
        href={href}
        onNavigate={onNavigate}
      />
    </div>
  );
}

export function ArticleDetailPage({
  brand,
  article,
  items,
  categories,
  href,
  onNavigate,
}: {
  brand: string;
  article: Article;
  items: readonly Product[];
  categories: readonly string[];
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  function scrollToSection(
    id: string,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="bt-content-sidebar-layout">
      <article className="bt-main-column bt-reading">
        <nav className="bt-breadcrumb" aria-label="Đường dẫn">
          <a
            href={href("/")}
            onClick={(event) => onRouteClick(onNavigate, "/", event)}
          >
            Trang chủ
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={href("/bai-viet")}
            onClick={(event) => onRouteClick(onNavigate, "/bai-viet", event)}
          >
            Bài viết hữu ích
          </a>
          <span aria-hidden="true">/</span>
          <span>{article.category}</span>
        </nav>

        <h1>{article.title}</h1>
        <p className="bt-article-meta">
          {article.category} · Cập nhật {article.date} · {brand}
        </p>
        <img
          className="bt-article-cover"
          src={article.image}
          alt={article.imageAlt}
        />
        <p className="bt-lead-copy">{article.summary}</p>

        <div className="bt-toc" aria-label="Mục lục bài viết">
          <strong>Mục lục bài viết</strong>
          <ol>
            {article.sections.map((sec, idx) => (
              <li key={sec.heading}>
                <a
                  href={`#sec-${idx}`}
                  onClick={(event) => scrollToSection(`sec-${idx}`, event)}
                >
                  {sec.heading}
                </a>
              </li>
            ))}
            {article.faqs.length > 0 && (
              <li>
                <a
                  href="#sec-faq"
                  onClick={(event) => scrollToSection("sec-faq", event)}
                >
                  Câu hỏi thường gặp
                </a>
              </li>
            )}
          </ol>
        </div>

        {article.sections.map((sec, idx) => (
          <section key={sec.heading} id={`sec-${idx}`}>
            <h2>{sec.heading}</h2>
            <p>{sec.body}</p>
            {sec.bullets && (
              <ul className="bt-article-bullets">
                {sec.bullets.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {article.faqs.length > 0 && (
          <div id="sec-faq" className="bt-faq-list">
            <h2>Câu hỏi thường gặp</h2>
            {article.faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        )}

        <div className="bt-article-cta">
          <a
            className="bt-btn-green"
            href={href(article.action[1])}
            onClick={(event) =>
              onRouteClick(onNavigate, article.action[1], event)
            }
          >
            {article.action[0]} <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a
            className="bt-btn-zalo"
            href={zalo}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Nhắn Zalo {displayPhone}
          </a>
        </div>

        <div className="bt-related-articles">
          <h3>Bài viết liên quan tại Phú Quốc</h3>
          <ul>
            {article.relatedSlugs
              .map((slug) => articles.find((post) => post.slug === slug))
              .filter((post): post is Article => !!post)
              .map((post) => {
                const target = `/bai-viet/${post.slug}`;
                return (
                  <li key={post.slug}>
                    <a
                      href={href(target)}
                      onClick={(event) =>
                        onRouteClick(onNavigate, target, event)
                      }
                    >
                      {post.title}
                    </a>
                  </li>
                );
              })}
          </ul>
        </div>
      </article>
      <StoreSidebar
        products={items}
        categories={categories}
        href={href}
        onNavigate={onNavigate}
      />
    </div>
  );
}
