import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { search, type Product } from "../domain/catalog.ts";
import { address, displayPhone, map, phone, telephone, zalo } from "./contact.ts";
import { money } from "./money.ts";
import { catalogPath, navigation, onRouteClick } from "./storeRoutes.ts";
import type { CartLine } from "./useCart.ts";

export function StoreHeader({
  brand,
  categories,
  products,
  cartLines,
  cartCount,
  cartSubtotal,
  onRemoveCartItem,
  href,
  onNavigate,
  query,
  activeCategory,
  selected,
}: {
  brand: string;
  categories: string[];
  products: readonly Product[];
  cartLines: readonly CartLine[];
  cartCount: number;
  cartSubtotal: number;
  onRemoveCartItem: (id: string) => void;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
  query: string;
  activeCategory: string;
  selected: string;
}) {
  const navRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLFormElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const categoryToggleRef = useRef<HTMLButtonElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(query);
  const [searchCategory, setSearchCategory] = useState(activeCategory);
  const [liveOpen, setLiveOpen] = useState(false);

  useEffect(() => {
    setSearchValue(query);
  }, [query]);

  useEffect(() => {
    setSearchCategory(activeCategory);
  }, [activeCategory]);

  function closeMenus() {
    setMenuOpen(false);
    setCategoryOpen(false);
    setCartOpen(false);
    setLiveOpen(false);
  }

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node) {
        if (!navRef.current?.contains(event.target)) {
          setMenuOpen(false);
          setCategoryOpen(false);
          setCartOpen(false);
        }
        if (!searchRef.current?.contains(event.target)) {
          setLiveOpen(false);
        }
      }
    }
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("hashchange", closeMenus);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("hashchange", closeMenus);
    };
  }, []);

  const liveMatches = useMemo(() => {
    if (!searchValue.trim()) return [];
    return search(
      products.filter((item) => item.status !== "Ẩn"),
      searchValue,
      searchCategory,
    ).slice(0, 5);
  }, [products, searchValue, searchCategory]);

  function go(path: string, event?: React.MouseEvent<HTMLAnchorElement>) {
    if (event) {
      onRouteClick((next) => {
        closeMenus();
        onNavigate(next);
      }, path, event);
      return;
    }
    closeMenus();
    onNavigate(path);
  }

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = catalogPath(searchValue, searchCategory);
    closeMenus();
    onNavigate(next);
  }

  return (
    <div className="bt-header-wrap">
      <a className="skip-link" href="#noi-dung">
        Chuyển đến nội dung chính
      </a>

      {/* Tier 1: Top Green Bar (#038018) */}
      <div className="bt-topbar">
        <div className="wrap bt-topbar-inner">
          <a className="bt-topbar-address" href={map} target="_blank" rel="noreferrer">
            <MapPin size={14} aria-hidden="true" />
            <span>{address}</span>
          </a>
          <div className="bt-topbar-icons" aria-label="Liên kết nhanh">
            <a href={telephone} aria-label={`Gọi ${phone}`} title={`Gọi ${phone}`}>
              <Phone size={14} aria-hidden="true" />
              <span className="bt-topbar-phone">{displayPhone}</span>
            </a>
            <a
              href={zalo}
              target="_blank"
              rel="noreferrer"
              aria-label="Nhắn Zalo"
              title="Nhắn Zalo"
            >
              <MessageCircle size={14} aria-hidden="true" />
              <span>Zalo</span>
            </a>
            <a
              href={map}
              target="_blank"
              rel="noreferrer"
              aria-label="Chỉ đường Google Maps"
              title="Chỉ đường Google Maps"
            >
              <MapPin size={14} aria-hidden="true" />
              <span>Bản đồ</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tier 2: White Masthead (Logo + Category Search + Hotline) */}
      <div className="bt-masthead-bar">
        <header className="wrap bt-masthead">
          <button
            type="button"
            className="bt-mobile-menu-btn"
            ref={menuBtnRef}
            aria-expanded={menuOpen}
            aria-controls="bt-nav-links"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a className="bt-brand" href={href("/")} onClick={(event) => go("/", event)}>
            <img
              className="bt-brand-mark"
              src="/logo.webp"
              alt=""
              width={54}
              height={54}
            />
            <span className="bt-brand-text">
              <strong>{brand}</strong>
              <small>Thu mua &amp; Thanh lý đồ cũ tại Phú Quốc</small>
            </span>
          </a>

          <form
            ref={searchRef}
            className="bt-search"
            role="search"
            onSubmit={submitSearch}
          >
            <select
              aria-label="Chọn danh mục tìm kiếm"
              value={searchCategory}
              onChange={(event) => {
                setSearchCategory(event.target.value);
                if (searchValue.trim()) setLiveOpen(true);
              }}
            >
              <option value="">Tất cả</option>
              {categories.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <input
              type="search"
              name="q"
              value={searchValue}
              aria-label="Nhập sản phẩm bạn cần tìm"
              placeholder="Nhập sản phẩm bạn cần tìm..."
              autoComplete="off"
              onFocus={() => {
                if (searchValue.trim()) setLiveOpen(true);
              }}
              onChange={(event) => {
                setSearchValue(event.target.value);
                setLiveOpen(Boolean(event.target.value.trim()));
              }}
            />
            <button type="submit" aria-label="Tìm kiếm">
              <Search size={19} aria-hidden="true" />
            </button>

            {liveOpen && searchValue.trim() && (
              <div className="bt-live-search" role="listbox" aria-label="Gợi ý sản phẩm">
                {liveMatches.length > 0 ? (
                  <>
                    {liveMatches.map((item) => {
                      const target = `/san-pham/${encodeURIComponent(item.id)}`;
                      return (
                        <a
                          key={item.id}
                          className="bt-live-item"
                          href={href(target)}
                          onClick={(event) => go(target, event)}
                        >
                          <img src={item.images[0]} alt="" />
                          <div className="bt-live-copy">
                            <span>{item.name}</span>
                            <strong>{money(item.price)}</strong>
                          </div>
                        </a>
                      );
                    })}
                    <button
                      type="submit"
                      className="bt-live-all"
                    >
                      Xem tất cả kết quả cho “{searchValue.trim()}”
                    </button>
                  </>
                ) : (
                  <p className="bt-live-empty">
                    Không tìm thấy sản phẩm khớp “{searchValue.trim()}”.
                  </p>
                )}
              </div>
            )}
          </form>

          <a className="bt-masthead-hotline" href={telephone}>
            <span className="bt-hotline-circle" aria-hidden="true">
              <Phone size={18} />
            </span>
            <span>
              <small>Hotline tư vấn</small>
              <strong>{displayPhone}</strong>
            </span>
          </a>

          <a
            className="bt-mobile-cart-btn"
            href={href("/gio-hang")}
            aria-label={`Giỏ hàng (${cartCount} sản phẩm)`}
            onClick={(event) => go("/gio-hang", event)}
          >
            <ShoppingBag size={22} aria-hidden="true" />
            {cartCount > 0 && <span className="bt-cart-badge">{cartCount}</span>}
          </a>
        </header>
      </div>

      {/* Tier 3: Sticky Green Navigation Bar (#038018) */}
      <nav
        className="bt-nav"
        aria-label="Điều hướng chính"
        ref={navRef}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (cartOpen) setCartOpen(false);
          else if (categoryOpen) {
            setCategoryOpen(false);
            categoryToggleRef.current?.focus();
          } else if (menuOpen) {
            setMenuOpen(false);
            menuBtnRef.current?.focus();
          }
        }}
      >
        <div className="wrap bt-nav-inner">
          <div id="bt-nav-links" className="bt-nav-links" data-open={menuOpen}>
            {navigation.map(([path, label]) =>
              path === "/san-pham" ? (
                <div key={path} className="bt-dropdown">
                  <button
                    type="button"
                    className="bt-dropdown-toggle"
                    ref={categoryToggleRef}
                    data-current={selected === path}
                    aria-expanded={categoryOpen}
                    aria-controls="bt-category-menu"
                    onClick={() => setCategoryOpen((open) => !open)}
                  >
                    {label} <ChevronDown size={15} aria-hidden="true" />
                  </button>
                  <div
                    id="bt-category-menu"
                    className="bt-dropdown-menu"
                    hidden={!categoryOpen}
                  >
                    <a href={href(path)} onClick={(event) => go(path, event)}>
                      Tất cả sản phẩm
                    </a>
                    {categories.map((name) => {
                      const target = catalogPath("", name);
                      return (
                        <a
                          key={name}
                          href={href(target)}
                          onClick={(event) => go(target, event)}
                        >
                          {name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <a
                  key={path}
                  href={href(path)}
                  aria-current={path === selected ? "page" : undefined}
                  onClick={(event) => go(path, event)}
                >
                  {label}
                </a>
              ),
            )}
          </div>

          <div className="bt-cart-wrap">
            <button
              type="button"
              className="bt-nav-cart"
              aria-expanded={cartOpen}
              aria-controls="bt-mini-cart"
              aria-label={`Giỏ hàng, ${cartCount} sản phẩm`}
              onClick={() => setCartOpen((open) => !open)}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              <span className="bt-nav-cart-label">Giỏ hàng</span>
              <span className="bt-cart-badge">{cartCount}</span>
            </button>

            <div id="bt-mini-cart" className="bt-mini-cart" hidden={!cartOpen}>
              {cartLines.length === 0 ? (
                <p className="bt-mini-empty">
                  Chưa có sản phẩm trong giỏ hàng.
                </p>
              ) : (
                <>
                  <ul className="bt-mini-list">
                    {cartLines.map(({ product, qty }) => (
                      <li key={product.id}>
                        <img src={product.images[0]} alt="" />
                        <div className="bt-mini-info">
                          <a
                            href={href(`/san-pham/${encodeURIComponent(product.id)}`)}
                            onClick={(event) =>
                              go(`/san-pham/${encodeURIComponent(product.id)}`, event)
                            }
                          >
                            {product.name}
                          </a>
                          <span>
                            {qty} × <strong>{money(product.price)}</strong>
                          </span>
                        </div>
                        <button
                          type="button"
                          className="bt-mini-remove"
                          aria-label={`Xóa ${product.name}`}
                          onClick={() => onRemoveCartItem(product.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="bt-mini-subtotal">
                    <span>Tổng số phụ:</span>
                    <strong>{money(cartSubtotal)}</strong>
                  </div>
                  <div className="bt-mini-actions">
                    <a
                      className="bt-btn-green"
                      href={href("/gio-hang")}
                      onClick={(event) => go("/gio-hang", event)}
                    >
                      Xem giỏ hàng
                    </a>
                    <a
                      className="bt-btn-zalo"
                      href={href("/thanh-toan")}
                      onClick={(event) => go("/thanh-toan", event)}
                    >
                      Thanh toán Zalo
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
