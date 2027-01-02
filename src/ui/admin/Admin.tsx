import { useState, useEffect, type FormEvent } from "react";
import {
  RefreshCw,
  Package,
  Tags,
  Inbox,
  LogOut,
  ArrowUpRight,
  Plus,
  Pencil,
  Trash2,
  CheckCircle,
  Clock,
  Search,
  Store,
} from "lucide-react";
import {
  productCategories,
  stock,
  workflow,
  search,
  type Dashboard,
} from "../../domain/catalog.ts";
import { money } from "../money.ts";
import { call } from "./client.ts";
import { Editor, type Edit } from "./Editor.tsx";
import "./admin.css";

const tabs = [
  ["Sản phẩm", Package],
  ["Danh mục", Tags],
  ["Yêu cầu", Inbox],
] as const;
export function Admin({ brand }: { brand: string }) {
  const [data, setData] = useState<Dashboard>();
  const [error, setError] = useState("");
  const [edit, setEdit] = useState<Edit>();
  const [tab, setTab] = useState(0);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [kind, setKind] = useState("");
  function go(i: number, filter = "") {
    setTab(i);
    setQ("");
    setFilter(filter);
    setKind("");
    setError("");
  }
  function reset() {
    setData(undefined);
    setEdit(undefined);
    go(0);
  }
  async function reload() {
    setError("");
    try {
      setData(await call<Dashboard>());
    } catch (e) {
      setError((e as Error).message);
    }
  }
  useEffect(() => {
    window.addEventListener("expired", reset);
    call<Dashboard>()
      .then(setData)
      .catch(() => {});
    return () => window.removeEventListener("expired", reset);
  }, []);
  const loggedIn = Boolean(data);
  useEffect(() => {
    if (!loggedIn) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        call<Dashboard>()
          .then(setData)
          .catch(() => {});
      }
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [loggedIn]);
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await call(
        "/login",
        "POST",
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      await reload();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  if (!data)
    return (
      <div className="admin login">
        <form onSubmit={login}>
          <img className="admin-logo" src="/logo.webp" alt="" width={56} height={56} />
          <h2>{brand}</h2>
          <label>
            Mật khẩu quản trị
            <input
              type="password"
              autoComplete="current-password"
              name="password"
              required
            />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="primary">Đăng nhập</button>
        </form>
      </div>
    );
  const { products, categories, requests } = data;
  const metrics = [
    ["Tổng sản phẩm", products.length, Package, ""],
    [
      "Còn hàng",
      products.filter((i) => i.status === stock[0]).length,
      CheckCircle,
      stock[0],
    ],
    [
      "Giữ chỗ",
      products.filter((i) => i.status === stock[1]).length,
      Clock,
      stock[1],
    ],
    [
      "Yêu cầu mới",
      requests.filter((i) => i.status === workflow[0]).length,
      Inbox,
      workflow[0],
    ],
  ] as const;
  async function remove(name: string, id?: string) {
    if (!confirm("Xóa “" + name + "”?")) return;
    try {
      if (id) await call("/products/" + id, "DELETE");
      else await call("/categories", "POST", { previous: name, next: "" });
      await reload();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  const rows = search(products, q, "").filter(
    (p) => !filter || p.status === filter,
  );
  const cats = categories.filter((c) =>
    c.toLowerCase().includes(q.toLowerCase()),
  );
  const leads = requests.filter(
    (r) =>
      (!filter || r.status === filter) &&
      (!kind || kind === (r.product ? "Tư vấn mua" : "Thu mua")) &&
      [r.phone, r.details, r.title, r.note]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  const count = [rows, cats, leads][tab];
  const headings = [
    ["Sản phẩm", "Danh mục", "Giá bán", "Trạng thái", ""],
    ["Danh mục", "Số sản phẩm", ""],
    ["Yêu cầu", "Liên hệ", "Ngày gửi", "Tiến độ", ""],
  ];
  return (
    <div className="admin">
      <aside>
        <h3>
          <img className="admin-logo" src="/logo.webp" alt="" width={38} height={38} />
          {brand}
        </h3>
        <small>QUẢN TRỊ CỬA HÀNG</small>
        {tabs.map(([name, Icon], i) => (
          <button key={name} aria-current={tab === i} onClick={() => go(i)}>
            <Icon />
            {name}
          </button>
        ))}
        <a href="/" target="_blank" rel="noopener noreferrer">
          <Store />
          Xem cửa hàng
          <ArrowUpRight />
        </a>
        <button
          onClick={async () => {
            try {
              await call("/logout", "POST");
              reset();
            } catch {
              setError("Không thể đăng xuất.");
            }
          }}
        >
          <LogOut />
          Đăng xuất
        </button>
      </aside>
      <main>
        <div className="bar">
          <h1>Tổng quan cửa hàng</h1>
          <button onClick={reload}>
            <RefreshCw />
            Làm mới
          </button>
        </div>
        <div className="metrics">
          {metrics.map(([name, value, Icon, status], i) => (
            <button key={name} onClick={() => go(i === 3 ? 2 : 0, status)}>
              <Icon />
              <div>
                {name}
                <b>{value}</b>
              </div>
            </button>
          ))}
        </div>
        <section className="panel">
          <div className="bar">
            <h2>
              {tabs[tab][0]} <small>{count.length}</small>
            </h2>
            {tab !== 2 && (
              <button
                className="primary"
                onClick={() =>
                  setEdit(
                    tab || !categories.length
                      ? { kind: "category" }
                      : { kind: "product" },
                  )
                }
              >
                <Plus />
                Thêm {tab || !categories.length ? "danh mục" : "sản phẩm"}
              </button>
            )}
          </div>
          <div className="tools">
            <label>
              <Search />
              <input
                type="search"
                aria-label="Tìm kiếm"
                placeholder={
                  tab === 2 ? "Tìm số điện thoại, nội dung…" : "Tìm theo tên…"
                }
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            {tab === 2 && (
              <select
                aria-label="Loại yêu cầu"
                value={kind}
                onChange={(e) => setKind(e.target.value)}
              >
                <option value="">Tất cả yêu cầu</option>
                <option>Thu mua</option>
                <option>Tư vấn mua</option>
              </select>
            )}
            {tab !== 1 && (
              <select
                aria-label="Lọc trạng thái"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="">Tất cả trạng thái</option>
                {(tab ? workflow : stock).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            )}
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  {headings[tab].map((s) => (
                    <th key={s}>{s}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tab === 0
                  ? rows.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <button
                            onClick={() =>
                              setEdit({ kind: "product", item: p })
                            }
                          >
                            <img src={p.images[0]} alt="" />
                            {p.name}
                          </button>
                        </td>
                        <td>{productCategories(p).join(", ")}</td>
                        <td>{money(p.price)}</td>
                        <td>
                          <span data-state={stock.indexOf(p.status)}>
                            {p.status}
                          </span>
                        </td>
                        <td>
                          <div>
                            <button
                              title="Sửa sản phẩm"
                              onClick={() =>
                                setEdit({ kind: "product", item: p })
                              }
                            >
                              <Pencil />
                            </button>
                            <button
                              title="Xóa sản phẩm"
                              onClick={() => remove(p.name, p.id)}
                            >
                              <Trash2 />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  : tab === 1
                    ? cats.map((c) => (
                        <tr key={c}>
                          <td>{c}</td>
                          <td>
                            {
                              products.filter((p) =>
                                productCategories(p).includes(c),
                              ).length
                            }
                          </td>
                          <td>
                            <div>
                              <button
                                title="Đổi tên"
                                onClick={() =>
                                  setEdit({ kind: "category", name: c })
                                }
                              >
                                <Pencil />
                              </button>
                              <button
                                title="Xóa danh mục"
                                onClick={() => remove(c)}
                              >
                                <Trash2 />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    : leads.map((r) => (
                        <tr key={r.id}>
                          <td>
                            <button
                              onClick={() => setEdit({ kind: "lead", lead: r })}
                            >
                              #{r.id} · {r.product ? "Tư vấn mua" : "Thu mua"}
                            </button>
                            <small>{r.title || r.details}</small>
                          </td>
                          <td>
                            <a href={"tel:" + r.phone}>{r.phone}</a>
                          </td>
                          <td>
                            {new Date(
                              r.created.replace(" ", "T") + "Z",
                            ).toLocaleString("vi-VN", {
                              timeZone: "Asia/Ho_Chi_Minh",
                            })}
                          </td>
                          <td>
                            <span data-state={workflow.indexOf(r.status)}>
                              {r.status}
                            </span>
                          </td>
                          <td>
                            <button
                              onClick={() => setEdit({ kind: "lead", lead: r })}
                            >
                              Chi tiết
                            </button>
                          </td>
                        </tr>
                      ))}
              </tbody>
            </table>
          </div>
          {!count.length && <p>Chưa có dữ liệu phù hợp.</p>}
        </section>
      </main>
      {edit && (
        <Editor
          edit={edit}
          categories={categories}
          close={() => setEdit(undefined)}
          saved={() => {
            setEdit(undefined);
            go(tab);
            reload();
          }}
        />
      )}
    </div>
  );
}
