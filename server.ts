import express from "express";
import { createApi } from "./src/infrastructure/api.ts";
const app = createApi();
app.get("/do-cu", (req, res) => {
  const query = req.originalUrl.indexOf("?");
  res.redirect(
    301,
    "/san-pham" + (query < 0 ? "" : req.originalUrl.slice(query)),
  );
});
app.get(
  ["/admin", "/san-pham", "/san-pham/:id", "/thu-mua", "/lien-he"],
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
