import { createRoot } from "react-dom/client";
import { Store } from "./ui/Store.tsx";
import "./ui/style.css";
const brand = "Đồ cũ Phú Quốc";
document.title = brand;
const root = createRoot(document.getElementById("root")!);
if (/^\/admin\/?$/.test(location.pathname)) {
  import("./ui/admin/Admin.tsx").then(({ Admin }) =>
    root.render(<Admin brand={brand} />),
  );
} else {
  async function load() {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (!res.ok) throw Error();
      const items = await res.json();
      root.render(<Store brand={brand} items={items} />);
    } catch {
      root.render(
        <button onClick={load}>Không tải được sản phẩm. Thử lại</button>,
      );
    }
  }
  load();
  window.addEventListener("focus", load);
}
