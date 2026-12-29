import { useRef, useEffect, useState, type FormEvent } from "react";
import { X, CheckCircle } from "lucide-react";
import type { Product } from "../domain/catalog.ts";
export function money(value: number) {
  return value.toLocaleString("vi-VN") + " ₫";
}
export function InquiryDialog({
  item,
  close,
  preview = false,
}: {
  item: Product | null;
  close: () => void;
  preview?: boolean;
}) {
  const [photo, setPhoto] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<"idle" | "pending" | "error" | "sent">(
    "idle",
  );
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preview) return;
    const data = new FormData(event.currentTarget);
    setStatus("pending");
    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: data.get("phone"),
          product: item?.id ?? null,
          details: data.get("details") ?? "",
        }),
      });
      setStatus(response.status === 201 ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }
  return (
    <dialog ref={dialog} onClose={close} aria-label="Yêu cầu tư vấn">
      <button
        className="close"
        aria-label="Đóng"
        onClick={() => dialog.current?.close()}
      >
        <X />
      </button>
      {status === "sent" ? (
        <>
          <CheckCircle color="green" />
          <h2>Đã nhận yêu cầu</h2>
          <p>Cửa hàng sẽ gọi lại theo số bạn đã cung cấp.</p>
        </>
      ) : (
        <form onSubmit={send}>
          {item ? (
            <>
              <img src={item.images[photo]} alt={item.name} />
              {item.images.length > 1 && (
                <div className="thumbnails">
                  {item.images.map((url, i) => (
                    <button
                      type="button"
                      key={url}
                      aria-pressed={photo === i}
                      onClick={() => setPhoto(i)}
                    >
                      <img alt={"Ảnh " + (i + 1)} src={url} />
                    </button>
                  ))}
                </div>
              )}
              <h2>{item.name}</h2>
              <strong>{money(item.price)}</strong>
              <p>
                {item.location} · Còn mới {item.condition}
              </p>
              <p>{item.description}</p>
            </>
          ) : (
            <>
              <h2>Thu mua tận nơi</h2>
              <p>
                Cho biết món đồ, tình trạng và khu vực để cửa hàng liên hệ định
                giá.
              </p>
              {!preview && (
                <label>
                  Thông tin đồ cần bán
                  <textarea
                    name="details"
                    required
                    maxLength={600}
                    placeholder="Ví dụ, tủ lạnh 180 lít còn chạy tốt ở An Thới"
                  />
                </label>
              )}
            </>
          )}
          {item && item.status !== "Còn hàng" ? (
            <strong>{item.status}</strong>
          ) : preview ? (
            <p>Bản xem thử. Chức năng gửi yêu cầu cần kết nối máy chủ.</p>
          ) : (
            <>
              <label>
                Số điện thoại
                <input
                  type="tel"
                  name="phone"
                  required
                  pattern="0[35789][0-9]{8}"
                  placeholder="09xxxxxxxx"
                  title="Nhập 10 số di động Việt Nam"
                />
              </label>
              <small>
                Gửi yêu cầu đồng nghĩa với việc bạn đồng ý để cửa hàng lưu thông
                tin và gọi lại về yêu cầu này.
              </small>
              {status === "error" && (
                <p role="alert">
                  Chưa gửi được. Kiểm tra thông tin và thử lại sau.
                </p>
              )}
              <button disabled={status === "pending"} className="primary">
                {status === "pending"
                  ? "Đang gửi…"
                  : item
                    ? "Nhờ tư vấn mua hàng"
                    : "Yêu cầu báo giá"}
              </button>
            </>
          )}
        </form>
      )}
    </dialog>
  );
}
