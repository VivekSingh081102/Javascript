# JavaScript Mastery — Complete Engineering Curriculum & Textbook

Welcome to **JavaScript Mastery**, a comprehensive, self-contained JavaScript textbook, executable code reference, interview preparation guide, and project-based engineering curriculum.

Designed so you can learn JavaScript from first principles through production engineering without needing external courses or scattered tutorials.

---

## Learning Objectives
By working through all 26 modules, practice tiers, and projects, you will be able to:
- Understand how JavaScript engines (V8), Execution Contexts, the Call Stack, Closures, Prototypes, and the Event Loop work internally.
- Write clean, modern ES6–ES2025+ JavaScript across both **Browser** and **Node.js** environments.
- Build interactive, accessible, XSS-safe DOM applications and consume REST APIs cleanly.
- Implement core polyfills, functional pipelines, concurrency controls, SOLID design patterns, and automated test suites.

---

## Prerequisites & Required Setup
- **Required:** [Node.js](https://nodejs.org/) v20+ (curriculum verified on **Node.js v25.6.1**) and any modern web browser (Chrome, Firefox, Edge, Safari) for DOM/Browser API modules.
- **Zero external npm dependencies required** for core modules, exercises, projects, or the `node:test` test suite!

### How to Run Examples & Tests
1. **Run any Node.js example:**
   ```bash
   node 06-arrays/examples/02-arrays-search-and-hof.js
   ```
2. **Run Browser/DOM examples:**
   Open any `.html` file inside `13-dom-manipulation/`, `14-browser-events/`, `15-browser-apis/`, or `26-projects/` in your browser and open **DevTools Console (`F12`)**.
   *(For Project 16 full-stack CRUD, run `node 26-projects/16-complete-crud-app/server.js` and visit `http://127.0.0.1:3000`.)*
3. **Verify all runnable Node.js examples across the entire repository:**
   ```bash
   npm run verify
   ```
4. **Run all unit and integration tests (`node:test`):**
   ```bash
   npm test
   ```

---

## Complete Table of Contents

### Part I: Core Language Foundations
| Module | Topic | Focus |
| :--- | :--- | :--- |
| 01 | [JavaScript Fundamentals](./01-fundamentals/README.md) | History, ECMAScript, V8, JIT, Browser vs Node, HTML `<script>`, Strict Mode, ASI |
| 02 | [Variables and Data Types](./02-variables-and-datatypes/README.md) | `var`/`let`/`const`, 7 primitives, `typeof` quirks, coercion, truthy/falsy, `NaN`, memory/references |
| 03 | [Operators](./03-operators/README.md) | Arithmetic, `==` vs `===` vs `Object.is`, short-circuiting, `??`, `?.`, ternary, bitwise, precedence |
| 04 | [Conditionals and Loops](./04-conditionals-and-loops/README.md) | `if/else`, guard clauses, `switch`, `for`/`while`/`do-while`, `for...of` vs `for...in`, labels |
| 05 | [Functions](./05-functions/README.md) | Declarations, expressions, arrows, default/rest, HOFs, callbacks, pure functions, IIFE, recursion, closures |
| 06 | [Arrays](./06-arrays/README.md) | Indexing, `slice`/`splice`, searching, `map`/`filter`/`reduce`, `toSorted`, `flatMap`, shallow vs deep copy |
| 07 | [Strings](./07-strings/README.md) | Immutability, UTF-16 code points, template literals, methods, `localeCompare`, tagged templates |
| 08 | [Objects](./08-objects/README.md) | Literals, Symbols, destructuring, `Object.hasOwn`, descriptors, getters/setters, `freeze`/`seal`, `structuredClone`, `this` |

### Part II: Object Mechanics, Internals & Async
| Module | Topic | Focus |
| :--- | :--- | :--- |
| 09 | [Prototypes](./09-prototypes/README.md) | Prototype chain, `Object.create`, constructors, `new` internals, `__proto__` vs `.prototype`, composition |
| 10 | [OOP in JavaScript](./10-oop/README.md) | ES6 `class`, `#private` fields/methods, `static`, `extends`/`super`, polymorphism, composition vs inheritance |
| 11 | [Execution Context & Internals](./11-execution-context/README.md) | Creation/Execution phases, Call Stack, hoisting, TDZ, Lexical Environment, closures internally, GC & leaks |
| 12 | [Asynchronous JavaScript](./12-asynchronous-javascript/README.md) | Timers, Promises, `all`/`allSettled`/`race`/`any`, `async`/`await`, microtask vs macrotask queues, `AbortController` |

### Part III: Web Platform & Modern ECMAScript
| Module | Topic | Focus |
| :--- | :--- | :--- |
| 13 | [DOM Manipulation](./13-dom-manipulation/README.md) | DOM tree, selectors, `textContent` vs `innerText` vs `innerHTML`, `classList`, `dataset`, `DocumentFragment` |
| 14 | [Browser Events](./14-browser-events/README.md) | `addEventListener`, capturing & bubbling, `preventDefault`, delegation, debounce/throttle, `CustomEvent` |
| 15 | [Browser APIs & Web Platform](./15-browser-apis/README.md) | BOM, `localStorage`/`sessionStorage`/Cookies, Fetch/XHR, `URL`, History, Workers, Observers, `rAF` |
| 16 | [ES6+ & Modern JavaScript](./16-modern-javascript/README.md) | ES2015–ES2025+ features, `toSorted`, `with`, `Object.groupBy`, `Promise.withResolvers`, top-level `await` |
| 17 | [JavaScript Modules](./17-modules/README.md) | CommonJS vs ES Modules, named/default/barrel exports, live bindings, dynamic `import()`, circular deps |
| 18 | [Error Handling & Debugging](./18-error-handling/README.md) | Error hierarchy, custom errors, `{ cause }`, `try/catch/finally`, `console` tools, DevTools, defensive coding |

### Part IV: Engineering Depth, Backend & Testing
| Module | Topic | Focus |
| :--- | :--- | :--- |
| 19 | [Regular Expressions](./19-regular-expressions/README.md) | Flags, classes, quantifiers, greedy vs lazy, named groups, lookaround, `matchAll`, validation |
| 20 | [Collections and Iteration](./20-collections-and-iterators/README.md) | `Map`, `Set` ops, `WeakMap`, `WeakSet`, `Symbol.iterator`, custom iterables, generators (`yield`/`yield*`) |
| 21 | [Functional Programming](./21-functional-programming/README.md) | Purity, immutability, referential transparency, `pipe`/`compose`, currying, partial application, `reduce` |
| 22 | [Node.js Fundamentals](./22-nodejs/README.md) | V8 + `libuv`, non-blocking I/O, `process`, `fs`, `path`, `os`, `EventEmitter`, `Buffer`, Streams, `http`, npm |
| 23 | [Networking and APIs](./23-networking-and-apis/README.md) | HTTP methods/status codes, REST CRUD with `fetch`, headers/bodies, Bearer auth, retries & pagination |
| 24 | [Advanced JavaScript](./24-advanced-javascript/README.md) | `call`/`apply`/`bind`, polyfills, deep clone, race conditions, Design Patterns, SOLID, XSS/CSRF/Prototype Pollution |
| 25 | [Testing and Code Quality](./25-testing-and-code-quality/README.md) | Unit/integration tests, TDD, `node:test`, Jest/Vitest concepts, mocking/spying, ESLint, Prettier, Clean Code |

### Part V: Projects, Practice & Career Prep
- **26 Practical Projects:** [`26-projects/README.md`](./26-projects/README.md) (16 progressive projects + bonus DOM mini-exercises)
- **Tiered Practice Problems:**
  - [`practice/beginner/problems.md`](./practice/beginner/problems.md) | [`solutions.js`](./practice/beginner/solutions.js)
  - [`practice/intermediate/problems.md`](./practice/intermediate/problems.md) | [`solutions.js`](./practice/intermediate/solutions.js)
  - [`practice/advanced/problems.md`](./practice/advanced/problems.md) | [`solutions.js`](./practice/advanced/solutions.js)
- **Curriculum Audit:** [`JAVASCRIPT_CURRICULUM_AUDIT.md`](./JAVASCRIPT_CURRICULUM_AUDIT.md)
- **Learning Roadmap & Checklist:** [`LEARNING_ROADMAP.md`](./LEARNING_ROADMAP.md)
- **Interview Preparation Guide:** [`INTERVIEW_PREPARATION.md`](./INTERVIEW_PREPARATION.md)
