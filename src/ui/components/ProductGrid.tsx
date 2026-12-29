import type { Product } from "../../domain/catalog.ts";
import { money } from "../money.ts";
import { onRouteClick } from "../storeRoutes.ts";

export function ProductGrid({
  items,
  href,
  onNavigate,
  filters = "",
}: {
  items: readonly Product[];
  href: (path: string) => string;
  onNavigate: (path: string) => void;
  filters?: string;
}) {
  return (
    <div className="bt-product-grid">
      {items.map((item) => {
        const target = `/san-pham/${encodeURIComponent(item.id)}${filters}`;
        return (
          <a
            className="bt-product-card"
            key={item.id}
            href={href(target)}
            onClick={(event) => onRouteClick(onNavigate, target, event)}
          >
            <div className="bt-product-photo">
              <span
                className="bt-discount-circle"
                data-available={item.status === "Còn hàng"}
              >
                {item.status === "Còn hàng" ? item.condition : item.status}
              </span>
              <img
                loading="lazy"
                src={item.images[0]}
                alt={item.name}
                width={280}
                height={300}
              />
            </div>
            <div className="bt-product-body">
              <span className="bt-product-cat">
                {item.category} · {item.location}
              </span>
              <h3>{item.name}</h3>
              <div className="bt-product-price">
                <strong>{money(item.price)}</strong>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
