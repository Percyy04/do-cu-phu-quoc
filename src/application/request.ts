import type { Product } from "../domain/catalog.ts";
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
  if (
    product === null ? !details.trim() : !products.some((p) => p.id === product)
  )
    return false;
  await inbox.save({ phone, product: product!, details: details.trim() });
  return true;
}
