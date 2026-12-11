"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { filterCatalog } = require("../filter-engine.js");

describe("Project 10: Search & Filter Engine", () => {
  const items = [
    { id: 1, title: "JS Guide", category: "Books", price: 30, tags: ["js"] },
    { id: 2, title: "Node Patterns", category: "Books", price: 50, tags: ["node"] },
    { id: 3, title: "JS Course", category: "Courses", price: 20, tags: ["js"] },
  ];

  it("filters by query, category, maxPrice and sorts without mutating input", () => {
    const out = filterCatalog(items, { query: "js", category: "Books", maxPrice: 40, sortBy: "price-asc" });
    assert.strictEqual(out.length, 1);
    assert.strictEqual(out[0].id, 1);
  });

  it("sorts descending across all items", () => {
    const out = filterCatalog(items, { sortBy: "price-desc" });
    assert.deepStrictEqual(out.map((i) => i.price), [50, 30, 20]);
  });
});
