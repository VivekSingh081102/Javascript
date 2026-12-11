# Project 10: Search and Filtering Application

## Problem Statement
Build a client-side catalog search and multi-criteria filtering engine supporting text search, category filtering, max-price filtering, and sorting without mutating the source dataset.

## Requirements
- Filter by case-insensitive substring match across title/tags.
- Filter by category (`"all"` or specific category) and optional `maxPrice`.
- Sort by `"price-asc"`, `"price-desc"`, or `"title"` immutably.

## Concepts Used
- `Array.prototype.filter()`, `toSorted()`, `includes()`, `some()` (`Module 6`)
- Functional pure transformation pipelines (`Module 21`)
- DOM `DocumentFragment` rendering (`Module 13`)

## Folder Structure
```text
10-search-and-filter/
├── README.md
├── filter-engine.js
├── index.html
└── tests/
    └── filter.test.js
```

## Expected Output
- Filtering `{ query: "js", category: "Books", maxPrice: 40, sortBy: "price-asc" }` returns matching books sorted ascending.

## Testing Instructions
```bash
node --test 26-projects/10-search-and-filter/tests/filter.test.js
```

## Possible Improvements
- Highlight matched query substrings safely using `<mark>` elements built via DOM APIs.
