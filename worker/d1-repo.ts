import { Invalid, type Repository } from "../src/application/manage.ts";
import type { Inbox } from "../src/application/request.ts";
import {
  formatProductCategories,
  productCategories,
  type Lead,
  type Product,
} from "../src/domain/catalog.ts";

const SAMPLE_IMAGES = new Set([
  "/fridge.webp",
  "/ac.svg",
  "/washer.webp",
  "/tip3.webp",
  "/tv.webp",
  "/chair.webp",
  "/banner.webp",
  "/tip2.webp",
  "/repair.webp",
]);

function isUniqueError(error: unknown): boolean {
  return (
    error instanceof Error && /UNIQUE constraint failed/i.test(error.message)
  );
}

export function createD1Repo(db: D1Database): {
  repo: Repository;
  inbox: Inbox;
  listVisible: () => Promise<Product[]>;
  findById: (id: string) => Promise<Product | null>;
} {
  const list = async (): Promise<Product[]> => {
    const { results } = await db
      .prepare("SELECT data FROM products ORDER BY rowid DESC")
      .all<{ data: string }>();
    return results.map((row) => JSON.parse(row.data) as Product);
  };

  const listVisible = async (): Promise<Product[]> => {
    const { results } = await db
      .prepare(
        `SELECT data FROM products
         WHERE json_extract(data, '$.status') IN ('Còn hàng', 'Giữ chỗ', 'Đã bán')
         ORDER BY rowid DESC`,
      )
      .all<{ data: string }>();
    return results.map((row) => JSON.parse(row.data) as Product);
  };

  const findById = async (id: string): Promise<Product | null> => {
    const row = await db
      .prepare("SELECT data FROM products WHERE id = ? LIMIT 1")
      .bind(id)
      .first<{ data: string }>();
    return row ? (JSON.parse(row.data) as Product) : null;
  };

  const upsertProduct = (p: Product) =>
    db
      .prepare(
        "INSERT INTO products (id, data) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data",
      )
      .bind(p.id, JSON.stringify(p));

  const repo: Repository = {
    list,

    async save(product) {
      await upsertProduct(product).run();
    },

    async categories() {
      const { results } = await db
        .prepare("SELECT name FROM categories ORDER BY name")
        .all<{ name: string }>();
      return results.map((row) => row.name);
    },

    async requests() {
      const { results } = await db
        .prepare(
          `SELECT
             r.id,
             r.phone,
             r.details,
             r.created,
             r.product,
             coalesce(json_extract(p.data, '$.name'), h.title) AS title,
             json_extract(p.data, '$.category') AS product_category,
             json_extract(p.data, '$.categories') AS product_categories,
             coalesce(t.status, 'Mới') AS status,
             coalesce(t.note, '') AS note
           FROM requests r
           LEFT JOIN products p ON p.id = r.product
           LEFT JOIN history h ON h.id = r.product
           LEFT JOIN tracking t ON t.id = r.id
           ORDER BY r.id DESC`,
        )
        .all<
          Lead & {
            product_category: string | null;
            product_categories: string | null;
          }
        >();
      return results.map(({ product_category, product_categories, ...lead }) => ({
        ...lead,
        category: formatProductCategories(product_category, product_categories),
      }));
    },

    async hasImage(url) {
      if (SAMPLE_IMAGES.has(url)) return true;
      const row = await db
        .prepare("SELECT 1 AS found FROM images WHERE url = ? LIMIT 1")
        .bind(url)
        .first<{ found: number }>();
      return row !== null;
    },

    async remove(id) {
      await db.batch([
        db
          .prepare(
            "INSERT OR REPLACE INTO history (id, title) SELECT id, json_extract(data, '$.name') FROM products WHERE id = ?",
          )
          .bind(id),
        db.prepare("DELETE FROM products WHERE id = ?").bind(id),
      ]);
    },

    async category(previous, next) {
      const statements: D1PreparedStatement[] = [];
      if (previous) {
        statements.push(
          db.prepare("DELETE FROM categories WHERE name = ?").bind(previous),
        );
      }
      if (next) {
        statements.push(
          db.prepare("INSERT INTO categories (name) VALUES (?)").bind(next),
        );
      }
      if (previous && next) {
        const items = await list();
        for (const p of items) {
          const cats = productCategories(p);
          if (!cats.includes(previous)) continue;
          const updated = [
            ...new Set(cats.map((c) => (c === previous ? next : c))),
          ];
          statements.push(
            upsertProduct({ ...p, category: updated[0], categories: updated }),
          );
        }
      }
      if (statements.length) {
        try {
          await db.batch(statements);
        } catch (error) {
          if (isUniqueError(error)) {
            throw new Invalid("Danh mục đã tồn tại.");
          }
          throw error;
        }
      }
    },

    async follow(id, { status, note }) {
      const result = await db
        .prepare(
          "INSERT OR REPLACE INTO tracking (id, status, note) SELECT id, ?, ? FROM requests WHERE id = ?",
        )
        .bind(status, note, id)
        .run();
      return (result.meta.changes ?? 0) > 0;
    },
  };

  const inbox: Inbox = {
    async save(row) {
      await db
        .prepare(
          "INSERT INTO requests (phone, product, details) VALUES (?, ?, ?)",
        )
        .bind(row.phone, row.product, row.details)
        .run();
    },
  };

  return { repo, inbox, listVisible, findById };
}
