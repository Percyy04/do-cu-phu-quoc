import { Invalid } from "../src/application/manage.ts";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = new Set([
  "image/webp",
  "image/png",
  "image/jpeg",
]);

const IMAGE_PREFIX = "/api/images/";
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ORPHAN_TTL_MS = 86_400_000;
const CLEANUP_BATCH_LIMIT = 100;

export function detectImageType(bytes: Uint8Array): string | null {
  if (bytes.byteLength < 12) return null;
  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  return null;
}

export interface StoredImage {
  body: ReadableStream<Uint8Array>;
  contentType: string;
}

export interface ImageStore {
  put(bytes: Uint8Array, declaredType: string): Promise<string>;
  get(url: string): Promise<StoredImage | null>;
  cleanupOrphans(now?: number): Promise<number>;
}

function keyFromUrl(url: string): string | null {
  if (!url.startsWith(IMAGE_PREFIX)) return null;
  const key = url.slice(IMAGE_PREFIX.length);
  return UUID_RE.test(key) ? key : null;
}

export function createR2ImageStore(
  db: D1Database,
  bucket: R2Bucket,
): ImageStore {
  return {
    async put(bytes, declaredType) {
      const detected = detectImageType(bytes);
      if (!detected || !ALLOWED_IMAGE_TYPES.has(declaredType) || detected !== declaredType) {
        throw new Invalid("Ảnh không hợp lệ. Chỉ chấp nhận JPG, PNG hoặc WebP.");
      }
      const key = crypto.randomUUID();
      const url = IMAGE_PREFIX + key;
      await bucket.put(key, bytes, {
        httpMetadata: {
          contentType: detected,
          cacheControl: "public, max-age=31536000, immutable",
        },
      });
      try {
        await db
          .prepare(
            "INSERT INTO images (url, content_type, created) VALUES (?, ?, ?)",
          )
          .bind(url, detected, Date.now())
          .run();
      } catch (error) {
        await bucket.delete(key).catch(() => {});
        throw error;
      }
      return url;
    },

    async get(url) {
      const key = keyFromUrl(url);
      if (!key) return null;
      const object = await bucket.get(key);
      if (!object) return null;
      return {
        body: object.body,
        contentType: object.httpMetadata?.contentType || "image/webp",
      };
    },

    async cleanupOrphans(now = Date.now()) {
      const cutoff = now - ORPHAN_TTL_MS;
      const { results } = await db
        .prepare(
          `SELECT url FROM images
           WHERE created < ?
             AND url NOT IN (
               SELECT j.value FROM products p, json_each(p.data, '$.images') j
             )
           LIMIT ?`,
        )
        .bind(cutoff, CLEANUP_BATCH_LIMIT)
        .all<{ url: string }>();
      if (!results.length) return 0;

      const keys = results
        .map((r) => keyFromUrl(r.url))
        .filter((k): k is string => k !== null);
      if (keys.length) {
        await bucket.delete(keys);
      }

      const placeholders = results.map(() => "?").join(",");
      await db
        .prepare(`DELETE FROM images WHERE url IN (${placeholders})`)
        .bind(...results.map((r) => r.url))
        .run();
      return results.length;
    },
  };
}
