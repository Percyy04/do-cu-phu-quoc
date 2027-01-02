import { DatabaseSync } from "node:sqlite";
import type { Repository } from "../application/manage.ts";
import {
  formatProductCategories,
  productCategories,
  type Product,
  type Lead,
} from "../domain/catalog.ts";
import { products } from "./catalog.ts";

export function connect(
  path: string,
  seedProducts = process.env.SEED_SAMPLE_PRODUCTS !== "false" &&
    process.env.NODE_ENV !== "production",
) {
  const db = new DatabaseSync(path);
  function atomic(fn: () => void) {
    db.exec("BEGIN IMMEDIATE");
    try {
      fn();
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
  const save = (p: Product) => {
    db
      .prepare(
        "INSERT INTO products VALUES (?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data",
      )
      .run(p.id, JSON.stringify(p));
  };
  atomic(() => {
    db.exec(`CREATE TABLE IF NOT EXISTS requests(id INTEGER PRIMARY KEY, phone TEXT, product TEXT, details TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP);
 CREATE TABLE IF NOT EXISTS categories(name TEXT PRIMARY KEY);
 CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY,data TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS images(url TEXT PRIMARY KEY,body BLOB,created INTEGER);
 CREATE TABLE IF NOT EXISTS tracking(id INTEGER PRIMARY KEY,status TEXT,note TEXT);
 CREATE TABLE IF NOT EXISTS history(id TEXT PRIMARY KEY,title TEXT);`);
    if (!db.prepare("PRAGMA user_version").get()?.user_version) {
      for (const p of products.toReversed()) {
        db.prepare("INSERT OR IGNORE INTO categories VALUES (?)").run(
          p.category,
        );
        if (seedProducts) save(p);
      }
      db.exec("PRAGMA user_version=1");
    }
  });
  const list = () =>
    db
      .prepare("SELECT data FROM products ORDER BY rowid DESC")
      .all()
      .map((row) => JSON.parse(String(row.data)) as Product);
  function cleanup() {
    db.prepare(
      `DELETE FROM images WHERE created < ? AND url NOT IN
 (SELECT j.value FROM products p,json_each(p.data,'$.images') j)`,
    ).run(Date.now() - 86400000);
  }
  cleanup();
  const repo: Repository = {
    list,
    save,
    categories: () =>
      db
        .prepare("SELECT name FROM categories ORDER BY name")
        .all()
        .map((r) => String(r.name)),
    requests: () =>
      db
        .prepare(
          `SELECT r.*,coalesce(json_extract(p.data,'$.name'),h.title) title,
 json_extract(p.data,'$.category') product_category,
 json_extract(p.data,'$.categories') product_categories,
 coalesce(t.status,'Mới') status,coalesce(t.note,'') note
 FROM requests r LEFT JOIN products p ON p.id=r.product LEFT JOIN history h ON h.id=r.product LEFT JOIN tracking t ON t.id=r.id ORDER BY r.id DESC`,
        )
        .all()
        .map((row) => {
          const { product_category, product_categories, ...rest } = row as Record<
            string,
            unknown
          >;
          return {
            ...rest,
            category: formatProductCategories(
              product_category,
              product_categories,
            ),
          } as Lead;
        }),
    hasImage: (url) =>
      products.some((p) => p.images.includes(url)) ||
      !!db.prepare("SELECT 1 FROM images WHERE url=?").get(url),
    remove: (id) =>
      atomic(() => {
        db.prepare(
          "INSERT INTO history SELECT id,json_extract(data,'$.name') FROM products WHERE id=?",
        ).run(id);
        db.prepare("DELETE FROM products WHERE id=?").run(id);
      }),
    category: (previous, next) =>
      atomic(() => {
        if (previous)
          db.prepare("DELETE FROM categories WHERE name=?").run(previous);
        if (next) db.prepare("INSERT INTO categories VALUES (?)").run(next);
        if (previous && next) {
          for (const p of list()) {
            const cats = productCategories(p);
            if (!cats.includes(previous)) continue;
            const updated = [...new Set(cats.map((c) => (c === previous ? next : c)))];
            save({ ...p, category: updated[0], categories: updated });
          }
        }
      }),
    follow: (id, { status, note }) =>
      !!db
        .prepare(
          "INSERT OR REPLACE INTO tracking SELECT id,?,? FROM requests WHERE id=?",
        )
        .run(status, note, id).changes,
  };
  return {
    repo,
    inbox: {
      save: (row: { phone: string; product: string | null; details: string }) => {
        db
          .prepare("INSERT INTO requests(phone,product,details) VALUES (?,?,?)")
          .run(row.phone, row.product, row.details);
      },
    },
    upload(body: Buffer) {
      cleanup();
      const url = "/api/images/" + crypto.randomUUID();
      db.prepare("INSERT INTO images VALUES (?,?,?)").run(
        url,
        body,
        Date.now(),
      );
      return url;
    },
    image: (url: string) =>
      db.prepare("SELECT body FROM images WHERE url=?").get(url)?.body as
        Uint8Array | undefined,
  };
}
