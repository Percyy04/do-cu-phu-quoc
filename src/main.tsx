import { createRoot } from "react-dom/client";
import { products } from "./infrastructure/catalog.ts";
import { Store } from "./ui/Store.tsx";
import "./ui/style.css";
const brand = "Đồ cũ Phú Quốc";
document.title = brand;
createRoot(document.getElementById("root")!).render(
  <Store brand={brand} items={products} />,
);
