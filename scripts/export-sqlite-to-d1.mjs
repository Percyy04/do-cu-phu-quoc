import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { detectImageType } from "../worker/image-store.ts";

const dbPath = process.env.DB_PATH || "requests.db";
const bucketName = process.env.R2_BUCKET || "do-cu-phu-quoc-images";
const outDir = "tmp-d1";
const imagesDir = join(outDir, "images");

rmSync(outDir, { recursive: true, force: true });
mkdirSync(imagesDir, { recursive: true });

function sqlValue(value) {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "number" || typeof value === "bigint") return String(value);
  return "'" + String(value).replaceAll("'", "''") + "'";
}

const IMAGE_EXT = {
  "image/webp": "webp",
  "image/png": "png",
  "image/jpeg": "jpg",
};

function sniffImageType(bytes) {
  const contentType = detectImageType(bytes) ?? "image/webp";
  return { contentType, ext: IMAGE_EXT[contentType] };
}

const db = new DatabaseSync(dbPath, { readOnly: true });
const lines = [
  "-- Generated locally from " + dbPath + ". Do NOT commit this file to Git.",
];
const r2Commands = [];

const tableExists = (name) =>
  Boolean(
    db
      .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?")
      .get(name),
  );

if (tableExists("categories")) {
  for (const row of db.prepare("SELECT name FROM categories").all()) {
    lines.push(
      `INSERT OR IGNORE INTO categories (name) VALUES (${sqlValue(row.name)});`,
    );
  }
}

if (tableExists("products")) {
  for (const row of db.prepare("SELECT id, data FROM products").all()) {
    lines.push(
      `INSERT INTO products (id, data) VALUES (${sqlValue(row.id)}, ${sqlValue(row.data)}) ON CONFLICT(id) DO UPDATE SET data = excluded.data;`,
    );
  }
}

if (tableExists("requests")) {
  for (const row of db
    .prepare("SELECT id, phone, product, details, created FROM requests")
    .all()) {
    lines.push(
      `INSERT OR IGNORE INTO requests (id, phone, product, details, created) VALUES (${sqlValue(row.id)}, ${sqlValue(row.phone)}, ${sqlValue(row.product)}, ${sqlValue(row.details)}, ${sqlValue(row.created)});`,
    );
  }
}

if (tableExists("tracking")) {
  for (const row of db
    .prepare("SELECT id, status, note FROM tracking")
    .all()) {
    lines.push(
      `INSERT OR REPLACE INTO tracking (id, status, note) VALUES (${sqlValue(row.id)}, ${sqlValue(row.status)}, ${sqlValue(row.note)});`,
    );
  }
}

if (tableExists("history")) {
  for (const row of db.prepare("SELECT id, title FROM history").all()) {
    lines.push(
      `INSERT OR REPLACE INTO history (id, title) VALUES (${sqlValue(row.id)}, ${sqlValue(row.title)});`,
    );
  }
}

let imageCount = 0;
if (tableExists("images")) {
  for (const row of db
    .prepare("SELECT url, body, created FROM images")
    .all()) {
    if (!row.body || !String(row.url).startsWith("/api/images/")) continue;
    const key = String(row.url).slice("/api/images/".length);
    const bytes = Buffer.from(row.body);
    const { contentType, ext } = sniffImageType(bytes);
    const filePath = join(imagesDir, `${key}.${ext}`);
    writeFileSync(filePath, bytes);
    lines.push(
      `INSERT OR REPLACE INTO images (url, content_type, created) VALUES (${sqlValue(row.url)}, ${sqlValue(contentType)}, ${sqlValue(row.created)});`,
    );
    r2Commands.push(
      `npx wrangler r2 object put "${bucketName}/${key}" --file "${filePath.replaceAll("\\", "/")}" --content-type "${contentType}" --cache-control "public, max-age=31536000, immutable" --remote`,
    );
    imageCount++;
  }
}

db.close();

writeFileSync(join(outDir, "import.sql"), lines.join("\n") + "\n", "utf8");
writeFileSync(
  join(outDir, "upload-r2.ps1"),
  r2Commands.join("\n") + "\n",
  "utf8",
);
writeFileSync(
  join(outDir, "upload-r2.sh"),
  ["#!/usr/bin/env bash", "set -euo pipefail", ...r2Commands].join("\n") + "\n",
  "utf8",
);

console.log(
  JSON.stringify({
    exported: true,
    outputDir: outDir,
    sqlFile: join(outDir, "import.sql"),
    imageCount,
    nextSteps: [
      "npx wrangler d1 execute do-cu-phu-quoc-db --remote --file tmp-d1/import.sql",
      "Run tmp-d1/upload-r2.ps1 (Windows) or bash tmp-d1/upload-r2.sh (macOS/Linux)",
      "Delete tmp-d1/ when finished so customer data is not left on disk.",
    ],
  }),
);
