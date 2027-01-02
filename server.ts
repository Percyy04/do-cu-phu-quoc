import express from "express";
import { isAbsolute } from "node:path";
import { connect } from "./src/infrastructure/sqlite.ts";
import { mountStoreWeb } from "./src/infrastructure/storeWeb.ts";
import { createApi } from "./src/infrastructure/api.ts";
const production = process.env.NODE_ENV === "production";
if (production) {
  if (!process.env.DB_PATH || !isAbsolute(process.env.DB_PATH)) {
    throw new Error(
      "DB_PATH must be an absolute file path on a persistent disk in production.",
    );
  }
  if ((process.env.ADMIN_PASSWORD?.length ?? 0) < 12) {
    throw new Error(
      "Set a private ADMIN_PASSWORD with at least 12 characters.",
    );
  }
}

const path = process.env.DB_PATH || "requests.db";
const db = connect(path);
const app = createApi(path, undefined, db);
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);
app.get("/healthz", (_, res) => res.sendStatus(200));
app.use("/admin", (_, res, next) => {
  res.set("Cache-Control", "no-store");
  res.set("X-Robots-Tag", "noindex");
  next();
});
app.get("/do-cu", (req, res) => {
  const query = req.originalUrl.indexOf("?");
  res.redirect(
    301,
    "/san-pham" + (query < 0 ? "" : req.originalUrl.slice(query)),
  );
});
app.get("/admin", (_, res) => res.sendFile("index.html", { root: "dist" }));
app.use(express.static("dist", { index: false }));
await mountStoreWeb(app, () => {
  const items = db.repo.list();
  return Array.isArray(items)
    ? items.filter(({ status }) => status !== "Ẩn")
    : [];
});
app.listen(Number(process.env.PORT || 3000));
