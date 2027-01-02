import { useCallback, useEffect, useState } from "react";

const SAVED_KEY = "saved";

export function useSaved() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    try {
      const value: unknown = JSON.parse(
        localStorage.getItem(SAVED_KEY) ?? "[]",
      );
      setSaved(
        Array.isArray(value)
          ? value.filter((id): id is string => typeof id === "string")
          : [],
      );
    } catch {
      // Storage may be unavailable.
    }
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSaved((current) => {
      const next = current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // Keep selection in memory if storage is blocked.
      }
      return next;
    });
  }, []);

  return { saved, toggleSaved };
}
