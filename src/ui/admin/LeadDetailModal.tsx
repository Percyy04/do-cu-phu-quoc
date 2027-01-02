import { Check, Copy, ExternalLink, MessageCircle, Phone } from "lucide-react";
import {
  parseLeadDetails,
  productCategories,
  stock,
  workflow,
  type Lead,
  type Product,
} from "../../domain/catalog.ts";
import { useCopyFeedback } from "../clipboard.ts";
import { zaloUrl } from "../contact.ts";
import { money } from "../money.ts";
import { formatLeadTime } from "./leadFormat.ts";

export function LeadDetailModal({
  lead,
  product: linkedProduct,
}: {
  lead: Lead;
  product?: Product;
}) {
  const { copiedKey, copy } = useCopyFeedback();
  const liveCategory = linkedProduct
    ? productCategories(linkedProduct).join(", ")
    : "";
  const { category: displayCategory, body: bodyDetails } = parseLeadDetails(
    lead.details,
    liveCategory || lead.category,
  );
  const copied = copiedKey === lead.phone;

  return (
    <>
      <div className="lead-head">
        <span className="lead-type-badge" data-buy={lead.product ? "1" : "0"}>
          {lead.product
            ? "Khách hỏi mua sản phẩm"
            : "Khách gửi bán / Thanh lý"}
        </span>
        <h2 id="editor-title">Yêu cầu #{lead.id}</h2>
        <small className="lead-time">
          Gửi lúc {formatLeadTime(lead.created, true)}
        </small>
      </div>

      {lead.product ? (
        linkedProduct ? (
          <div className="lead-product-card">
            <img
              src={linkedProduct.images[0]}
              alt={linkedProduct.name}
              width={84}
              height={84}
            />
            <div className="lead-product-body">
              <p className="lead-product-name">{linkedProduct.name}</p>
              <div className="lead-product-price-row">
                <span className="lead-price">{money(linkedProduct.price)}</span>
                <span
                  className="state-pill"
                  data-stock={stock.indexOf(linkedProduct.status)}
                >
                  {linkedProduct.status}
                </span>
              </div>
              <dl className="lead-specs">
                <div>
                  <dt>Loại hàng:</dt>
                  <dd>{displayCategory || "Chưa phân loại"}</dd>
                </div>
                <div>
                  <dt>Độ mới:</dt>
                  <dd>{linkedProduct.condition}</dd>
                </div>
                <div>
                  <dt>Khu vực:</dt>
                  <dd>{linkedProduct.location}</dd>
                </div>
              </dl>
              <a
                className="lead-web-link"
                href={`/san-pham/${encodeURIComponent(linkedProduct.id)}`}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink size={14} aria-hidden="true" />
                Xem trang sản phẩm
              </a>
            </div>
          </div>
        ) : (
          <div className="lead-product-missing">
            <p className="lead-product-name">{lead.title || lead.product}</p>
            <small>Sản phẩm này đã bị xóa khỏi danh sách đang bán.</small>
            <p className="lead-missing-cat">
              Loại hàng: <b>{displayCategory || "Chưa phân loại"}</b>
            </p>
          </div>
        )
      ) : (
        <div className="lead-buyback-box">
          <span>Loại hàng</span>
          <b>{displayCategory || "Chưa chọn loại hàng"}</b>
        </div>
      )}

      {bodyDetails && (
        <div className="lead-details-box">
          <span className="lead-section-label">Nội dung khách gửi</span>
          <p className="lead-details">{bodyDetails}</p>
        </div>
      )}

      <div className="lead-contact-card">
        <div>
          <span className="lead-section-label">Số điện thoại khách hàng</span>
          <a className="lead-phone-big" href={"tel:" + lead.phone}>
            {lead.phone}
          </a>
        </div>
        <div className="lead-actions">
          <a className="lead-act-call" href={"tel:" + lead.phone}>
            <Phone size={15} aria-hidden="true" />
            Gọi ngay
          </a>
          <a
            className="lead-act-zalo"
            href={zaloUrl(lead.phone)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={15} aria-hidden="true" />
            Nhắn Zalo
          </a>
          <button
            type="button"
            className="lead-act-copy"
            onClick={() => void copy(lead.phone)}
          >
            {copied ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Copy size={15} aria-hidden="true" />
            )}
            {copied ? "Đã chép" : "Chép số"}
          </button>
        </div>
      </div>

      <label>
        Trạng thái xử lý
        <select name="status" defaultValue={lead.status}>
          {workflow.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Ghi chú nội bộ
        <textarea
          name="note"
          maxLength={1500}
          rows={4}
          defaultValue={lead.note}
          placeholder="Ví dụ: Đã gọi báo giá, khách hẹn chiều mai 15h qua xem..."
        />
      </label>
    </>
  );
}
