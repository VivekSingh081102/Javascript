# Module 18: Error Handling and Debugging

> **Who this is for:** Beginners learning how to read error messages calmly instead of panicking, handle expected failures gracefully, preserve root causes, and debug synchronous and asynchronous code like a professional engineer.

## Table of Contents
1. [How JavaScript Errors Work (`Error` Object & Stack Traces)](#1-how-javascript-errors-work)
2. [All Built-in Error Types (And What Each One Tells You)](#2-all-built-in-error-types)
3. [`try`, `catch`, `finally`, and `throw` (Execution Flow & Traps)](#3-try-catch-finally-and-throw)
4. [Custom Errors & Error Chaining (`{ cause }`)](#4-custom-errors--error-chaining-cause)
5. [Debugging with `console` Methods & Breakpoints (`debugger;`)](#5-debugging-with-console-and-devtools)
6. [Debugging Asynchronous Code & Unhandled Rejections](#6-debugging-asynchronous-code)
7. [Defensive Programming & Operational vs Programmer Errors](#7-defensive-programming)
8. [Common Mistakes & Real-World Use Cases](#8-common-mistakes--real-world-use-cases)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. How JavaScript Errors Work

When something goes wrong at runtime and isn't caught:
1. JS creates an `Error` object containing:
   - **`name`:** e.g. `"TypeError"`
   - **`message`:** human-readable explanation (`"Cannot read properties of undefined (reading 'email')"`)
   - **`stack`:** snapshot of the Call Stack showing **exact file, line, and column** from bottom caller to failure point!
2. Execution immediately stops unwinding frames up the Call Stack until it hits a `try { ... } catch (err) { ... }` block (or crashes the script / logs an uncaught error).

---

## 2. All Built-in Error Types

| Error Type | When It Happens | Classic Example |
| :--- | :--- | :--- |
| **`SyntaxError`** | Invalid JS grammar (at parse time, before any line runs!) or bad `JSON.parse()` | `const x = ;` or `JSON.parse("{bad}")` |
| **`ReferenceError`** | Reading an undeclared variable or accessing `let`/`const` in TDZ | `console.log(unknownVar)` |
| **`TypeError`** | Value is the wrong type for the operation | `null.name`, `const x = 1; x = 2;`, `(42)()` |
| **`RangeError`** | Number outside valid range or infinite recursion | `new Array(-1)`, `(1.5).toFixed(200)`, stack overflow |
| **`URIError`** | Malformed URI encoding/decoding | `decodeURIComponent("%")` |
| **`AggregateError`** | Multiple errors bundled together | `Promise.any([...allRejected])` |

---

## 3. `try`, `catch`, `finally`, and `throw`

### Step-by-Step Control Flow
```javascript
try {
  // Risky code runs here
} catch (err) {
  // Runs ONLY if `try` threw an error (binding `err` is optional in ES2019+: `catch { ... }`)
} finally {
  // ALWAYS runs—whether `try` succeeded, threw, or hit `return`!
}
```
### Critical Rules & Edge Cases
1. **Always `throw new Error("...")`, NEVER `throw "something went wrong"`:** Raw strings have no `.stack` trace and fail `err instanceof Error` checks!
2. **`try/catch` only catches synchronous (and `await`ed) errors inside `try`:** A callback scheduled via `setTimeout(() => { throw new Error("boom"); }, 0)` runs *later* on a fresh Call Stack after `try/catch` has already exited! Put `try/catch` **inside** the timer callback or use Promises/`.catch()`.
3. **`finally` `return` override trap:** Putting `return` inside `finally` silently discards any `return` value **and even suppresses uncaught `throw`s** from `try`! Use `finally` strictly for cleanup (`closeConnection()`, `hideSpinner()`), never `return`.

---

## 4. Custom Errors & Error Chaining (`{ cause }`)

In real applications, catching `Error` isn't specific enough—an API handler wants to return HTTP `400` for `ValidationError`, `404` for `NotFoundError`, and `500` for unexpected crashes.
- Subclass `Error`, set `this.name = "ValidationError"`, and pass `options` to `super(message, options)` so **ES2022 `{ cause }`** preserves the underlying low-level error for server logs!

See [`examples/01-errors-custom-and-defensive.js`](./examples/01-errors-custom-and-defensive.js).

---

## 5. Debugging with `console` and DevTools

### Beyond `console.log()`
- `console.warn()` / `console.error()`: Writes to stderr / highlights warnings & errors with stack traces.
- `console.table(users)`: Formats arrays of objects into sortable columns.
- `console.time("db-query")` / `console.timeEnd("db-query")`: Measures elapsed milliseconds.
- `console.trace("Who called me?")`: Prints current Call Stack without throwing an error.
- `console.group("Auth")` / `console.groupEnd()`: Nests related logs cleanly.

### DevTools & Node Inspector Breakpoints
- Insert `debugger;` in code (or click a line gutter in Chrome DevTools Sources / VS Code) to freeze execution and inspect every live local variable, closure, and Call Stack frame!
- **Conditional Breakpoint:** Right-click gutter → "Add conditional breakpoint" → e.g. `userId === 42` (only pauses on the failing iteration!).
- **Node.js Debugging:** Run `node --inspect-brk app.js` and open `chrome://inspect` in Chrome.

---

## 6. Debugging Asynchronous Code

- **Unhandled Promise Rejections:** Calling an async function without `await` or `.catch()` leaves errors floating (`UnhandledPromiseRejection` crashes modern Node.js!). Always `await` inside `try/catch` or attach `.catch()`.
- **Async Stack Traces:** Modern V8 links `await` suspension points across microtasks so stack traces show the full async caller chain.

---

## 7. Defensive Programming

1. **Validate at boundaries, trust inside:** Validate user input, `JSON.parse`, `process.env`, and external API responses right where they enter your program.
2. **Never swallow errors silently (`catch (e) {}`):** Always either recover meaningfully, log with context, or rethrow.
3. **Selective catch:** Catch *only* the error types you actually know how to handle (`if (err instanceof ValidationError)`), and `throw err;` for unexpected programmer bugs (`TypeError`, `ReferenceError`).

---

## 8. Common Mistakes & Real-World Use Cases

1. Wrapping a `setTimeout` in `try { setTimeout(() => { throw ... }, 10); } catch {}` expecting it to catch the error.
2. Returning inside `finally`, accidentally hiding thrown exceptions.
3. Logging `console.log(userObj)` in Chrome and seeing mutated properties later (DevTools evaluates expanded object properties lazily when you click the triangle—use `console.log(structuredClone(userObj))` or `JSON.stringify` when snapshotting!).

---

## 9. Interview Questions

1. **Why doesn't `try { setTimeout(() => { throw new Error(); }, 0); } catch (e) {}` catch the error?**  
   `setTimeout` only schedules the callback onto the Macrotask Queue and returns immediately; `try/catch` finishes long before the callback executes in a separate Call Stack frame.
2. **What is the difference between operational errors and programmer errors?**  
   Operational errors are expected runtime failures (network timeout, 404, invalid user input) that you catch and handle gracefully. Programmer errors are code bugs (`TypeError`, `ReferenceError`) that should fail loudly and be fixed in code.
3. **How does `new Error("msg", { cause: err })` help in production debugging?**  
   It lets you throw a clean high-level domain error (`PaymentError`) to callers while preserving the exact low-level root error (`err.cause`, e.g., `ECONNREFUSED`) for logs.
