import express from "express";
import { createApi } from "./src/infrastructure/api.ts";
const app = createApi();
app.use(express.static("dist"));
app.listen(Number(process.env.PORT || 3000));
