import { useState, useEffect, useMemo, type FormEvent } from "react";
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
  X,
  MessageCircle,
  Copy,
  Check,
  FilterX,
} from "lucide-react";
import {
  productCategories,
  stock,
  workflow,
  search,
  type Dashboard,
  type Product,
  type Lead,
} from "../../domain/catalog.ts";
import { brandLogo } from "../brand.ts";
import { money } from "../money.ts";
import { copyTextReliable } from "../useCart.ts";
import { call } from "./client.ts";
import { Editor, type Edit } from "./Editor.tsx";
import "./admin.css";

const tabs = [
  ["Sản phẩm", Package],
  ["Danh mục", Tags],
  ["Yêu cầu", Inbox],
] as const;

const productSorts = [
  ["newest", "Mới nhất"],
  ["price-asc", "Giá thấp → cao"],
  ["price-desc", "Giá cao → thấp"],
  ["name-asc", "Tên A–Z"],
] as const;

const categorySorts = [
  ["name-asc", "Tên A–Z"],
  ["count-desc", "Nhiều sản phẩm nhất"],
  ["count-asc", "Ít sản phẩm nhất"],
] as const;

const dateRanges = [
  ["", "Mọi thời gian"],
  ["1", "Hôm nay"],
  ["7", "7 ngày qua"],
  ["30", "30 ngày qua"],
] as const;

function parseLeadTime(created: string): number {
  return Date.parse(created.replace(" ", "T") + "Z");
}

function vnDayKey(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("sv-SE", {
    timeZone: "Asia/Ho_Chi_Minh",
  });
}

