# Module 1: JavaScript Fundamentals

> **Who this is for:** Complete beginners and developers transitioning from other languages. Zero prior JavaScript knowledge is assumed.

## Table of Contents
1. [What Is JavaScript & Why Does It Exist?](#1-what-is-javascript--why-does-it-exist)
2. [ECMAScript vs JavaScript & Version History](#2-ecmascript-vs-javascript--version-history)
3. [Engines & Runtimes: How Your Code Actually Runs](#3-engines--runtimes-how-your-code-actually-runs)
4. [Inside the V8 Engine: Parsing, AST, Bytecode & JIT](#4-inside-the-v8-engine-parsing-ast-bytecode--jit)
5. [Browser vs Node.js: Same Language, Different Host APIs](#5-browser-vs-nodejs-same-language-different-host-apis)
6. [Adding JavaScript to HTML (`<script>`, `async`, `defer`, `type="module"`)](#6-adding-javascript-to-html)
7. [Strict Mode (`"use strict"`) Internals](#7-strict-mode-internals)
8. [Statements vs Expressions & Automatic Semicolon Insertion (ASI)](#8-statements-vs-expressions--asi)
9. [Comments, Naming Conventions & Clean Program Structure](#9-comments-naming-conventions--program-structure)
10. [Common Mistakes & Edge Cases](#10-common-mistakes--edge-cases)
11. [Interview Questions](#11-interview-questions)
12. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is JavaScript & Why Does It Exist?

### Plain-English Mental Model
Imagine building a house:
- **HTML** is the structure (walls, doors, buttons, headings).
- **CSS** is the interior design (colors, layout, spacing, fonts).
- **JavaScript** is the electricity and plumbing (what happens when you flip a light switch, submit a form, fetch live prices, or validate a password).

Originally (1995), web pages were dead documents—clicking anything forced the browser to ask a distant server for a brand-new HTML page. JavaScript was invented so the browser itself could run logic locally on the user's computer in milliseconds. Today, because of **Node.js** (2009), the exact same language also runs on backend servers, CLIs, and desktop/mobile tools.

### Key Characteristics (What Each Term Means)
- **High-level:** You don't manually `malloc()` or `free()` bytes in RAM; the engine manages memory for you.
- **Dynamic:** Variables hold values of any type at runtime without compile-time type annotations.
- **Single-threaded (for JS execution):** One instruction executes at a time on one Call Stack (with async APIs handling waiting in the background).
- **Garbage-collected:** Unused objects in memory are automatically reclaimed.
- **Multi-paradigm:** Supports procedural scripts, Object-Oriented Programming (prototypes/classes), and Functional Programming (`map`, `filter`, closures).

---

## 2. ECMAScript vs JavaScript & Version History

Beginners often confuse **ECMAScript** and **JavaScript**:
- **ECMAScript (ES)** is the *rulebook* (standardized by TC39 / ECMA International in specification **ECMA-262**). It defines syntax (`if`, `let`, `class`), types, `Promise`, `Array`, etc.
- **JavaScript** is the *implementation* of ECMAScript **plus** extra tools provided by the environment (like `document` in Chrome, or `fs` in Node.js).

### Evolution Timeline (Why Modern JS Looks Different from 2010 Tutorials)
- **ES1 (1997):** First standard.
- **ES5 (2009):** `"use strict"`, `JSON`, `Array.prototype.map/filter/reduce`, `Object.create`.
- **ES6 / ES2015 (2015):** Massive modernization—`let`/`const`, arrow functions, `class`, ES modules (`import`/`export`), `Promise`, `Map`/`Set`, template literals, destructuring.
- **ES2016–ES2025+ (Annual releases):** `async`/`await` (ES2017), optional chaining `?.` & nullish coalescing `??` (ES2020), `Object.hasOwn` & `#private` fields (ES2022), `toSorted`/`toReversed`/`toSpliced` (ES2023), `Object.groupBy` & `Promise.withResolvers` (ES2024).

---

## 3. Engines & Runtimes: How Your Code Actually Runs

Your CPU only understands binary machine instructions (`010101...`), not `console.log("Hi")`. A **JavaScript Engine** bridges that gap:
- **V8** (C++) powers Chrome, Edge, Node.js, Deno.
- **SpiderMonkey** powers Firefox.
- **JavaScriptCore (JSC)** powers Safari and Bun.

**Crucial distinction — Engine vs Runtime:**
- The **Engine** knows *only* core ECMAScript (`Math`, `Array`, `Promise`, `Function`). It does **not** know what a webpage button (`document`) or a network request (`fetch`) or a file (`fs`) is!
- The **Runtime Environment** wraps the Engine and injects **Host APIs** + an **Event Loop**:
  - **Browser Runtime** = V8/SpiderMonkey + Web APIs (`window`, `document`, `localStorage`, `fetch`, `setTimeout`) + Event Loop.
  - **Node.js Runtime** = V8 + `libuv` (C++ async I/O + Event Loop) + Node APIs (`fs`, `http`, `process`, `Buffer`).

---

## 4. Inside the V8 Engine: Parsing, AST, Bytecode & JIT

### What Happens During Execution
1. **UTF-16 Decoding & Tokenizing (Lexing):** The engine breaks source text `const x = 1 + 2;` into atomic tokens: `[CONST, IDENTIFIER(x), EQUALS, NUMBER(1), PLUS, NUMBER(2), SEMICOLON]`.
2. **Parsing → AST:** Tokens are checked against grammar rules and turned into an **Abstract Syntax Tree (AST)**.
   - *Why this matters to you:* If you write `const x = ;`, **zero lines of your file run**—the parser throws `SyntaxError` before execution even begins!
3. **Ignition (Bytecode Interpreter):** Walks the AST and emits compact bytecode, starting execution immediately so pages load fast.
4. **Profiling & TurboFan / Maglev (JIT Optimization):** While Ignition runs, V8 watches which functions run repeatedly ("hot functions") and what data types they receive. TurboFan compiles those hot functions directly into native CPU machine code for near-C++ speed.
   - *Edge case (De-optimization):* If `add(a, b)` was called 10,000 times with integers and suddenly receives `"hello"`, V8 safely *de-optimizes* back to bytecode! Keeping parameter types consistent helps V8 keep your code fast.

---

## 5. Browser vs Node.js: Same Language, Different Host APIs

| Capability | Browser | Node.js | Why? |
| :--- | :--- | :--- | :--- |
| Global object | `window` | `global` | Use `globalThis` (ES2020) to write portable code |
| UI dialogs | `alert()`, `confirm()` | Not available (`ReferenceError`) | Servers have no screen or popup window |
| Page DOM | `document.querySelector()` | Not available | Node has no HTML viewport |
| Local files | User-picked files only | Full `node:fs` read/write | Browsers sandbox websites for user security |
| `process.env` | Unavailable at runtime | Reads OS environment variables | Server config & secrets live on host OS |

### Example 1: Cross-Environment Detection (Node.js & Browser)
See [`examples/01-hello-and-environments.js`](./examples/01-hello-and-environments.js):
```javascript
"use strict";

console.log("Hello, JavaScript!");
console.log("globalThis available:", typeof globalThis === "object");

const isNode =
  typeof process !== "undefined" &&
  process.versions != null &&
  typeof process.versions.node === "string";

console.log("Running in Node.js:", isNode);
console.log("alert exists here:", typeof alert !== "undefined");

// Expected Output (in Node.js):
// Hello, JavaScript!
// globalThis available: true
// Running in Node.js: true
// alert exists here: false
```
**What happens internally:** We use `typeof process !== "undefined"` instead of `if (process)` because reading an undeclared variable directly throws `ReferenceError`, whereas `typeof undeclaredVar` is guaranteed by the spec to safely return `"undefined"`.

---

## 6. Adding JavaScript to HTML

When the browser downloads an HTML document, it parses HTML top-to-bottom to build the DOM. How you attach `<script>` determines whether the page pauses or renders smoothly:

1. **Inline (`<button onclick="save()">`)** — *Avoid:* Mixes HTML and JS, cannot be cached, violates Content Security Policy (CSP).
2. **Internal (`<script>...</script>` before `</body>`)** — Good for tiny single-file demos; not cacheable across pages.
3. **External Blocking (`<script src="app.js"></script>` in `<head>`):**
   - Browser stops parsing HTML, downloads `app.js`, executes it, then resumes HTML. Slows First Paint and DOM queries return `null` because `<body>` hasn't been parsed yet!
4. **External `async` (`<script src="analytics.js" async></script>`):**
   - Downloads in parallel with HTML parsing; pauses HTML *only* to execute the moment download finishes. Execution order among multiple `async` scripts is **not guaranteed**.
   - **When developers use it:** Independent third-party scripts (analytics, ads) that don't touch DOM or depend on other scripts.
5. **External `defer` (`<script src="app.js" defer></script>`):**
   - Downloads in parallel without blocking HTML parsing; executes **in exact document order** after HTML parsing completes (just before `DOMContentLoaded`).
   - **When developers use it:** Almost all application scripts!
6. **ES Modules (`<script type="module" src="main.js"></script>`):**
   - Deferred automatically, strict mode enabled automatically, private module scope, enables `import`/`export`.

See runnable demo: [`examples/04-html-script-loading.html`](./examples/04-html-script-loading.html).

---

## 7. Strict Mode Internals

### Why It Exists
Early JavaScript (1995) tried to "never crash," silently ignoring bugs like typos in variable names (creating accidental global variables!) or failing writes to read-only properties. In large applications, silent bugs are far worse than loud errors.

`"use strict";` (introduced in ES5) puts a file or function into strict mode.

### Example 2: What Strict Mode Changes Step-by-Step
See [`examples/02-strict-mode.js`](./examples/02-strict-mode.js):
```javascript
"use strict";

try {
  undeclaredVariable = 42; // Without `let/const`, throws ReferenceError instead of creating window.undeclaredVariable
} catch (err) {
  console.log("1.", err.name + ":", err.message);
}

const settings = Object.freeze({ theme: "dark" });
try {
  settings.theme = "light"; // Sloppy mode fails silently; strict mode throws TypeError!
} catch (err) {
  console.log("2.", err.name + ": Cannot mutate frozen object");
}

function showThis() {
  return this; // Sloppy mode returns globalThis; strict mode returns `undefined`!
}
console.log("3. Standalone `this` in strict mode:", showThis());

// Expected Output:
// 1. ReferenceError: undeclaredVariable is not defined
// 2. TypeError: Cannot mutate frozen object
// 3. Standalone `this` in strict mode: undefined
```
**Important Note:** Any code inside an ES Module (`import`/`export`) or inside a `class` body runs in strict mode **automatically**, even without writing `"use strict";`.

---

## 8. Statements vs Expressions & ASI

### Crucial Distinction
- **Expression:** Any unit of code that **produces a value**. Can be logged, stored in a variable, or passed as an argument (`2 + 3`, `x > 5 ? "yes" : "no"`, `user.getName()`, `{ a: 1 }`).
- **Statement:** A complete instruction that **performs an action** (`let x = 5;`, `if (...) {}`, `for (...) {}`, `return x;`). Statements cannot be passed where a value is expected.

### Automatic Semicolon Insertion (ASI) — How It Works & Edge Cases
During parsing, when JS hits a line break where a statement *could* end and the next line isn't a valid continuation, it inserts `;` automatically. **Two classic ASI bugs:**
1. **`return` followed by a newline:**
   ```javascript
   function broken() {
     return
     { ok: true }; // ASI inserts `;` right after `return` -> returns `undefined`!
   }
   ```
2. **Line starting with `(` or `[` after a semicolon-less line:**
   ```javascript
   const a = 5
   [1, 2].forEach(console.log) // Parsed as `5[1, 2]` -> TypeError!
   ```
**Rule:** Always write explicit semicolons (`;`) at the end of statements.

See [`examples/03-statements-expressions-asi.js`](./examples/03-statements-expressions-asi.js).

---

## 9. Comments, Naming Conventions & Program Structure

- `// Single-line comment` for short inline notes explaining **why** (not restating obvious code).
- `/* Multi-line */` and `/** JSDoc */` for documenting function parameters and return types.
- **Naming conventions:**
  - `camelCase` for variables, functions, methods (`totalPrice`, `fetchUser`).
  - `PascalCase` for classes and constructor functions (`BankAccount`, `TaskScheduler`).
  - `UPPER_SNAKE_CASE` for hardcoded configuration constants (`MAX_RETRIES`, `API_TIMEOUT_MS`).

---

## 10. Common Mistakes & Edge Cases

1. **Forgetting `defer` on `<script>` in `<head>`:** Causes `document.getElementById(...)` to return `null` because the DOM hasn't loaded yet.
2. **Putting `"use strict";` after other statements:** It MUST be the very first statement in the script or function; otherwise it is ignored as a harmless string expression!
3. **Confusing `typeof x` safety with reading `x` directly:** Reading an undeclared `foo` throws `ReferenceError`, whereas `typeof foo` returns `"undefined"`.
4. **Calling `alert()` or `document` in Node.js:** Host APIs belong to browsers, not ECMAScript.

---

## 11. Interview Questions

1. **What is the difference between ECMAScript and JavaScript?**  
   ECMAScript is the standardized language specification (syntax, types, built-in objects); JavaScript is the full language ecosystem combining ECMAScript with host APIs (DOM/Web APIs in browsers, `fs`/`http` in Node.js).
2. **Is JavaScript interpreted or compiled?**  
   Modern JS engines like V8 use **JIT (Just-In-Time) compilation**: code is parsed into an AST, interpreted quickly as bytecode (Ignition), and hot functions are compiled to optimized native machine code (TurboFan/Maglev).
3. **Compare `<script>`, `<script async>`, `<script defer>`, and `<script type="module">`.**  
   Plain `<script>` blocks HTML parsing. `async` fetches in parallel and executes immediately when ready (unordered). `defer` fetches in parallel and runs in order after HTML parsing completes. `type="module"` behaves like `defer`, enables `import`/`export`, and runs in strict mode.
4. **Why does placing a newline between `return` and `{ value: 1 }` return `undefined`?**  
   ASI treats `return` followed by a line terminator as a complete `return;` statement, making `{ value: 1 }` unreachable dead code.
