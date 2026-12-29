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
export interface Repository {
  list(): Product[];
  categories(): string[];
  requests(): Lead[];
  hasImage(url: string): boolean;
  save(product: Product): void;
  remove(id: string): void;
  category(previous: string, next: string): void;
  follow(id: number, data: Pick<Lead, "status" | "note">): boolean;
}
export class Invalid extends Error {}
export function manage(repo: Repository) {
  function existing(id: string) {
    const product = repo.list().find((p) => p.id === id);
    if (!product) throw new Invalid("Sản phẩm không còn tồn tại.");
    return product;
  }
  return {
    dashboard(): Dashboard {
      return {
        products: repo.list(),
        categories: repo.categories(),
        requests: repo.requests(),
      };
    },
    save(input: unknown, id?: string) {
      if (id) existing(id);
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
      const existingCats = repo.categories();
      if (!cats.length || cats.some((c) => !existingCats.includes(c)))
        throw new Invalid("Chọn ít nhất một danh mục hiện có.");
      if (
        data.images.some((url) => !repo.hasImage(url)) ||
        new Set(data.images).size !== data.images.length
      )
        throw new Invalid("Ảnh không hợp lệ hoặc trùng lặp.");
      repo.save({
        ...data,
        category: cats[0],
        categories: cats,
        id: id ?? crypto.randomUUID(),
      });
    },
    remove(id: string) {
      existing(id);
      repo.remove(id);
    },
    category(input: unknown) {
      const { previous, next } = z
        .object({
          previous: z.union([z.literal(""), label]),
          next: z.union([z.literal(""), label]),
        })
        .parse(input);
      const names = repo.categories();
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
        repo.list().some((p) => productCategories(p).includes(previous))
      )
        throw new Invalid("Chuyển sản phẩm sang danh mục khác trước khi xóa.");
      repo.category(previous, next);
    },
    follow(id: number, input: unknown) {
      if (!Number.isSafeInteger(id) || !repo.follow(id, update.parse(input)))
        throw new Invalid("Không tìm thấy yêu cầu.");
    },
  };
}
