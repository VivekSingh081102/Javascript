# Module 16: ES6+ and Modern JavaScript

## Table of Contents
1. [ES6 (ES2015) Landmark Features Summary](#1-es6-es2015-landmark-features-summary)
2. [ES2016–ES2021 Milestones](#2-es2016es2021-milestones)
3. [ES2022–ES2025+ Modern Features](#3-es2022es2025-modern-features)
4. [Dynamic Imports & Top-Level `await`](#4-dynamic-imports--top-level-await)
5. [Interview Questions](#5-interview-questions)
6. [Exercises & Solutions](./exercises/problems.md)

---

## 1. ES6 (ES2015) Landmark Features Summary

ES6 transformed JavaScript into a modern general-purpose language:
- **Bindings:** `let`, `const` (block scope + TDZ).
- **Functions & Syntax:** Arrow functions, default parameters, rest/spread (`...`), template literals, destructuring, enhanced object literals (`{ x, greet() {} }`).
- **OOP & Structure:** `class` / `extends` / `super`, ES Modules (`import`/`export`).
- **Async & Collections:** `Promise`, `Symbol`, Iterators (`Symbol.iterator`), Generators (`function*`), `Map`, `Set`, `WeakMap`, `WeakSet`.

---

## 2. ES2016–ES2021 Milestones

- **ES2016:** `Array.prototype.includes()`, exponentiation operator `**`.
- **ES2017:** `async` / `await`, `Object.values()`, `Object.entries()`, `padStart`/`padEnd`.
- **ES2018:** Object rest/spread (`{ ...a, ...b }`), `Promise.prototype.finally()`, async iteration (`for await...of`).
- **ES2019:** `Array.prototype.flat()`, `flatMap()`, `Object.fromEntries()`, `trimStart`/`trimEnd`.
- **ES2020:** Optional chaining `?.`, Nullish coalescing `??`, `Promise.allSettled()`, `BigInt`, `globalThis`, Dynamic `import()`.
- **ES2021:** `String.prototype.replaceAll()`, `Promise.any()`, logical assignment (`??=`, `&&=`, `||=`), numeric separators (`1_000_000`).

---

## 3. ES2022–ES2025+ Modern Features

- **ES2022:** Top-level `await` (in ES Modules), private class fields/methods (`#x`), `Array.prototype.at(-1)`, `Object.hasOwn()`, `Error(..., { cause })`.
- **ES2023:** Non-mutating copy-by-change array methods: `toSorted()`, `toReversed()`, `toSpliced()`, `with(index, value)`, plus `findLast()` / `findLastIndex()`.
- **ES2024:** `Object.groupBy(items, cb)`, `Map.groupBy(items, cb)`, `Promise.withResolvers()`.

See [`examples/01-modern-es-features.js`](./examples/01-modern-es-features.js) and [`examples/02-top-level-await-and-dynamic-import.mjs`](./examples/02-top-level-await-and-dynamic-import.mjs).

---

## 4. Dynamic Imports & Top-Level `await`

- **Dynamic `import("./module.mjs")`:** Loads a module on demand and returns a Promise resolving to the module namespace object—enables code-splitting and conditional loading.
- **Top-Level `await`:** Inside ES Modules (`.mjs` or `"type": "module"`), `await` can be used directly at module scope without wrapping in an `async` IIFE.

---

## 5. Interview Questions

1. **What problem do `toSorted()`, `toReversed()`, and `with()` solve?**  
   They perform array sorting, reversing, and index replacement immutably by returning a new array instead of mutating in place.
2. **What does `Promise.withResolvers()` replace?**  
   The verbose pattern `let resolve, reject; const p = new Promise((res, rej) => { resolve = res; reject = rej; });`.
3. **Why use `Object.groupBy()` instead of manual `reduce()` grouping?**  
   Cleaner, declarative, null-prototype safe, and built directly into the engine.
