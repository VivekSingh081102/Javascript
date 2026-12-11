// Topic: Unit Tests, Assertions, Async Tests, and Mocking with built-in node:test
// Run with: node --test 25-testing-and-code-quality/examples/01-calculator.test.js

"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { calculateDiscountedPrice, submitOrder } = require("./01-calculator-module.js");

describe("calculateDiscountedPrice", () => {
  it("applies percentage discount accurately", () => {
    assert.strictEqual(calculateDiscountedPrice(200, 15), 170);
    assert.strictEqual(calculateDiscountedPrice(99.99, 10), 89.99);
  });

  it("throws RangeError on invalid discount", () => {
    assert.throws(() => calculateDiscountedPrice(100, 150), RangeError);
    assert.throws(() => calculateDiscountedPrice(-10, 10), RangeError);
  });
});

describe("submitOrder (with mock paymentGateway)", () => {
  it("charges computed total via paymentGateway mock and returns receipt", async (t) => {
    const mockGateway = {
      charge: t.mock.fn(async (amount) => ({ id: `rcpt_${amount}` })),
    };

    const result = await submitOrder(
      { items: [{ price: 50, qty: 2 }, { price: 25, qty: 1 }] },
      mockGateway
    );

    assert.deepStrictEqual(result, {
      status: "confirmed",
      total: 125,
      receiptId: "rcpt_125",
    });
    assert.strictEqual(mockGateway.charge.mock.callCount(), 1);
    assert.deepStrictEqual(mockGateway.charge.mock.calls[0].arguments, [125]);
  });

  it("rejects empty orders without calling paymentGateway", async (t) => {
    const mockGateway = { charge: t.mock.fn() };
    await assert.rejects(
      () => submitOrder({ items: [] }, mockGateway),
      /at least one item/
    );
    assert.strictEqual(mockGateway.charge.mock.callCount(), 0);
  });
});
