import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/infrastructure/catalog.ts";
import { browseCatalog, search } from "../src/domain/catalog.ts";
import { submit } from "../src/application/request.ts";
import { formatPriceInput, parsePriceInput } from "../src/ui/money.ts";
test("Vietnamese search folds accents and respects category", () => {
  assert.equal(
    search(products, "TU lanh duong dong", "Tủ lạnh cũ")[0].id,
    "fridge",
  );
  assert.equal(search(products, "tu lanh", "Bàn ghế & Sofa cũ").length, 0);
});
const buy = { phone: "0900000000", product: "chair", details: "" };
test("accept purchase and collection requests", async () => {
  const rows = [];
  const inbox = { save: (r) => rows.push(r) };
  for (const row of [buy, { ...buy, product: null, details: "Tủ gỗ" }])
    assert.ok(await submit(row, products, inbox));
  assert.equal(rows.length, 2);
  assert.match(rows[0].details, /^Loại hàng: .+/);
  assert.equal(rows[1].details, "Tủ gỗ");
});
test("invalid requests never reach storage", async () => {
  for (const patch of [
    { phone: "012" },
    { product: "unknown" },
    { product: null },
    { details: "x".repeat(601) },
  ]) {
    assert.equal(
      await submit({ ...buy, ...patch }, products, { save: () => assert.fail() }),
      false,
    );
  }
});

test("Catalog combines search, availability and price order without changing stock order", () => {
  const items = [
    { ...products[0], id: "reserved", status: "Giữ chỗ" },
    { ...products[0], id: "hidden", status: "Ẩn" },
    ...products,
  ];
  const filters = { query: "", category: "", inStock: true, sort: "price-asc" };
  assert.deepEqual(
    browseCatalog(items, filters).map(({ id }) => id),
    [
      "chair",
      "home-appliance",
      "wardrobe-wood",
      "homestay-combo",
      "table-set",
      "washer-toshiba",
      "fridge",
      "restaurant-set",
      "fridge-aqua",
      "tv",
      "washer",
      "freezer-sanaky",
      "sample-ac",
      "ac-panasonic",
    ],
  );
  assert.deepEqual(
    browseCatalog(items, { ...filters, query: "tu lanh", inStock: false }).map(
      ({ id }) => id,
    ),
    ["homestay-combo", "reserved", "fridge", "fridge-aqua"],
  );
  assert.equal(items[0].id, "reserved");
});

test("Price input formats thousands with dots and parses cleanly", () => {
  assert.equal(formatPriceInput(""), "");
  assert.equal(formatPriceInput("0"), "0");
  assert.equal(formatPriceInput("001000"), "1.000");
  assert.equal(formatPriceInput("10000"), "10.000");
  assert.equal(formatPriceInput("2350000"), "2.350.000");
  assert.equal(formatPriceInput("99.999.999 đ"), "99.999.999");
  assert.equal(parsePriceInput("2.350.000"), 2350000);
  assert.equal(parsePriceInput("0"), 0);
  assert.ok(Number.isNaN(parsePriceInput("")));
});

test("Product can belong to multiple categories in search and catalog browse", () => {
  const multi = [
    {
      ...products[0],
      id: "multi-freezer",
      category: "Tủ đông - Tủ mát cũ",
      categories: ["Tủ đông - Tủ mát cũ", "Đồ quán ăn & Nhà hàng"],
    },
  ];
  assert.equal(search(multi, "", "Tủ đông - Tủ mát cũ").length, 1);
  assert.equal(search(multi, "", "Đồ quán ăn & Nhà hàng").length, 1);
  assert.equal(search(multi, "", "Máy lạnh cũ").length, 0);
});

test("SEO distinguishes public URLs, filters and reviewed articles", async () => {
  const { pageSeo } = await import("../src/ui/seo.ts");
  const { articles } = await import("../src/ui/articles.ts");
  const { storeUrl } = await import("../src/ui/storeRoutes.ts");
  const config = {
    origin: "https://example.com",
    enabled: true,
    approvedArticles: [],
    sampleIds: [products[0].id],
  };
  const catalog = pageSeo(storeUrl("/san-pham?q=tủ"), config);
  assert.equal(catalog.canonical, "https://example.com/san-pham");
  assert.equal(catalog.indexable, false);
  assert.equal(pageSeo(storeUrl("/thu-mua"), config).indexable, true);
  assert.equal(pageSeo(storeUrl("/gio-hang"), config).indexable, false);
  assert.equal(pageSeo(storeUrl("/san-pham/missing"), config).status, 404);
  const article = articles[0];
  const articleUrl = storeUrl("/bai-viet/" + article.slug);
  assert.equal(
    pageSeo(articleUrl, config, undefined, article).indexable,
    false,
  );
  const reviewed = pageSeo(
    articleUrl,
    { ...config, approvedArticles: [article.slug] },
    undefined,
    article,
  );
  assert.equal(reviewed.indexable, true);
  assert.ok(
    reviewed.schema["@graph"].some((entry) => entry["@type"] === "Article"),
  );
  assert.ok(
    reviewed.schema["@graph"].every((entry) => entry["@type"] !== "FAQPage"),
  );
  const sample = products[0];
  const productUrl = storeUrl("/san-pham/" + sample.id);
  assert.equal(pageSeo(productUrl, config, sample).indexable, false);
  const live = pageSeo(productUrl, { ...config, sampleIds: [] }, sample);
  assert.ok(
    live.schema["@graph"].some((entry) => entry["@type"] === "Product"),
  );
});

test("Shared lead/category/timestamp helpers handle edge cases", async () => {
  const {
    formatLeadDetails,
    formatProductCategories,
    parseLeadDetails,
  } = await import("../src/domain/catalog.ts");
  const { parseLeadTime } = await import("../src/ui/admin/leadFormat.ts");

  assert.equal(formatProductCategories(null, null), null);
  assert.equal(
    formatProductCategories("Tủ lạnh cũ", JSON.stringify(["Tủ lạnh cũ", "Điện lạnh"])),
    "Tủ lạnh cũ, Điện lạnh",
  );
  assert.equal(formatProductCategories("Tủ lạnh cũ", "{bad-json"), "Tủ lạnh cũ");

  const combined = formatLeadDetails("Máy giặt cũ", "LG 9kg, Dương Đông");
  assert.deepEqual(parseLeadDetails(combined), {
    category: "Máy giặt cũ",
    body: "LG 9kg, Dương Đông",
  });
  assert.deepEqual(parseLeadDetails("Loại hàng: Máy lạnh cũ"), {
    category: "Máy lạnh cũ",
    body: "",
  });
  assert.deepEqual(parseLeadDetails("Loại hàng: Cũ", "Mới từ DB"), {
    category: "Mới từ DB",
    body: "",
  });
  assert.deepEqual(parseLeadDetails("Bàn gỗ cũ"), {
    category: "",
    body: "Bàn gỗ cũ",
  });

  const sqliteTs = parseLeadTime("2027-01-02 15:00:00");
  const isoTs = parseLeadTime("2027-01-02T15:00:00Z");
  assert.ok(!Number.isNaN(sqliteTs));
  assert.equal(sqliteTs, isoTs);
});
