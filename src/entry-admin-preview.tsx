import { createRoot } from "react-dom/client";
import { products } from "./infrastructure/catalog.ts";
import { productCategories } from "./domain/catalog.ts";
import { Admin } from "./ui/admin/Admin.tsx";
import { brand } from "./ui/brand.ts";
import "./ui/style.css";

createRoot(document.getElementById("root")!).render(
  <Admin
    brand={brand}
    preview={{
      products,
      categories: [...new Set(products.flatMap(productCategories))],
      requests: [
        {
          id: 1,
          phone: "",
          title: "Thanh lý bộ bàn ghế gỗ",
          details: "Bộ bàn ăn và bốn ghế đã qua sử dụng.",
          created: "2026-12-20 02:30:00",
          product: null,
          status: "Mới",
          note: "",
        },
      ],
    }}
  />,
);
