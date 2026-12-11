# Module 12: Asynchronous JavaScript

> **Who this is for:** Learners starting async programming from scratch. Explains *why* JS can't just pause and wait synchronously, how Promises work under the hood, why `async`/`await` is built on Promises, and how to solve Event Loop execution-order puzzles reliably.

## Table of Contents
1. [Synchronous vs Asynchronous & Blocking vs Non-Blocking](#1-synchronous-vs-asynchronous--blocking-vs-non-blocking)
2. [Timers (`setTimeout`, `setInterval`) & Callback Hell](#2-timers--callback-hell)
3. [Promises Internals (States, Immutability, Chaining)](#3-promises-internals)
4. [Promise Combinators (`all`, `allSettled`, `race`, `any`) Compared](#4-promise-combinators-compared)
5. [`async` / `await` & Error Handling (`try / catch / finally`)](#5-async--await--error-handling)
6. [Event Loop: Microtask Queue vs Macrotask Queue (Step-by-Step Trace)](#6-event-loop-microtask-vs-macrotask)
7. [Sequential vs Parallel Execution & `AbortController` Cancellation](#7-sequential-vs-parallel--abortcontroller)
8. [Common Mistakes & Real-World Use Cases](#8-common-mistakes--real-world-use-cases)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Synchronous vs Asynchronous & Blocking vs Non-Blocking

### Why JavaScript Needs Async Execution
Imagine a single-lane coffee counter (one Call Stack). If a customer orders a complex roast taking 5 seconds and the cashier stands frozen staring at the oven (**synchronous blocking**), nobody else can place an order, click buttons, or scroll the webpage—the browser tab freezes completely!

With **non-blocking asynchronous execution**, the cashier hands you a buzzer (`Promise`), moves immediately to the next customer, and hands you the coffee when the buzzer rings (via the Event Loop).

---

## 2. Timers & Callback Hell

- **`setTimeout(fn, delayMs)`:** Asks the host environment (Browser/Node `libuv`) to wait **at least** `delayMs`, then enqueue `fn` into the Macrotask Queue.
  - **Edge case:** `setTimeout(fn, 0)` does **NOT** run immediately! It waits until all current synchronous code AND all Microtasks finish first.
- **`setInterval(fn, ms)`:** Repeats `fn` every `ms`. Always store its timer ID and call `clearInterval(id)` when finished.
- **Callback Hell:** Nesting callbacks inside callbacks (`step1(a, () => step2(b, () => step3(c, ...)))`) makes error handling repetitive and control flow hard to follow.

---

## 3. Promises Internals

### Definition & 3 Immutable States
A `Promise` is an object representing the eventual outcome of an async operation:
1. **`pending`**: Initial state while work is in progress.
2. **`fulfilled`**: Succeeded with a value (`resolve(value)`).
3. **`rejected`**: Failed with an error/reason (`reject(error)`).

**Crucial Invariant:** Once a Promise transitions from `pending` to `fulfilled` or `rejected` (called **settled**), it can **never change state again**—calling `resolve()` or `reject()` a second time is silently ignored.

### How `.then()`, `.catch()`, `.finally()` Chaining Works
- Every `.then(onFulfilled)` call **returns a brand-new Promise**:
  - If `onFulfilled` returns a normal value `x` → the next `.then()` receives `x`.
  - If `onFulfilled` returns another Promise `p` → the chain waits for `p` to settle!
  - If `onFulfilled` throws an error → skips subsequent `.then()`s and jumps straight to the nearest `.catch()`!
- `.finally(cleanup)` runs on both success and failure without altering the resolved value (unless it throws).

See [`examples/01-promises-and-async-await.js`](./examples/01-promises-and-async-await.js).

---

## 4. Promise Combinators Compared

| Combinator | Resolves When | Rejects When | Real-World Use Case |
| :--- | :--- | :--- | :--- |
| **`Promise.all(list)`** | **All** fulfill (`[v1, v2, ...]`) | **Any 1** rejects (fail-fast) | Loading required user + permissions before rendering page |
| **`Promise.allSettled(list)`** | **All** finish (`[{status, value/reason}]`) | Never rejects | Dashboard widgets where partial data is still useful (`Project 15`) |
| **`Promise.race(list)`** | **First** settles (either win or fail) | **First** settles as rejection | Racing a network call against a timeout timer |
| **`Promise.any(list)`** | **First** fulfills | **All** reject (`AggregateError`) | Fetching from 3 redundant CDN mirrors—take the fastest success |

*Edge case:* `Promise.all([])` resolves immediately to `[]`; `Promise.race([])` stays `pending` forever!

See [`examples/02-promise-combinators-and-abort.js`](./examples/02-promise-combinators-and-abort.js).

---

## 5. `async` / `await` & Error Handling

### What `async` / `await` Actually Does Under the Hood
`async`/`await` is clean syntax built directly on top of Promises:
1. Marking a function `async` guarantees it **always returns a Promise** (returning `"hi"` wraps it in `Promise.resolve("hi")`).
2. Inside an `async` function, `await expr`:
   - Runs synchronously **up to** `expr`.
   - Evaluates `expr`, suspends *only that async function*, and registers the remainder of the function as a **Microtask** `.then(...)` continuation!
   - The Call Stack is completely free for other tasks while waiting.
3. Wrap `await` calls in `try { ... } catch (err) { ... } finally { ... }` (note: `try/catch` catches both synchronous throws inside `try` AND rejected `await` promises!).

---

## 6. Event Loop: Microtask vs Macrotask (Step-by-Step Trace)

Whenever the Call Stack empties:
1. **Drain ALL Microtasks** (`Promise.then/catch/finally`, `await` continuations, `queueMicrotask`, `MutationObserver`) — if a microtask schedules another microtask, that runs too before yielding!
2. **(Browser only)** Render UI paint if a frame (~16.6ms) is due.
3. **Dequeue ONE Macrotask** (`setTimeout`, `setInterval`, DOM click, network callback), run it to completion, then go back to Step 1!

Let's trace [`examples/03-event-loop-microtask-macrotask.js`](./examples/03-event-loop-microtask-macrotask.js):
1. Sync `console.log("1")` and `console.log("2")` run immediately.
2. `setTimeout 1` and `setTimeout 2` enter Macrotask Queue; `Promise.then 1` and `queueMicrotask` enter Microtask Queue.
3. Sync ends → Microtask Queue drains: `"3"`, `"4"`, and chained `"5"`.
4. Macrotask 1 runs (`"6"`) and queues a microtask (`"7"`).
5. Microtask Queue drains `"7"` **before** Macrotask 2 (`"8"`) runs!

---

## 7. Sequential vs Parallel & `AbortController`

- **Sequential trap:**
  ```javascript
  // Slow! Takes 100ms + 100ms = 200ms even though calls are independent
  const user = await fetchUser();
  const posts = await fetchPosts();
  ```
- **Parallel (when independent):**
  ```javascript
  // Fast! Takes max(100ms, 100ms) = 100ms
  const [user, posts] = await Promise.all([fetchUser(), fetchPosts()]);
  ```
- **Cancellation (`AbortController`):** Pass `controller.signal` into `fetch(url, { signal })` or `addEventListener(..., { signal })` and call `controller.abort("reason")` to stop wasted work (e.g., user typed a new search query or closed a modal). Use `AbortSignal.timeout(3000)` for clean built-in timeouts!

---

## 8. Common Mistakes & Real-World Use Cases

1. **Using `await` inside `.forEach()`:** `items.forEach(async (item) => await save(item))` fires all promises without waiting and finishes immediately! Use `for (const item of items)` (sequential) or `await Promise.all(items.map(save))` (parallel).
2. **Forgetting `return` inside `.then()`:** Breaks the chain and passes `undefined` downstream.
3. **Wrapping `new Promise(...)` unnecessarily around an existing Promise** (the "Promise constructor anti-pattern"—just return `fetch(...)` directly!).
4. **Infinite microtask starvation:** Recursively scheduling `queueMicrotask` blocks rendering and `setTimeout` forever!

---

## 9. Interview Questions

1. **Why do `Promise.then()` callbacks execute before `setTimeout(fn, 0)`?**  
   Promises queue into the Microtask Queue, which drains completely after synchronous execution finishes and before the Event Loop picks the next Macrotask (`setTimeout`).
2. **What happens if you `return` a rejected Promise inside `try { return await fn(); } catch (e) {}` vs `return fn();`?**  
   With `return await fn()`, `try/catch` intercepts the rejection inside the function; with `return fn()` (without `await`), the function returns the rejected Promise immediately and `catch` is skipped!
3. **How do you implement `Promise.all` or a timeout wrapper from scratch?**  
   See `myPromiseAll` in Module 24 and `withTimeout` using `Promise.race` in `exercises/solutions.js`.
