# Project 14: Debounced Search Application

## Problem Statement
Build a debounced live search controller that waits for typing pauses (`delayMs`), cancels previous in-flight async searches with `AbortController`, and ignores stale responses so fast typing never displays outdated search results.

## Requirements
- Debounce input queries by configurable `delayMs`.
- Abort any previous in-flight search request when a new search fires.
- Ignore empty queries cleanly (returning `[]` without network calls).

## Concepts Used
- Debouncing & Closures (`Module 5`, `Module 24`)
- `AbortController` & Async Race Condition Prevention (`Module 12`, `Module 24`)
- DOM live results rendering (`Module 13`, `Module 14`)

## Folder Structure
```text
14-debounced-search/
├── README.md
├── debounced-search.js
├── index.html
└── tests/
    └── search.test.js
```

## Expected Output
- Rapidly typing `"j"`, `"ja"`, `"jav"` invokes the backend search function only **once** for `"jav"`.

## Testing Instructions
```bash
node --test 26-projects/14-debounced-search/tests/search.test.js
```

## Possible Improvements
- Cache previous query results in a `Map` / LRU cache for instant backspacing.
