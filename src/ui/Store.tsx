import { useState } from "react";
import {
  ArrowRight,
  Search,
  Heart,
  MapPin,
  House,
  RefreshCw,
  HandCoins,
  Truck,
  ShieldCheck,
  Handshake,
  ChevronDown,
  Menu,
} from "lucide-react";
import { search, type Product } from "../domain/catalog.ts";
import { InquiryDialog, money } from "./InquiryDialog.tsx";

const benefits = [
  [ShieldCheck, "Kiểm tra tại chỗ", "Xem và thử trước khi mua"],
  [Truck, "Giao hàng tận nơi", "Hỗ trợ vận chuyển trên đảo"],
  [HandCoins, "Thu mua tận nhà", "Định giá theo tình trạng"],
  [Handshake, "Giá cả rõ ràng", "Thỏa thuận trước giao dịch"],
] as const;

export function Store({ items, brand }: { items: Product[]; brand: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [saved, setSaved] = useState<string[]>(() =>
    JSON.parse(localStorage.getItem("saved") || "[]"),
  );
  const [favorites, setFavorites] = useState(false);
  const [dialog, setDialog] = useState<Product | null | undefined>();
  const [open, setOpen] = useState(false);
  const categories = [...new Set(items.map((p) => p.category))];
  const visible = search(items, query, category).filter(
    (p) => !favorites || saved.includes(p.id),
  );
  function toggle(id: string) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    setSaved(next);
    localStorage.setItem("saved", JSON.stringify(next));
  }
  function showCatalog(filter = "", onlySaved = false) {
    setQuery("");
    setCategory(filter);
    setFavorites(onlySaved);
    setOpen(false);
    document.getElementById("hang")?.scrollIntoView();
  }
  const sell = () => {
    setOpen(false);
    setDialog(null);
  };
  return (
    <>
      <header className="wrap">
        <a className="brand" href="/">
          <RefreshCw strokeWidth={3} />
          {brand}
        </a>
        <form
          className="search"
          onSubmit={(e) => {
            e.preventDefault();
            setFavorites(false);
            setCategory("");
            document.getElementById("hang")?.scrollIntoView();
          }}
        >
          <input
            aria-label="Tìm kiếm"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setFavorites(false);
              setCategory("");
            }}
            placeholder="Bạn muốn tìm món đồ gì?"
          />
          <button aria-label="Tìm">
            <Search />
          </button>
        </form>
        <button
          className="saved"
          aria-label={"Đã lưu (" + saved.length + ")"}
          onClick={() => showCatalog("", true)}
        >
          <Heart />
          <span>Đã lưu</span> ({saved.length})
        </button>
        <button className="primary" onClick={sell}>
          <HandCoins />
          Bán đồ cũ
        </button>
      </header>
      <nav>
        <div className="wrap">
          <a href="/">
            <House size={18} />
            Trang chủ
          </a>
          <div className="dropdown">
            <button onClick={() => setOpen(!open)} aria-expanded={open}>
              <Menu size={19} />
              Danh mục
              <ChevronDown size={16} />
            </button>
            {open && (
              <div className="options">
                {["", ...categories].map((c) => (
                  <button key={c} onClick={() => showCatalog(c)}>
                    {c || "Tất cả sản phẩm"}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={sell}>Thu mua</button>
          <a href="#huong-dan">Hướng dẫn</a>
          <span>
            <MapPin size={18} />
            Phú Quốc
          </span>
        </div>
      </nav>
      <main className="wrap">
        <section className="hero">
          <div>
            <b>MUA BÁN ĐỒ CŨ TẠI PHÚ QUỐC</b>
            <h1>
              Đồ cũ chất lượng
              <br />
              Giá tốt trên đảo
            </h1>
            <p>Từ điện lạnh, gia dụng đến nội thất cho ngôi nhà bạn.</p>
            <button className="primary" onClick={() => showCatalog()}>
              Xem sản phẩm <ArrowRight size={19} />
            </button>
          </div>
        </section>
        <section className="benefits">
          {benefits.map(([Icon, title, caption]) => (
            <div key={title}>
              <Icon />
              <div>
                <b>{title}</b>
                <small>{caption}</small>
              </div>
            </div>
          ))}
        </section>
        <section id="hang">
          <div className="heading">
            <h2>
              {favorites
                ? "Đồ đã lưu"
                : query
                  ? "Kết quả tìm kiếm"
                  : "Sản phẩm mới về"}
            </h2>
            <div className="filters">
              {["", ...categories].map((c) => (
                <button
                  key={c}
                  aria-pressed={category === c && !favorites && !query}
                  onClick={() => showCatalog(c)}
                >
                  {c || "Tất cả"}
                </button>
              ))}
            </div>
          </div>
          <div className="grid">
            {visible.map((item) => (
              <article key={item.id}>
                <button
                  className="like"
                  aria-label={"Lưu " + item.name}
                  aria-pressed={saved.includes(item.id)}
                  onClick={() => toggle(item.id)}
                >
                  <Heart size={21} />
                </button>
                <button className="product" onClick={() => setDialog(item)}>
                  <small>
                    {item.status === "Còn hàng"
                      ? "Mới " + item.condition
                      : item.status}
                  </small>
                  <img src={item.images[0]} alt="" />
                  <b>{item.name}</b>
                  <strong>{money(item.price)}</strong>
                  <span>
                    <MapPin size={15} />
                    {item.location}
                  </span>
                </button>
              </article>
            ))}
          </div>
          {!visible.length && (
            <p>
              {favorites
                ? "Bạn chưa lưu sản phẩm nào."
                : "Không tìm thấy sản phẩm."}{" "}
              <button onClick={() => showCatalog()}>Xem tất cả</button>
            </p>
          )}
        </section>
        <section id="huong-dan">
          <h2>Hướng dẫn mua bán</h2>
          <details>
            <summary>Mua đồ cũ như thế nào?</summary>
            <p>
              Chọn sản phẩm và để lại số điện thoại. Cửa hàng sẽ xác nhận tình
              trạng, hẹn xem hàng và báo phí giao đến khu vực của bạn.
            </p>
          </details>
          <details>
            <summary>Tôi muốn bán đồ đang dùng</summary>
            <p>
              Chọn “Bán đồ cũ”, mô tả món đồ và khu vực. Sau khi trao đổi qua
              điện thoại, hai bên hẹn kiểm tra và thống nhất giá trước khi
              chuyển đồ.
            </p>
          </details>
        </section>
      </main>
      <footer>{brand} · Bản thử nghiệm với dữ liệu mẫu</footer>
      {dialog !== undefined && (
        <InquiryDialog item={dialog} close={() => setDialog(undefined)} />
      )}
    </>
  );
}
