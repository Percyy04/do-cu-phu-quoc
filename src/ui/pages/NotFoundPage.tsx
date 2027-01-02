import { onRouteClick } from "../storeRoutes.ts";

export function NotFoundPage({
  href,
  onNavigate,
}: {
  href: (path: string) => string;
  onNavigate: (path: string) => void;
}) {
  return (
    <section className="bt-panel">
      <h1>Không tìm thấy trang</h1>
      <p>
        Liên kết bạn truy cập không có trong cửa hàng hoặc sản phẩm không còn
        hiển thị.
      </p>
      <div className="bt-why-actions">
        <a
          className="bt-btn-green"
          href={href("/san-pham")}
          onClick={(event) => onRouteClick(onNavigate, "/san-pham", event)}
        >
          Xem danh mục sản phẩm
        </a>
        <a
          className="bt-btn-outline"
          href={href("/")}
          onClick={(event) => onRouteClick(onNavigate, "/", event)}
        >
          Về trang chủ
        </a>
      </div>
    </section>
  );
}
