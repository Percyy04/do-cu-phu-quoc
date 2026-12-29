export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  condition: string;
  location: string;
  description: string;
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
    const text = normalize([item.name, item.category, item.location].join(" "));
    return (
      (!category || item.category === category) &&
      terms.every((term) => text.includes(term))
    );
  });
}
