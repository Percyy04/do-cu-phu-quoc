import { useMemo, useState } from "react";
import { FilterX, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import {
  productCategories,
  search,
  stock,
  type Product,
} from "../../domain/catalog.ts";
import { money } from "../money.ts";

const productSorts = [
  ["newest", "Mới nhất"],
  ["price-asc", "Giá thấp → cao"],
  ["price-desc", "Giá cao → thấp"],
  ["name-asc", "Tên A–Z"],
] as const;

export function ProductsTab({
  products,
  categories,
  preview,
  busyKey,
  initialFilter,
  initialCategory,
  onEdit,
  onRemove,
  onStatusChange,
  notice,
  error,
}: {
  products: Product[];
  categories: string[];
  preview: boolean;
  busyKey: string;
  initialFilter: string;
  initialCategory: string;
  onEdit: (item?: Product) => void;
  onRemove: (name: string, id: string) => void;
  onStatusChange: (product: Product, nextStatus: Product["status"]) => void;
  notice: string;
  error: string;
}) {
  const [q, setQ] = useState("");
  const [catFilter, setCatFilter] = useState(initialCategory);
  const [filter, setFilter] = useState(initialFilter);
  const [sort, setSort] = useState("");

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

  const hasFilters = Boolean(q || catFilter || filter || sort);
  const clearFilters = () => {
    setQ("");
    setCatFilter("");
    setFilter("");
    setSort("");
  };
  const headings = ["Sản phẩm", "Danh mục", "Giá bán", "Trạng thái", ""].slice(
    0,
    preview ? -1 : undefined,
  );

  return (
    <>
      <div className="bar panel-head">
        <div className="panel-title">
          <h2>Sản phẩm</h2>
          <span className="admin-count-pill" role="status" aria-atomic="true">
            {hasFilters
              ? `${rows.length} / ${products.length} kết quả`
              : `${products.length} mục`}
          </span>
        </div>
        {!preview && (
          <button type="button" className="primary" onClick={() => onEdit()}>
            <Plus aria-hidden="true" />
            <span>Thêm {categories.length ? "sản phẩm" : "danh mục"}</span>
          </button>
        )}
      </div>

      <div className="tools" role="search" aria-label="Lọc Sản phẩm">
        <label className="tool-search">
          <Search aria-hidden="true" />
          <input
            id="admin-search"
            name="q"
            type="search"
            aria-label="Tìm kiếm"
            placeholder="Tìm tên sản phẩm, khu vực…"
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
        {hasFilters && (
          <button type="button" className="tool-reset" onClick={clearFilters}>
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

      {rows.length > 0 ? (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {headings.map((s, idx) => (
                  <th key={s || `act-${idx}`}>{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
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
                        onClick={() => onEdit(p)}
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
                          onStatusChange(p, e.target.value as Product["status"])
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
                          onClick={() => onEdit(p)}
                        >
                          <Pencil aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="danger"
                          title="Xóa sản phẩm"
                          aria-label={`Xóa ${p.name}`}
                          disabled={Boolean(busyKey)}
                          onClick={() => onRemove(p.name, p.id)}
                        >
                          <Trash2 aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="admin-empty" role="status">
          <strong>
            {hasFilters ? "Không tìm thấy kết quả phù hợp" : "Chưa có sản phẩm"}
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
            <p>Dùng nút Thêm sản phẩm để bắt đầu nhập hàng.</p>
          )}
        </div>
      )}
    </>
  );
}
