// Project 04: Expense Tracker Ledger (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ExpenseLedger = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createLedger(initial = []) {
    let entries = initial.map((e) => ({ ...e }));
    let nextId = entries.reduce((m, e) => Math.max(m, e.id), 0) + 1;

    return {
      add({ description, amount, type = "expense", category = "General" }) {
        const desc = String(description ?? "").trim();
        const num = Number(amount);
        if (!desc) throw new Error("Description is required");
        if (!Number.isFinite(num) || num <= 0) throw new RangeError("Amount must be > 0");
        if (type !== "income" && type !== "expense") throw new Error("Invalid type");

        const entry = { id: nextId++, description: desc, amount: Number(num.toFixed(2)), type, category };
        entries = [...entries, entry];
        return entry;
      },
      remove(id) {
        entries = entries.filter((e) => e.id !== id);
      },
      summary() {
        return entries.reduce(
          (acc, e) => {
            if (e.type === "income") acc.income += e.amount;
            else acc.expense += e.amount;
            acc.balance = Number((acc.income - acc.expense).toFixed(2));
            return acc;
          },
          { income: 0, expense: 0, balance: 0 }
        );
      },
      expenseByCategory() {
        return entries
          .filter((e) => e.type === "expense")
          .reduce((acc, e) => {
            acc[e.category] = Number(((acc[e.category] ?? 0) + e.amount).toFixed(2));
            return acc;
          }, {});
      },
      all: () => [...entries],
    };
  }

  return { createLedger };
});
