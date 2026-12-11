# Module 15: Browser APIs and Web Platform

> **Environment Note:** Most APIs below (`window`, `localStorage`, `History`, `IntersectionObserver`, `Web Workers`) belong to the **Browser Web Platform**. Standard WHATWG APIs (`URL`, `URLSearchParams`, `FormData`, `fetch`) also work in Node.js 18+ and are verified via Node in [`examples/01-url-formdata-json.js`](./examples/01-url-formdata-json.js).

## Table of Contents
1. [`window`, `document` & Browser Object Model (BOM)](#1-window-document--bom)
2. [Web Storage (`localStorage`, `sessionStorage`) & Cookies](#2-web-storage--cookies)
3. [`Fetch API` vs `XMLHttpRequest` & HTTP / JSON / `FormData`](#3-fetch-api-vs-xmlhttprequest-http-json--formdata)
4. [`URL` & `URLSearchParams`](#4-url--urlsearchparams)
5. [`Location` & `History` APIs (SPA Routing)](#5-location--history-apis)
6. [`Clipboard`, `Geolocation` & `Notifications` APIs](#6-clipboard-geolocation--notifications)
7. [`Web Workers` & `Service Workers`](#7-web-workers--service-workers)
8. [Observers (`IntersectionObserver`, `ResizeObserver`, `MutationObserver`)](#8-observers)
9. [Scheduling Frames & Idle Work (`requestAnimationFrame`, `requestIdleCallback`)](#9-scheduling-frames--idle-work)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `window`, `document` & BOM

- **`window`:** The browser's global object (`window.innerWidth`, `window.alert`, `window.setTimeout`).
- **BOM (Browser Object Model):** Host objects around the browser environment: `navigator` (userAgent, clipboard, geolocation, online status), `screen` (dimensions), `location`, `history`.
- **`document`:** Entry point to the DOM inside `window.document`.

---

## 2. Web Storage (`localStorage`, `sessionStorage`) & Cookies

| Storage | Lifetime | Capacity | Sent with HTTP requests? | Scope |
| :--- | :--- | :--- | :--- | :--- |
| **`localStorage`** | Persists across browser restarts | ~5–10 MB | No | Per origin |
| **`sessionStorage`** | Cleared when tab closes | ~5 MB | No | Per tab + origin |
| **Cookies** | Until `Expires` / `Max-Age` | ~4 KB | **Yes** (every request to matching domain) | Per domain/path |

**Rule:** Storage stores **strings only**—serialize objects with `JSON.stringify` and deserialize safely inside `try/catch` with `JSON.parse`. Never store sensitive auth tokens in `localStorage` if XSS is a concern (prefer `HttpOnly`, `Secure`, `SameSite` cookies).

---

## 3. `Fetch API` vs `XMLHttpRequest` & `FormData`

- **`XMLHttpRequest` (XHR):** Legacy callback/event-based HTTP API (still seen when tracking upload progress via `xhr.upload.onprogress`).
- **`Fetch API`:** Modern Promise-based HTTP client. **Critical gotcha:** `fetch()` only rejects on **network failure**, NOT on HTTP `404` or `500`! Always check `if (!response.ok) throw new Error(\`HTTP \${response.status}\`);`.
- **`FormData`:** Encodes form fields and `File`/`Blob` uploads (`multipart/form-data` or `application/x-www-form-urlencoded`). Do **not** manually set `Content-Type` header when passing `FormData` to `fetch`—the browser sets the boundary automatically.

---

## 4. `URL` & `URLSearchParams`

Never concatenate query strings manually (breaks on spaces, `&`, `?`). Use `new URL(...)` and `url.searchParams.set(...)` which handle URL encoding automatically.
See [`examples/01-url-formdata-json.js`](./examples/01-url-formdata-json.js).

---

## 5. `Location` & `History` APIs

- **`location`:** Read/navigate URLs (`location.href`, `location.pathname`, `location.search`, `location.assign()`, `location.reload()`).
- **`history`:** Manipulate session history (`history.back()`, `history.forward()`, `history.pushState(state, "", "/profile")`, `history.replaceState(...)`, `window.addEventListener("popstate", ...)`). Core foundation of SPA routers (React Router, Vue Router).

---

## 6. `Clipboard`, `Geolocation` & `Notifications`

All three require **HTTPS (secure context)** and **user permission / gesture**:
- `await navigator.clipboard.writeText("copied text")`
- `navigator.geolocation.getCurrentPosition(onSuccess, onError)`
- `await Notification.requestPermission()` -> `new Notification("Title", { body: "..." })`

---

## 7. `Web Workers` & `Service Workers`

- **Web Worker:** Runs CPU-heavy JS (image processing, parsing huge CSVs) on a **background OS thread** so the UI never freezes. Communicates via `postMessage()` / `onmessage` (no DOM access!).
- **Service Worker:** Event-driven background proxy sitting between the browser and network—enables offline caching (PWAs), background sync, and push notifications.

---

## 8. Observers

- **`IntersectionObserver`:** Efficiently detects when an element enters/leaves the viewport (lazy-loading images, infinite scroll, scroll animations)—replaces expensive `scroll` listeners.
- **`ResizeObserver`:** Fires when an element's content box changes size (responsive charts/widgets).
- **`MutationObserver`:** Watches DOM tree attribute/child changes.

---

## 9. `requestAnimationFrame()` & `requestIdleCallback()`

- **`requestAnimationFrame(cb)`:** Synchronizes visual DOM/Canvas animations with the display refresh rate (typically 60/120fps) and pauses automatically in hidden background tabs.
- **`requestIdleCallback(cb)`:** Runs low-priority background work (analytics flush, pre-fetching) during browser idle periods without hurting frame rate.

See the interactive browser workbench: [`examples/02-browser-storage-observers-raf.html`](./examples/02-browser-storage-observers-raf.html).

---

## 10. Interview Questions

1. **Why doesn't `fetch()` reject on a 404 or 500 HTTP status?**  
   Because the server responded—the network request succeeded. Only network failures or aborted requests reject. Check `response.ok` explicitly.
2. **How do `localStorage`, `sessionStorage`, and Cookies differ?**  
   Capacity (5MB vs 4KB), persistence (forever vs tab vs `Max-Age`), and automatic transmission on HTTP requests (Cookies only).
3. **Why is `IntersectionObserver` preferred over `window.onscroll` + `getBoundingClientRect()`?**  
   `getBoundingClientRect()` inside `scroll` forces synchronous layout recalculations on the main thread; `IntersectionObserver` runs asynchronously off the hot scroll path.
4. **Can a Web Worker manipulate the DOM?**  
   No. Workers run in an isolated thread without access to `window` or `document`, communicating with the main thread via message passing (`postMessage`).
