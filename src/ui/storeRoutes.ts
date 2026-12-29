export const navigation = [
  ["/", "Trang chủ"],
  ["/gioi-thieu", "Giới thiệu"],
  ["/san-pham", "Sản phẩm"],
  ["/thu-mua", "Thu mua"],
  ["/quy-trinh", "Quy trình mua bán"],
  ["/bai-viet", "Bài viết hữu ích"],
  ["/lien-he", "Liên hệ"],
] as const;

export function catalogPath(query = "", category = "") {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (category) params.set("category", category);
  return "/san-pham" + (params.size ? `?${params}` : "");
}

export function readStoreRoute(preview: boolean) {
  const raw = preview
    ? location.hash.slice(1)
    : location.pathname + location.search;
  const path = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
  return new URL("http://localhost" + path);
}
