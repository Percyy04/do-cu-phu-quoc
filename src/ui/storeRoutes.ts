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
  return storeUrl(raw);
}

export function storeUrl(raw: string) {
  const path = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/";
  return new URL("http://localhost" + path);
}

export function onRouteClick(
  onNavigate: (path: string) => void,
  path: string,
  event: {
    metaKey: boolean;
    ctrlKey: boolean;
    shiftKey: boolean;
    preventDefault: () => void;
  },
) {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  onNavigate(path);
}
