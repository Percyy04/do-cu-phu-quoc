import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  Snowflake,
  PhoneCall,
  Phone,
  Mail,
  Clock3,
  ChevronDown,
  Search,
  MapPin,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  ClipboardList,
  ShieldCheck,
  Medal,
  Timer,
  House,
  Truck,
  Check,
  Headset,
  ReceiptText,
  Wrench,
  CalendarDays,
} from "lucide-react";
import { type Product, search } from "../../domain/catalog.ts";
import {
  brand,
  phone,
  tel,
  zalo,
  email,
  hours,
  services,
  posts,
} from "./content.ts";
import { money, InquiryDialog } from "../InquiryDialog.tsx";
import "./home.css";

const advantages = [
  [
    Medal,
    "Kỹ thuật viên chuyên nghiệp",
    "Thợ chuyên từng dòng máy, kiểm tra tại chỗ.",
  ],
  [
    ShieldCheck,
    "Linh kiện chính hãng",
    "Đối chiếu mã linh kiện trước khi thay.",
  ],
  [Timer, "Có mặt sau 30 phút", "Áp dụng tại trung tâm Dương Đông."],
] as const;
const steps = [
  [Headset, "Tiếp nhận"],
  [ReceiptText, "Báo giá"],
  [Wrench, "Sửa tại nhà"],
  [ShieldCheck, "Bảo hành"],
] as const;
const brands = [
  "DAIKIN",
  "Panasonic",
  "SAMSUNG",
  "LG",
  "TOSHIBA",
  "Electrolux",
];
const thumbnails = ["/tip0.webp", "/tip1.webp", "/tip2.webp", "/tip3.webp"];
const reference: Record<string, number> = {
  fridge: 2800000,
  washer: 4000000,
  tv: 3500000,
  "sample-ac": 5000000,
};
type Panel = { title: string; body: ReactNode } | null;
function Call() {
  return (
    <a className="cta" href={tel}>
      <PhoneCall size={22} />
      Gọi ngay {phone}
    </a>
  );
}
function Pop({ children, close }: { children: ReactNode; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onClose={close} aria-labelledby="pop-title">
      <button
        className="close"
        aria-label="Đóng"
        onClick={() => ref.current?.close()}
      >
        <X />
      </button>
      {children}
    </dialog>
  );
}
export function Home({ preview }: { preview?: Product[] }) {
  const [items, setItems] = useState<Product[] | undefined>(preview);
  const [failed, setFailed] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [item, setItem] = useState<Product>();
  const [mobile, setMobile] = useState(false);
  const [drop, setDrop] = useState(false);
  const lookup = useRef<HTMLFormElement>(null);
  const navToggle = useRef<HTMLButtonElement>(null);
  const serviceToggle = useRef<HTMLButtonElement>(null);
  const [filter, setFilter] = useState({ query: "", category: "" });
  async function load() {
    try {
      const response = await fetch("/api/products", { cache: "no-store" });
      if (!response.ok) throw Error();
      setItems(await response.json());
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  useEffect(() => {
    if (preview) return;
    load();
    window.addEventListener("focus", load);
    return () => window.removeEventListener("focus", load);
  }, []);
  const available = (items ?? []).filter(
    (p) => p.status === "Còn hàng" && p.id !== "chair",
  );
  const visible = search(available, filter.query, filter.category);
  function service(i: number) {
    const s = services[i];
    setPanel({
      title: s.title,
      body: (
        <>
          <p>{s.detail}</p>
          <b>Giá tham khảo từ {s.price}</b>
          <Call />
        </>
      ),
    });
  }
  function prices() {
    setPanel({
      title: "Bảng giá tham khảo",
      body: (
        <>
          {services.map((s) => (
            <div
              key={s.title}
              className="flex justify-between gap-4 border-b border-slate-200 py-3"
            >
              {s.title}
              <b>Từ {s.price}</b>
            </div>
          ))}
          <p>
            Giá công chưa gồm linh kiện. Thợ báo tổng chi phí trước khi làm.
          </p>
          <Call />
        </>
      ),
    });
  }
  function detail(p: Product) {
    if (!preview) {
      setItem(p);
      return;
    }
    setPanel({
      title: p.name,
      body: (
        <>
          <img src={p.images[0]} alt="" />
          <p>{p.description}</p>
          <strong>{money(p.price)}</strong>
          <Call />
        </>
      ),
    });
  }
  function collapse() {
    setMobile(false);
    setDrop(false);
  }
  return (
    <>
      <header id="top">
        <div className="strip">
          <div className="bound flex items-center justify-between">
            <a href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
            <span>
              <Clock3 />
              {hours}
            </span>
            <span>
              <MapPin />
              Phục vụ toàn đảo Phú Quốc
            </span>
          </div>
        </div>
        <div className="bound mast">
          <a href="#top" className="logo" aria-label={brand}>
            <Snowflake />
            <span>
              ĐIỆN LẠNH<b>ĐẢO NGỌC</b>
            </span>
          </a>
          <form
            className="lookup"
            ref={lookup}
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              setFilter({
                query: String(data.get("query")).trim(),
                category: String(data.get("category")),
              });
              document.getElementById("hang")?.scrollIntoView();
            }}
          >
            <select name="category" aria-label="Danh mục sản phẩm">
              <option value="">Tất cả</option>
              {[...new Set(available.map((p) => p.category))].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <input
              type="search"
              name="query"
              placeholder="Tìm sản phẩm điện máy…"
              aria-label="Tìm sản phẩm"
            />
            <button aria-label="Tìm kiếm">
              <Search />
            </button>
          </form>
          <a className="hot" href={tel}>
            <PhoneCall />
            <span>
              Hotline tư vấn<b>{phone}</b>
            </span>
          </a>
        </div>
      </header>
      <nav
        onKeyDown={(e) => {
          if (e.key !== "Escape") return;
          if (drop) {
            setDrop(false);
            serviceToggle.current?.focus();
          } else if (mobile) {
            setMobile(false);
            navToggle.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) collapse();
        }}
      >
        <div className="bound">
          <button
            className="hamb"
            ref={navToggle}
            aria-controls="site-navigation"
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />} Danh mục
          </button>
          <div
            id="site-navigation"
            className={"links " + (mobile ? "opened" : "")}
            onClick={(e) => {
              if (!(e.target as HTMLElement).closest(".trigger")) collapse();
            }}
          >
            <a href="#top">
              <House size={18} />
              Trang chủ
            </a>
            <a href="#gioi-thieu">Giới thiệu</a>
            <div className="relative">
              <button
                className="trigger"
                ref={serviceToggle}
                aria-expanded={drop}
                onClick={() => setDrop(!drop)}
              >
                Dịch vụ <ChevronDown size={16} />
              </button>
              {drop && (
                <div className="submenu">
                  {services.map((s, i) => (
                    <button key={s.title} onClick={() => service(i)}>
                      {s.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={prices}>Bảng giá</button>
            <a href="#tin-tuc">Tin tức</a>
            <a href="#lien-he">Liên hệ</a>
          </div>
          <a className="deal" href="#hang">
            <Truck size={20} />
            Điện máy thanh lý
            <ArrowRight size={17} />
          </a>
        </div>
      </nav>
      <main>
        <section className="banner">
          <div className="bound">
            <div className="intro">
              <div className="place">
                <MapPin size={18} /> Dịch vụ tại Phú Quốc
              </div>
              <h1>
                Sửa chữa điện lạnh
                <br />
                <em>tận nhà Phú Quốc</em>
              </h1>
              <p>
                Hơn 10 năm kinh nghiệm sửa máy lạnh, tủ lạnh và máy giặt. Kiểm
                tra tận nơi, báo giá trước khi sửa.
              </p>
              <div className="flex flex-wrap gap-3">
                <Call />
                <button className="outlineBtn" onClick={prices}>
                  <ClipboardList size={20} />
                  Xem bảng giá
                </button>
              </div>
            </div>
          </div>
        </section>
        <section id="dich-vu" className="bound blockpad">
          <h2>Dịch vụ điện lạnh tại nhà</h2>
          <div className="cards">
            {services.map(({ icon: Icon, title, issues }, i) => (
              <article className="box service" key={title}>
                <h3>
                  <span>
                    <Icon />
                  </span>
                  {title}
                </h3>
                <ul>
                  {issues.map((issue) => (
                    <li key={issue}>
                      <Check />
                      {issue}
                    </li>
                  ))}
                </ul>
                <button onClick={() => service(i)}>
                  Xem chi tiết <ArrowRight size={17} />
                </button>
              </article>
            ))}
          </div>
        </section>
        <section id="gioi-thieu" className="bg-sky-50">
          <div className="bound blockpad">
            <h2>Vì sao chọn {brand}?</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {advantages.map(([Icon, title, desc]) => (
                <div className="flex gap-3" key={title}>
                  <Icon className="shrink-0 text-blue-700" size={38} />
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <ol className="steps">
              {steps.map(([Icon, title], i) => (
                <li key={title}>
                  <Icon />
                  <b>
                    {i + 1}. {title}
                  </b>
                  {i !== 3 && <ArrowRight size={17} />}
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="bound blockpad">
          <h2>Thương hiệu hỗ trợ sửa chữa</h2>
          <div className="marks">
            {brands.map((b) => (
              <b key={b}>{b}</b>
            ))}
          </div>
        </section>
        <section id="hang" className="bg-slate-50">
          <div className="bound blockpad">
            <div className="flex justify-between items-baseline flex-wrap gap-2 mb-6">
              <h2>Điện máy thanh lý</h2>
              {
                <a className="text-blue-700 font-semibold" href={zalo}>
                  Tư vấn qua Zalo <ArrowRight size={16} />
                </a>
              }
            </div>
            {(filter.query || filter.category) && (
              <div className="mb-4 flex flex-wrap items-center gap-3">
                Kết quả cho{" "}
                {[filter.category, filter.query].filter(Boolean).join(" · ")}
                <button
                  className="text-blue-700"
                  onClick={() => {
                    setFilter({ query: "", category: "" });
                    lookup.current?.reset();
                    lookup.current?.querySelector("input")?.focus();
                  }}
                >
                  Xóa bộ lọc <X size={16} />
                </button>
              </div>
            )}
            {failed ? (
              <button onClick={load}>Không tải được sản phẩm. Thử lại</button>
            ) : !items ? (
              <p role="status">Đang tải sản phẩm…</p>
            ) : !visible.length ? (
              <p role="status">Không tìm thấy sản phẩm phù hợp.</p>
            ) : (
              <div className="cards goods">
                {visible.map((p) => {
                  const old = reference[p.id];
                  return (
                    <article key={p.id} className="box">
                      <button className="view" onClick={() => detail(p)}>
                        {old > p.price && (
                          <span>−{Math.round(100 * (1 - p.price / old))}%</span>
                        )}
                        <img loading="lazy" src={p.images[0]} alt="" />
                        <h3>{p.name}</h3>
                      </button>
                      <div className="prices">
                        <strong>{money(p.price)}</strong>
                        {old > p.price && <del>{money(old)}</del>}
                      </div>
                      <a
                        className="ask"
                        href={tel}
                        aria-label={"Gọi hỏi mua " + p.name}
                      >
                        <Phone size={17} />
                        Gọi hỏi mua
                      </a>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
        <section id="tin-tuc" className="bound blockpad">
          <h2>Tin tức & kinh nghiệm</h2>
          <div className="cards">
            {posts.map(([title, date, excerpt, body], i) => (
              <article className="box post" key={title}>
                <button
                  onClick={() =>
                    setPanel({
                      title,
                      body: (
                        <>
                          <img src={thumbnails[i]} alt="" />
                          <p>
                            {excerpt} {body}
                          </p>
                        </>
                      ),
                    })
                  }
                >
                  <img loading="lazy" src={thumbnails[i]} alt="" />
                  <div>
                    <small>
                      <CalendarDays size={15} />
                      {date}
                    </small>
                    <h3>{title}</h3>
                    <p>{excerpt}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer id="lien-he">
        <div className="bound">
          <div className="cards">
            <div>
              <h3>{brand}</h3>
              <p>18 đường 30/4, Dương Đông, Phú Quốc, An Giang</p>
              <a href={tel}>{phone}</a>
              <a href={"mailto:" + email}>{email}</a>
            </div>
            <div>
              <h3>Điểm điều phối thợ</h3>
              {[
                "Dương Đông · Trung tâm",
                "An Thới · Nam đảo",
                "Cửa Cạn · Bắc đảo",
                "Hàm Ninh · Đông đảo",
              ].map((x) => (
                <p key={x}>{x}</p>
              ))}
            </div>
            <div>
              <h3>Dịch vụ & chính sách</h3>
              <a href="#dich-vu">Sửa chữa tại nhà</a>
              <a href="#hang">Điện máy thanh lý</a>
              {[
                [
                  "Bảo hành",
                  "Giữ phiếu sửa chữa và gọi hotline kèm mã phiếu để hẹn kiểm tra. Thời hạn bảo hành được ghi theo từng linh kiện.",
                ],
                [
                  "Giao hàng",
                  "Phí giao hàng phụ thuộc khu vực và kích thước thiết bị. Cửa hàng xác nhận trước khi giao.",
                ],
              ].map(([title, text]) => (
                <button
                  key={title}
                  onClick={() => setPanel({ title, body: <p>{text}</p> })}
                >
                  Chính sách {title.toLowerCase()}
                </button>
              ))}
            </div>
            <div>
              <h3>Giờ làm việc</h3>
              <p>{hours}</p>
              <a href={zalo}>Zalo ↗</a>
              <a href="https://www.facebook.com/">Facebook ↗</a>
            </div>
          </div>
          <small>
            Bản minh họa · Thông tin liên hệ, hình ảnh, giá và cam kết dịch vụ
            là dữ liệu mẫu.
          </small>
        </div>
      </footer>
      <aside className="dock" aria-label="Liên hệ nhanh">
        <a className="ringCall" href={tel} aria-label="Gọi ngay">
          <Phone fill="currentColor" />
          <span>Gọi ngay</span>
        </a>
        <a href={zalo}>Zalo</a>
        <button onClick={prices} aria-label="Bảng giá">
          <ClipboardList />
          <span>Bảng giá</span>
        </button>
        <a href="#top" aria-label="Lên đầu trang">
          <ArrowUp />
        </a>
      </aside>
      {panel && (
        <Pop close={() => setPanel(null)}>
          <h2 id="pop-title">{panel.title}</h2>
          {panel.body}
        </Pop>
      )}
      {item && <InquiryDialog item={item} close={() => setItem(undefined)} />}
    </>
  );
}
