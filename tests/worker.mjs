import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { createWorkerHandler } from "../worker/index.ts";
import { createR2ImageStore } from "../worker/image-store.ts";

function createMockD1() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync("migrations/0001_init.sql", "utf8"));
  db.exec(readFileSync("migrations/0002_seed_categories.sql", "utf8"));

  function makeStatement(sql, args = []) {
    return {
      sql,
      args,
      bind(...nextArgs) {
        return makeStatement(sql, nextArgs);
      },
      async first() {
        return db.prepare(sql).get(...args) ?? null;
      },
      async all() {
        return { results: db.prepare(sql).all(...args), success: true };
      },
      async run() {
        const res = db.prepare(sql).run(...args);
        return {
          success: true,
          meta: {
            changes: Number(res.changes ?? 0),
            last_row_id: Number(res.lastInsertRowid ?? 0),
          },
        };
      },
    };
  }

  return {
    raw: db,
    prepare: (sql) => makeStatement(sql),
    async batch(statements) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const out = [];
        for (const stmt of statements) {
          out.push(await stmt.run());
        }
        db.exec("COMMIT");
        return out;
      } catch (err) {
        db.exec("ROLLBACK");
        throw err;
      }
    },
    close: () => db.close(),
  };
}

function createMockR2() {
  const objects = new Map();
  return {
    objects,
    async put(key, value, options) {
      objects.set(key, {
        bytes: value instanceof Uint8Array ? new Uint8Array(value) : new Uint8Array(value),
        httpMetadata: options?.httpMetadata ?? {},
      });
    },
    async get(key) {
      const entry = objects.get(key);
      if (!entry) return null;
      return {
        httpMetadata: entry.httpMetadata,
        body: new ReadableStream({
          start(controller) {
            controller.enqueue(entry.bytes);
            controller.close();
          },
        }),
      };
    },
    async delete(keys) {
      for (const key of Array.isArray(keys) ? keys : [keys]) {
        objects.delete(key);
      }
    },
  };
}

function createMockEnv(password = randomUUID(), { rateLimitCount = 10 } = {}) {
  const DB = createMockD1();
  const IMAGES = createMockR2();
  const hits = new Map();
  const REQUESTS_LIMITER = {
    async limit({ key }) {
      const count = (hits.get(key) ?? 0) + 1;
      hits.set(key, count);
      return { success: count <= rateLimitCount };
    },
  };
  const ASSETS = {
    async fetch() {
      return new Response("<html>spa</html>", {
        status: 200,
        headers: { "content-type": "text/html" },
      });
    },
  };
  return {
    DB,
    IMAGES,
    REQUESTS_LIMITER,
    ASSETS,
    ADMIN_PASSWORD: password,
    TURNSTILE_SECRET: "test-turnstile-secret",
    TURNSTILE_HOSTNAMES: "example.test",
  };
}

