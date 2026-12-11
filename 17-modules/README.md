# Module 17: JavaScript Modules

> **Who this is for:** Beginners wondering why projects split code across files and why tutorials show both `require()` and `import`—explaining CommonJS vs ES Modules, live bindings, circular dependencies, and browser vs Node.js resolution.

## Table of Contents
1. [Why Modules Exist (From Script Soup to Explicit Dependency Graphs)](#1-why-modules-exist)
2. [How Module Scope & Single-Evaluation Caching Work Internally](#2-module-scope--caching-internals)
3. [CommonJS (CJS) vs ES Modules (ESM)](#3-commonjs-cjs-vs-es-modules-esm)
4. [Named Exports, Default Exports, Aliases & Re-Exports (Barrels)](#4-exports-imports--barrels)
5. [Live Bindings vs Value Copies (Hands-on Proof)](#5-live-bindings-vs-value-copies)
6. [Dynamic `import()` & Circular Dependencies](#6-dynamic-import--circular-dependencies)
7. [Browser Modules vs Node.js Modules](#7-browser-modules-vs-nodejs-modules)
8. [Common Mistakes & Real-World Use Cases](#8-common-mistakes--real-world-use-cases)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Why Modules Exist

In early web pages, `<script src="a.js"></script><script src="b.js"></script>` dumped every top-level variable into one shared `window` object:
- Two files defining `const helper = ...` crashed with a name collision!
- Reordering `<script>` tags broke the page silently.
- Bundlers couldn't tell which functions were dead code.

**Modules solve all three:** every file gets its **own private scope**, declares explicit dependencies (`import`) and public APIs (`export`), and executes in guaranteed dependency order.

---

## 2. Module Scope & Caching Internals

- **Private Scope:** Top-level variables inside a module are **invisible** to other files unless explicitly exported.
- **Singleton Caching:** If `a.mjs` and `b.mjs` both import `config.mjs`, **`config.mjs` executes ONLY ONCE** (the first time it is imported). Both `a` and `b` share the cached module instance!
- **Top-level `this`:** In ES Modules, top-level `this` is **`undefined`** (and strict mode is always active). In CommonJS, top-level `this === module.exports`.

---

## 3. CommonJS (CJS) vs ES Modules (ESM)

| Aspect | CommonJS (`require` / `module.exports`) | ES Modules (`import` / `export`) |
| :--- | :--- | :--- |
| **Origin** | Node.js (2009) before JS had a standard | Official ECMAScript standard (ES2015+) |
| **Where it runs** | Node.js natively (not browsers natively) | **Both Browsers and Node.js** |
| **Parsing & Loading** | **Runtime / Synchronous:** `require()` can sit inside an `if` block | **Parse-time / Asynchronous:** static `import` statements are resolved before code runs |
| **Tree-Shaking** | Very hard (exports are dynamic objects) | **Supported:** bundlers strip unused named exports automatically |
| **Export Semantics** | Copies object/primitive references at `require()` time | **Live read-only bindings** |
| **Top-level `await`** | Not supported (`SyntaxError`) | **Supported** |
| **Node.js File Extension** | `.cjs` (or `.js` when `"type"` isn't `"module"`) | `.mjs` (or `.js` with `"type": "module"` in `package.json`) |

---

## 4. Exports, Imports & Barrels

- **Named Exports (0 or many per file):**
  ```javascript
  export const TAX = 0.18;
  export function multiply(a, b) { return a * b; }
  // Consumer:
  import { TAX, multiply as mul } from "./math.mjs";
  ```
- **Default Export (at most 1 per file):**
  ```javascript
  export default function formatResult(label, val) { ... }
  // Consumer chooses any local name:
  import formatResult from "./math.mjs";
  ```
- **Namespace Import:** `import * as math from "./math.mjs";`
- **Re-Exports (Barrel `index.mjs`):**
  ```javascript
  export { default, multiply } from "./02-esm-math.mjs";
  ```
  *Note:* Re-exporting a default export as default uses `export { default } from ...`, whereas `export { default as formatResult }` turns it into a **named** export!

See runnable multi-file demos:
- CommonJS: [`examples/01-commonjs-math.cjs`](./examples/01-commonjs-math.cjs) & [`examples/01-commonjs-main.cjs`](./examples/01-commonjs-main.cjs)
- ES Modules: [`examples/02-esm-math.mjs`](./examples/02-esm-math.mjs), [`examples/02-esm-barrel.mjs`](./examples/02-esm-barrel.mjs), [`examples/02-esm-main.mjs`](./examples/02-esm-main.mjs)

---

## 5. Live Bindings vs Value Copies

- In **CommonJS:** `const { count } = require("./counter.cjs")` copies the current number `0` into a local `const`. If `counter.cjs` later increments `count` to `1`, the importer still sees `0`!
- In **ES Modules:** `import { counter, increment } from "./02-esm-math.mjs"` creates a **read-only live reference** (like a window looking at the exporting module's variable). When `increment()` updates `counter` inside `02-esm-math.mjs`, `counter` in the importer immediately reflects `1`! (Note: the importer cannot reassign `counter = 99` directly—`TypeError`.)

---

## 6. Dynamic `import()` & Circular Dependencies

### How Circular Dependencies Behave
Suppose `A` imports `B` and `B` imports `A`:
- **CommonJS:** When `A` starts running and calls `require("./B")`, `B` receives `A`'s **incomplete** `module.exports` (whatever `A` exported *before* requiring `B`—often empty `{}`!).
- **ESM:** Static bindings are linked in the Linking phase before execution; mutually recursive `function` declarations work, while reading an uninitialized `const` across a cycle throws `ReferenceError` (TDZ).
- **Best Fix:** Never rely on circular imports—extract shared code into a third lower-level module `C` (`A → C`, `B → C`).

---

## 7. Browser Modules vs Node.js Modules

- **Browsers:**
  - Load via `<script type="module" src="./main.mjs"></script>`.
  - Relative paths **must include file extensions** (`"./math.mjs"`, not `"./math"`).
  - Must be served over `http://` or `https://` (`file://` blocks ES module imports due to CORS security policy).
  - Can use `<script type="importmap">` to map bare specifiers like `"lodash"` to CDN URLs.
- **Node.js:**
  - Always prefix built-in modules with `node:` (`import fs from "node:fs/promises"`).
  - An ESM file can `import` a CommonJS `.cjs` file cleanly, whereas `require()` of ESM works only in modern Node (`require(esm)` in Node 22.12+ for non-TLA ESM) or via `await import(...)`.

---

## 8. Common Mistakes & Real-World Use Cases

1. Mixing `require` and `import` in the same file without configuring `.cjs`/`.mjs` or `"type": "module"`.
2. Re-exporting default as `{ default as Foo }` and then trying to `import Foo from "./barrel"` (named vs default mismatch!).
3. Opening an HTML file with `<script type="module">` via `file://` double-click instead of a local dev server (`npx serve` / Vite).
4. Overusing massive `index.js` barrel files that pull hundreds of unused modules into memory during test runs.

---

## 9. Interview Questions

1. **What are live bindings in ES Modules, and how do they differ from CommonJS exports?**  
   ESM imports are live read-only views into the exporting module's binding, so mutations inside the exporting module are visible to importers; CJS destructuring copies primitive values at `require()` time.
2. **Why can bundlers tree-shake ES Modules far more effectively than CommonJS?**  
   ESM `import`/`export` declarations are static (analyzable at parse time without executing code), whereas `require()` can be dynamic (`require(cond ? a : b)` or mutating `module.exports` dynamically).
3. **Why does `<script type="module">` fail when opened via `file://`?**  
   Module scripts are fetched with CORS mode enabled for security, and browsers treat `file://` origins as opaque (`null`), blocking cross-file module fetches.
