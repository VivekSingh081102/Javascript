# Module 18: Error Handling and Debugging

## Table of Contents
1. [Built-in JavaScript Error Types](#1-built-in-javascript-error-types)
2. [`try`, `catch`, `finally`, and `throw`](#2-try-catch-finally-and-throw)
3. [Custom Errors & Error Chaining (`cause`)](#3-custom-errors--error-chaining-cause)
4. [Debugging with `console` Methods & Stack Traces](#4-debugging-with-console-methods--stack-traces)
5. [Browser DevTools, Breakpoints & Debugging Async Code](#5-browser-devtools-breakpoints--debugging-async-code)
6. [Defensive Programming](#6-defensive-programming)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Built-in JavaScript Error Types

- **`SyntaxError`:** Invalid JS grammar (caught at parse time before execution; also thrown by `JSON.parse()` on invalid JSON).
- **`ReferenceError`:** Accessing an undeclared variable or accessing a `let`/`const` inside its TDZ.
- **`TypeError`:** Value is not of the expected type (`null.name`, `(123)()`, assigning to `const`).
- **`RangeError`:** Numeric value outside allowed range (`new Array(-1)`, `num.toFixed(200)`, stack overflow).
- **`URIError`:** Malformed `decodeURIComponent("%")`.
- **`AggregateError`:** Wraps multiple errors (e.g., when all promises in `Promise.any()` reject).

---

## 2. `try`, `catch`, `finally`, and `throw`

- **Always `throw new Error("...")`**, never raw strings (`throw "oops"`)—only `Error` instances capture a `.stack` trace!
- **`finally`:** Always runs whether `try` succeeded, threw, or hit `return` (useful for closing DB connections, releasing locks, hiding loading spinners). Note: a `return` inside `finally` overrides earlier `return` or `throw`—avoid returning from `finally`!
- **Rethrowing unknown errors:** Catch errors you can recover from, and `throw err` for unexpected ones instead of swallowing them silently.

---

## 3. Custom Errors & Error Chaining (`cause`)

Subclass `Error` to attach domain-specific fields (`statusCode`, `code`):
```javascript
class HttpError extends Error {
  constructor(message, statusCode, options) {
    super(message, options);
    this.name = "HttpError";
    this.statusCode = statusCode;
  }
}
```
ES2022 `{ cause }` preserves the original low-level error when wrapping it in a higher-level domain error!

See [`examples/01-errors-custom-and-defensive.js`](./examples/01-errors-custom-and-defensive.js).

---

## 4. Debugging with `console` Methods & Stack Traces

Beyond `console.log()`:
- `console.error()` / `console.warn()` (writes to `stderr` in Node, highlighted in DevTools).
- `console.table(arrayOfObjects)` (structured grid).
- `console.time("label")` / `console.timeEnd("label")` (micro-benchmarking).
- `console.trace("Reached here")` (prints full call stack).
- `console.assert(condition, msg)` (logs only when condition is false).

---

## 5. Browser DevTools, Breakpoints & Async Debugging

- **`debugger;` statement:** Pauses execution automatically when DevTools or Node Inspector (`node --inspect`) is attached.
- **DevTools Breakpoint Types:** Line breakpoints, **Conditional breakpoints** (pause only when `id === 42`), **DOM modification breakpoints** ("break on attribute modification"), **XHR/Fetch breakpoints**, and **Pause on uncaught/caught exceptions**.
- **Async Stack Traces:** Modern V8 & Chrome DevTools stitch `await` frames together so stack traces show the async caller chain across awaits.

---

## 6. Defensive Programming

1. Validate inputs at system boundaries (API responses, user inputs, function preconditions) using early returns or explicit type checks.
2. Never swallow errors with empty `catch (e) {}`.
3. Use `try/catch` narrowly around operations that can actually fail (`JSON.parse`, I/O, `fetch`), rather than wrapping huge 200-line functions.

---

## 7. Interview Questions

1. **Why should you throw `new Error("msg")` instead of `throw "msg"`?**  
   `Error` objects capture `stack`, `name`, `message`, and optional `cause`; raw strings lose stack traces and break `err instanceof Error`.
2. **What happens if both `try` and `finally` have a `return` statement?**  
   The `finally` block's `return` overrides the `try` block's `return` (and even suppresses an uncaught `throw`!). Avoid returning inside `finally`.
3. **How do you distinguish an operational error you handle from an unexpected bug in `catch`?**  
   Check `if (err instanceof ValidationError)` and handle it; otherwise rethrow (`throw err`).
