import { renderToString } from "react-dom/server";
import { Store } from "./ui/Store.tsx";
import { brand } from "./ui/brand.ts";
import type { StoreSnapshot } from "./ui/seo.ts";

export function renderStore(snapshot: StoreSnapshot) {
  return renderToString(<Store brand={brand} initial={snapshot} />);
}
