import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { address, map, phone, telephone } from "./contact.ts";
import { catalogPath, navigation } from "./storeRoutes.ts";

export function StoreHeader({
  brand,
  categories,
  href,
  onNavigate,
  query,
  selected,
}: {
  brand: string;
  categories: string[];
  href: (path: string) => string;
  onNavigate?: (path: string) => void;
  query: string;
  selected: string;
}) {
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const categoryToggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  function closeMenus() {
    setMenuOpen(false);
    setCategoryOpen(false);
  }

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target))
        closeMenus();
    }
    document.addEventListener("pointerdown", dismiss);
    window.addEventListener("hashchange", closeMenus);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      window.removeEventListener("hashchange", closeMenus);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#noi-dung">
        Chuyển đến nội dung chính
      </a>
      <div className="market-top">
        <div className="wrap">
          <a href={map}>
            <MapPin size={15} />
            {address}
          </a>
          <a href={telephone}>
            <Phone size={15} />
            {phone}
          </a>
        </div>
      </div>
      <div className="market-header-bar">
        <header className="wrap market-header">
          <a className="brand" href={href("/")}>
            <RefreshCw strokeWidth={3} />
            {brand}
          </a>
          <form
            className="search"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              const value = String(new FormData(event.currentTarget).get("q"));
              const next = catalogPath(value);
              if (onNavigate) onNavigate(next);
              else location.assign(href(next));
            }}
          >
            <input
              key={query}
              defaultValue={query}
              name="q"
              aria-label="Tìm đồ cũ"
              type="search"
              placeholder="Tìm tủ lạnh, bàn ghế…"
            />
            <button aria-label="Tìm kiếm">
              <Search size={20} />
            </button>
          </form>
          <a className="primary" href={href("/thu-mua")}>
            Bán đồ cũ
          </a>
        </header>
      </div>
      <nav
        className="market-nav"
        aria-label="Điều hướng chính"
        ref={nav}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
        }}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (categoryOpen) {
            setCategoryOpen(false);
            categoryToggle.current?.focus();
          } else if (menuOpen) {
            setMenuOpen(false);
            menu.current?.focus();
          }
        }}
      >
        <div className="wrap">
          <button
            className="market-menu"
            ref={menu}
            aria-expanded={menuOpen}
            aria-controls="market-links"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => {
              if (menuOpen) closeMenus();
              else setMenuOpen(true);
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}{" "}
            {menuOpen ? "Đóng" : "Menu"}
          </button>
          <div id="market-links" className="market-links" data-open={menuOpen}>
            {navigation.map(([path, label]) =>
              path === "/san-pham" ? (
                <div
                  key={path}
                  className="market-dropdown"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget))
                      setCategoryOpen(false);
                  }}
                >
                  <button
                    className="category-toggle"
                    ref={categoryToggle}
                    data-current={selected === path}
                    aria-expanded={categoryOpen}
                    aria-controls="category-links"
                    onClick={() => setCategoryOpen(!categoryOpen)}
                  >
                    {label} <ChevronDown size={16} />
                  </button>
                  <div
                    id="category-links"
                    className="category-links"
                    hidden={!categoryOpen}
                  >
                    <a href={href(path)} onClick={closeMenus}>
                      Tất cả sản phẩm
                    </a>
                    {categories.map((name) => (
                      <a
                        key={name}
                        href={href(catalogPath("", name))}
                        onClick={closeMenus}
                      >
                        {name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={path}
                  href={href(path)}
                  aria-current={path === selected ? "page" : undefined}
                  onClick={closeMenus}
                >
                  {label}
                </a>
              ),
            )}
          </div>
          <a className="market-nav-location" href={map}>
            <MapPin size={17} /> Chỉ đường
          </a>
        </div>
      </nav>
    </>
  );
}
