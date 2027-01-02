import type { Article } from "../articles.ts";
import { onRouteClick } from "../storeRoutes.ts";

export function ArticleCardGrid({
  posts,
  href,
  onNavigate,
  columns = 4,
}: {
  posts: readonly Article[];
  href: (path: string) => string;
  onNavigate: (path: string) => void;
  columns?: 2 | 4;
}) {
  return (
    <div className={columns === 2 ? "bt-news-grid bt-news-2col" : "bt-news-grid"}>
      {posts.map((post) => {
        const target = `/bai-viet/${post.slug}`;
        return (
          <article key={post.slug} className="bt-news-card">
            <a
              className="bt-news-photo"
              href={href(target)}
              onClick={(event) => onRouteClick(onNavigate, target, event)}
            >
              <img
                src={post.image}
                alt={post.imageAlt}
                width={380}
                height={240}
                loading="lazy"
              />
            </a>
            <div className="bt-news-body">
              <small>
                {post.category} · {post.date}
              </small>
              <h3>
                <a
                  href={href(target)}
                  onClick={(event) => onRouteClick(onNavigate, target, event)}
                >
                  {post.title}
                </a>
              </h3>
              <p>{post.summary}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
