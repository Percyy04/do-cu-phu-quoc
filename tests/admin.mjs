import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { createApi } from "../src/infrastructure/api.ts";

async function setup(t, password = randomUUID()) {
  const server = createApi(":memory:", password).listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  let cookie = "";
  async function request(path, method = "GET", body, expected = 200) {
    const res = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/" + path,
      {
        method,
        headers: {
          cookie,
          "X-Admin": "1",
          "Content-Type": Buffer.isBuffer(body)
            ? "image/webp"
            : "application/json",
        },
        body: Buffer.isBuffer(body) ? body : JSON.stringify(body),
      },
    );
    assert.equal(res.status, expected, path);
    if (path === "admin/login" && res.ok)
      cookie = res.headers.get("set-cookie").split(";")[0];
    return res.headers.get("content-type")?.includes("application/json")
      ? res.json()
      : null;
  }
  return {
    request,
    login: () =>
      request("admin/login", "POST", { password }, password ? 204 : 503),
  };
}
test("Admin disabled without secret", async (t) => {
  const { login } = await setup(t, "");
  await login();
});
test("Session gates dashboard and writes, logout invalidates old cookie", async (t) => {
  const { request, login } = await setup(t);
  await request("admin", "GET", undefined, 401);
  await request("admin/products/tv", "DELETE", undefined, 401);
  await request("admin/login", "POST", { password: "wrong" }, 401);
  await login();
  await request("admin");
  await request("admin/logout", "POST", {}, 204);
  await request("admin", "GET", undefined, 401);
});
test("Categories, cover image, inventory and inquiry history", async (t) => {
  const { request, login } = await setup(t);
  await login();
  const category = (previous, next, status = 204) =>
    request("admin/categories", "POST", { previous, next }, status);
  await category("", "Khác");
  await category("", "khác", 400);
  await request("admin/images", "POST", Buffer.from("invalid"), 400);
  const { url } = await request(
    "admin/images",
    "POST",
    readFileSync("public/tv.webp"),
  );
  await request(url.slice(5));
  const sample = (await request("products"))[0];
  const item = { ...sample, category: "Khác", images: [url], name: "Tủ mới" };
  await request("admin/products", "POST", { ...item, price: -1 }, 400);
  await request("admin/products", "POST", item, 201);
  await category("Khác", "", 400);
  await category("Khác", "Đồ gỗ");
  const saved = (await request("products"))[0];
  assert.equal(saved.category, "Đồ gỗ");
  assert.notEqual(saved.id, sample.id);
  const buy = { phone: "0900000000", details: "", product: saved.id };
  await request("requests", "POST", buy, 201);
  for (const status of ["Giữ chỗ", "Đã bán", "Ẩn"]) {
    await request(
      "admin/products/" + saved.id,
      "PUT",
      { ...saved, status },
      204,
    );
    await request("requests", "POST", buy, 400);
  }
  assert.equal(
    (await request("products")).some((p) => p.id === saved.id),
    false,
  );
  await request("admin/products/" + saved.id, "DELETE", undefined, 204);
  await category("Đồ gỗ", "");
  await request(
    "requests",
    "POST",
    { ...buy, product: null, details: "Ghế gỗ" },
    201,
  );
  const [lead, old] = (await request("admin")).requests;
  assert.equal(old.title, item.name);
  const update = { status: "Đã hẹn", note: "Hẹn sáng" };
  await request("admin/requests/" + lead.id, "PUT", update, 204);
  assert.deepEqual((await request("admin")).requests[0], {
    ...lead,
    ...update,
  });
});

test("Existing requests survive upgrade and reopening", async (t) => {
  const { DatabaseSync } = await import("node:sqlite");
  const { connect } = await import("../src/infrastructure/sqlite.ts");
  const { mkdtempSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const folder = mkdtempSync(join(tmpdir(), "pq-migration-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const path = join(folder, "test.db");
  const legacy = new DatabaseSync(path);
  legacy.exec(
    "CREATE TABLE requests(id INTEGER PRIMARY KEY, phone TEXT, product TEXT, details TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP); INSERT INTO requests(phone,product,details) VALUES ('0900000000','tv','')",
  );
  legacy.close();
  const first = connect(path).repo;
  assert.equal(first.requests()[0].status, "Mới");
  first.follow(1, { status: "Hoàn tất", note: "Đã gọi" });
  first.remove("tv");
  const again = connect(path).repo;
  assert.equal(again.requests()[0].note, "Đã gọi");
  assert.equal(
    again.list().some((p) => p.id === "tv"),
    false,
  );
});

test("Production catalog starts empty and retains real requests", async (t) => {
  const { connect } = await import("../src/infrastructure/sqlite.ts");
  const { mkdtempSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const directory = mkdtempSync(join(tmpdir(), "pq-production-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const path = join(directory, "marketplace.db");
  const first = connect(path, false);
  assert.deepEqual(first.repo.list(), []);
  assert.ok(first.repo.categories().length > 0);
  first.inbox.save({
    phone: "0900000000",
    product: null,
    details: "Bàn gỗ ở An Thới",
  });
  const reopened = connect(path, false);
  assert.deepEqual(reopened.repo.list(), []);
  assert.equal(reopened.repo.requests()[0].details, "Bàn gỗ ở An Thới");
});
