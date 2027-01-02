import { useState } from "react";
import { TurnstileWidget } from "./TurnstileWidget.tsx";
import {
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { displayPhone, telephone } from "./contact.ts";
import { money } from "./money.ts";
import { onRouteClick } from "./storeRoutes.ts";
import { copyTextReliable } from "./clipboard.ts";
import {
  buildZaloCheckoutUrl,
  formatZaloOrderMessage,
  type CartLine,
} from "./useCart.ts";

export function CartPage({
  mode,
  lines,
  subtotal,
  preview,
  onUpdateQty,
  onRemove,
  onClear,
  href,
  onNavigate,
}: {
  mode: "cart" | "checkout";
  lines: readonly CartLine[];
  subtotal: number;
  preview: boolean;
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  const [name, setName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  const customer = {
    name,
    phone: customerPhone,
    address: customerAddress,
    note,
  };
  const message = formatZaloOrderMessage(lines, subtotal, customer);
  const zaloUrl = buildZaloCheckoutUrl();

  function go(path: string, event: React.MouseEvent<HTMLAnchorElement>) {
    onRouteClick(onNavigate, path, event);
  }

  async function copyMessage() {
    const ok = await copyTextReliable(message);
    setCopied(ok);
    if (ok) setTimeout(() => setCopied(false), 3000);
    return ok;
  }

  async function handleSendZalo() {
    const ok = await copyMessage();

    const normalized = customerPhone.replace(/[\s.-]/g, "");
    if (!preview && /^0[35789][0-9]{8}$/.test(normalized) && turnstileToken) {
      try {
        const res = await fetch("/api/requests", {
          method: "POST",
          keepalive: true,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: normalized,
            product: null,
            details: message.slice(0, 600),
            "cf-turnstile-response": turnstileToken,
          }),
        });
        if (res.status === 201) {
          setSavedNotice(
            ok
              ? "Đã lưu đơn & sao chép sẵn nội dung giỏ hàng! Khi Zalo mở ra, bạn chỉ cần Dán (Paste) và gửi."
              : "Đã lưu thông tin đơn hàng và mở Zalo để bạn nhắn tin tới cửa hàng.",
          );
          return;
        }
      } catch {
        // Opening Zalo still succeeds.
      } finally {
        setTurnstileToken("");
        setTurnstileReset((n) => n + 1);
      }
    }
    setSavedNotice(
      ok
        ? "Đã sao chép sẵn nội dung giỏ hàng! Khi Zalo mở ra, bạn chỉ cần Dán (Paste) và gửi cho chủ cửa hàng."
        : "Đã mở Zalo. Hãy bấm nút Sao chép ở khung nội dung đơn rồi dán vào khung chat Zalo.",
    );
  }

  if (lines.length === 0) {
    return (
      <section className="bt-empty-cart">
        <ShoppingBag size={44} aria-hidden="true" />
        <h1>{mode === "checkout" ? "Thanh toán qua Zalo" : "Giỏ hàng"}</h1>
        <p>Giỏ hàng của bạn hiện đang trống. Hãy chọn sản phẩm đồ cũ để đặt giữ hoặc hẹn xem.</p>
        <a
          className="bt-btn-green"
          href={href("/san-pham")}
          onClick={(event) => go("/san-pham", event)}
        >
          <ArrowLeft size={16} aria-hidden="true" /> Xem đồ cũ đang bán
        </a>
      </section>
    );
  }

  if (mode === "checkout") {
    return (
      <div className="bt-checkout-layout">
        <section className="bt-checkout-form-box">
          <h2>Thông tin nhận hàng / hẹn xem (tùy chọn)</h2>
          <p className="bt-checkout-hint">
            Điền thêm thông tin bên dưới nếu muốn đính kèm sẵn vào tin nhắn Zalo gửi chủ cửa hàng.
          </p>
          <div className="bt-form-grid">
            <label>
              Họ và tên
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ví dụ: Anh Minh"
              />
            </label>
            <label>
              Số điện thoại
              <input
                type="tel"
                inputMode="tel"
                value={customerPhone}
                onChange={(event) => setCustomerPhone(event.target.value)}
                placeholder="Ví dụ: 0982 631 746"
              />
            </label>
            <label className="bt-form-full">
              Địa chỉ tại Phú Quốc (hoặc ghi “Đến xem tại cửa hàng”)
              <input
                type="text"
                value={customerAddress}
                onChange={(event) => setCustomerAddress(event.target.value)}
                placeholder="Ví dụ: Dương Đông, Phú Quốc"
              />
            </label>
            <label className="bt-form-full">
              Ghi chú thêm
              <textarea
                rows={3}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Ví dụ: Giao buổi chiều, hỏi thêm phí vận chuyển..."
              />
            </label>
          </div>

          <div className="bt-zalo-preview">
            <div className="bt-zalo-preview-head">
              <strong>Nội dung tin nhắn sẽ gửi qua Zalo</strong>
              <button
                type="button"
                className="bt-copy-btn"
                onClick={copyMessage}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Đã sao chép" : "Sao chép"}
              </button>
            </div>
            <pre>{message}</pre>
          </div>
        </section>

        <aside className="bt-order-summary">
          <h2>Đơn hàng của bạn</h2>
          <ul className="bt-order-list">
            {lines.map(({ product, qty, lineTotal }) => (
              <li key={product.id}>
                <span>
                  {product.name} <b>× {qty}</b>
                </span>
                <strong>{money(lineTotal)}</strong>
              </li>
            ))}
          </ul>
          <div className="bt-order-total">
            <span>Tổng tạm tính</span>
            <strong>{money(subtotal)}</strong>
          </div>

          {!preview && (
            <TurnstileWidget
              action="inquiry"
              resetKey={turnstileReset}
              onToken={setTurnstileToken}
            />
          )}

          {savedNotice && (
            <p className="bt-inline-notice" role="status">
              {savedNotice}
            </p>
          )}

          <a
            className="bt-btn-zalo bt-btn-lg"
            href={zaloUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              void handleSendZalo();
            }}
          >
            <MessageCircle size={19} aria-hidden="true" />
            Sao chép đơn &amp; Mở Zalo gửi ngay
          </a>

          <a className="bt-btn-orange bt-btn-lg" href={telephone}>
            <Phone size={18} aria-hidden="true" />
            Gọi trực tiếp {displayPhone}
          </a>

          <a
            className="bt-back-link"
            href={href("/gio-hang")}
            onClick={(event) => go("/gio-hang", event)}
          >
            <ArrowLeft size={16} aria-hidden="true" /> Quay lại chỉnh sửa giỏ hàng
          </a>
        </aside>
      </div>
    );
  }

  return (
    <div className="bt-cart-layout">
      <div className="bt-cart-table-wrap">
        <table className="bt-cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Tạm tính</th>
              <th aria-label="Xóa" />
            </tr>
          </thead>
          <tbody>
            {lines.map(({ product, qty, lineTotal }) => (
              <tr key={product.id}>
                <td>
                  <a
                    className="bt-cart-product"
                    href={href(`/san-pham/${encodeURIComponent(product.id)}`)}
                    onClick={(event) =>
                      go(`/san-pham/${encodeURIComponent(product.id)}`, event)
                    }
                  >
                    <img src={product.images[0]} alt="" />
                    <div>
                      <strong>{product.name}</strong>
                      <small>
                        {product.category} · Độ mới {product.condition} ·{" "}
                        {product.location}
                      </small>
                    </div>
                  </a>
                </td>
                <td className="bt-cart-price">{money(product.price)}</td>
                <td>
                  <div className="bt-qty">
                    <button
                      type="button"
                      aria-label={`Giảm số lượng ${product.name}`}
                      onClick={() => onUpdateQty(product.id, qty - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      aria-label={`Tăng số lượng ${product.name}`}
                      onClick={() => onUpdateQty(product.id, qty + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </td>
                <td className="bt-cart-subtotal">{money(lineTotal)}</td>
                <td>
                  <button
                    type="button"
                    className="bt-mini-remove"
                    aria-label={`Xóa ${product.name} khỏi giỏ`}
                    onClick={() => onRemove(product.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="bt-cart-footer-actions">
          <a
            className="bt-btn-outline"
            href={href("/san-pham")}
            onClick={(event) => go("/san-pham", event)}
          >
            <ArrowLeft size={16} aria-hidden="true" /> Tiếp tục xem sản phẩm
          </a>
          <button type="button" className="bt-btn-outline" onClick={onClear}>
            Xóa toàn bộ giỏ hàng
          </button>
        </div>
      </div>

      <aside className="bt-order-summary">
        <h2>Cộng giỏ hàng</h2>
        <div className="bt-order-total">
          <span>Tạm tính</span>
          <strong>{money(subtotal)}</strong>
        </div>
        <p className="bt-checkout-hint">
          Bấm thanh toán để gửi trực tiếp danh sách sản phẩm trong giỏ qua Zalo cho chủ cửa hàng chốt giữ món &amp; hẹn giao nhận.
        </p>
        <a
          className="bt-btn-green bt-btn-lg"
          href={href("/thanh-toan")}
          onClick={(event) => go("/thanh-toan", event)}
        >
          <MessageCircle size={18} aria-hidden="true" />
          Tiến hành thanh toán (Zalo)
        </a>
        <a
          className="bt-btn-zalo bt-btn-lg"
          href={zaloUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => {
            void handleSendZalo();
          }}
        >
          <MessageCircle size={18} aria-hidden="true" />
          Sao chép giỏ &amp; Mở Zalo ngay
        </a>
        {savedNotice && (
          <p className="bt-inline-notice" role="status">
            {savedNotice}
          </p>
        )}
      </aside>
    </div>
  );
}
