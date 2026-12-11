# Module 17: JavaScript Modules

## Table of Contents
1. [Why Modules Are Required](#1-why-modules-are-required)
2. [CommonJS (CJS) vs ES Modules (ESM)](#2-commonjs-cjs-vs-es-modules-esm)
3. [Named Exports, Default Exports, Aliases & Re-Exports](#3-named-default-aliases--re-exports)
4. [Dynamic Imports (`import()`) & Module Scope](#4-dynamic-imports--module-scope)
5. [Circular Dependencies](#5-circular-dependencies)
6. [Browser Modules vs Node.js Modules](#6-browser-modules-vs-nodejs-modules)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Why Modules Are Required

Without modules, scripts share one global scope—causing name collisions, fragile `<script>` ordering, and unmaintainable spaghetti dependencies. Modules give every file:
- **Private module scope** (variables aren't global unless explicitly exported).
- **Explicit dependency graphs** (static analysis enables tree-shaking in bundlers like Vite/Webpack).
- **Single-evaluation caching** (a module executes once and its exports are cached across imports).

---

## 2. CommonJS (CJS) vs ES Modules (ESM)

| Feature | CommonJS (`require` / `module.exports`) | ES Modules (`import` / `export`) |
| :--- | :--- | :--- |
| Standard | Node.js ecosystem | Official ECMAScript standard (Browser + Node) |
| Loading | **Synchronous**, dynamic at runtime | **Asynchronous**, statically analyzable at parse time |
| Bindings | Value copy at export time (mutable properties on object) | **Live read-only bindings** |
| Tree-shaking | Difficult | **Supported** natively by bundlers |
| Top-level `await` | Not supported | **Supported** |
| File extensions in Node | `.cjs` (or `.js` without `"type": "module"`) | `.mjs` (or `.js` with `"type": "module"`) |

---

## 3. Named Exports, Default Exports, Aliases & Re-Exports

- **Named Exports:** `export function add(a, b) {}` -> `import { add as sum } from "./math.mjs";`
- **Default Export (at most 1 per module):** `export default class Logger {}` -> `import Logger from "./logger.mjs";`
- **Namespace Import:** `import * as math from "./math.mjs";`
- **Barrel Re-Exports:** `export { add, multiply } from "./math.mjs";`

See runnable examples:
- CommonJS: [`examples/01-commonjs-main.cjs`](./examples/01-commonjs-main.cjs) & [`examples/01-commonjs-math.cjs`](./examples/01-commonjs-math.cjs)
- ES Modules: [`examples/02-esm-main.mjs`](./examples/02-esm-main.mjs), [`examples/02-esm-math.mjs`](./examples/02-esm-math.mjs), [`examples/02-esm-barrel.mjs`](./examples/02-esm-barrel.mjs)

---

## 4. Dynamic Imports & Module Scope

- Module top-level `this` is `undefined` in ESM (in CJS, top-level `this === module.exports`).
- `const mod = await import("./feature.mjs")` loads modules conditionally or lazily at runtime.

---

## 5. Circular Dependencies

- **In CommonJS:** If A requires B while B requires A, B receives A's **partially populated** `module.exports` object at that moment (`{}` if exports were assigned later).
- **In ESM:** Live bindings allow mutually recursive functions to work if they are hoisted declarations, though accessing an uninitialized `const` across a cycle throws `ReferenceError` (TDZ).
- **Best Practice:** Refactor shared code into a third leaf module `C` so `A -> C` and `B -> C` (acyclic dependency graph).

---

## 6. Browser Modules vs Node.js Modules

- **Browsers:** Require `<script type="module" src="./main.mjs"></script>`, explicit file extensions or import maps (`<script type="importmap">`), and served over HTTP/HTTPS (`file://` hits CORS restrictions!).
- **Node.js:** Supports both CJS and ESM, built-in `node:` specifier prefix (`import fs from "node:fs"`), and `"exports"` field in `package.json`.

---

## 7. Interview Questions

1. **Difference between CJS `require()` and ESM `import`?**  
   `require()` loads synchronously and copies exported values; `import` is statically parsed, loads asynchronously, supports live bindings and tree-shaking.
2. **What are live bindings in ES Modules?**  
   If an exporting module updates an exported `let count = 0` to `1`, all importing modules immediately see `1` (unlike CJS destructured primitive copies).
3. **How do you resolve a circular dependency cleanly?**  
   Extract the shared logic into a separate third module so neither module depends on the other cyclically, or pass dependencies via function parameters (dependency injection).
