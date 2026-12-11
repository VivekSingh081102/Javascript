# Project 15: API-Driven Dashboard

## Problem Statement
Build a resilient analytics dashboard that fetches multiple independent data widgets in parallel (`users`, `metrics`, `notifications`) using `Promise.allSettled`, so if one API endpoint fails, the remaining dashboard widgets still render cleanly with per-widget error states.

## Requirements
- Fetch multiple endpoints concurrently with `Promise.allSettled` and timeout protection.
- Map each widget's outcome to `{ ok: true, data }` or `{ ok: false, error }`.
- Include both a Browser UI (`index.html` with built-in offline simulation + live toggle) and an offline Node integration test.

## Concepts Used
- `Promise.allSettled()`, `AbortSignal.timeout()` (`Module 12`)
- REST JSON consumption & resilient error handling (`Module 18`, `Module 23`)
- DOM `DocumentFragment` rendering (`Module 13`)

## Folder Structure
```text
15-api-driven-dashboard/
├── README.md
├── dashboard-service.js
├── index.html
└── tests/
    └── dashboard.test.js
```

## Expected Output
- When `/metrics` fails with HTTP 500 while `/users` and `/activity` succeed, `loadDashboard()` returns partial success (`users.ok === true`, `metrics.ok === false`, `activity.ok === true`).

## Testing Instructions
```bash
node --test 26-projects/15-api-driven-dashboard/tests/dashboard.test.js
```

## Possible Improvements
- Auto-refresh interval with visibility-change pause (`document.visibilityState`) and stale-while-revalidate caching.
