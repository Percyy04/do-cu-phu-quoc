import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle,
  Clock,
  Inbox,
  LogOut,
  Package,
  RefreshCw,
  Store,
  Tags,
} from "lucide-react";
import {
  productCategories,
  stock,
  workflow,
  type Dashboard,
  type Lead,
  type Product,
} from "../../domain/catalog.ts";
import { brandLogo } from "../brand.ts";
import { CategoriesTab } from "./CategoriesTab.tsx";
import { call } from "./client.ts";
import { Editor, type Edit } from "./Editor.tsx";
import { formatUpdatedAt } from "./leadFormat.ts";
import { LeadsTab } from "./LeadsTab.tsx";
import { LoginView } from "./LoginView.tsx";
import { ProductsTab } from "./ProductsTab.tsx";
import { useAdminDashboard } from "./useAdminDashboard.ts";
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
  const [tab, setTab] = useState(0);
  const [navState, setNavState] = useState({ key: 0, filter: "", category: "" });
  const [notice, setNotice] = useState("");
  const [busyKey, setBusyKey] = useState("");
  const [edit, setEdit] = useState<Edit>();

  function go(nextTab: number, nextFilter = "", nextCategory = "") {
    setTab(nextTab);
    setNavState((s) => ({
      key: s.key + 1,
      filter: nextFilter,
      category: nextCategory,
    }));
    setNotice("");
    setError("");
  }

  const {
    data,
    checking,
    signingIn,
    refreshing,
    updatedAt,
    error,
    setError,
    reload,
    login,
    logout,
  } = useAdminDashboard(preview, () => {
    setEdit(undefined);
    setTab(0);
    setNavState((s) => ({ key: s.key + 1, filter: "", category: "" }));
    setNotice("");
  });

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

  if (!data) {
    return (
      <LoginView
        brand={brand}
        checking={checking}
        signingIn={signingIn}
        error={error}
        onLogin={login}
      />
    );
  }

  async function runAction(
    key: string,
    fn: () => Promise<string>,
  ) {
    if (busyKey) return;
    setBusyKey(key);
    setNotice("");
    setError("");
    try {
      setNotice(await fn());
      await reload();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusyKey("");
    }
  }

  function remove(name: string, id?: string) {
    if (!confirm("Xóa “" + name + "”?")) return;
    void runAction(id ? `del-p-${id}` : `del-c-${name}`, async () => {
      if (id) await call("/products/" + encodeURIComponent(id), "DELETE");
      else await call("/categories", "POST", { previous: name, next: "" });
      return id ? "Đã xóa sản phẩm." : "Đã xóa danh mục.";
    });
  }

  function updateProductStatus(product: Product, nextStatus: Product["status"]) {
    if (preview || nextStatus === product.status) return;
    void runAction(`st-p-${product.id}`, async () => {
      await call("/products/" + encodeURIComponent(product.id), "PUT", {
        ...product,
        status: nextStatus,
      });
      return `Đã chuyển “${product.name}” sang ${nextStatus}.`;
    });
  }

  function updateLeadStatus(lead: Lead, nextStatus: Lead["status"]) {
    if (preview || nextStatus === lead.status) return;
    void runAction(`st-l-${lead.id}`, async () => {
      await call("/requests/" + lead.id, "PUT", {
        status: nextStatus,
        note: lead.note,
      });
      return `Đã chuyển yêu cầu #${lead.id} sang ${nextStatus}.`;
    });
  }

  const metrics = [
    {
      name: "Tổng sản phẩm",
      value: products.length,
      Icon: Package,
      targetTab: 0,
      targetFilter: "",
      active: tab === 0 && !navState.filter && !navState.category,
    },
    {
      name: "Còn hàng",
      value: products.filter((i) => i.status === stock[0]).length,
      Icon: CheckCircle,
      targetTab: 0,
      targetFilter: stock[0],
      active: tab === 0 && navState.filter === stock[0],
    },
    {
      name: "Giữ chỗ",
      value: products.filter((i) => i.status === stock[1]).length,
      Icon: Clock,
      targetTab: 0,
      targetFilter: stock[1],
      active: tab === 0 && navState.filter === stock[1],
    },
    {
      name: "Yêu cầu mới",
      value: newLeadsCount,
      Icon: Inbox,
      targetTab: 2,
      targetFilter: workflow[0],
      active: tab === 2 && navState.filter === workflow[0],
    },
  ] as const;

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
            <button type="button" onClick={() => void logout()}>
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
                onClick={() => void reload()}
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
          {tab === 0 ? (
            <ProductsTab
              key={navState.key}
              products={products}
              categories={categories}
              preview={Boolean(preview)}
              busyKey={busyKey}
              initialFilter={navState.filter}
              initialCategory={navState.category}
              onEdit={(item) =>
                setEdit(
                  categories.length ? { kind: "product", item } : { kind: "category" },
                )
              }
              onRemove={(name, id) => remove(name, id)}
              onStatusChange={updateProductStatus}
              notice={notice}
              error={error}
            />
          ) : tab === 1 ? (
            <CategoriesTab
              key={navState.key}
              categories={categories}
              categoryCounts={categoryCounts}
              preview={Boolean(preview)}
              busyKey={busyKey}
              onEdit={(name) => setEdit({ kind: "category", name })}
              onRemove={(name) => remove(name)}
              onViewCategory={(cat) => go(0, "", cat)}
              notice={notice}
              error={error}
            />
          ) : (
            <LeadsTab
              key={navState.key}
              requests={requests}
              preview={Boolean(preview)}
              busyKey={busyKey}
              initialFilter={navState.filter}
              onSelect={(lead) => setEdit({ kind: "lead", lead })}
              onStatusChange={updateLeadStatus}
              notice={notice}
              error={error}
            />
          )}
        </section>
      </main>

      {edit && (
        <Editor
          edit={edit}
          categories={categories}
          product={
            edit.kind === "lead" && edit.lead.product
              ? products.find((p) => p.id === edit.lead.product)
              : undefined
          }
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
