# Module 15: Browser APIs and Web Platform

> **Who this is for:** Learners exploring the APIs browsers provide beyond core ECMAScript—storage, networking, URLs, routing, background workers, and high-performance observers.  
> **Environment Note:** WHATWG APIs (`URL`, `URLSearchParams`, `FormData`, `fetch`) work in both **Browsers** and **Node.js 18+** (verified in [`examples/01-url-formdata-json.js`](./examples/01-url-formdata-json.js)). DOM/BOM APIs (`localStorage`, `History`, `IntersectionObserver`, `rAF`) run in **Browsers** ([`examples/02-browser-storage-observers-raf.html`](./examples/02-browser-storage-observers-raf.html)).

## Table of Contents
1. [`window`, `document` & Browser Object Model (BOM)](#1-window-document--bom)
2. [`localStorage` vs `sessionStorage` vs Cookies (Storage & Security)](#2-web-storage-vs-cookies)
3. [`Fetch API` vs `XMLHttpRequest`, `FormData` & JSON](#3-fetch-api-vs-xmlhttprequest--formdata)
4. [`URL` & `URLSearchParams` (Safe Query Parsing)](#4-url--urlsearchparams)
5. [`Location` & `History` APIs (How SPA Routing Works)](#5-location--history-apis)
6. [`Clipboard`, `Geolocation` & `Notifications` (Permissions & HTTPS)](#6-clipboard-geolocation--notifications)
7. [`Web Workers` vs `Service Workers`](#7-web-workers-vs-service-workers)
8. [Observers (`IntersectionObserver`, `ResizeObserver`, `MutationObserver`)](#8-observers)
9. [`requestAnimationFrame()` & `requestIdleCallback()`](#9-requestanimationframe--requestidlecallback)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `window`, `document` & BOM

- **`window`:** Top-level global browser object representing the tab/viewport (`innerWidth`, `innerHeight`, `scrollTo`, `setTimeout`).
- **BOM (Browser Object Model):** Host interfaces surrounding the webpage: `navigator` (online state, clipboard, geolocation, userAgent), `screen` (monitor resolution), `location`, `history`.

---

## 2. Web Storage vs Cookies

| Feature | `localStorage` | `sessionStorage` | HTTP Cookies |
| :--- | :--- | :--- | :--- |
| **Lifetime** | Persists forever until cleared | Cleared when tab closes | Controlled by `Expires` / `Max-Age` |
| **Capacity** | ~5–10 MB | ~5 MB | ~4 KB |
| **Sent to server automatically?** | No | No | **Yes** (every matching HTTP request) |
| **Tab isolation** | Shared across same-origin tabs | Isolated per tab | Shared across same origin |
| **Security note** | Accessible to JS (**XSS risk**) | Accessible to JS (**XSS risk**) | Can set `HttpOnly` (hidden from JS!) + `SameSite` |

**How Storage Works Internally:** Keys and values are **strings only** (`localStorage.setItem("count", 5)` stores `"5"`!). Always wrap `JSON.parse(localStorage.getItem(key))` in `try/catch` in case stored data is corrupted or storage is blocked in private mode.

---

## 3. `Fetch API` vs `XMLHttpRequest` & `FormData`

- **`XMLHttpRequest` (XHR):** Older callback/event HTTP client (still used when needing upload byte progress via `xhr.upload.onprogress`).
- **`Fetch API`:** Modern Promise-based client.
  - **Crucial Gotcha:** `fetch()` only rejects on **network failure** or **abort**! An HTTP `404` or `500` **resolves normally** with `response.ok === false`! Always write:
    ```javascript
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    ```
- **`FormData`:** Automatically encodes fields and binary `File` uploads (`multipart/form-data`). **Never** set `"Content-Type": "multipart/form-data"` manually with `fetch`—let the browser append the boundary string!

---

## 4. `URL` & `URLSearchParams`

Manually concatenating `"?q=" + input` breaks on `&`, `=`, spaces, or `#`! `new URL()` and `URLSearchParams` handle percent-encoding and multi-value keys automatically.
See [`examples/01-url-formdata-json.js`](./examples/01-url-formdata-json.js).

---

## 5. `Location` & `History` APIs (How SPA Routing Works)

- `location.href`, `location.pathname`, `location.search`, `location.assign(url)` (adds history entry), `location.replace(url)` (replaces without Back button entry).
- **Single-Page App (SPA) Routing:** `history.pushState({ page: 2 }, "", "/dashboard?page=2")` updates the browser URL bar **without reloading the page from the server**! When the user clicks the browser Back button, `window` fires `"popstate"` so the JS router renders the previous view.

---

## 6. `Clipboard`, `Geolocation` & `Notifications`

All three require **HTTPS (Secure Context)** (or `localhost`) and explicit **user permission**:
- `await navigator.clipboard.writeText(text)` (best triggered inside a user `click` handler).
- `navigator.geolocation.getCurrentPosition(pos => ..., err => ...)`.
- `await Notification.requestPermission()`.

---

## 7. `Web Workers` vs `Service Workers`

| Aspect | Web Worker | Service Worker |
| :--- | :--- | :--- |
| **Purpose** | Offload heavy CPU work (parsing CSVs, image filters, crypto) off main UI thread | Programmable network proxy enabling offline PWAs, caching, push notifications |
| **Lifetime** | Tied to the tab that created it | Lives independently in background across tabs |
| **DOM access?** | **No** (communicates via `postMessage`) | **No** (communicates via `postMessage` & Cache/Fetch events) |

---

## 8. Observers

- **`IntersectionObserver`:** Asynchronously detects when elements enter/exit the viewport (lazy-loading images, infinite scroll, analytics impressions). Eliminates laggy `scroll` + `getBoundingClientRect()` listeners!
- **`ResizeObserver`:** Fires when an element's dimensions change (responsive `<canvas>` charts, dynamic layouts).
- **`MutationObserver`:** Watches DOM child additions/removals or attribute edits.

---

## 9. `requestAnimationFrame()` & `requestIdleCallback()`

- **`requestAnimationFrame(cb)`:** Calls `cb(timestamp)` right before the browser's next screen repaint (60Hz/120Hz), pausing automatically in hidden tabs—the right way to run smooth JS animations.
- **`requestIdleCallback(cb)`:** Runs non-urgent background tasks (telemetry, prefetching) only when the main thread has spare idle time between frames.

See [`examples/02-browser-storage-observers-raf.html`](./examples/02-browser-storage-observers-raf.html).

---

## 10. Interview Questions

1. **Why shouldn't JWTs or sensitive session tokens be stored in `localStorage` if XSS is a risk?**  
   Any injected JavaScript (XSS) on the origin can read `localStorage` directly; `HttpOnly` cookies cannot be read by `document.cookie` or JS.
2. **How does `history.pushState` change the URL without triggering a server HTTP request?**  
   It updates the session history stack and address bar locally in the browser; server-side fallback routing (`index.html`) is still needed if the user refreshes on `/dashboard`.
3. **Compare Web Workers and Service Workers.**  
   Web Workers parallelize heavy CPU computation per page; Service Workers act as persistent background network proxies for offline caching and push events.
