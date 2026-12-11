# Project 04: Expense Tracker

## Problem Statement
Build an income and expense tracker that records transactions with categories, computes total balance, total income, total expenses, and category-wise breakdown, and persists records cleanly.

## Requirements
- Add transactions `{ description, amount, type: "income" | "expense", category }`.
- Validate non-empty description and positive finite amount.
- Compute summary `{ balance, income, expense }` and category totals using `reduce`.
- Delete transactions by ID.

## Concepts Used
- `Array.prototype.reduce()` & `Object.groupBy` / accumulation (`Module 6`, `Module 21`)
- Error handling & validation (`Module 18`)
- DOM rendering & `localStorage` (`Module 13`, `Module 15`)

## Folder Structure
```text
04-expense-tracker/
├── README.md
├── ledger.js
├── index.html
└── tests/
    └── ledger.test.js
```

## Expected Output
- Income `5000` + Expenses `1200` + `300` -> `{ income: 5000, expense: 1500, balance: 3500 }`.

## Testing Instructions
```bash
node --test 26-projects/04-expense-tracker/tests/ledger.test.js
```

## Possible Improvements
- Monthly date filtering and CSV export.
