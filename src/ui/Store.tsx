import { useEffect, useRef, useState } from "react";
import {
  browseCatalog,
  productCategories,
  type Product,
} from "../domain/catalog.ts";
import { articles } from "./articles.ts";
import { CartPage } from "./CartPage.tsx";
import { HeroSlider } from "./components/HeroSlider.tsx";
import { StoreFooter } from "./components/StoreFooter.tsx";
import { FloatingWidgets } from "./FloatingWidgets.tsx";
import { useSaved } from "./hooks/useSaved.ts";
import { useScrollReveal } from "./hooks/useScrollReveal.ts";
import { useStoreSeo } from "./hooks/useStoreSeo.ts";
import { ArticleDetailPage, BlogListPage } from "./pages/BlogPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import {
  AboutPage,
  BuybackPage,
  ContactPage,
  NotFoundPage,
  ProcessPage,
} from "./pages/InfoPages.tsx";
import { ProductDetailPage } from "./pages/ProductDetailPage.tsx";
import { ShopPage } from "./pages/ShopPage.tsx";
import { StoreHeader } from "./StoreHeader.tsx";
import { onRouteClick, readStoreRoute } from "./storeRoutes.ts";
import { useCart } from "./useCart.ts";
import { useCatalog } from "./useCatalog.ts";
import { storeUrl } from "./storeRoutes.ts";
import type { StoreSnapshot } from "./seo.ts";
import { zalo } from "./contact.ts";
import { trackStoreAction } from "./storeEvents.ts";
import "./storefront.css";

