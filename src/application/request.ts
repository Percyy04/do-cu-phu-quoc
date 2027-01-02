import {
  formatLeadDetails,
  productCategories,
  type Product,
} from "../domain/catalog.ts";
export type Inquiry = {
  phone: string;
  product: string | null;
  details: string;
};
export interface Inbox {
  save: (request: Inquiry) => void | Promise<void>;
}
export async function submit(
  input: unknown,
  products: readonly Product[],
  inbox: Inbox,
) {
  if (!input || typeof input !== "object") return false;
  const { phone, product, details } = input as Partial<Inquiry>;
  if (
    typeof phone !== "string" ||
    !/^0[35789]\d{8}$/.test(phone) ||
    typeof details !== "string" ||
    details.length > 600
  )
    return false;
  const trimmed = details.trim();
  if (product === null) {
    if (!trimmed) return false;
    await inbox.save({ phone, product: null, details: trimmed });
    return true;
  }
  const matched = products.find((p) => p.id === product);
  if (!matched) return false;
  const cats = productCategories(matched).join(", ");
  // Snapshot category into details so deleted products keep it in history.
  const savedDetails = trimmed || formatLeadDetails(cats, "");
  await inbox.save({ phone, product: matched.id, details: savedDetails });
  return true;
}
