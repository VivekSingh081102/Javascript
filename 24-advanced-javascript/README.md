# Module 24: Advanced JavaScript Concepts

## Table of Contents
1. [`this` Binding Rules (`new`, Explicit, Implicit, Default) & `call`/`apply`/`bind`](#1-this-binding-rules--call-apply-bind)
2. [Debouncing, Throttling & Memoization](#2-debouncing-throttling--memoization)
3. [Polyfills (`myMap`, `myFilter`, `myReduce`, `myBind`, `myPromiseAll`)](#3-polyfills)
4. [Deep Cloning & Performance Optimization](#4-deep-cloning--performance-optimization)
5. [Concurrency, Race Conditions & Async Queue / Limiter](#5-concurrency-race-conditions--rate-limiting)
6. [JavaScript Design Patterns (Module, Singleton, Factory, Observer, Strategy, Proxy)](#6-javascript-design-patterns)
7. [SOLID Principles in JavaScript](#7-solid-principles-in-javascript)
8. [JavaScript Security Fundamentals (XSS, CSRF, Prototype Pollution)](#8-javascript-security-fundamentals)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `this` Binding Rules & `call()`, `apply()`, `bind()`

Priority order from highest to lowest:
1. **`new` binding:** `new Fn()` binds `this` to the newly constructed instance.
2. **Explicit binding:** `fn.call(ctx, a, b)`, `fn.apply(ctx, [a, b])`, `const bound = fn.bind(ctx, a)`.
3. **Implicit binding:** `obj.fn()` binds `this` to `obj` (the receiver left of the dot).
4. **Default binding:** Standalone `fn()` has `this === undefined` in strict mode (`globalThis` in sloppy mode).
*(Arrow functions bypass all 4 rules and lexically capture `this` from their enclosing scope!)*

See [`examples/01-this-call-apply-bind-memo-debounce.js`](./examples/01-this-call-apply-bind-memo-debounce.js).

---

## 2. Debouncing, Throttling & Memoization

- **Debounce:** Postpones execution until `delay` ms after the **last** call (search-as-you-type, window resize end).
- **Throttle:** Guarantees at most **one** execution per `interval` ms (scroll tracking, button spam guard).
- **Memoization:** Caches results of pure functions keyed by arguments (`Map` or nested cache).

---

## 3. Polyfills

Writing polyfills (`Array.prototype.myMap`, `myFilter`, `myReduce`, `Function.prototype.myBind`, `myPromiseAll`) demonstrates deep mastery of prototypes, closures, `this`, and async invariants—one of the most common senior frontend interview topics!
See [`examples/02-polyfills-and-deep-clone.js`](./examples/02-polyfills-and-deep-clone.js).

---

## 4. Concurrency, Race Conditions & Async Rate Limiting

Even though JS is single-threaded, **async race conditions** occur whenever multiple `await` operations overlap and mutate shared state or update UI out of order (e.g., search request #1 resolves *after* search request #2!).
- **Fixes:** Request sequence IDs (`latestId`), `AbortController` to cancel stale requests, or a concurrency-limiting pool (`runWithConcurrency(tasks, limit)`).

---

## 5. JavaScript Design Patterns

- **Singleton:** Single shared instance (ES modules are natural singletons; or private constructor/instance cache).
- **Factory:** Returns objects without exposing `new` or concrete class selection (`createLogger(env)`).
- **Observer / Pub-Sub:** Subscribers register callbacks for named events (`EventEmitter`, state stores).
- **Strategy:** Interchangeable algorithm objects passed at runtime (pricing rules, auth providers).
- **Proxy:** `new Proxy(target, handler)` intercepts property reads/writes for validation, reactive UI bindings, or logging.

See [`examples/03-patterns-concurrency-security.js`](./examples/03-patterns-concurrency-security.js).

---

## 6. SOLID Principles in JavaScript

- **S — Single Responsibility:** One module/class/function owns one reason to change (separate data fetching from DOM rendering).
- **O — Open/Closed:** Open for extension (plugins/strategies), closed for modification.
- **L — Liskov Substitution:** Subtypes must honor parent contracts without surprising callers.
- **I — Interface Segregation:** Keep small focused capability objects (`Readable`, `Writable`) rather than bloated God classes.
- **D — Dependency Inversion:** Depend on abstractions (`store` / `fetcher` injected via constructor/params) rather than hardcoding concrete DB/HTTP clients.

---

## 7. Security Fundamentals

1. **XSS (Cross-Site Scripting):** Never inject untrusted strings into `innerHTML`, `outerHTML`, `eval()`, or `javascript:` URLs. Use `textContent`, sanitize HTML, and enforce Content Security Policy (CSP).
2. **CSRF (Cross-Site Request Forgery):** Protect state-changing cookie requests with `SameSite=Lax/Strict` cookies and anti-CSRF tokens.
3. **Prototype Pollution:** Merging untrusted JSON (`{ "__proto__": { "isAdmin": true } }`) into `{}` with naive recursive merge functions can poison `Object.prototype`! Guard against `"__proto__"`, `"constructor"`, and `"prototype"` keys, or use `Map` / `Object.create(null)`.

---

## 8. Interview Questions

1. **Difference between `call`, `apply`, and `bind`?**  
   `call` and `apply` invoke the function immediately (`call` takes comma-separated args, `apply` takes an array); `bind` returns a new bound function for later invocation.
2. **How do you prevent race conditions in a live search box?**  
   Cancel the previous `fetch` via `AbortController`, or track an incrementing `requestId` and ignore stale responses.
3. **What is Prototype Pollution and how do you prevent it?**  
   An attacker-controlled key like `"__proto__"` modifies `Object.prototype` during deep merge/set operations. Prevent by blocking `__proto__`/`constructor`/`prototype` keys, validating schemas, or using `Map` / `Object.create(null)`.
