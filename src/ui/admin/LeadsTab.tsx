import { useMemo, useState } from "react";
import { Check, Copy, FilterX, MessageCircle, Search, X } from "lucide-react";
import { workflow, type Lead } from "../../domain/catalog.ts";
import { useCopyFeedback } from "../clipboard.ts";
import { zaloUrl } from "../contact.ts";
import { formatLeadTime, parseLeadTime, vnDayKey } from "./leadFormat.ts";

const dateRanges = [
  ["", "Mọi thời gian"],
  ["1", "Hôm nay"],
  ["7", "7 ngày qua"],
  ["30", "30 ngày qua"],
] as const;

export function LeadsTab({
  requests,
  preview,
  busyKey,
  initialFilter,
  onSelect,
  onStatusChange,
  notice,
  error,
}: {
  requests: Lead[];
  preview: boolean;
  busyKey: string;
  initialFilter: string;
  onSelect: (lead: Lead) => void;
  onStatusChange: (lead: Lead, nextStatus: Lead["status"]) => void;
  notice: string;
  error: string;
}) {
  const { copiedKey, copy } = useCopyFeedback();
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("");
  const [filter, setFilter] = useState(initialFilter);
  const [dateRange, setDateRange] = useState("");
  const [sort, setSort] = useState("");

  const leads = useMemo(() => {
    const term = q.trim().toLowerCase();
    const now = Date.now();
    const todayKey = vnDayKey(now);
    const list = requests.filter((r) => {
      if (filter && r.status !== filter) return false;
      if (kind && kind !== (r.product ? "Tư vấn mua" : "Thu mua")) return false;
      if (dateRange) {
        const ts = parseLeadTime(r.created);
        if (Number.isNaN(ts)) return false;
        if (dateRange === "1") {
          if (vnDayKey(ts) !== todayKey) return false;
        } else if (now - ts > Number(dateRange) * 86_400_000) {
          return false;
        }
      }
      if (term) {
        const hay = [r.phone, r.details, r.title, r.category, r.note]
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

  const hasFilters = Boolean(q || kind || filter || dateRange || sort);
  const clearFilters = () => {
    setQ("");
    setKind("");
    setFilter("");
    setDateRange("");
    setSort("");
  };
  const headings = ["Yêu cầu", "Liên hệ", "Ngày gửi", "Tiến độ", ""].slice(
    0,
    preview ? -1 : undefined,
  );

  return (
    <>
      <div className="bar panel-head">
        <div className="panel-title">
          <h2>Yêu cầu</h2>
          <span className="admin-count-pill" role="status" aria-atomic="true">
            {hasFilters
              ? `${leads.length} / ${requests.length} kết quả`
              : `${requests.length} mục`}
          </span>
        </div>
      </div>

      <div className="tools" role="search" aria-label="Lọc Yêu cầu">
        <label className="tool-search">
          <Search aria-hidden="true" />
          <input
            id="admin-search-leads"
            name="q"
            type="search"
            aria-label="Tìm kiếm"
            placeholder="Tìm số điện thoại, nội dung, ghi chú…"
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

      {leads.length > 0 ? (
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
              {leads.map((r) => (
                <tr key={r.id}>
                  <td>
                    {preview ? (
                      <strong>
                        #{r.id} · {r.product ? "Tư vấn mua" : "Thu mua"}
                      </strong>
                    ) : (
                      <button
                        type="button"
                        className="lead-link"
                        onClick={() => onSelect(r)}
                      >
                        #{r.id} · {r.product ? "Tư vấn mua" : "Thu mua"}
                      </button>
                    )}
                    <small className="lead-snippet">
                      {r.title
                        ? r.category
                          ? `${r.title} · ${r.category}`
                          : r.title
                        : r.details}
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
                          onClick={() => void copy(r.phone)}
                        >
                          {copiedKey === r.phone ? (
                            <Check aria-hidden="true" />
                          ) : (
                            <Copy aria-hidden="true" />
                          )}
                        </button>
                        <a
                          className="mini-icon zalo"
                          href={zaloUrl(r.phone)}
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
                  <td className="num">{formatLeadTime(r.created)}</td>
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
                          onStatusChange(r, e.target.value as Lead["status"])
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
                        onClick={() => onSelect(r)}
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
      ) : (
        <div className="admin-empty" role="status">
          <strong>
            {hasFilters ? "Không tìm thấy kết quả phù hợp" : "Chưa có yêu cầu"}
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
            <p>Yêu cầu tư vấn mua và thu mua sẽ xuất hiện tại đây.</p>
          )}
        </div>
      )}
    </>
  );
}
