import type { Product } from "../../domain/catalog.ts";

export type InfoPageProps = {
  brand: string;
  items: readonly Product[];
  categories: readonly string[];
  preview: boolean;
  href: (path: string) => string;
  onNavigate: (path: string) => void;
};
