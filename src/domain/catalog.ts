export interface Product {
  images: string[];
  status: (typeof stock)[number];
  id: string;
  name: string;
  category: string;
  categories?: string[];
  price: number;
  condition: string;
  location: string;
  description: string;
}

export function productCategories(
  item: Pick<Product, "category" | "categories">,
) {
  const list = item.categories?.length ? item.categories : [item.category];
  return [...new Set(list.filter(Boolean))];
}

export function formatProductCategories(
  rawCategory: unknown,
  rawCategories: unknown,
): string | null {
  if (typeof rawCategory !== "string" || !rawCategory) return null;
  let categories: string[] | undefined;
  if (typeof rawCategories === "string") {
    try {
      const parsed: unknown = JSON.parse(rawCategories);
      if (Array.isArray(parsed)) {
        categories = parsed.filter((c): c is string => typeof c === "string");
      }
    } catch {
      // Fall back to single category field.
    }
  }
  return productCategories({ category: rawCategory, categories }).join(", ");
}

const LEAD_CATEGORY_PREFIX = "Loại hàng: ";

export function formatLeadDetails(category: string, details: string): string {
  const cat = category.trim();
  const body = details.trim();
  if (!cat) return body.slice(0, 600);
  return (body ? `${LEAD_CATEGORY_PREFIX}${cat}\n${body}` : `${LEAD_CATEGORY_PREFIX}${cat}`).slice(0, 600);
}

export function parseLeadDetails(
  details: string,
  fallbackCategory?: string | null,
): { category: string; body: string } {
  const raw = details.trim();
  const match = raw.match(/^Loại hàng:\s*([^\n]+)(?:\n([\s\S]*))?$/);
  const category = fallbackCategory?.trim() || match?.[1]?.trim() || "";
  const body = match ? (match[2] ?? "").trim() : raw;
  return { category, body };
}
function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("đ", "d")
    .trim();
}
export function search(
  items: readonly Product[],
  query: string,
  category: string,
) {
  const terms = normalize(query).split(/\s+/);
  return items.filter((item) => {
    const cats = productCategories(item);
    const text = normalize([item.name, ...cats, item.location].join(" "));
    return (
      (!category || cats.includes(category)) &&
      terms.every((term) => text.includes(term))
    );
  });
}
export function browseCatalog(
  items: readonly Product[],
  {
    query,
    category,
    inStock,
    sort,
  }: {
    query: string;
    category: string;
    inStock: boolean;
    sort: string;
  },
) {
  const results = search(items, query, category).filter(
    ({ status }) => status !== "Ẩn" && (!inStock || status === "Còn hàng"),
  );
  if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") results.sort((a, b) => b.price - a.price);
  return results;
}

export const stock = ["Còn hàng", "Giữ chỗ", "Đã bán", "Ẩn"] as const;
export const workflow = [
  "Mới",
  "Đang xử lý",
  "Đã hẹn",
  "Hoàn tất",
  "Đã hủy",
] as const;
export type Lead = {
  id: number;
  phone: string;
  details: string;
  created: string;
  product: string | null;
  title: string | null;
  category?: string | null;
  status: (typeof workflow)[number];
  note: string;
};
export type Dashboard = {
  products: Product[];
  categories: string[];
  requests: Lead[];
};
