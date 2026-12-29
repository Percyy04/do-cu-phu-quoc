import express from "express";
import { createApi } from "./src/infrastructure/api.ts";
const app = createApi();
app.get(["/admin", "/do-cu"], (_, res) =>
  res.sendFile("index.html", { root: "dist" }),
);
app.use(express.static("dist"));
app.listen(Number(process.env.PORT || 3000));