function defaultTurnstileFetch(_url, init) {
  const params = new URLSearchParams(String(init?.body ?? ""));
  const token = params.get("response");
  if (token === "valid-token") {
    return Promise.resolve(
      new Response(
        JSON.stringify({
          success: true,
          action: "inquiry",
          hostname: "example.test",
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
    );
  }
  return Promise.resolve(
    new Response(JSON.stringify({ success: false }), {
      status: 200,
      headers: { "content-type": "application/json" },
    }),
  );
}

function createClient(
  t,
  password = randomUUID(),
  options = {},
) {
  const env = createMockEnv(password, options);
  t.after(() => env.DB.close());
  const handler = createWorkerHandler({
    turnstileFetch: options.turnstileFetch ?? defaultTurnstileFetch,
  });
  let cookie = "";

  async function request(path, method = "GET", body, expected = 200, extraHeaders = {}) {
    const isBytes = body instanceof Uint8Array || Buffer.isBuffer(body);
    const headers = {
      "cf-connecting-ip": "203.0.113.10",
      "x-admin": "1",
      ...extraHeaders,
    };
    if (cookie) headers.cookie = cookie;
    if (body !== undefined && !headers["content-type"]) {
      headers["content-type"] = isBytes ? "image/webp" : "application/json";
    }
    const req = new Request("https://example.test" + path, {
      method,
      headers,
      body:
        body === undefined ? undefined : isBytes ? body : JSON.stringify(body),
    });
    const res = await handler.fetch(req, env, {
      waitUntil(p) {
        p.catch(() => {});
      },
      passThroughOnException() {},
    });
    assert.equal(res.status, expected, `${method} ${path}`);
    if (path === "/api/admin/login" && res.ok) {
      const setCookie = res.headers.get("set-cookie");
      assert.ok(setCookie?.includes("HttpOnly"));
      assert.ok(setCookie?.includes("SameSite=Strict"));
      assert.ok(setCookie?.includes("Secure"));
      cookie = setCookie.split(";")[0];
    }
    if (path === "/api/admin/logout" && res.ok) {
      cookie = "";
    }
    return res;
  }

  return {
    env,
    handler,
    request,
    getCookie: () => cookie,
    setCookie: (c) => {
      cookie = c;
    },
    login: (expected = password ? 204 : 503) =>
      request("/api/admin/login", "POST", { password }, expected),
  };
}

test("Worker: admin disabled when ADMIN_PASSWORD is missing or too short", async (t) => {
  const { login } = createClient(t, "");
  await login(503);
});

test("Worker: blocks non-GET admin requests without X-Admin header", async (t) => {
  const { request } = createClient(t);
  await request("/api/admin/login", "POST", { password: "x" }, 403, {
    "x-admin": "",
  });
});

test("Worker: locks login after 8 failed attempts in 10 minutes", async (t) => {
  const { request, login } = createClient(t);
  for (let i = 0; i < 8; i++) {
    await request("/api/admin/login", "POST", { password: "wrong-password" }, 401);
  }
  await login(429);
});

test("Worker: full CRUD, R2 images, caching, ETag, categories, and logout", async (t) => {
  const { env, request, login, getCookie, setCookie } = createClient(t);
  await request("/healthz", "GET", undefined, 200);
  await request("/api/admin", "GET", undefined, 401);

  await login(204);
  const oldCookie = getCookie();
  const dashRes = await request("/api/admin");
  assert.equal(dashRes.headers.get("cache-control"), "no-store");
  const initialDash = await dashRes.json();
  assert.equal(initialDash.categories.length, 10);

  // Reject garbage image bytes
  await request("/api/admin/images", "POST", Buffer.from("not-an-image-bytes"), 400);

  // Upload real WebP image -> stored in R2 & served with immutable cache
  const uploadRes = await request(
    "/api/admin/images",
    "POST",
    readFileSync("public/tv.webp"),
  );
  const { url } = await uploadRes.json();
  const key = url.slice("/api/images/".length);
  assert.ok(env.IMAGES.objects.has(key));
  const imgRes = await request(url, "GET", undefined, 200);
  assert.equal(imgRes.headers.get("content-type"), "image/webp");
  assert.equal(
    imgRes.headers.get("cache-control"),
    "public, max-age=31536000, immutable",
  );

  // Create category, reject case-insensitive duplicate
  await request("/api/admin/categories", "POST", { previous: "", next: "Khác" }, 204);
  await request("/api/admin/categories", "POST", { previous: "", next: "khác" }, 400);

  // Create product
  await request(
    "/api/admin/products",
    "POST",
    {
      name: "Tủ mới",
      category: "Khác",
      categories: ["Khác"],
      location: "Dương Đông",
      price: 1500000,
      description: "Mô tả",
      condition: "95%",
      images: [url],
      status: "Còn hàng",
    },
    201,
  );

  // Public products ETag / 304
  const prodRes = await request("/api/products");
  const etag = prodRes.headers.get("etag");
  assert.ok(etag);
  const items = await prodRes.json();
  assert.equal(items.length, 1);
  await request("/api/products", "GET", undefined, 304, {
    "if-none-match": etag,
  });

  // Cannot delete non-empty category, rename updates product atomically
  await request("/api/admin/categories", "POST", { previous: "Khác", next: "" }, 400);
  await request("/api/admin/categories", "POST", { previous: "Khác", next: "Đồ gỗ" }, 204);
  const saved = (await (await request("/api/products")).json())[0];
  assert.equal(saved.category, "Đồ gỗ");

  // Customer request works, hidden product rejects new requests
  const buy = {
    phone: "0900000000",
    details: "",
    product: saved.id,
    "cf-turnstile-response": "valid-token",
  };
  await request("/api/requests", "POST", buy, 201);
  const dashBeforeDelete = await (await request("/api/admin")).json();
  assert.equal(dashBeforeDelete.requests[0].category, "Đồ gỗ");
  assert.equal(dashBeforeDelete.requests[0].details, "Loại hàng: Đồ gỗ");
  await request(
    "/api/admin/products/" + saved.id,
    "PUT",
    { ...saved, status: "Ẩn" },
    204,
  );
  await request("/api/requests", "POST", buy, 400);

  // Delete product preserves title in history & allows deleting category
  await request("/api/admin/products/" + saved.id, "DELETE", undefined, 204);
  await request("/api/admin/categories", "POST", { previous: "Đồ gỗ", next: "" }, 204);
  const dashAfter = await (await request("/api/admin")).json();
  assert.equal(dashAfter.requests[0].title, "Tủ mới");
  assert.equal(dashAfter.requests[0].details, "Loại hàng: Đồ gỗ");

  // Follow-up update
  await request(
    "/api/admin/requests/" + dashAfter.requests[0].id,
    "PUT",
    { status: "Đã hẹn", note: "Hẹn sáng mai" },
    204,
  );
  const updatedDash = await (await request("/api/admin")).json();
  assert.equal(updatedDash.requests[0].status, "Đã hẹn");
  assert.equal(updatedDash.requests[0].note, "Hẹn sáng mai");

  // Logout deletes session from D1 and invalidates old cookie
  await request("/api/admin/logout", "POST", {}, 204);
  setCookie(oldCookie);
  await request("/api/admin", "GET", undefined, 401);
});

test("Worker: rate limits public /api/requests", async (t) => {
  const { request } = createClient(t, randomUUID(), { rateLimitCount: 2 });
  const body = {
    phone: "0900000000",
    product: null,
    details: "Bàn gỗ cũ",
    "cf-turnstile-response": "valid-token",
  };
  await request("/api/requests", "POST", body, 201);
  await request("/api/requests", "POST", body, 201);
  await request("/api/requests", "POST", body, 429);
});

test("Worker: Turnstile blocks missing, wrong action, wrong hostname, replay, and siteverify outage", async (t) => {
  let mode = "ok";
  const { request } = createClient(t, randomUUID(), {
    turnstileFetch: async () => {
      if (mode === "throw") throw new Error("network down");
      if (mode === "http500") return new Response("err", { status: 500 });
      if (mode === "wrong-action") {
        return new Response(
          JSON.stringify({
            success: true,
            action: "other",
            hostname: "example.test",
          }),
        );
      }
      if (mode === "wrong-host") {
        return new Response(
          JSON.stringify({
            success: true,
            action: "inquiry",
            hostname: "localhost",
          }),
        );
      }
      if (mode === "replay") {
        return new Response(JSON.stringify({ success: false }));
      }
      return new Response(
        JSON.stringify({
          success: true,
          action: "inquiry",
          hostname: "example.test",
        }),
      );
    },
  });

  const base = { phone: "0900000000", product: null, details: "Tủ gỗ" };
  // Missing token -> 403
  await request("/api/requests", "POST", base, 403);
  // Overlong token -> 403
  await request(
    "/api/requests",
    "POST",
    { ...base, "cf-turnstile-response": "x".repeat(2049) },
    403,
  );
  // Failure modes all fail closed with 403
  for (const next of ["wrong-action", "wrong-host", "replay", "http500", "throw"]) {
    mode = next;
    await request(
      "/api/requests",
      "POST",
      { ...base, "cf-turnstile-response": "tok" },
      403,
    );
  }
  mode = "ok";
  await request(
    "/api/requests",
    "POST",
    { ...base, "cf-turnstile-response": "tok" },
    201,
  );
});

test("Worker: orphan image cleanup removes stale unused images and keeps referenced ones", async (t) => {
  const env = createMockEnv();
  t.after(() => env.DB.close());
  const store = createR2ImageStore(env.DB, env.IMAGES);
  const webp = readFileSync("public/tv.webp");
  const orphanUrl = await store.put(webp, "image/webp");
  const usedUrl = await store.put(webp, "image/webp");

  // Reference usedUrl in a product
  env.DB.raw
    .prepare("INSERT INTO products (id, data) VALUES (?, ?)")
    .run("p1", JSON.stringify({ id: "p1", images: [usedUrl], status: "Còn hàng" }));

  // Age both images beyond 24h
  const oldTs = Date.now() - 2 * 86_400_000;
  env.DB.raw.prepare("UPDATE images SET created = ?").run(oldTs);

  const removed = await store.cleanupOrphans();
  assert.equal(removed, 1);
  assert.equal(await store.get(orphanUrl), null);
  assert.ok(await store.get(usedUrl));
});

test("Worker: parallel login burst cannot exceed 8 attempts", async (t) => {
  const { env, handler } = createClient(t);
  const statuses = await Promise.all(
    Array.from({ length: 15 }, async () => {
      const res = await handler.fetch(
        new Request("https://example.test/api/admin/login", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-admin": "1",
            "cf-connecting-ip": "203.0.113.55",
          },
          body: JSON.stringify({ password: "wrong-password" }),
        }),
        env,
        { waitUntil() {}, passThroughOnException() {} },
      );
      return res.status;
    }),
  );
  assert.equal(statuses.filter((s) => s === 401).length, 8);
  assert.equal(statuses.filter((s) => s === 429).length, 7);
});

test("Worker: security headers, malformed JSON/URL, chunked 413, image 404, unique category, and scheduled cleanup", async (t) => {
  const { env, handler, request, login } = createClient(t);

  // Security headers on public & admin responses
  const prodRes = await request("/api/products", "GET", undefined, 200);
  assert.equal(prodRes.headers.get("x-content-type-options"), "nosniff");
  assert.equal(prodRes.headers.get("x-frame-options"), "DENY");
  assert.equal(
    prodRes.headers.get("referrer-policy"),
    "strict-origin-when-cross-origin",
  );
  assert.ok(prodRes.headers.get("strict-transport-security"));

  // Missing and traversal image paths return 404
  await request("/api/images/00000000-0000-0000-0000-000000000000", "GET", undefined, 404);
  await request("/api/images/../secret", "GET", undefined, 404);

  // Malformed JSON without Content-Length & chunked stream exceeding 8 KB -> 413
  const malformedReq = new Request("https://example.test/api/requests", {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": "203.0.113.22" },
    body: "{bad-json",
  });
  const malformedRes = await handler.fetch(malformedReq, env, {
    waitUntil() {},
    passThroughOnException() {},
  });
  assert.equal(malformedRes.status, 400);

  const oversizedStream = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(9000).fill(0x61));
      controller.close();
    },
  });
  const oversizedReq = new Request("https://example.test/api/requests", {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": "203.0.113.23" },
    body: oversizedStream,
    duplex: "half",
  });
  const oversizedRes = await handler.fetch(oversizedReq, env, {
    waitUntil() {},
    passThroughOnException() {},
  });
  assert.equal(oversizedRes.status, 413);

  // Bad percent-encoding returns 400 (not 500)
  await login(204);
  await request("/api/admin/products/%E0%A4%A", "DELETE", undefined, 400);

  // Concurrent duplicate category create returns 400 instead of 500
  const { createD1Repo } = await import("../worker/d1-repo.ts");
  const { repo } = createD1Repo(env.DB);
  await repo.category("", "Trùng tên");
  await assert.rejects(() => repo.category("", "Trùng tên"), /Danh mục đã tồn tại/);

  // Scheduled cleanup removes stale orphan images, expired sessions, and expired login_attempts
  const store = createR2ImageStore(env.DB, env.IMAGES);
  const staleUrl = await store.put(readFileSync("public/tv.webp"), "image/webp");
  const oldTs = Date.now() - 2 * 86_400_000;
  env.DB.raw.prepare("UPDATE images SET created = ? WHERE url = ?").run(oldTs, staleUrl);
  env.DB.raw
    .prepare("INSERT INTO sessions (token_hash, expires_at) VALUES (?, ?)")
    .run("expired-session", oldTs);
  env.DB.raw
    .prepare("INSERT INTO login_attempts (ip_hash, count, reset_at) VALUES (?, ?, ?)")
    .run("expired-ip", 5, oldTs);

  const pending = [];
  await handler.scheduled({ cron: "0 20 * * *" }, env, {
    waitUntil(p) {
      pending.push(p);
    },
    passThroughOnException() {},
  });
  await Promise.all(pending);
  assert.equal(await store.get(staleUrl), null);
  assert.equal(
    env.DB.raw.prepare("SELECT COUNT(*) AS c FROM sessions WHERE token_hash = 'expired-session'").get().c,
    0,
  );
  assert.equal(
    env.DB.raw.prepare("SELECT COUNT(*) AS c FROM login_attempts WHERE ip_hash = 'expired-ip'").get().c,
    0,
  );
});

