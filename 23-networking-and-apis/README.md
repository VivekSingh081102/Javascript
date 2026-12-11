# Module 23: JavaScript Networking and APIs

> **Who this is for:** Beginners learning how frontend and backend JavaScript applications talk over HTTP/REST APIs—covering request/response anatomy, CRUD methods, status codes, headers, authentication, retries, and pagination.

## Table of Contents
1. [HTTP Fundamentals (What Happens on Every Request)](#1-http-fundamentals)
2. [REST API Principles & CRUD Mapping](#2-rest-api-principles--crud-mapping)
3. [HTTP Status Codes You Must Know](#3-http-status-codes-you-must-know)
4. [`fetch()` Request Options, Headers, Bodies & Timeouts](#4-fetch-options-headers-bodies--timeouts)
5. [Response Parsing & Defensive Error Handling](#5-response-parsing--defensive-error-handling)
6. [Authentication Basics & Bearer Tokens (Security Rules)](#6-authentication-basics--bearer-tokens)
7. [Common Mistakes & Real-World Patterns (Retries, Pagination)](#7-common-mistakes--real-world-patterns)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. HTTP Fundamentals

### Plain-English Mental Model
Every time a web app loads data or submits a form, the **Client** (Browser or Node script) sends an **HTTP Request** to a **Server**, and the server sends back an **HTTP Response**:
- **Request contains:**
  1. **Method + URL:** e.g. `POST https://api.example.com/api/tasks`
  2. **Headers (metadata):** `"Content-Type": "application/json"`, `"Authorization": "Bearer <token>"`
  3. **Body (optional payload):** JSON string or `FormData`
- **Response contains:**
  1. **Status Code:** e.g. `201 Created` or `404 Not Found`
  2. **Headers:** `"Content-Type"`, `"Cache-Control"`, CORS headers
  3. **Body:** JSON data, HTML, binary stream, or empty (`204 No Content`)

---

## 2. REST API Principles & CRUD Mapping

REST organizes APIs around **resources (nouns)** like `/api/tasks` or `/api/tasks/42` using standard HTTP verbs:

| Operation | HTTP Method | Request Body? | Idempotent? (Safe to repeat?) | Typical Success Status |
| :--- | :--- | :---: | :---: | :--- |
| **Create** | `POST /api/tasks` | Yes | No (2 POSTs create 2 tasks) | `201 Created` |
| **Read** | `GET /api/tasks` | **No** | **Yes** | `200 OK` |
| **Replace** | `PUT /api/tasks/42` | Yes (full object) | **Yes** | `200 OK` |
| **Partial Update** | `PATCH /api/tasks/42` | Yes (changed fields) | Depends | `200 OK` |
| **Delete** | `DELETE /api/tasks/42` | Usually No | **Yes** | `204 No Content` |

---

## 3. HTTP Status Codes You Must Know

- **`2xx` Success:**
  - `200 OK` — standard success with body.
  - `201 Created` — new resource created (`POST`).
  - `204 No Content` — succeeded with intentionally empty body (`DELETE` — do **not** call `res.json()` on `204`!).
- **`3xx` Redirect / Cache:** `301` (Permanent redirect), `304 Not Modified` (use cached copy).
- **`4xx` Client Errors (caller's fault—do NOT blindly retry!):**
  - `400 Bad Request` — invalid JSON or validation failure.
  - `401 Unauthorized` — missing/expired/invalid authentication credentials.
  - `403 Forbidden` — authenticated, but lacks permission/role.
  - `404 Not Found` — resource or route doesn't exist.
  - `429 Too Many Requests` — rate-limited (respect `Retry-After` header!).
- **`5xx` Server Errors (server/upstream fault—safe to retry idempotent `GET`s):**
  - `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`.

---

## 4. `fetch()` Options, Headers, Bodies & Timeouts

```javascript
const res = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({ title: "Learn REST" }),
  signal: AbortSignal.timeout(5000),
});
```
**Key Details:**
- `GET` and `HEAD` requests **cannot** have a `body` (`TypeError`).
- Always pass `JSON.stringify(obj)`—passing a raw object `{ a: 1 }` turns into `"[object Object]"`!
- Always attach a timeout (`AbortSignal.timeout`) so hanging servers don't leak sockets/hang UI spinners forever.

---

## 5. Response Parsing & Defensive Error Handling

1. Check `if (!res.ok)` **before** parsing success data (remember `fetch` does NOT reject on `404`/`500`!).
2. Handle `res.status === 204` before calling `res.json()` (`JSON.parse("")` throws `SyntaxError`!).
3. Read error JSON safely (`await res.json().catch(() => ({}))`) because gateways/proxies sometimes return plain text or HTML on `502`/`504`.

See the complete offline-verified CRUD + Auth demo: [`examples/01-rest-fetch-crud-auth.mjs`](./examples/01-rest-fetch-crud-auth.mjs).

---

## 6. Authentication Basics & Bearer Tokens

- **Bearer Token (`Authorization: Bearer <jwt-or-token>`):** Stateless token obtained at login and sent in headers on protected endpoints.
- **Security Rules:**
  - Always use **HTTPS** in production so headers/tokens are encrypted in transit.
  - Never commit secret API keys into frontend JS bundles (anyone can open DevTools Network tab and steal them—proxy secret keys through your own Node.js backend!).

---

## 7. Common Mistakes & Real-World Patterns

1. Calling `res.json()` twice on the same `Response` (`TypeError: Body has already been read`—a Response body is a single-use stream!).
2. Forgetting `"Content-Type": "application/json"` when sending JSON `body`, causing Express/servers to ignore `req.body`.
3. Retrying `POST /orders` automatically on timeout without an idempotency key (can double-charge customers!). Only retry idempotent `GET`/`PUT`/`DELETE` on `429`/`503`/network errors.

---

## 8. Interview Questions

1. **Why does calling `await res.json()` twice on one `fetch()` response fail?**  
   `Response.body` is a `ReadableStream` consumed once; reading it a second time throws `TypeError: Body is unusable` (clone with `res.clone()` first if needed twice).
2. **What is CORS and how is a preflight `OPTIONS` request triggered?**  
   Browsers block cross-origin responses unless the server explicitly permits the origin via `Access-Control-Allow-Origin`. Requests with custom headers (like `Authorization` or `"Content-Type": "application/json"`) or methods like `PATCH`/`DELETE` trigger an automatic `OPTIONS` preflight check first.
3. **Difference between `401` and `403`?**  
   `401` = unauthenticated ("who are you?"); `403` = authenticated, but unauthorized ("I know who you are, and you're not allowed here").
