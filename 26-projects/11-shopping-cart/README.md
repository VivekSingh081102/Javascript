# Project 11: Shopping Cart

## Problem Statement
Build an e-commerce shopping cart system supporting adding products, incrementing/decrementing quantities, removing items, applying promo discount codes, calculating subtotal/discount/tax/total with integer-cent precision, and persisting cart state.

## Requirements
- Adding an existing product increments its quantity instead of creating duplicate lines.
- Setting quantity `<= 0` removes the item cleanly.
- Support promo codes (e.g., `"SAVE10"` for 10% off, `"FLAT50"` for $50 off capped at subtotal).
- Compute totals accurately using cent arithmetic.

## Concepts Used
- `Map` / Array state management (`Module 6`, `Module 20`)
- IEEE-754 safe money arithmetic (`Module 2`)
- Event delegation (`Module 14`)

## Folder Structure
```text
11-shopping-cart/
├── README.md
├── cart.js
├── index.html
└── tests/
    └── cart.test.js
```

## Expected Output
- 2 x `$49.99` with `"SAVE10"` and 10% tax computes `{ subtotal: 99.98, discount: 10, tax: 9, total: 98.98 }`.

## Testing Instructions
```bash
node --test 26-projects/11-shopping-cart/tests/cart.test.js
```

## Possible Improvements
- Stock/inventory limits per SKU and multi-currency formatting via `Intl.NumberFormat`.