function formatUpdatedAt(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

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
  const [busyKey, setBusyKey] = useState("");
  const [copiedPhone, setCopiedPhone] = useState("");
  const [updatedAt, setUpdatedAt] = useState<number>();
  const [edit, setEdit] = useState<Edit>();

  const [tab, setTab] = useState(0);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [catUsage, setCatUsage] = useState("");
  const [kind, setKind] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [sort, setSort] = useState("");

  function clearFilters() {
    setQ("");
    setFilter("");
    setCatFilter("");
    setCatUsage("");
    setKind("");
    setDateRange("");
    setSort("");
  }

  function go(i: number, nextFilter = "") {
    setTab(i);
    clearFilters();
    setFilter(nextFilter);
    setError("");
    setNotice("");
  }

  function reset() {
    setData(undefined);
    setUpdatedAt(undefined);
    setShowPassword(false);
    setEdit(undefined);
    go(0);
  }

  async function reload() {
    setError("");
    setRefreshing(true);
    try {
      setData(await call<Dashboard>());
      setUpdatedAt(Date.now());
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
      .then((next) => {
        setData(next);
        setUpdatedAt(Date.now());
      })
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
          .then((next) => {
            setData(next);
            setUpdatedAt(Date.now());
          })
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

  const products = data?.products ?? [];
  const categories = data?.categories ?? [];
  const requests = data?.requests ?? [];

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of categories) counts.set(c, 0);
    for (const p of products) {
      for (const c of productCategories(p)) {
        counts.set(c, (counts.get(c) ?? 0) + 1);
      }
    }
    return counts;
  }, [categories, products]);

  const newLeadsCount = useMemo(
    () => requests.filter((i) => i.status === workflow[0]).length,
    [requests],
  );

  const rows = useMemo(() => {
    const list = search(products, q, catFilter).filter(
      (p) => !filter || p.status === filter,
    );
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name-asc")
      list.sort((a, b) => a.name.localeCompare(b.name, "vi"));
    return list;
  }, [products, q, catFilter, filter, sort]);

  const cats = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = categories.filter((c) => {
      const used = categoryCounts.get(c) ?? 0;
      if (term && !c.toLowerCase().includes(term)) return false;
      if (catUsage === "used" && used === 0) return false;
      if (catUsage === "empty" && used > 0) return false;
      return true;
    });
    if (sort === "count-desc") {
      list.sort(
        (a, b) =>
          (categoryCounts.get(b) ?? 0) - (categoryCounts.get(a) ?? 0) ||
          a.localeCompare(b, "vi"),
      );
    } else if (sort === "count-asc") {
      list.sort(
        (a, b) =>
          (categoryCounts.get(a) ?? 0) - (categoryCounts.get(b) ?? 0) ||
          a.localeCompare(b, "vi"),
      );
    }
    return list;
  }, [categories, categoryCounts, q, catUsage, sort]);

  const leads = useMemo(() => {
    const term = q.trim().toLowerCase();
    const now = Date.now();
    const todayKey = vnDayKey(now);
    const list = requests.filter((r) => {
      if (filter && r.status !== filter) return false;
      if (kind && kind !== (r.product ? "Tư vấn mua" : "Thu mua")) return false;
      if (dateRange) {
        const ts = parseLeadTime(r.created);
        if (dateRange === "1") {
          if (vnDayKey(ts) !== todayKey) return false;
        } else {
          const days = Number(dateRange);
          if (now - ts > days * 86_400_000) return false;
        }
      }
      if (term) {
        const hay = [r.phone, r.details, r.title, r.note]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
    if (sort === "oldest") {
      list.sort((a, b) => a.id - b.id);
    }
    return list;
  }, [requests, q, filter, kind, dateRange, sort]);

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
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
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

  async function remove(name: string, id?: string) {
    if (busyKey || !confirm("Xóa “" + name + "”?")) return;
    setBusyKey(id ? `del-p-${id}` : `del-c-${name}`);
    setNotice("");
    setError("");
    try {
      if (id) await call("/products/" + encodeURIComponent(id), "DELETE");
      else await call("/categories", "POST", { previous: name, next: "" });
      setNotice(id ? "Đã xóa sản phẩm." : "Đã xóa danh mục.");
      await reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyKey("");
    }
  }

  async function updateProductStatus(
    product: Product,
    nextStatus: Product["status"],
  ) {
    if (busyKey || preview || nextStatus === product.status) return;
    setBusyKey(`st-p-${product.id}`);
    setNotice("");
    setError("");
    try {
      await call("/products/" + encodeURIComponent(product.id), "PUT", {
        ...product,
        status: nextStatus,
      });
      setNotice(`Đã chuyển “${product.name}” sang ${nextStatus}.`);
      await reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyKey("");
    }
  }

  async function updateLeadStatus(lead: Lead, nextStatus: Lead["status"]) {
    if (busyKey || preview || nextStatus === lead.status) return;
    setBusyKey(`st-l-${lead.id}`);
    setNotice("");
    setError("");
    try {
      await call("/requests/" + lead.id, "PUT", {
        status: nextStatus,
        note: lead.note,
      });
      setNotice(`Đã chuyển yêu cầu #${lead.id} sang ${nextStatus}.`);
      await reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyKey("");
    }
  }

  async function copyPhone(phone: string) {
    const ok = await copyTextReliable(phone);
    if (ok) {
      setCopiedPhone(phone);
      window.setTimeout(() => setCopiedPhone(""), 2000);
    }
  }

  const metrics = [
    {
      name: "Tổng sản phẩm",
      value: products.length,
      Icon: Package,
      targetTab: 0,
      targetFilter: "",
      active: tab === 0 && !filter && !catFilter && !q,
    },
    {
      name: "Còn hàng",
      value: products.filter((i) => i.status === stock[0]).length,
      Icon: CheckCircle,
      targetTab: 0,
      targetFilter: stock[0],
      active: tab === 0 && filter === stock[0],
    },
    {
      name: "Giữ chỗ",
      value: products.filter((i) => i.status === stock[1]).length,
      Icon: Clock,
      targetTab: 0,
      targetFilter: stock[1],
      active: tab === 0 && filter === stock[1],
    },
    {
      name: "Yêu cầu mới",
      value: newLeadsCount,
      Icon: Inbox,
      targetTab: 2,
      targetFilter: workflow[0],
      active: tab === 2 && filter === workflow[0],
    },
  ] as const;

  const totals = [products.length, categories.length, requests.length];
  const visibleRows = [rows, cats, leads][tab];
  const hasFilters = Boolean(
    q || filter || catFilter || catUsage || kind || dateRange || sort,
  );
  const headings = [
    ["Sản phẩm", "Danh mục", "Giá bán", "Trạng thái", ""],
    ["Danh mục", "Số sản phẩm", ""],
    ["Yêu cầu", "Liên hệ", "Ngày gửi", "Tiến độ", ""],
  ];

  return (
    <div className="admin">
      <aside>
        <div className="admin-brand">
          <img
            className="admin-logo"
            src={brandLogo}
            width={38}
            height={38}
            alt=""
          />
          <span>{brand}</span>
        </div>
        <nav className="admin-navigation" aria-label="Mục quản trị">
          {tabs.map(([name, Icon], i) => (
            <button
              key={name}
              type="button"
              aria-current={tab === i ? "page" : undefined}
              onClick={() => go(i)}
            >
              <Icon aria-hidden="true" />
              <span>{name}</span>
              {i === 2 && newLeadsCount > 0 && (
                <span
                  className="admin-nav-badge"
                  aria-label={`${newLeadsCount} yêu cầu mới`}
                >
                  {newLeadsCount}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="admin-account">
          <a
            href={preview ? "../" : "/"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Store aria-hidden="true" />
            <span>Xem cửa hàng</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          {!preview && (
            <button
              type="button"
              onClick={async () => {
                try {
                  await call("/logout", "POST");
                  reset();
                } catch {
                  setError("Không thể đăng xuất.");
                }
              }}
            >
              <LogOut aria-hidden="true" />
              <span>Đăng xuất</span>
            </button>
          )}
        </div>
      </aside>

      <main>
        <div className="bar">
          <h1>Tổng quan cửa hàng</h1>
          {!preview && (
            <div className="admin-refresh-group">
              {updatedAt && (
                <span className="admin-updated" aria-live="off">
                  Cập nhật {formatUpdatedAt(updatedAt)}
                </span>
              )}
              <button
                type="button"
                className="admin-btn-secondary"
                onClick={reload}
                disabled={refreshing}
              >
                <RefreshCw
                  className={refreshing ? "admin-spin" : undefined}
                  aria-hidden="true"
                />
                <span>{refreshing ? "Đang tải…" : "Làm mới"}</span>
              </button>
            </div>
          )}
        </div>

        {preview && (
          <p className="admin-feedback" role="status">
            Bản xem thử với dữ liệu mẫu. Bạn có thể tìm kiếm, lọc và sắp xếp.
            Đăng nhập và chỉnh sửa dữ liệu cần bản chạy trên máy chủ.
          </p>
        )}

        <div className="metrics" role="group" aria-label="Chỉ số nhanh">
          {metrics.map(({ name, value, Icon, targetTab, targetFilter, active }) => (
            <button
              key={name}
              type="button"
              aria-pressed={active}
              onClick={() => go(targetTab, targetFilter)}
            >
              <Icon aria-hidden="true" />
              <div>
                <span>{name}</span>
                <b>{value.toLocaleString("vi-VN")}</b>
              </div>
            </button>
          ))}
        </div>

        <section
          className="panel"
          aria-label={tabs[tab][0]}
          aria-busy={refreshing || Boolean(busyKey)}
        >
          <div className="bar panel-head">
            <div className="panel-title">
              <h2>{tabs[tab][0]}</h2>
              <span className="admin-count-pill" role="status" aria-atomic="true">
                {hasFilters
                  ? `${visibleRows.length} / ${totals[tab]} kết quả`
                  : `${totals[tab]} mục`}
              </span>
            </div>
            {!preview && tab !== 2 && (
              <button
                type="button"
                className="primary"
                onClick={() =>
                  setEdit(
                    tab || !categories.length
                      ? { kind: "category" }
                      : { kind: "product" },
                  )
                }
              >
                <Plus aria-hidden="true" />
                <span>
                  Thêm {tab || !categories.length ? "danh mục" : "sản phẩm"}
                </span>
              </button>
            )}
          </div>

          <div className="tools" role="search" aria-label={`Lọc ${tabs[tab][0]}`}>
            <label className="tool-search">
              <Search aria-hidden="true" />
              <input
                id="admin-search"
                name="q"
                type="search"
                aria-label="Tìm kiếm"
                placeholder={
                  tab === 2
                    ? "Tìm số điện thoại, nội dung, ghi chú…"
                    : tab === 1
                      ? "Tìm tên danh mục…"
                      : "Tìm tên sản phẩm, khu vực…"
                }
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              {q && (
                <button
                  type="button"
                  className="tool-clear-input"
                  aria-label="Xóa từ khóa tìm kiếm"
                  onClick={() => setQ("")}
                >
                  <X aria-hidden="true" />
                </button>
              )}
            </label>

            {tab === 0 && (
              <>
                <select
                  id="admin-filter-category"
                  name="category"
                  aria-label="Lọc danh mục"
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                >
                  <option value="">Tất cả danh mục</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  id="admin-filter-stock"
                  name="stock"
                  aria-label="Lọc trạng thái"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="">Tất cả trạng thái</option>
                  {stock.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <select
                  id="admin-sort-products"
                  name="sortProducts"
                  aria-label="Sắp xếp sản phẩm"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  {productSorts.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </>
            )}

            {tab === 1 && (
              <>
                <select
                  id="admin-filter-cat-usage"
                  name="catUsage"
                  aria-label="Lọc tình trạng danh mục"
                  value={catUsage}
                  onChange={(e) => setCatUsage(e.target.value)}
                >
                  <option value="">Tất cả danh mục</option>
                  <option value="used">Có sản phẩm</option>
                  <option value="empty">Danh mục trống</option>
                </select>
                <select
                  id="admin-sort-cats"
                  name="sortCats"
                  aria-label="Sắp xếp danh mục"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  {categorySorts.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </>
            )}

            {tab === 2 && (
              <>
                <select
                  id="admin-filter-kind"
                  name="kind"
                  aria-label="Loại yêu cầu"
                  value={kind}
                  onChange={(e) => setKind(e.target.value)}
                >
                  <option value="">Tất cả loại</option>
                  <option value="Thu mua">Thu mua</option>
                  <option value="Tư vấn mua">Tư vấn mua</option>
                </select>
                <select
                  id="admin-filter-workflow"
                  name="workflow"
                  aria-label="Lọc tiến độ"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="">Tất cả tiến độ</option>
                  {workflow.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <select
                  id="admin-filter-date"
                  name="dateRange"
                  aria-label="Lọc thời gian"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                >
                  {dateRanges.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <select
                  id="admin-sort-leads"
                  name="sortLeads"
                  aria-label="Sắp xếp yêu cầu"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="">Mới nhất</option>
                  <option value="oldest">Cũ nhất</option>
                </select>
              </>
            )}

            {hasFilters && (
              <button
                type="button"
                className="tool-reset"
                onClick={clearFilters}
              >
                <FilterX aria-hidden="true" />
                <span>Xóa lọc</span>
              </button>
            )}
          </div>

          {notice && (
            <p className="admin-feedback" role="status">
              {notice}
            </p>
          )}
          {error && (
            <p className="admin-error" role="alert">
              {error}
            </p>
          )}

          {visibleRows.length > 0 && (
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {headings[tab]
                      .slice(0, preview ? -1 : undefined)
                      .map((s, idx) => (
                        <th key={s || `act-${idx}`}>{s}</th>
                      ))}
                  </tr>
                </thead>
                <tbody>
                  {tab === 0
                    ? rows.map((p) => (
                        <tr key={p.id}>
                          <td>
                            {preview ? (
                              <div className="cell-product">
                                <img src={p.images[0]} alt="" width={52} height={52} />
                                <div>
                                  <strong>{p.name}</strong>
                                  <small>
                                    {p.location} · Độ mới {p.condition}
                                  </small>
                                </div>
                              </div>
                            ) : (
                              <button
                                type="button"
                                className="cell-product"
                                onClick={() =>
                                  setEdit({ kind: "product", item: p })
                                }
                              >
                                <img src={p.images[0]} alt="" width={52} height={52} />
                                <div>
                                  <strong>{p.name}</strong>
                                  <small>
                                    {p.location} · Độ mới {p.condition}
                                  </small>
                                </div>
                              </button>
                            )}
                          </td>
                          <td>
                            <span className="cell-cats">
                              {productCategories(p).join(", ")}
                            </span>
                          </td>
                          <td className="num">{money(p.price)}</td>
                          <td>
                            {preview ? (
                              <span
                                className="state-pill"
                                data-stock={stock.indexOf(p.status)}
                              >
                                {p.status}
                              </span>
                            ) : (
                              <select
                                className="inline-state"
                                data-stock={stock.indexOf(p.status)}
                                aria-label={`Trạng thái của ${p.name}`}
                                value={p.status}
                                disabled={busyKey === `st-p-${p.id}`}
                                onChange={(e) =>
                                  void updateProductStatus(
                                    p,
                                    e.target.value as Product["status"],
                                  )
                                }
                              >
                                {stock.map((s) => (
                                  <option key={s} value={s}>
                                    {s}
                                  </option>
                                ))}
                              </select>
                            )}
                          </td>
                          {!preview && (
                            <td className="actions-cell">
                              <div className="row-actions">
                                <button
                                  type="button"
                                  title="Sửa sản phẩm"
                                  aria-label={`Sửa ${p.name}`}
                                  onClick={() =>
                                    setEdit({ kind: "product", item: p })
                                  }
                                >
                                  <Pencil aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  className="danger"
                                  title="Xóa sản phẩm"
                                  aria-label={`Xóa ${p.name}`}
                                  disabled={Boolean(busyKey)}
                                  onClick={() => void remove(p.name, p.id)}
                                >
                                  <Trash2 aria-hidden="true" />
                                </button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))
                    : tab === 1
                      ? cats.map((c) => {
                          const used = categoryCounts.get(c) ?? 0;
                          return (
                            <tr key={c}>
                              <td>
                                <strong>{c}</strong>
                              </td>
                              <td className="num">
                                <button
                                  type="button"
                                  className="count-link"
                                  disabled={used === 0}
                                  aria-label={`Xem ${used} sản phẩm trong ${c}`}
                                  onClick={() => {
                                    go(0);
                                    setCatFilter(c);
                                  }}
                                >
                                  {used} sản phẩm
                                </button>
                                {used === 0 && (
                                  <span className="state-pill" data-stock="3">
                                    Trống
                                  </span>
                                )}
                              </td>
                              {!preview && (
                                <td className="actions-cell">
                                  <div className="row-actions">
                                    <button
                                      type="button"
                                      title="Đổi tên danh mục"
                                      aria-label={`Đổi tên ${c}`}
                                      onClick={() =>
                                        setEdit({ kind: "category", name: c })
                                      }
                                    >
                                      <Pencil aria-hidden="true" />
                                    </button>
                                    <button
                                      type="button"
                                      className="danger"
                                      title={
                                        used > 0
                                          ? "Chuyển sản phẩm sang danh mục khác trước khi xóa"
                                          : "Xóa danh mục"
                                      }
                                      aria-label={`Xóa ${c}`}
                                      disabled={used > 0 || Boolean(busyKey)}
                                      onClick={() => void remove(c)}
                                    >
                                      <Trash2 aria-hidden="true" />
                                    </button>
                                  </div>
                                </td>
                              )}
                            </tr>
                          );
                        })
                      : leads.map((r) => {
                          const digits = normalizePhone(r.phone);
                          return (
                            <tr key={r.id}>
                              <td>
                                {preview ? (
                                  <strong>
                                    #{r.id} ·{" "}
                                    {r.product ? "Tư vấn mua" : "Thu mua"}
                                  </strong>
                                ) : (
                                  <button
                                    type="button"
                                    className="lead-link"
                                    onClick={() =>
                                      setEdit({ kind: "lead", lead: r })
                                    }
                                  >
                                    #{r.id} ·{" "}
                                    {r.product ? "Tư vấn mua" : "Thu mua"}
                                  </button>
                                )}
                                <small className="lead-snippet">
                                  {r.title || r.details}
                                </small>
                              </td>
                              <td>
                                {preview ? (
                                  "—"
                                ) : (
                                  <div className="phone-cell">
                                    <a className="num" href={"tel:" + r.phone}>
                                      {r.phone}
                                    </a>
                                    <button
                                      type="button"
                                      className="mini-icon"
                                      title="Sao chép số điện thoại"
                                      aria-label={`Sao chép số ${r.phone}`}
                                      onClick={() => void copyPhone(r.phone)}
                                    >
                                      {copiedPhone === r.phone ? (
                                        <Check aria-hidden="true" />
                                      ) : (
                                        <Copy aria-hidden="true" />
                                      )}
                                    </button>
                                    <a
                                      className="mini-icon zalo"
                                      href={`https://zalo.me/${digits}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      title="Mở Zalo"
                                      aria-label={`Nhắn Zalo ${r.phone}`}
                                    >
                                      <MessageCircle aria-hidden="true" />
                                    </a>
                                  </div>
                                )}
                              </td>
                              <td className="num">
                                {new Date(
                                  parseLeadTime(r.created),
                                ).toLocaleString("vi-VN", {
                                  timeZone: "Asia/Ho_Chi_Minh",
                                })}
                              </td>
                              <td>
                                {preview ? (
                                  <span
                                    className="state-pill"
                                    data-workflow={workflow.indexOf(r.status)}
                                  >
                                    {r.status}
                                  </span>
                                ) : (
                                  <select
                                    className="inline-state"
                                    data-workflow={workflow.indexOf(r.status)}
                                    aria-label={`Tiến độ yêu cầu #${r.id}`}
                                    value={r.status}
                                    disabled={busyKey === `st-l-${r.id}`}
                                    onChange={(e) =>
                                      void updateLeadStatus(
                                        r,
                                        e.target.value as Lead["status"],
                                      )
                                    }
                                  >
                                    {workflow.map((s) => (
                                      <option key={s} value={s}>
                                        {s}
                                      </option>
                                    ))}
                                  </select>
                                )}
                              </td>
                              {!preview && (
                                <td className="actions-cell">
                                  <button
                                    type="button"
                                    className="admin-btn-secondary detail-btn"
                                    onClick={() =>
                                      setEdit({ kind: "lead", lead: r })
                                    }
                                  >
                                    Chi tiết
                                  </button>
                                </td>
                              )}
                            </tr>
                          );
                        })}
                </tbody>
              </table>
            </div>
          )}

          {!visibleRows.length && (
            <div className="admin-empty" role="status">
              <strong>
                {hasFilters
                  ? "Không tìm thấy kết quả phù hợp"
                  : ["Chưa có sản phẩm", "Chưa có danh mục", "Chưa có yêu cầu"][
                      tab
                    ]}
              </strong>
              {hasFilters ? (
                <button
                  type="button"
                  className="admin-btn-secondary"
                  onClick={clearFilters}
                >
                  <FilterX aria-hidden="true" />
                  <span>Xóa bộ lọc</span>
                </button>
              ) : (
                <p>
                  {
                    [
                      "Dùng nút Thêm sản phẩm để bắt đầu nhập hàng.",
                      "Thêm danh mục để phân nhóm sản phẩm.",
                      "Yêu cầu tư vấn mua và thu mua sẽ xuất hiện tại đây.",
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
