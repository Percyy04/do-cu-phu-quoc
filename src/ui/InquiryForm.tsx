import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { formatLeadDetails } from "../domain/catalog.ts";
import { brand } from "./brand.ts";
import { copyTextReliable } from "./clipboard.ts";
import { zalo } from "./contact.ts";
import { trackStoreAction } from "./storeEvents.ts";
import { TurnstileWidget } from "./TurnstileWidget.tsx";

export function InquiryForm({
  product,
  productName,
  productCategory,
  categories,
  preview,
}: {
  product?: string;
  productName?: string;
  productCategory?: string;
  categories?: readonly string[];
  preview: boolean;
}) {
  const [status, setStatus] = useState<
    "idle" | "pending" | "error" | "captcha" | "rate_limited" | "unavailable" | "sent"
  >("idle");
  const [phoneError, setPhoneError] = useState("");
  const [sentMessage, setSentMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const normalizedPhone = String(data.get("phone") ?? "").replace(
      /[\s.-]/g,
      "",
    );
    if (!/^0[35789][0-9]{8}$/.test(normalizedPhone)) {
      setPhoneError(
        "Nhập số di động 10 chữ số (bắt đầu bằng 03, 05, 07, 08 hoặc 09).",
      );
      return;
    }
    setPhoneError("");
    if (!turnstileToken) {
      setStatus("captcha");
      return;
    }
    setStatus("pending");
    try {
      const category = product ? "" : String(data.get("category") ?? "").trim();
      const rawDetails = String(data.get("details") ?? "").trim();
      const detailsText = formatLeadDetails(category, rawDetails);
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: normalizedPhone,
          product: product ?? null,
          details: detailsText,
          "cf-turnstile-response": turnstileToken,
        }),
      });
      if (response.status === 201) {
        trackStoreAction("request_submitted", product ? "purchase" : "buyback");
        const itemLabel = productName ? `${productName} (${product})` : product;
        const catNote = productCategory ? ` — Loại hàng: ${productCategory}` : "";
        const summary = product
          ? `Chào ${brand}, tôi muốn hẹn xem sản phẩm ${itemLabel}${catNote}. SĐT: ${normalizedPhone}`
          : `Chào ${brand}, tôi cần thanh lý đồ cũ:\n${detailsText}\nSĐT: ${normalizedPhone}`;
        setSentMessage(summary);
        setCopied(false);
        setStatus("sent");
      } else if (response.status === 403) {
        setStatus("captcha");
      } else if (response.status === 429) {
        setStatus("rate_limited");
      } else {
        setStatus(response.status === 400 && product ? "unavailable" : "error");
      }
    } catch {
      setStatus("error");
    } finally {
      setTurnstileToken("");
      setTurnstileReset((n) => n + 1);
    }
  }

  if (preview)
    return (
      <p className="notice">
        Bản demo dùng dữ liệu mẫu. Để trao đổi, hãy gọi hoặc nhắn Zalo.
      </p>
    );
  if (status === "sent")
    return (
      <div className="notice" role="status">
        Đã nhận yêu cầu và chuyển về trang quản trị. Cửa hàng sẽ gọi lại theo số
        bạn cung cấp.
        <div className="notice-actions bt-why-actions">
          <a
            className="bt-btn-zalo"
            href={zalo}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              void copyTextReliable(sentMessage).then(setCopied);
            }}
          >
            <MessageCircle size={16} aria-hidden="true" />
            {copied
              ? "Đã sao chép — Dán vào Zalo"
              : product
                ? "Sao chép & Nhắn Zalo"
                : "Sao chép & Mở Zalo gửi ảnh"}
          </a>
          <button
            type="button"
            className="bt-btn-outline"
            onClick={() => setStatus("idle")}
          >
            Gửi yêu cầu khác
          </button>
        </div>
      </div>
    );

  return (
    <form className="inquiry" onSubmit={send}>
      {product && (productName || productCategory) && (
        <div className="inquiry-item">
          {productName && (
            <div>
              <span>Sản phẩm:</span> <b>{productName}</b>
            </div>
          )}
          {productCategory && (
            <div>
              <span>Loại hàng:</span> <b>{productCategory}</b>
            </div>
          )}
        </div>
      )}
      {!product && (
        <>
          {categories && categories.length > 0 && (
            <label>
              Loại hàng (tùy chọn)
              <select name="category" defaultValue="">
                <option value="">-- Chọn loại hàng --</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="Thanh lý trọn gói">Thanh lý trọn gói</option>
                <option value="Khác">Khác</option>
              </select>
            </label>
          )}
          <label>
            Món đồ, tình trạng và khu vực
            <textarea
              name="details"
              required
              maxLength={500}
              rows={5}
              placeholder="Ví dụ: Bàn gỗ 4 ghế, còn chắc chắn, tại An Thới"
            />
          </label>
        </>
      )}
      <label>
        Số điện thoại
        <input
          type="tel"
          inputMode="tel"
          name="phone"
          autoComplete="tel-national"
          required
          aria-invalid={phoneError ? "true" : undefined}
          onChange={() => {
            if (phoneError) setPhoneError("");
          }}
          placeholder="Ví dụ: 0982 631 746"
        />
      </label>
      {phoneError && <p role="alert">{phoneError}</p>}
      <small>Cửa hàng dùng thông tin này để liên hệ về yêu cầu của bạn.</small>
      <TurnstileWidget
        action="inquiry"
        resetKey={turnstileReset}
        onToken={setTurnstileToken}
      />
      {status === "captcha" && (
        <p role="alert">
          Xác minh bảo mật chưa hoàn tất hoặc đã hết hạn. Vui lòng thử lại.
        </p>
      )}
      {status === "error" && (
        <p role="alert">
          Chưa gửi được yêu cầu. Kiểm tra thông tin hoặc thử lại sau.
        </p>
      )}
      {status === "rate_limited" && (
        <p role="alert">
          Bạn gửi hơi nhanh, vui lòng thử lại sau ít phút.
        </p>
      )}
      {status === "unavailable" && (
        <p role="alert">
          Không thể gửi yêu cầu cho món này. Tải lại trang hoặc gọi cửa hàng để
          xác nhận.
        </p>
      )}
      <button className="primary" disabled={status === "pending"}>
        {status === "pending"
          ? "Đang gửi…"
          : product
            ? "Yêu cầu gọi lại"
            : "Gửi yêu cầu thu mua"}
      </button>
    </form>
  );
}
