import express from "express";
import { isAbsolute } from "node:path";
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

const app = createApi();
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);
app.get("/healthz", (_, res) => res.sendStatus(200));
app.use("/admin", (_, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
app.get("/do-cu", (req, res) => {
  const query = req.originalUrl.indexOf("?");
  res.redirect(
    301,
    "/san-pham" + (query < 0 ? "" : req.originalUrl.slice(query)),
  );
});
app.get(
  [
    "/admin",
    "/san-pham",
    "/san-pham/:id",
    "/gio-hang",
    "/thanh-toan",
    "/thu-mua",
    "/lien-he",
    "/gioi-thieu",
    "/quy-trinh",
    "/bai-viet",
    "/bai-viet/:slug",
  ],
  (_, res) => res.sendFile("index.html", { root: "dist" }),
);
app.use(express.static("dist"));
app.get(/.*/, (req, res) => {
  if (
    req.path.startsWith("/api/") ||
    !req.accepts("html") ||
    /\.[^/]+$/.test(req.path)
  ) {
    res.sendStatus(404);
    return;
  }
  res.status(404).sendFile("index.html", { root: "dist" });
});
app.listen(Number(process.env.PORT || 3000));
