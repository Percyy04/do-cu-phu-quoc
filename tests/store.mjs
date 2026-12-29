import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/infrastructure/catalog.ts";
import { search } from "../src/domain/catalog.ts";
import { submit } from "../src/application/request.ts";
test("Vietnamese search folds accents and respects category", () => {
  assert.equal(
    search(products, "TU lanh duong dong", "Điện lạnh")[0].id,
    "fridge",
  );
  assert.equal(search(products, "tu lanh", "Nội thất").length, 0);
});
const buy = { phone: "0900000000", product: "chair", details: "" };
test("accept purchase and collection requests", () => {
  const rows = [];
  const inbox = { save: (r) => rows.push(r) };
  for (const row of [buy, { ...buy, product: null, details: "Tủ gỗ" }])
    assert.ok(submit(row, products, inbox));
  assert.equal(rows.length, 2);
});
test("invalid requests never reach storage", () => {
  for (const patch of [
    { phone: "012" },
    { product: "unknown" },
    { product: null },
    { details: "x".repeat(601) },
  ]) {
    assert.equal(
      submit({ ...buy, ...patch }, products, { save: () => assert.fail() }),
      false,
    );
  }
});
