import { useState, type FormEvent } from "react";

export function money(value: number) {
  return value.toLocaleString("vi-VN") + " ₫";
}

export function InquiryForm({
  product,
  preview,
}: {
  product?: string;
  preview: boolean;
}) {
  const [status, setStatus] = useState<
    "idle" | "pending" | "error" | "unavailable" | "sent"
  >("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("pending");
    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: String(data.get("phone")).replace(/\s/g, ""),
          product: product ?? null,
          details: data.get("details") ?? "",
        }),
      });
      setStatus(
        response.status === 201
          ? "sent"
          : response.status === 400 && product
            ? "unavailable"
            : "error",
      );
    } catch {
      setStatus("error");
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
      <p className="notice" role="status">
        Đã nhận yêu cầu. Cửa hàng sẽ gọi lại theo số bạn cung cấp.
      </p>
    );

  return (
    <form className="inquiry" onSubmit={send}>
      {!product && (
        <label>
          Món đồ, tình trạng và khu vực
          <textarea
            name="details"
            required
            maxLength={600}
            rows={5}
            placeholder="Ví dụ: Bàn gỗ 4 ghế, còn chắc chắn, tại An Thới"
          />
        </label>
      )}
      <label>
        Số điện thoại
        <input
          type="tel"
          name="phone"
          autoComplete="tel-national"
          required
          pattern="0[35789][0-9]{8}"
          placeholder="Nhập số di động 10 chữ số"
        />
      </label>
      <small>Cửa hàng dùng thông tin này để liên hệ về yêu cầu của bạn.</small>
      {status === "error" && (
        <p role="alert">
          Chưa gửi được yêu cầu. Kiểm tra thông tin hoặc thử lại sau.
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