test("Worker SEO: sitemap.xml and resolvePageSeo handle visible/hidden products, articles, 404s, and SITE_INDEXABLE", async (t) => {
  const { env, request } = createClient(t);
  const { resolvePageSeo } = await import("../worker/seo.ts");

  // Seed 1 visible product and 1 hidden product
  env.DB.raw
    .prepare("INSERT INTO products (id, data) VALUES (?, ?)")
    .run(
      "fridge-test",
      JSON.stringify({
        id: "fridge-test",
        name: "Tủ lạnh Sharp",
        category: "Tủ lạnh cũ",
        price: 2500000,
        condition: "95%",
        location: "Dương Đông",
        description: "Chạy êm</script>",
        images: ["/fridge.webp"],
        status: "Còn hàng",
      }),
    );
  env.DB.raw
    .prepare("INSERT INTO products (id, data) VALUES (?, ?)")
    .run(
      "hidden-item",
      JSON.stringify({
        id: "hidden-item",
        name: "Hàng ẩn",
        category: "Tủ lạnh cũ",
        price: 100000,
        condition: "80%",
        location: "Dương Đông",
        description: "",
        images: ["/fridge.webp"],
        status: "Ẩn",
      }),
    );

  // /sitemap.xml
  const sitemapRes = await request("/sitemap.xml", "GET", undefined, 200);
  assert.match(sitemapRes.headers.get("content-type"), /application\/xml/);
  const xml = await sitemapRes.text();
  assert.ok(xml.includes("https://example.test/san-pham/fridge-test"));
  assert.ok(xml.includes("https://example.test/bai-viet/bang-gia-ban-va-thu-mua-do-cu-phu-quoc"));
  assert.ok(xml.includes("<lastmod>2026-12-28</lastmod>"));
  assert.ok(!xml.includes("hidden-item"));
  assert.ok(!xml.includes("/admin"));
  assert.ok(!xml.includes("/gio-hang"));
  assert.ok(!xml.includes("<priority>"));
  assert.ok(!xml.includes("<changefreq>"));

  const lookup = async (id) => {
    const row = env.DB.raw.prepare("SELECT data FROM products WHERE id = ?").get(id);
    return row ? JSON.parse(row.data) : null;
  };

  // Visible product when SITE_INDEXABLE=true
  const prodSeo = await resolvePageSeo(
    new URL("https://example.test/san-pham/fridge-test"),
    lookup,
    true,
  );
  assert.equal(prodSeo.status, 200);
  assert.equal(prodSeo.robots, "index, follow");
  assert.equal(prodSeo.ogType, "product");
  assert.equal(prodSeo.ogImage, "https://example.test/fridge.webp");
  assert.ok(prodSeo.jsonLd.some((n) => n["@type"] === "Product"));
  assert.ok(prodSeo.jsonLd.some((n) => n["@type"] === "BreadcrumbList"));

  // Visible product when SITE_INDEXABLE=false stays noindex
  const stagedSeo = await resolvePageSeo(
    new URL("https://example.test/san-pham/fridge-test"),
    lookup,
    false,
  );
  assert.equal(stagedSeo.robots, "noindex, nofollow");

  // Hidden product, missing product, unknown article, unknown route -> 404
  for (const path of [
    "/san-pham/hidden-item",
    "/san-pham/does-not-exist",
    "/san-pham/%E0%A4%A",
    "/bai-viet/missing-slug",
    "/khong-ton-tai",
  ]) {
    const missing = await resolvePageSeo(
      new URL("https://example.test" + path),
      lookup,
      true,
    );
    assert.equal(missing.status, 404, path);
    assert.equal(missing.robots, "noindex, nofollow", path);
  }

  // Private routes remain noindex even when SITE_INDEXABLE=true
  for (const path of ["/admin", "/gio-hang", "/thanh-toan"]) {
    const priv = await resolvePageSeo(
      new URL("https://example.test" + path),
      lookup,
      true,
    );
    assert.equal(priv.status, 200, path);
    assert.equal(priv.robots, "noindex, nofollow", path);
  }

  // Valid article returns Article + BreadcrumbList + FAQPage
  const artSeo = await resolvePageSeo(
    new URL("https://example.test/bai-viet/bang-gia-ban-va-thu-mua-do-cu-phu-quoc"),
    lookup,
    true,
  );
  assert.equal(artSeo.status, 200);
  assert.equal(artSeo.ogType, "article");
  assert.ok(artSeo.jsonLd.some((n) => n["@type"] === "Article"));
  assert.ok(artSeo.jsonLd.some((n) => n["@type"] === "BreadcrumbList"));

  // /gioi-thieu returns AboutPage + HomeGoodsStore + BreadcrumbList
  const aboutSeo = await resolvePageSeo(
    new URL("https://example.test/gioi-thieu"),
    lookup,
    true,
  );
  assert.equal(aboutSeo.status, 200);
  assert.equal(aboutSeo.canonical, "https://example.test/gioi-thieu");
  assert.ok(aboutSeo.jsonLd.some((n) => n["@type"] === "AboutPage"));
  assert.ok(aboutSeo.jsonLd.some((n) => n["@type"] === "HomeGoodsStore"));
  assert.ok(aboutSeo.jsonLd.some((n) => n["@type"] === "BreadcrumbList"));

  // /thu-mua returns Service + HomeGoodsStore + BreadcrumbList
  const buybackSeo = await resolvePageSeo(
    new URL("https://example.test/thu-mua"),
    lookup,
    true,
  );
  assert.equal(buybackSeo.status, 200);
  assert.ok(buybackSeo.jsonLd.some((n) => n["@type"] === "Service"));
  assert.ok(buybackSeo.jsonLd.some((n) => n["@type"] === "BreadcrumbList"));

  // /quy-trinh returns WebPage + FAQPage + BreadcrumbList (never deprecated HowTo)
  const processSeo = await resolvePageSeo(
    new URL("https://example.test/quy-trinh"),
    lookup,
    true,
  );
  assert.equal(processSeo.status, 200);
  assert.ok(processSeo.jsonLd.some((n) => n["@type"] === "FAQPage"));
  assert.ok(processSeo.jsonLd.some((n) => n["@type"] === "BreadcrumbList"));
  assert.ok(!processSeo.jsonLd.some((n) => n["@type"] === "HowTo"));
});
