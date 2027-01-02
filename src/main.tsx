import { createRoot, hydrateRoot } from "react-dom/client";
import { brand } from "./ui/brand.ts";
import "./ui/style.css";
import type { StoreSnapshot } from "./ui/seo.ts";

const container = document.getElementById("root")!;
const route = location.pathname.replace(/\/$/, "");

if (route === "/do-cu") {
  location.replace("/san-pham" + location.search);
} else if (route === "/admin") {
  const { Admin } = await import("./ui/admin/Admin.tsx");
  createRoot(container).render(<Admin brand={brand} />);
} else {
  const { Store } = await import("./ui/Store.tsx");
  const data = document.getElementById("store-snapshot")?.textContent;
  if (data) {
    const initial: StoreSnapshot = JSON.parse(data);
    hydrateRoot(container, <Store brand={brand} initial={initial} />);
  } else {
    createRoot(container).render(<Store brand={brand} />);
  }
}
