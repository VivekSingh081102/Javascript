"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { createLedger } = require("../ledger.js");

describe("Project 04: Expense Ledger", () => {
  it("computes income, expense, balance, and category breakdown", () => {
    const ledger = createLedger();
    ledger.add({ description: "Salary", amount: 5000, type: "income", category: "Work" });
    ledger.add({ description: "Groceries", amount: 1200, type: "expense", category: "Food" });
    ledger.add({ description: "Coffee", amount: 300, type: "expense", category: "Food" });

    assert.deepStrictEqual(ledger.summary(), { income: 5000, expense: 1500, balance: 3500 });
    assert.deepStrictEqual(ledger.expenseByCategory(), { Food: 1500 });
  });

  it("rejects non-positive amounts", () => {
    const ledger = createLedger();
    assert.throws(() => ledger.add({ description: "Bad", amount: -5 }), RangeError);
  });
});
