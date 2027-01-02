import type { Product } from "../../domain/catalog.ts";
import { ProductGrid } from "../components/ProductGrid.tsx";
import { onRouteClick } from "../storeRoutes.ts";
import { StoreSidebar } from "../StoreSidebar.tsx";

export function ShopPage({
  items,
  results,
  categories,
  category,
  savedCount,
  onlySaved,
  inStock,
  activeFilters,
  filterPath,
  href,
  onNavigate,
}: {
  items: readonly Product[];
  results: readonly Product[];
  categories: readonly string[];
  category: string;
  savedCount: number;
  onlySaved: boolean;
  inStock: boolean;
  activeFilters: boolean;
  filterPath: (changes?: Record<string, string>) => string;
  href: (path: string) => string;
  onNavigate: (path: string, keepScroll?: boolean) => void;
}) {
  const savedTarget = "/san-pham" + filterPath({ saved: onlySaved ? "" : "1" });

  return (
    <div className="bt-shop-layout">
      <StoreSidebar
        products={items}
        categories={categories}
        activeCategory={category}
        href={href}
        onNavigate={onNavigate}
      />
      <div className="bt-shop-main">
        <h1>Danh mục đồ cũ tại Phú Quốc</h1>
        <div className="bt-filter-strip">
          <div className="bt-filter-chips" aria-label="Lọc nhanh">
            <label className="bt-checkbox-chip">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(event) =>
                  onNavigate(
                    "/san-pham" +
                      filterPath({ stock: event.target.checked ? "1" : "" }),
                    true,
                  )
                }
              />
              Chỉ hiện món còn hàng
            </label>
            <a
              className="bt-chip-link"
              href={href(savedTarget)}
              aria-current={onlySaved ? "true" : undefined}
              onClick={(event) =>
                onRouteClick(
                  (path) => onNavigate(path, true),
                  savedTarget,
                  event,
                )
              }
            >
              {savedCount ? `Đồ đã lưu (${savedCount})` : "Đồ đã lưu"}
            </a>
            {activeFilters && (
              <a
                className="bt-chip-link"
                href={href("/san-pham")}
                onClick={(event) =>
                  onRouteClick(
                    (path) => onNavigate(path, true),
                    "/san-pham",
                    event,
                  )
                }
              >
                Xóa bộ lọc
              </a>
            )}
          </div>
        </div>

        {results.length > 0 ? (
          <ProductGrid
            items={results}
            href={href}
            onNavigate={onNavigate}
            filters={filterPath()}
          />
        ) : (
          <p className="bt-inline-notice" role="status">
            {onlySaved
              ? "Không có món đã lưu phù hợp."
              : "Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại."}
          </p>
        )}
      </div>
    </div>
  );
}
