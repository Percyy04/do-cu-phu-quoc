import { useCallback, useEffect, useMemo, useState } from "react";
import type { Product } from "../domain/catalog.ts";
import { brand } from "./brand.ts";
import { zalo } from "./contact.ts";
import { money } from "./money.ts";

export type CartEntry = {
  id: string;
  qty: number;
};

export type CartLine = {
  product: Product;
  qty: number;
  lineTotal: number;
};

const STORAGE_KEY = "dcpq_cart";

function readCart(): CartEntry[] {
  try {
    const parsed: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartEntry =>
        typeof entry === "object" &&
        entry !== null &&
        typeof (entry as CartEntry).id === "string" &&
        typeof (entry as CartEntry).qty === "number" &&
        (entry as CartEntry).qty > 0,
    );
  } catch {
    return [];
  }
}

function writeCart(entries: CartEntry[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Keep cart in memory if storage is unavailable.
  }
}

export function formatZaloOrderMessage(
  lines: readonly CartLine[],
  subtotal: number,
  customer?: { name?: string; phone?: string; address?: string; note?: string },
) {
  const header = `Chào ${brand}, tôi muốn đặt mua / hẹn xem các sản phẩm sau:`;
  const body = lines
    .map(
      ({ product, qty, lineTotal }, index) =>
        `${index + 1}. ${product.name} (${product.category}, độ mới ${product.condition}) x${qty} — ${money(lineTotal)}`,
    )
    .join("\n");
  const totalLine = `Tổng tạm tính: ${money(subtotal)}`;
  const extra: string[] = [];
  if (customer?.name?.trim()) extra.push(`Họ tên: ${customer.name.trim()}`);
  if (customer?.phone?.trim()) extra.push(`SĐT: ${customer.phone.trim()}`);
  if (customer?.address?.trim())
    extra.push(`Địa chỉ giao/xem: ${customer.address.trim()}`);
  if (customer?.note?.trim()) extra.push(`Ghi chú: ${customer.note.trim()}`);

  return [header, body, totalLine, ...extra].filter(Boolean).join("\n");
}

export function buildZaloCheckoutUrl() {
  return zalo;
}

export async function copyTextReliable(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy (works on LAN HTTP).
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function useCart(products: readonly Product[]) {
  const [entries, setEntries] = useState<CartEntry[]>([]);
  useEffect(() => setEntries(readCart()), []);

  const persist = useCallback((next: CartEntry[]) => {
    setEntries(next);
    writeCart(next);
  }, []);

  const addItem = useCallback((id: string, qty = 1) => {
    const amount = Math.max(1, Math.floor(qty));
    setEntries((current) => {
      const existing = current.find((entry) => entry.id === id);
      const next = existing
        ? current.map((entry) =>
            entry.id === id ? { ...entry, qty: entry.qty + amount } : entry,
          )
        : [...current, { id, qty: amount }];
      writeCart(next);
      return next;
    });
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    setEntries((current) => {
      const next =
        qty <= 0
          ? current.filter((entry) => entry.id !== id)
          : current.map((entry) =>
              entry.id === id ? { ...entry, qty: Math.floor(qty) } : entry,
            );
      writeCart(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setEntries((current) => {
      const next = current.filter((entry) => entry.id !== id);
      writeCart(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const lines = useMemo<CartLine[]>(() => {
    const byId = new Map(products.map((product) => [product.id, product]));
    const resolved: CartLine[] = [];
    for (const entry of entries) {
      const product = byId.get(entry.id);
      if (product && product.status === "Còn hàng") {
        resolved.push({
          product,
          qty: entry.qty,
          lineTotal: product.price * entry.qty,
        });
      }
    }
    return resolved;
  }, [entries, products]);

  const totalCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty, 0),
    [lines],
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.lineTotal, 0),
    [lines],
  );

  return {
    lines,
    totalCount,
    subtotal,
    addItem,
    updateQty,
    removeItem,
    clearCart,
  };
}
