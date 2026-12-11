# Project 16: Complete Full-Stack CRUD Application

## Problem Statement
Build a complete end-to-end JavaScript CRUD (Create, Read, Update, Delete) Task Manager consisting of:
1. A clean **Node.js `node:http` REST API server** (`server.js`) with full validation, status codes (`200`, `201`, `204`, `400`, `404`), and CORS headers.
2. A **Browser SPA client** (`public/index.html`) served directly by the same Node server (zero external dependencies!).
3. Automated **HTTP integration tests** (`tests/crud.test.js`) spinning up the server on an ephemeral port and exercising `GET`, `POST`, `PUT`/`PATCH`, and `DELETE` via `fetch()`.

## Requirements
- `GET /api/items` — list all items (with optional `?q=` search filter).
- `POST /api/items` — create item (validates non-empty `title`).
- `PATCH /api/items/:id` — update `title` or `completed`.
- `DELETE /api/items/:id` — delete item (`204 No Content`).
- Serve `public/index.html` at `GET /`.

## Concepts Used
- Node.js `node:http`, `node:fs/promises`, `node:path` (`Module 22`)
- REST CRUD, status codes, JSON parsing (`Module 23`)
- `fetch()`, DOM updates, Event delegation (`Module 13`, `Module 14`, `Module 15`)
- End-to-end integration testing (`Module 25`)

## Folder Structure
```text
16-complete-crud-app/
├── README.md
├── server.js          # App factory createAppServer() + CLI entrypoint
├── public/
│   └── index.html     # Full CRUD browser UI
└── tests/
    └── crud.test.js   # Live HTTP integration tests
```

## Expected Output
- Running `node 26-projects/16-complete-crud-app/server.js` starts the CRUD app at `http://127.0.0.1:3000`.
- All integration tests (`POST` -> `GET` -> `PATCH` -> `DELETE` -> `404`) pass.

## Testing Instructions
```bash
node --test 26-projects/16-complete-crud-app/tests/crud.test.js
```
To run interactively in your browser:
```bash
node 26-projects/16-complete-crud-app/server.js
# Then open http://127.0.0.1:3000
```

## Possible Improvements
- Persist items to a JSON file or SQLite (`node:sqlite`), and add user authentication with JWT/sessions.
