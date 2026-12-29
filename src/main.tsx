import { createRoot } from "react-dom/client";
import { brand } from "./ui/brand.ts";
import "./ui/style.css";

const root = createRoot(document.getElementById("root")!);
const route = location.pathname.replace(/\/$/, "");

if (route === "/do-cu") {
  location.replace("/san-pham" + location.search);
} else if (route === "/admin") {
  const { Admin } = await import("./ui/admin/Admin.tsx");
  root.render(<Admin brand={brand} />);
} else {
  const { Store } = await import("./ui/Store.tsx");
  root.render(<Store brand={brand} />);
}
