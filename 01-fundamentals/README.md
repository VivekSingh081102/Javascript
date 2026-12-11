# Module 1: JavaScript Fundamentals

## Table of Contents
1. [Introduction to JavaScript](#1-introduction-to-javascript)
2. [History & Evolution of JavaScript / ECMAScript](#2-history--evolution-of-javascript--ecmascript)
3. [JavaScript Engines & Runtime Environments](#3-javascript-engines--runtime-environments)
4. [How JavaScript Executes (Parsing, AST, JIT)](#4-how-javascript-executes)
5. [JavaScript in Browsers vs Node.js](#5-javascript-in-browsers-vs-nodejs)
6. [Adding JavaScript to HTML (`inline`, `internal`, `external`, `async`, `defer`)](#6-adding-javascript-to-html)
7. [Strict Mode (`"use strict"`)](#7-strict-mode)
8. [Comments, Coding Conventions & Semicolons (ASI)](#8-comments-coding-conventions--semicolons)
9. [Statements vs Expressions](#9-statements-vs-expressions)
10. [Syntax & Basic Program Structure](#10-syntax--basic-program-structure)
11. [Interview Questions](#11-interview-questions)
12. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Introduction to JavaScript

### Definition
JavaScript (JS) is a **high-level, dynamic, single-threaded, garbage-collected, multi-paradigm** programming language supporting imperative, object-oriented (prototype-based), and functional programming styles.

### Why It Exists
When the web began in the early 1990s, pages were static HTML documents. Every form validation or UI update required a round trip to a server. JavaScript was created to run directly inside the web browser so pages could respond immediately to user actions without reloading. Today it powers web frontends, backend servers (Node.js, Deno, Bun), mobile apps, desktop apps, and CLI tools.

### Official Documentation References
- **ECMA-262 Specification:** https://tc39.es/ecma262/
- **MDN Web Docs:** https://developer.mozilla.org/en-US/docs/Web/JavaScript

---

## 2. History & Evolution of JavaScript / ECMAScript

- **1995:** Brendan Eich created Mocha (renamed LiveScript, then JavaScript) at Netscape in ~10 days.
- **1996–1997:** Submitted to ECMA International; standardized as **ECMAScript (ES1)** in 1997.
- **2009 (ES5):** Added `"use strict"`, `JSON`, `Array.prototype.map/filter/reduce`, `Object.create/defineProperty`.
- **2015 (ES6 / ES2015):** Landmark release adding `let`/`const`, arrow functions, classes, modules (`import`/`export`), `Promise`, destructuring, template literals, `Map`/`Set`, symbols, iterators/generators.
- **Annual Releases (ES2016–ES2025+):** `async`/`await` (ES2017), rest/spread properties (ES2018), optional chaining `?.` & nullish coalescing `??` (ES2020), top-level `await` & `at()` (ES2022), `toSorted`/`toReversed`/`toSpliced` (ES2023), `Object.groupBy` & `Promise.withResolvers` (ES2024).

**Important Difference:** *ECMAScript* is the language specification maintained by TC39; *JavaScript* is the language implementing ECMAScript plus host-provided APIs (DOM in browsers, `fs`/`http` in Node.js).

---

## 3. JavaScript Engines & Runtime Environments

### How It Works
A **JavaScript Engine** only knows how to parse and execute ECMAScript code (variables, functions, objects, promises). It does **not** include `document`, `fetch`, `setTimeout`, or `fs`.
- **V8:** Google Chrome, Node.js, Deno
- **SpiderMonkey:** Mozilla Firefox
- **JavaScriptCore (JSC):** Apple Safari, Bun

A **Runtime Environment** wraps a JS engine and supplies host APIs + an Event Loop:
- **Browser Runtime:** JS Engine + Web APIs (`window`, `document`, `fetch`, `localStorage`, timers) + Task/Microtask Queues.
- **Node.js Runtime:** V8 Engine + C++ bindings (`libuv` for async I/O, `fs`, `http`, `process`, `Buffer`) + Event Loop.

---

## 4. How JavaScript Executes

Modern engines use **JIT (Just-In-Time) Compilation**, not pure line-by-line interpretation:
1. **Tokenizing / Lexing:** Source code is split into tokens (`const`, `x`, `=`, `5`).
2. **Parsing:** Tokens form an **Abstract Syntax Tree (AST)**; syntax errors fail here before any line runs.
3. **Ignition (Bytecode Interpreter in V8):** Converts AST to bytecode and starts executing quickly while profiling hot code.
4. **TurboFan / Maglev (Optimizing JIT Compilers in V8):** Compiles frequently executed ("hot") functions into optimized machine code, with de-optimization fallback if dynamic types change unexpectedly.

---

## 5. JavaScript in Browsers vs Node.js

| Feature | Browser | Node.js |
| :--- | :--- | :--- |
| Global object (`globalThis`) | `window` | `global` |
| UI / DOM access | `document`, `HTMLElement` | None (server/CLI runtime) |
| File system & OS | Sandboxed (limited File System Access API) | Full access (`node:fs`, `node:os`, `node:path`) |
| `alert()` / `prompt()` | Built-in blocking UI dialogs | Not available (`ReferenceError`) |
| Default module system | ES Modules (`<script type="module">`) | CommonJS by default; ESM via `.mjs` or `"type": "module"` |
| Environment variables | None directly (injected at build time) | `process.env` |

### Basic Example (Environment: Node.js & Browser)
See [`examples/01-hello-and-environments.js`](./examples/01-hello-and-environments.js):
```javascript
// Environment: Node.js (and Browser Console)
"use strict";

console.log("Hello, JavaScript!");
console.log("globalThis is defined:", typeof globalThis === "object");

const isNode = typeof process !== "undefined" && Boolean(process.versions?.node);
console.log("Running in Node.js:", isNode);

// Expected Output (in Node.js):
// Hello, JavaScript!
// globalThis is defined: true
// Running in Node.js: true
```
**Line-by-Line Explanation:**
- `"use strict";` enables strict mode for safer execution.
- `console.log(...)` prints values to stdout (Node.js) or DevTools Console (browser).
- `globalThis` provides a standard cross-environment reference to the global object (`global` in Node.js, `window` in browsers).
- `process.versions?.node` safely checks if Node.js runtime metadata exists using optional chaining (`?.`).

---

## 6. Adding JavaScript to HTML

### Syntax & Loading Strategies
1. **Inline:** `<button onclick="handleClick()">Click</button>` — mixes HTML and JS, hard to maintain, blocked by strict Content Security Policies (CSP). Avoid in production.
2. **Internal:** `<script>console.log("Hi");</script>` — good for tiny demos, not cacheable across pages.
3. **External (Recommended):**
   - `<script src="app.js"></script>` (in `<head>`): pauses HTML parsing while downloading and executing.
   - `<script src="app.js" async></script>`: downloads in parallel, executes immediately when ready (order not guaranteed). Best for independent scripts like analytics.
   - `<script src="app.js" defer></script>`: downloads in parallel, executes **in order** after HTML parsing completes (before `DOMContentLoaded`). Best for app scripts.
   - `<script type="module" src="app.js"></script>`: deferred by default, enables `import`/`export`, runs in strict mode automatically.

See the runnable HTML demo: [`examples/04-html-script-loading.html`](./examples/04-html-script-loading.html).

---

## 7. Strict Mode

### Definition & Why It Exists
`"use strict";` (introduced in ES5) opts a script or function into a stricter variant of JavaScript that converts silent bad practices into explicit thrown errors, improves security, and allows engine optimizations.

### Detailed Example (Environment: Node.js)
See [`examples/02-strict-mode.js`](./examples/02-strict-mode.js):
```javascript
"use strict";

// 1. Prevents accidental global variable creation
try {
  // @ts-ignore intentional error demonstration
  undeclaredCity = "Jaipur";
} catch (error) {
  console.log("Caught error:", error.name, "-", error.message);
}

// 2. Duplicate parameter names are forbidden in strict mode (SyntaxError at parse time)
// function sum(a, a) { return a + a; } // SyntaxError

// 3. Assigning to read-only / frozen properties throws TypeError instead of failing silently
const config = Object.freeze({ env: "production" });
try {
  config.env = "development";
} catch (error) {
  console.log("Frozen write error:", error.name);
}

// Expected Output:
// Caught error: ReferenceError - undeclaredCity is not defined
// Frozen write error: TypeError
```
**Note:** ES Modules (`import`/`export`) and `class` bodies are **always** in strict mode automatically—you don't need `"use strict";` inside them.

---

## 8. Comments, Coding Conventions & Semicolons

- **Single-line comments:** `// comment`
- **Multi-line / JSDoc comments:** `/* ... */` and `/** ... */`
- **Conventions:**
  - `camelCase` for variables, functions, properties (`userName`, `getUserById`).
  - `PascalCase` for classes and constructors (`BankAccount`, `UserProfile`).
  - `UPPER_SNAKE_CASE` for module-level true constants (`MAX_RETRIES = 3`).
- **Automatic Semicolon Insertion (ASI):** JavaScript inserts semicolons automatically at most line breaks, **except** traps like `return\n { value: 1 }` (returns `undefined`!) or a line starting with `(` / `[` right after a statement without `;`. **Best practice:** always use semicolons consistently.

---

## 9. Statements vs Expressions

| Concept | Definition | Can be passed as a function argument? | Examples |
| :--- | :--- | :--- | :--- |
| **Expression** | Any code unit that **evaluates to a value** | Yes | `2 + 3`, `x > 10 ? "A" : "B"`, `fn()`, `{ a: 1 }` |
| **Statement** | An instruction that **performs an action** | No | `if (...) {}`, `for (...) {}`, `let x = 5;`, `return x;` |

See [`examples/03-statements-expressions-asi.js`](./examples/03-statements-expressions-asi.js).

---

## 10. Common Mistakes & Real-World Applications

### Common Mistakes
1. Assigning a variable without `let`/`const` (`city = "Delhi"`), creating accidental global state in sloppy mode or crashing with `ReferenceError` in strict mode.
2. Putting `<script src="app.js">` in `<head>` without `defer`, causing `document.querySelector(...)` to return `null` because DOM isn't parsed yet.
3. Writing `return` followed by a newline before an object literal `{ ... }` — ASI inserts `;` right after `return`, returning `undefined`.
4. Trying to call browser APIs (`alert`, `document`, `window`) inside Node.js.

### Real-World Applications
- Configuring `<script type="module">` or `defer` in production web apps for fast First Contentful Paint.
- Using `globalThis` in universal libraries that run in browsers, Node.js, Cloudflare Workers, and Deno.

---

## 11. Interview Questions

1. **What is the difference between JavaScript and ECMAScript?**  
   ECMAScript is the formal specification (syntax, types, built-ins); JavaScript is the implementation plus host APIs (DOM, `fetch`, `fs`).
2. **Is JavaScript interpreted or compiled?**  
   Modern JS engines use JIT compilation: source -> AST -> bytecode (Ignition) -> optimized machine code (TurboFan) for hot paths.
3. **Compare `<script>`, `<script async>`, and `<script defer>`.**  
   Normal `<script>` blocks HTML parsing. `async` downloads in parallel and executes immediately on arrival (unordered). `defer` downloads in parallel and executes in document order right before `DOMContentLoaded`.
4. **What changes when `"use strict"` is enabled?**  
   Implicit globals throw `ReferenceError`, silent failed writes (e.g., to frozen objects or `NaN = 1`) throw `TypeError`, standalone `this` in functions is `undefined` instead of global, and `with` / octal literals / duplicate parameter names are disallowed.
5. **What is the difference between a statement and an expression, and why does it matter in React/JSX or arrow functions?**  
   Expressions produce values (valid inside `${...}`, JSX `{...}`, or `return` / arrow implicit return); statements like `if` or `for` cannot be placed where a value is expected.
