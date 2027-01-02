import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "../domain/catalog.ts";

type Catalog = { items: Product[]; status: "ready" | "loading" | "error" };

export function useCatalog(preview?: Product[], initial?: Product[]) {
  const [catalog, setCatalog] = useState<Catalog>({
    items: preview ?? initial ?? [],
    status: preview || initial ? "ready" : "loading",
  });
  const request = useRef<AbortController>(null);
  const lastFetchedAt = useRef(0);
  const refresh = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    lastFetchedAt.current = Date.now();
    try {
      const response = await fetch("/api/products", {
        cache: "no-cache",
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Catalog unavailable");
      const items: Product[] = await response.json();
      if (!controller.signal.aborted) setCatalog({ items, status: "ready" });
    } catch {
      if (!controller.signal.aborted) {
        setCatalog((current) =>
          current.status === "ready"
            ? current
            : { ...current, status: "error" },
        );
      }
    }
  }, []);

  useEffect(() => {
    if (preview) return;
    if (!initial) void refresh();
    const onFocus = () => {
      if (Date.now() - lastFetchedAt.current >= 2_000) void refresh();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      request.current?.abort();
      window.removeEventListener("focus", onFocus);
    };
  }, [preview, initial, refresh]);

  return { ...catalog, refresh };
}
