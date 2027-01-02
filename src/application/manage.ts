import { z } from "zod";
import {
  productCategories,
  stock,
  workflow,
  type Product,
  type Dashboard,
  type Lead,
} from "../domain/catalog.ts";
const label = z.string().trim().min(1).max(70);
const item = z.object({
  name: label,
  category: label.optional(),
  categories: z.array(label).min(1).max(10).optional(),
  location: label,
  price: z.number().int().min(0).max(1e12),
  description: z.string().trim().max(2000),
  condition: z.string().regex(/^(100|[1-9]?\d)%$/),
  images: z.array(z.string().max(70)).min(1).max(6),
  status: z.enum(stock),
});
const update = z.object({
  status: z.enum(workflow),
  note: z.string().trim().max(1500),
});
type MaybePromise<T> = T | Promise<T>;
export interface Repository {
  list(): MaybePromise<Product[]>;
  categories(): MaybePromise<string[]>;
  requests(): MaybePromise<Lead[]>;
  hasImage(url: string): MaybePromise<boolean>;
  save(product: Product): MaybePromise<void>;
  remove(id: string): MaybePromise<void>;
  category(previous: string, next: string): MaybePromise<void>;
  follow(id: number, data: Pick<Lead, "status" | "note">): MaybePromise<boolean>;
}
export class Invalid extends Error {}
export function manage(repo: Repository) {
  async function existing(id: string) {
    const product = (await repo.list()).find((p) => p.id === id);
    if (!product) throw new Invalid("Sản phẩm không còn tồn tại.");
    return product;
  }
  return {
    async dashboard(): Promise<Dashboard> {
      const [products, categories, requests] = await Promise.all([
        repo.list(),
        repo.categories(),
        repo.requests(),
      ]);
      return { products, categories, requests };
    },
    async save(input: unknown, id?: string) {
      if (id) await existing(id);
      const data = item.parse(input);
      const cats = [
        ...new Set(
          data.categories?.length
            ? data.categories
            : data.category
              ? [data.category]
              : [],
        ),
      ];
      const existingCats = await repo.categories();
      if (!cats.length || cats.some((c) => !existingCats.includes(c)))
        throw new Invalid("Chọn ít nhất một danh mục hiện có.");
      const uniqueImages = new Set(data.images).size === data.images.length;
      if (!uniqueImages) throw new Invalid("Ảnh không hợp lệ hoặc trùng lặp.");
      const checks = await Promise.all(
        data.images.map((url) => repo.hasImage(url)),
      );
      if (checks.some((ok) => !ok))
        throw new Invalid("Ảnh không hợp lệ hoặc trùng lặp.");
      await repo.save({
        ...data,
        category: cats[0],
        categories: cats,
        id: id ?? crypto.randomUUID(),
      });
    },
    async remove(id: string) {
      await existing(id);
      await repo.remove(id);
    },
    async category(input: unknown) {
      const { previous, next } = z
        .object({
          previous: z.union([z.literal(""), label]),
          next: z.union([z.literal(""), label]),
        })
        .parse(input);
      const names = await repo.categories();
      if ((!previous && !next) || (previous && !names.includes(previous)))
        throw new Invalid("Danh mục không hợp lệ.");
      if (
        names.some(
          (n) => n !== previous && n.toLowerCase() === next.toLowerCase(),
        )
      )
        throw new Invalid("Danh mục đã tồn tại.");
      if (
        !next &&
        (await repo.list()).some((p) => productCategories(p).includes(previous))
      )
        throw new Invalid("Chuyển sản phẩm sang danh mục khác trước khi xóa.");
      await repo.category(previous, next);
    },
    async follow(id: number, input: unknown) {
      if (!Number.isSafeInteger(id) || !(await repo.follow(id, update.parse(input))))
        throw new Invalid("Không tìm thấy yêu cầu.");
    },
  };
}
