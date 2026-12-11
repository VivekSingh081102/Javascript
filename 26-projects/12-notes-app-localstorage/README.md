# Project 12: Notes Application (with `localStorage` Adapter)

## Problem Statement
Build a personal Notes application supporting create, edit, delete, pinning, search filtering, and storage persistence via a pluggable storage adapter (`localStorage` in browsers, in-memory storage in Node tests).

## Requirements
- Create, update, delete, and toggle pin on notes (`{ id, title, body, pinned, updatedAt }`).
- Sort pinned notes first, then by `updatedAt` descending.
- Search across both `title` and `body`.
- Persist safely to `localStorage` (with fallback on corrupt JSON).

## Concepts Used
- Storage Abstraction / Dependency Inversion (`Module 24`)
- `localStorage` & JSON serialization (`Module 15`)
- Sorting & filtering (`Module 6`)

## Folder Structure
```text
12-notes-app-localstorage/
├── README.md
├── notes-app.js
├── index.html
└── tests/
    └── notes.test.js
```

## Expected Output
- Pinned notes always appear before unpinned notes regardless of edit order.

## Testing Instructions
```bash
node --test 26-projects/12-notes-app-localstorage/tests/notes.test.js
```

## Possible Improvements
- Export/import notes as `.json` or `.md` files using `Blob` and `URL.createObjectURL`.
