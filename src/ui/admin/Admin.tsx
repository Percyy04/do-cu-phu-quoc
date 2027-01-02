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
  Eye,
  EyeOff,
} from "lucide-react";
import {
  productCategories,
  stock,
  workflow,
  search,
  type Dashboard,
} from "../../domain/catalog.ts";
import { brandLogo } from "../brand.ts";
import { money } from "../money.ts";
import { call } from "./client.ts";
import { Editor, type Edit } from "./Editor.tsx";
import "./admin.css";

const tabs = [
  ["Sản phẩm", Package],
  ["Danh mục", Tags],
  ["Yêu cầu", Inbox],
] as const;
export function Admin({
  brand,
  preview,
}: {
  brand: string;
  preview?: Dashboard;
}) {
  const [liveData, setData] = useState<Dashboard>();
  const data = preview ?? liveData;
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [checking, setChecking] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [deleting, setDeleting] = useState(false);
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
    setNotice("");
  }
  function reset() {
    setData(undefined);
    setShowPassword(false);
    setEdit(undefined);
    go(0);
  }
  async function reload() {
    setError("");
    setRefreshing(true);
    try {
      setData(await call<Dashboard>());
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setRefreshing(false);
    }
  }
  useEffect(() => {
    if (preview) return;
    window.addEventListener("expired", reset);
    call<Dashboard>()
      .then(setData)
      .catch(() => {})
      .finally(() => setChecking(false));
    return () => window.removeEventListener("expired", reset);
  }, [preview]);
  const loggedIn = Boolean(data);
  useEffect(() => {
    if (preview || !loggedIn) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        call<Dashboard>()
          .then(setData)
          .catch(() => {});
      }
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [preview, loggedIn]);
  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (signingIn || checking) return;
    setSigningIn(true);
    setError("");
    try {
      await call(
        "/login",
        "POST",
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      await reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSigningIn(false);
    }
  }
  if (!data)
    return (
      <div className="admin login">
        <form onSubmit={login}>
          <img
            className="admin-logo"
            src={brandLogo}
            width={64}
            height={64}
            alt=""
          />
          <h1>Quản trị cửa hàng</h1>
          <p className="admin-login-brand">{brand}</p>
          {checking ? (
            <p role="status">Đang kiểm tra phiên đăng nhập…</p>
          ) : (
            <>
              <label htmlFor="admin-password">Mật khẩu quản trị</label>
              <div className="admin-password">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  name="password"
                  required
                />
                <button
                  type="button"
                  aria-label="Hiện mật khẩu"
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
              {error && <p role="alert">{error}</p>}
              <button className="primary" disabled={signingIn}>
                {signingIn ? "Đang đăng nhập…" : "Đăng nhập"}
              </button>
            </>
          )}
          <a className="admin-login-back" href="/">
            Về cửa hàng
          </a>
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
    if (deleting || !confirm("Xóa “" + name + "”?")) return;
    setDeleting(true);
    setNotice("");
    try {
      if (id) await call("/products/" + id, "DELETE");
      else await call("/categories", "POST", { previous: name, next: "" });
      setNotice(id ? "Đã xóa sản phẩm." : "Đã xóa danh mục.");
      await reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setDeleting(false);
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
          <img
            className="admin-logo"
            src={brandLogo}
            width={38}
            height={38}
            alt=""
          />
          {brand}
        </h3>
        <small>QUẢN TRỊ CỬA HÀNG</small>
        <div
          className="admin-navigation"
          role="group"
          aria-label="Mục quản trị"
        >
          {tabs.map(([name, Icon], i) => (
            <button key={name} aria-current={tab === i} onClick={() => go(i)}>
              <Icon />
              {name}
            </button>
          ))}
        </div>
        <div className="admin-account">
          <a
            href={preview ? "../" : "/"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Store />
            Xem cửa hàng
            <ArrowUpRight />
          </a>
          {!preview && (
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
          )}
        </div>
      </aside>
      <main>
        <div className="bar">
          <h1>Tổng quan cửa hàng</h1>
          {!preview && (
            <button onClick={reload} disabled={refreshing}>
              <RefreshCw />
              {refreshing ? "Đang tải…" : "Làm mới"}
            </button>
          )}
        </div>
        {preview && (
          <p className="admin-feedback">
            Bản xem thử với dữ liệu mẫu. Bạn có thể tìm kiếm và lọc danh sách.
            Đăng nhập và chỉnh sửa dữ liệu cần bản chạy trên máy chủ.
          </p>
        )}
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
        <section
          className="panel"
          aria-label={tabs[tab][0]}
          aria-busy={refreshing}
        >
          <div className="bar">
            <h2>
              {tabs[tab][0]} <small>{count.length}</small>
            </h2>
            {!preview && tab !== 2 && (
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
          {notice && (
            <p className="admin-feedback" role="status">
              {notice}
            </p>
          )}
          {error && <p role="alert">{error}</p>}
          {count.length > 0 && (
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {headings[tab]
                      .slice(0, preview ? -1 : undefined)
                      .map((s) => (
                        <th key={s}>{s}</th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  {tab === 0
                    ? rows.map((p) => (
                        <tr key={p.id}>
                          <td>
                            {preview ? (
                              <div>
                                <img src={p.images[0]} alt="" />
                                {p.name}
                              </div>
                            ) : (
                              <button
                                onClick={() =>
                                  setEdit({ kind: "product", item: p })
                                }
                              >
                                <img src={p.images[0]} alt="" />
                                {p.name}
                              </button>
                            )}
                          </td>
                          <td>{productCategories(p).join(", ")}</td>
                          <td>{money(p.price)}</td>
                          <td>
                            <span data-state={stock.indexOf(p.status)}>
                              {p.status}
                            </span>
                          </td>
                          {!preview && (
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
                                  disabled={deleting}
                                  onClick={() => remove(p.name, p.id)}
                                >
                                  <Trash2 />
                                </button>
                              </div>
                            </td>
                          )}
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
                            {!preview && (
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
                                    disabled={deleting}
                                    onClick={() => remove(c)}
                                  >
                                    <Trash2 />
                                  </button>
                                </div>
                              </td>
                            )}
                          </tr>
                        ))
                      : leads.map((r) => (
                          <tr key={r.id}>
                            <td>
                              {preview ? (
                                <strong>
                                  #{r.id} ·{" "}
                                  {r.product ? "Tư vấn mua" : "Thu mua"}
                                </strong>
                              ) : (
                                <button
                                  onClick={() =>
                                    setEdit({ kind: "lead", lead: r })
                                  }
                                >
                                  #{r.id} ·{" "}
                                  {r.product ? "Tư vấn mua" : "Thu mua"}
                                </button>
                              )}
                              <small>{r.title || r.details}</small>
                            </td>
                            <td>
                              {preview ? (
                                "—"
                              ) : (
                                <a href={"tel:" + r.phone}>{r.phone}</a>
                              )}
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
                            {!preview && (
                              <td>
                                <button
                                  onClick={() =>
                                    setEdit({ kind: "lead", lead: r })
                                  }
                                >
                                  Chi tiết
                                </button>
                              </td>
                            )}
                          </tr>
                        ))}
                </tbody>
              </table>
            </div>
          )}
          {!count.length && (
            <div className="admin-empty" role="status">
              <strong>
                {q || filter || kind
                  ? "Không tìm thấy kết quả"
                  : ["Chưa có sản phẩm", "Chưa có danh mục", "Chưa có yêu cầu"][
                      tab
                    ]}
              </strong>
              {q || filter || kind ? (
                <button onClick={() => go(tab)}>Xóa bộ lọc</button>
              ) : (
                <p>
                  {
                    [
                      "Dùng nút Thêm để bắt đầu nhập hàng.",
                      "Thêm danh mục để phân nhóm sản phẩm.",
                      "Yêu cầu mua và thu mua sẽ xuất hiện tại đây.",
                    ][tab]
                  }
                </p>
              )}
            </div>
          )}
        </section>
      </main>
      {edit && (
        <Editor
          edit={edit}
          categories={categories}
          close={() => setEdit(undefined)}
          saved={() => {
            setEdit(undefined);
            setNotice(
              edit.kind === "lead"
                ? "Đã cập nhật yêu cầu."
                : edit.kind === "category"
                  ? "Đã lưu danh mục."
                  : "Đã lưu sản phẩm.",
            );
            void reload();
          }}
        />
      )}
    </div>
  );
}
