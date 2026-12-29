import express from "express";
import { rateLimit } from "express-rate-limit";
import { DatabaseSync } from "node:sqlite";
import { submit } from "../application/request.ts";
import { products } from "./catalog.ts";

export function createApi(path = process.env.DB_PATH || "requests.db") {
  const db = new DatabaseSync(path);
  db.exec(
    "CREATE TABLE IF NOT EXISTS requests(id INTEGER PRIMARY KEY, phone TEXT, product TEXT, details TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP)",
  );
  const insert = db.prepare(
    "INSERT INTO requests(phone,product,details) VALUES (?,?,?)",
  );
  const api = express();
  api.post(
    "/api/requests",
    rateLimit({ windowMs: 60000, limit: 10 }),
    express.json({ limit: "8kb" }),
    (req, res) => {
      const ok = submit(req.body, products, {
        save: (row) => insert.run(row.phone, row.product, row.details),
      });
      res.sendStatus(ok ? 201 : 400);
    },
  );
  return api;
}
