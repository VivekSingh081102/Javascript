# Module 12: Asynchronous JavaScript

## Table of Contents
1. [Synchronous vs Asynchronous & Blocking vs Non-Blocking](#1-synchronous-vs-asynchronous--blocking-vs-non-blocking)
2. [Timers (`setTimeout`, `setInterval`) & Callbacks](#2-timers-and-callbacks)
3. [Promises (States, Chaining, `resolve`, `reject`)](#3-promises)
4. [Promise Combinators (`all`, `allSettled`, `race`, `any`)](#4-promise-combinators)
5. [`async` / `await` & Error Handling (`try / catch / finally`)](#5-async--await--error-handling)
6. [Microtask Queue, Macrotask Queue & Event Loop Order](#6-microtask-macrotask--event-loop-order)
7. [Sequential vs Parallel Execution & `AbortController`](#7-sequential-vs-parallel--abortcontroller)
8. [Common Mistakes & Real-World Applications](#8-common-mistakes--real-world-applications)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Synchronous vs Asynchronous & Blocking vs Non-Blocking

- **Synchronous / Blocking:** Each operation waits on the Call Stack until completion (`while` heavy loop freezes the UI / server).
- **Asynchronous / Non-Blocking:** Initiates an operation (timer, HTTP request, disk read) and registers a continuation callback/Promise so the main thread keeps running immediately.

---

## 2. Timers & Callbacks

- `setTimeout(fn, delayMs)`: Schedules `fn` onto the Macrotask Queue **at least** `delayMs` later (not guaranteed exact if Call Stack is busy). Returns an ID for `clearTimeout(id)`.
- `setInterval(fn, intervalMs)`: Repeats `fn` every `intervalMs`. Always store and call `clearInterval(id)` to prevent leaks!
- **Callback Hell:** Deeply nested error-first callbacks `getUser(id, (err, user) => getOrders(user, ...))`.

---

## 3. Promises

### Definition & States
A `Promise` represents the eventual completion or failure of an async operation:
1. **`pending`**: initial state.
2. **`fulfilled`**: completed with a value (`resolve(val)`).
3. **`rejected`**: failed with a reason (`reject(err)`).
Once settled (`fulfilled` or `rejected`), a Promise is **immutable**—calling `resolve` or `reject` again is ignored.

- `.then(onFulfilled)` returns a **new Promise**, enabling flat chains instead of nested callbacks.
- `.catch(onRejected)` handles any rejection upstream in the chain.
- `.finally(onFinally)` runs cleanup regardless of outcome (receives no arguments).
- `Promise.resolve(val)` / `Promise.reject(err)` create already-settled promises.

See [`examples/01-promises-and-async-await.js`](./examples/01-promises-and-async-await.js).

---

## 4. Promise Combinators

| Combinator | Resolves when | Rejects when | Best Use Case |
| :--- | :--- | :--- | :--- |
| **`Promise.all(list)`** | **All** fulfill (array of results) | **First** rejects (fail-fast) | Parallel dependent API calls needed together |
| **`Promise.allSettled(list)`** | **All** settle (`{ status, value/reason }`) | Never rejects | Batch jobs where partial success is okay |
| **`Promise.race(list)`** | **First** settles (win or fail) | **First** settles as rejected | Timeout races (`fetch` vs timeout promise) |
| **`Promise.any(list)`** | **First** fulfills | **All** reject (`AggregateError`) | Fetching from fastest redundant mirror |

See [`examples/02-promise-combinators-and-abort.js`](./examples/02-promise-combinators-and-abort.js).

---

## 5. `async` / `await` & Error Handling

- An `async` function **always returns a Promise**.
- `await promise` pauses execution **only inside that `async` function** (resuming via the **Microtask Queue**) without blocking the Call Stack.
- Wrap `await` calls in `try { ... } catch (err) { ... } finally { ... }` for error handling.

---

## 6. Microtask Queue, Macrotask Queue & Event Loop Order

Execution priority in every Event Loop tick:
1. **Call Stack** (all synchronous code).
2. **Microtask Queue** (drained **completely** until empty, including newly queued microtasks!): `Promise.then/catch/finally`, `await` continuations, `queueMicrotask`.
3. **Macrotask (Task) Queue** (**one** task per turn): `setTimeout`, `setInterval`, `setImmediate` (Node).

See [`examples/03-event-loop-microtask-macrotask.js`](./examples/03-event-loop-microtask-macrotask.js).

---

## 7. Sequential vs Parallel Execution & `AbortController`

- **Sequential (`await a(); await b();`):** Total time = `T(a) + T(b)`. Use only when `b` depends on `a`'s result.
- **Parallel (`await Promise.all([a(), b()])`):** Total time = `max(T(a), T(b))`.
- **`AbortController`:** Standard Web/Node API to cancel in-flight `fetch()` requests, event listeners, or custom async tasks via `controller.signal` and `controller.abort()`.

---

## 8. Common Mistakes & Real-World Applications

1. Running independent `await` calls sequentially inside a `for...of` loop instead of `Promise.all` (slow N+1 latency).
2. Using `async` callback inside `Array.prototype.forEach`—`forEach` ignores returned Promises and won't `await` them! Use `for...of` (sequential) or `Promise.all(arr.map(...))` (parallel).
3. Forgetting `return` inside `.then(...)`, causing the next `.then` to receive `undefined`.
4. Unhandled Promise rejections crashing Node.js processes.

---

## 9. Interview Questions

1. **Difference between `Promise.all` and `Promise.allSettled`?**  
   `Promise.all` short-circuits immediately on the first rejection; `Promise.allSettled` waits for every promise to finish and returns `{ status: "fulfilled" | "rejected", ... }` objects.
2. **Why does `Promise.resolve().then(...)` always run before `setTimeout(..., 0)`?**  
   Promise continuations live in the Microtask Queue, which is drained completely after the current Call Stack clears and before the next Macrotask (`setTimeout`) executes.
3. **Why shouldn't you use `await` inside `.forEach()`?**  
   `forEach` invokes callbacks synchronously without awaiting the Promises they return. Use `for...of` or `Promise.all(items.map(...))`.
4. **How do you implement a timeout for `fetch()` or an async operation?**  
   Use `AbortController` with `AbortSignal.timeout(ms)` or `setTimeout(() => controller.abort(), ms)`.
