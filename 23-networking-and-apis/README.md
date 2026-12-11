# Module 23: JavaScript Networking and APIs

## Table of Contents
1. [HTTP Fundamentals (Methods, Headers, Bodies, Status Codes)](#1-http-fundamentals)
2. [REST API Principles & CRUD Operations](#2-rest-api-principles--crud-operations)
3. [Fetch Requests (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)](#3-fetch-requests)
4. [Response Parsing, Error Handling & Retries](#4-response-parsing-error-handling--retries)
5. [Authentication Basics & Bearer Tokens](#5-authentication-basics--bearer-tokens)
6. [Interview Questions](#6-interview-questions)
7. [Exercises & Solutions](./exercises/problems.md)

---

## 1. HTTP Fundamentals

### How HTTP Works
HTTP is a stateless request/response protocol over TCP/TLS:
- **Request:** Method (`GET`, `POST`, ...), URL, Headers (`Content-Type`, `Authorization`, `Accept`), optional Body.
- **Response:** Status code, Headers, optional Body.

### Essential HTTP Status Codes
- **`2xx` Success:** `200 OK`, `201 Created`, `204 No Content` (common for `DELETE`).
- **`3xx` Redirection:** `301 Moved Permanently`, `304 Not Modified`.
- **`4xx` Client Errors:** `400 Bad Request`, `401 Unauthorized` (unauthenticated), `403 Forbidden` (authenticated, lacks permission), `404 Not Found`, `429 Too Many Requests`.
- **`5xx` Server Errors:** `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`.

---

## 2. REST API Principles & CRUD

| CRUD | HTTP Method | Idempotent? | Request Body? | Typical Endpoint |
| :--- | :--- | :---: | :---: | :--- |
| Create | `POST` | No | Yes | `POST /api/tasks` |
| Read | `GET` | **Yes** | No | `GET /api/tasks` or `/api/tasks/1` |
| Replace | `PUT` | **Yes** | Yes (full resource) | `PUT /api/tasks/1` |
| Update | `PATCH` | No (usually) | Yes (partial fields) | `PATCH /api/tasks/1` |
| Delete | `DELETE` | **Yes** | Usually No | `DELETE /api/tasks/1` |

---

## 3. Fetch Requests & Response Handling

Always remember:
1. Serialize JSON bodies with `JSON.stringify(payload)` and set `"Content-Type": "application/json"`.
2. Check `response.ok` (true for `200–299`) before calling `response.json()` (and handle `204 No Content` where body is empty!).
3. Attach timeouts using `AbortSignal.timeout(ms)`.

---

## 4. Authentication Basics & Bearer Tokens

Token-based APIs (OAuth 2.0 / JWT) pass credentials via the `Authorization` header:
```http
Authorization: Bearer <token>
```
**Security Rules:** Never hardcode secret API keys in client-side frontend bundles; keep server secrets in environment variables (`process.env`) and prefer `HttpOnly` cookies for browser sessions when XSS risk matters.

See [`examples/01-rest-fetch-crud-auth.mjs`](./examples/01-rest-fetch-crud-auth.mjs) (self-contained local REST API + client demo).

---

## 5. Interview Questions

1. **Difference between `PUT` and `PATCH`?**  
   `PUT` replaces the entire resource representation (idempotent); `PATCH` applies partial modifications.
2. **Difference between `401 Unauthorized` and `403 Forbidden`?**  
   `401` means the client is not authenticated (missing/invalid credentials); `403` means the client IS authenticated, but lacks permission for the resource.
3. **What is CORS and why does it only affect browsers?**  
   Cross-Origin Resource Sharing is a browser security policy restricting frontend JS from reading responses from another origin unless the server returns `Access-Control-Allow-Origin`. Server-to-server (`fetch` in Node.js) does not enforce CORS.
