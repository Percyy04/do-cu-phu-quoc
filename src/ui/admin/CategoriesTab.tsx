import { useMemo, useState } from "react";
import { FilterX, Pencil, Plus, Search, Trash2, X } from "lucide-react";

const categorySorts = [
  ["name-asc", "Tên A–Z"],
  ["count-desc", "Nhiều sản phẩm nhất"],
  ["count-asc", "Ít sản phẩm nhất"],
] as const;

export function CategoriesTab({
  categories,
  categoryCounts,
  preview,
  busyKey,
  onEdit,
  onRemove,
  onViewCategory,
  notice,
  error,
}: {
  categories: string[];
  categoryCounts: Map<string, number>;
  preview: boolean;
  busyKey: string;
  onEdit: (name?: string) => void;
  onRemove: (name: string) => void;
  onViewCategory: (category: string) => void;
  notice: string;
  error: string;
}) {
  const [q, setQ] = useState("");
  const [catUsage, setCatUsage] = useState("");
  const [sort, setSort] = useState("");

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

  const hasFilters = Boolean(q || catUsage || sort);
  const clearFilters = () => {
    setQ("");
    setCatUsage("");
    setSort("");
  };
  const headings = ["Danh mục", "Số sản phẩm", ""].slice(
    0,
    preview ? -1 : undefined,
  );

  return (
    <>
      <div className="bar panel-head">
        <div className="panel-title">
          <h2>Danh mục</h2>
          <span className="admin-count-pill" role="status" aria-atomic="true">
            {hasFilters
              ? `${cats.length} / ${categories.length} kết quả`
              : `${categories.length} mục`}
          </span>
        </div>
        {!preview && (
          <button type="button" className="primary" onClick={() => onEdit()}>
            <Plus aria-hidden="true" />
            <span>Thêm danh mục</span>
          </button>
        )}
      </div>

      <div className="tools" role="search" aria-label="Lọc Danh mục">
        <label className="tool-search">
          <Search aria-hidden="true" />
          <input
            id="admin-search-cats"
            name="q"
            type="search"
            aria-label="Tìm kiếm"
            placeholder="Tìm tên danh mục…"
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

      {cats.length > 0 ? (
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
              {cats.map((c) => {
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
                        onClick={() => onViewCategory(c)}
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
                            onClick={() => onEdit(c)}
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
                            onClick={() => onRemove(c)}
                          >
                            <Trash2 aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="admin-empty" role="status">
          <strong>
            {hasFilters ? "Không tìm thấy kết quả phù hợp" : "Chưa có danh mục"}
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
            <p>Thêm danh mục để phân nhóm sản phẩm.</p>
          )}
        </div>
      )}
    </>
  );
}
