# Module 24: Advanced JavaScript Concepts

> **Who this is for:** Learners ready to master senior-level JavaScript architecture, polyfills, `this` binding rules, concurrency hazards, design patterns, SOLID principles, and web security.

## Table of Contents
1. [The 4 `this` Binding Rules + `call()`, `apply()`, `bind()`](#1-the-4-this-binding-rules--call-apply-bind)
2. [Debouncing vs Throttling vs Memoization](#2-debouncing-vs-throttling-vs-memoization)
3. [Writing Polyfills from Scratch (`myMap`, `myFilter`, `myReduce`, `myBind`, `myPromiseAll`)](#3-writing-polyfills-from-scratch)
4. [Deep Cloning Internals (`deepClone` vs `structuredClone`)](#4-deep-cloning-internals)
5. [Concurrency, Async Race Conditions & Rate/Pool Limiting](#5-concurrency-race-conditions--pool-limiting)
6. [JavaScript Design Patterns (Module, Singleton, Factory, Observer, Strategy, Proxy)](#6-javascript-design-patterns)
7. [SOLID Principles Applied to JavaScript](#7-solid-principles-in-javascript)
8. [Security Fundamentals (XSS, CSRF, Prototype Pollution)](#8-security-fundamentals)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. The 4 `this` Binding Rules + `call()`, `apply()`, `bind()`

Unlike lexical variables (resolved where code is *written*), regular function `this` is determined **when the function is called**, in strict priority order:
1. **`new` binding (Highest):** `new User()` binds `this` to the brand-new instance.
2. **Explicit binding:**
   - `fn.call(ctx, arg1, arg2)` → calls immediately with comma-separated args.
   - `fn.apply(ctx, [arg1, arg2])` → calls immediately with an array of args.
   - `const bound = fn.bind(ctx, arg1)` → returns a **new permanently bound function** (even `bound.call(other)` cannot override `ctx`; only `new bound()` overrides `bind`!).
3. **Implicit binding:** `obj.fn()` binds `this` to `obj` (the object immediately left of the dot). *Lost if extracted: `const f = obj.fn; f()`!*
4. **Default binding (Lowest):** Standalone `fn()` has `this === undefined` in strict mode (`globalThis` in sloppy mode).
*(Arrow functions ignore all 4 rules—they capture `this` lexically from their enclosing scope permanently!)*

---

## 2. Debouncing vs Throttling vs Memoization

| Technique | Behavior | Classic Use Case |
| :--- | :--- | :--- |
| **Debounce** | Waits until `delay` ms pass with **no new calls**, then fires once | Live search box (`Project 14`), window resize layout recalc |
| **Throttle** | Fires at most **once every `limit` ms** during continuous activity | Infinite-scroll listener, preventing double-click payment submit |
| **Memoization** | Caches return value of a **pure** function keyed by arguments | Recursive DP (`fastFib`), expensive derived selectors |

See [`examples/01-this-call-apply-bind-memo-debounce.js`](./examples/01-this-call-apply-bind-memo-debounce.js).

---

## 3. Writing Polyfills from Scratch

A **polyfill** implements a modern JS API in older runtimes—and building them proves you understand edge cases:
- **`myMap` / `myFilter`:** Must preserve sparse holes (`if (i in arr)`), pass `(element, index, array)` to callback, and support optional `thisArg`.
- **`myReduce`:** Must handle omitted `initialValue` (start `acc = arr[0]` at index `1`) and throw `TypeError` on empty arrays without `initialValue`!
- **`myBind`:** Must support partial pre-filled arguments (`fn.bind(ctx, "Hello")("Vivek")`).
- **`myPromiseAll`:** Must preserve result order by **index** (`results[idx] = val`, NOT `.push()`!), reject immediately on first failure, and resolve `[]` immediately on empty input.

See [`examples/02-polyfills-and-deep-clone.js`](./examples/02-polyfills-and-deep-clone.js).

---

## 4. Deep Cloning Internals

Why a naive recursive clone crashes:
1. **Circular references (`obj.self = obj`):** Causes infinite recursion (`RangeError: Maximum call stack size exceeded`). Fix: track visited objects in a **`WeakMap`** (`if (seen.has(val)) return seen.get(val);`)!
2. **Special built-ins:** `Date`, `RegExp`, `Map`, `Set` have internal slots rather than plain own enumerable properties—handle them explicitly (or use native **`structuredClone(val)`** in modern runtimes).

---

## 5. Concurrency, Race Conditions & Pool Limiting

### How Race Conditions Happen in Single-Threaded JS
Because `await` yields control between async steps:
1. User types `"j"` → Request #1 starts (takes 400ms).
2. User types `"js"` → Request #2 starts (takes 80ms).
3. Request #2 finishes first and renders `"js"` results.
4. Request #1 finishes *later* and **overwrites** the UI with stale `"j"` results!
**Fixes:** Cancel stale requests with `AbortController`, or track a monotonic `latestToken` counter and discard outdated responses (`Project 14`).

**Concurrency Pool (`runWithConcurrency(tasks, limit)`):** Launching 5,000 `fetch()` calls at once via `Promise.all` exhausts sockets/rate limits; a worker-pool loop keeps at most `limit` promises active simultaneously (`Project 13`).

---

## 6. JavaScript Design Patterns

- **Module / Closure Encapsulation:** Private state via ES modules or factory closures.
- **Singleton:** Single shared configuration/DB pool (natural in ES modules since modules evaluate once).
- **Factory (`createPaymentProcessor(type)`):** Centralizes object creation without exposing concrete classes to callers.
- **Observer / Pub-Sub:** `subscribe(listener)` returns an unsubscribe function; decouples state stores from UI views.
- **Strategy:** Inject swappable algorithms (`PercentDiscount`, `FlatDiscount`) instead of branching `if/else` chains.
- **Proxy (`new Proxy(target, handler)`):** Intercepts `get`, `set`, `has`, `deleteProperty`—powers Vue 3 reactivity, validation layers, and logging wrappers.

See [`examples/03-patterns-concurrency-security.js`](./examples/03-patterns-concurrency-security.js).

---

## 7. SOLID Principles in JavaScript

- **S — Single Responsibility:** Keep pure logic (`cart.js`) separate from DOM rendering (`index.html`) and persistence (`localStorage`).
- **O — Open/Closed:** Add new discount rules or notification channels via new strategy objects without modifying existing core engines.
- **L — Liskov Substitution:** Any subclass/strategy (`EmailChannel`, `SmsChannel`) fulfills the same `.send()` contract without throwing surprise errors.
- **I — Interface Segregation:** Pass minimal focused dependencies (`{ getItem, setItem }` storage adapter in `Project 12`) rather than giant monolith objects.
- **D — Dependency Inversion:** High-level business logic accepts injected `fetchImpl` or `storage` parameters instead of hardcoding globals—making offline unit testing effortless!

---

## 8. Security Fundamentals

1. **XSS (Cross-Site Scripting):** Attacker injects executable `<script>` or `<img onerror=...>` into your page.
   - *Prevention:* Use `textContent` / `createElement` (never `innerHTML` with untrusted data), sanitize rich HTML (DOMPurify), validate URLs (`http:`/`https:`, never `javascript:`), enforce CSP headers, and mark auth cookies `HttpOnly`.
2. **CSRF (Cross-Site Request Forgery):** A malicious site tricks a logged-in user's browser into submitting a cookie-authenticated request to your backend.
   - *Prevention:* `SameSite=Lax` or `Strict` cookies + CSRF tokens on state-changing routes.
3. **Prototype Pollution:** Merging untrusted JSON (`{"__proto__":{"isAdmin":true}}`) with a naive recursive `merge(target, source)` modifies `Object.prototype` for **every object in the Node process**!
   - *Prevention:* Explicitly reject `"__proto__"`, `"constructor"`, and `"prototype"` keys (`UNSAFE_KEYS`), validate schemas, or store user maps in `Map` / `Object.create(null)`.

---

## 9. Interview Questions

1. **In what order do `this` binding rules apply?**  
   `new` > Explicit (`call`/`apply`/`bind`) > Implicit (`obj.fn()`) > Default (`undefined` strict / `globalThis` sloppy). Arrow functions ignore all four and use lexical `this`.
2. **Why must `Promise.all` polyfill store results at `results[index]` instead of calling `results.push(val)`?**  
   Promises resolve in arbitrary completion time; `.push()` would scramble the output order, breaking the `Promise.all` specification.
3. **Explain Prototype Pollution with a concrete example and fix.**  
   Recursively copying `source["__proto__"]` onto `target["__proto__"]` mutates `Object.prototype`. Block `__proto__`/`constructor`/`prototype` keys or use `Object.hasOwn` + `Map`.
