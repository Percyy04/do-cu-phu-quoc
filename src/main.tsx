import { createRoot } from "react-dom/client";
import { brand } from "./ui/home/content.ts";
const root = createRoot(document.getElementById("root")!);
const route = location.pathname.replace(/\/$/, "");
if (route === "/admin" || route === "/do-cu") {
  await import("./ui/style.css");
  if (route === "/admin") {
    const { Admin } = await import("./ui/admin/Admin.tsx");
    root.render(<Admin brand={brand} />);
  } else {
    const { Store } = await import("./ui/Store.tsx");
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
} else {
  const { Home } = await import("./ui/home/Home.tsx");
  root.render(<Home />);
}
