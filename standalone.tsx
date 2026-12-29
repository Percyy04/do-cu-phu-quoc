import { createRoot } from "react-dom/client";
import { Store } from "./src/ui/Store.tsx";
import { brand } from "./src/ui/brand.ts";
import { products } from "./src/infrastructure/catalog.ts";
import "./src/ui/style.css";

createRoot(document.getElementById("root")!).render(
  <Store brand={brand} preview={products} />,
);