export function Store({
  brand,
  preview,
  initial,
}: {
  brand: string;
  preview?: Product[];
  initial?: StoreSnapshot;
}) {
  const [route, setRoute] = useState(() =>
    initial ? storeUrl(initial.path) : readStoreRoute(!!preview),
  );
  const { items, status, refresh } = useCatalog(preview, initial?.items);
  const cart = useCart(items);
  const { saved, toggleSaved } = useSaved();
  const main = useRef<HTMLElement>(null);

  const pathname = route.pathname.replace(/\/$/, "") || "/";
  const productRoute = /^\/san-pham\/([^/]+)$/.exec(pathname);
  const articleRoute = /^\/bai-viet\/([^/]+)$/.exec(pathname);
  const query = route.searchParams.get("q") ?? "";
  const category = route.searchParams.get("category") ?? "";
  const categories = [
    ...new Set(items.flatMap((product) => productCategories(product))),
  ];

  const item = productRoute
    ? items.find(
        (product) => encodeURIComponent(product.id) === productRoute[1],
      )
    : undefined;
  const article = articleRoute
    ? articles.find(({ slug }) => slug === articleRoute[1])
    : undefined;

  const selected = productRoute
    ? "/san-pham"
    : articleRoute
      ? "/bai-viet"
      : pathname;
  const href = (path: string) => (preview ? "#" + path : path);

  function navigate(path: string, keepScroll = false) {
    if (preview) {
      location.hash = "#" + path;
      return;
    }
    history.pushState(null, "", path);
    setRoute(readStoreRoute(false));
    if (!keepScroll) window.scrollTo(0, 0);
  }

  useEffect(() => {
    function change() {
      setRoute(readStoreRoute(!!preview));
      if (preview) {
        window.scrollTo(0, 0);
        main.current?.focus({ preventScroll: true });
      }
    }
    const eventName = preview ? "hashchange" : "popstate";
    window.addEventListener(eventName, change);
    return () => window.removeEventListener(eventName, change);
  }, [preview]);

  useStoreSeo({ route, item, article, config: initial?.seo });
  useScrollReveal(main, pathname);

  const unavailable =
    status !== "ready" && (pathname === "/san-pham" || !!productRoute);
  const featured = items
    .filter(({ status: itemStatus }) => itemStatus === "Còn hàng")
    .slice(0, 8);
  const onlySaved = route.searchParams.get("saved") === "1";
  const inStock = route.searchParams.get("stock") === "1";
  const sortParam = route.searchParams.get("sort");
  const sort =
    sortParam === "price-asc" || sortParam === "price-desc" ? sortParam : "";
  const activeFilters = !!(query || category || onlySaved || inStock || sort);

  function filterPath(changes: Record<string, string> = {}) {
    const params = new URLSearchParams();
    const values = {
      q: query,
      category,
      saved: onlySaved ? "1" : "",
      stock: inStock ? "1" : "",
      sort,
      ...changes,
    };
    for (const [key, value] of Object.entries(values)) {
      if (value) params.set(key, value);
    }
    return params.size ? `?${params}` : "";
  }

  const results = browseCatalog(items, {
    query,
    category,
    inStock,
    sort,
  }).filter((product) => !onlySaved || saved.includes(product.id));

  const shared = {
    brand,
    items,
    categories,
    preview: !!preview,
    href,
    onNavigate: navigate,
  };

  return (
    <div
      className="market bt-store"
      onClick={(event) => {
        if (
          !preview &&
          event.target instanceof Element &&
          event.target.closest("a")?.getAttribute("href") === zalo
        ) {
          const context = productRoute
            ? "product"
            : articleRoute
              ? "article"
              : pathname === "/thu-mua"
                ? "buyback"
                : "storefront";
          trackStoreAction("zalo_click", context);
        }
      }}
    >
      <StoreHeader
        brand={brand}
        categories={categories}
        products={items}
        cartLines={cart.lines}
        cartCount={cart.totalCount}
        cartSubtotal={cart.subtotal}
        onRemoveCartItem={cart.removeItem}
        href={href}
        onNavigate={(path) => navigate(path)}
        query={query}
        activeCategory={category}
        selected={selected}
      />

      {pathname === "/" && <HeroSlider href={href} onNavigate={navigate} />}

      {(pathname === "/san-pham" ||
        pathname === "/gio-hang" ||
        pathname === "/thanh-toan") && (
        <div className="bt-shop-title-bar">
          <div className="wrap bt-shop-title-inner">
            <div>
              <h1>
                {pathname === "/gio-hang"
                  ? "Giỏ hàng"
                  : pathname === "/thanh-toan"
                    ? "Thanh toán qua Zalo"
                    : onlySaved
                      ? "Đồ đã lưu"
                      : category || "Hàng đồ cũ thanh lý"}
              </h1>
              <nav className="bt-breadcrumb" aria-label="Đường dẫn">
                <a
                  href={href("/")}
                  onClick={(event) => onRouteClick(navigate, "/", event)}
                >
                  Trang chủ
                </a>
                <span aria-hidden="true">/</span>
                <span>
                  {pathname === "/gio-hang"
                    ? "Giỏ hàng"
                    : pathname === "/thanh-toan"
                      ? "Thanh toán"
                      : category || "Sản phẩm"}
                </span>
              </nav>
            </div>
            {pathname === "/san-pham" && (
              <div className="bt-shop-controls">
                <span className="bt-result-count" role="status">
                  {query ? `Từ khóa “${query}” · ` : ""}Hiển thị{" "}
                  {results.length} kết quả
                </span>
                <select
                  aria-label="Sắp xếp sản phẩm"
                  value={sort}
                  onChange={(event) =>
                    navigate(
                      "/san-pham" + filterPath({ sort: event.target.value }),
                      true,
                    )
                  }
                >
                  <option value="">Thứ tự mặc định</option>
                  <option value="price-asc">Giá: thấp đến cao</option>
                  <option value="price-desc">Giá: cao đến thấp</option>
                </select>
              </div>
            )}
          </div>
        </div>
      )}

      <main id="noi-dung" className="wrap bt-main" ref={main} tabIndex={-1}>
        {preview && (
          <p className="bt-demo-note">
            Bản demo dùng ảnh và thông tin sản phẩm mẫu.
          </p>
        )}

        {pathname === "/" ? (
          <HomePage
            brand={brand}
            categories={categories}
            featured={featured}
            status={status}
            href={href}
            onNavigate={navigate}
          />
        ) : pathname === "/gio-hang" || pathname === "/thanh-toan" ? (
          <CartPage
            mode={pathname === "/thanh-toan" ? "checkout" : "cart"}
            lines={cart.lines}
            subtotal={cart.subtotal}
            preview={!!preview}
            onUpdateQty={cart.updateQty}
            onRemove={cart.removeItem}
            onClear={cart.clearCart}
            href={href}
            onNavigate={navigate}
          />
        ) : unavailable ? (
          <section className="bt-panel" role="status">
            <h1>Sản phẩm</h1>
            {status === "loading" ? (
              <p>Đang tải danh mục...</p>
            ) : (
              <>
                <p>Chưa tải được danh mục sản phẩm.</p>
                <button
                  type="button"
                  className="bt-btn-green"
                  onClick={refresh}
                >
                  Thử lại
                </button>
              </>
            )}
          </section>
        ) : pathname === "/san-pham" ? (
          <ShopPage
            items={items}
            results={results}
            categories={categories}
            category={category}
            savedCount={saved.length}
            onlySaved={onlySaved}
            inStock={inStock}
            activeFilters={activeFilters}
            filterPath={filterPath}
            href={href}
            onNavigate={navigate}
          />
        ) : item ? (
          <ProductDetailPage
            key={item.id}
            item={item}
            allItems={items}
            categories={categories}
            filters={filterPath()}
            preview={!!preview}
            saved={saved.includes(item.id)}
            toggleSaved={() => toggleSaved(item.id)}
            onAddToCart={cart.addItem}
            href={href}
            onNavigate={navigate}
          />
        ) : pathname === "/thu-mua" ? (
          <BuybackPage {...shared} />
        ) : pathname === "/gioi-thieu" ? (
          <AboutPage {...shared} />
        ) : pathname === "/quy-trinh" ? (
          <ProcessPage {...shared} />
        ) : pathname === "/bai-viet" ? (
          <BlogListPage
            items={items}
            categories={categories}
            activeCategory={route.searchParams.get("cat") ?? ""}
            href={href}
            onNavigate={navigate}
          />
        ) : article ? (
          <ArticleDetailPage
            brand={brand}
            article={article}
            items={items}
            categories={categories}
            href={href}
            onNavigate={navigate}
          />
        ) : pathname === "/lien-he" ? (
          <ContactPage {...shared} />
        ) : (
          <NotFoundPage href={href} onNavigate={navigate} />
        )}
      </main>

      <StoreFooter
        brand={brand}
        categories={categories}
        href={href}
        onNavigate={navigate}
      />
      <FloatingWidgets href={href} onNavigate={navigate} />
    </div>
  );
}
