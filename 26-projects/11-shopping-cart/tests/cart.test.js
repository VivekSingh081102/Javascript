"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { createCart } = require("../cart.js");

describe("Project 11: Shopping Cart", () => {
  it("calculates subtotal, promo discount, tax, and total accurately", () => {
    const cart = createCart({ taxRate: 0.1 });
    cart.addItem({ id: 1, name: "Book", price: 49.99 }, 2);
    cart.applyPromo("SAVE10");
    const s = cart.getSummary();
    assert.deepStrictEqual(
      { subtotal: s.subtotal, discount: s.discount, tax: s.tax, total: s.total },
      { subtotal: 99.98, discount: 10, tax: 9, total: 98.98 }
    );
  });

  it("removes items when quantity drops to zero", () => {
    const cart = createCart();
    cart.addItem({ id: 1, name: "Pen", price: 5 }, 1);
    cart.updateQty(1, 0);
    assert.strictEqual(cart.getSummary().items.length, 0);
  });
});
