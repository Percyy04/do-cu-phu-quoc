import { createRoot } from "react-dom/client";
import { Home } from "./src/ui/home/Home.tsx";
import { products } from "./src/infrastructure/catalog.ts";
createRoot(document.getElementById("root")!).render(
  <Home preview={products} />,
);
