# Module 5: Functions

## Table of Contents
1. [Declarations, Expressions, Named vs Anonymous & Arrow Functions](#1-declarations-expressions-and-arrow-functions)
2. [Parameters, Arguments, Default & Rest Parameters](#2-parameters-arguments-default--rest-parameters)
3. [Return Statements & Function Hoisting](#3-return-statements--function-hoisting)
4. [First-Class, Higher-Order & Callback Functions (and Callback Hell)](#4-first-class-higher-order--callback-functions)
5. [Pure vs Impure Functions](#5-pure-vs-impure-functions)
6. [Immediately Invoked Function Expressions (IIFE)](#6-immediately-invoked-function-expressions-iife)
7. [Recursive Functions](#7-recursive-functions)
8. [Function Scope, Lexical Scope & Closures](#8-function-scope-lexical-scope--closures)
9. [Common Mistakes & Real-World Applications](#9-common-mistakes--real-world-applications)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Declarations, Expressions, and Arrow Functions

### Definition & Why It Exists
Functions are reusable, callable blocks of code (in JS, functions are **first-class callable objects**). They allow abstraction, decomposition, and code reuse.

### Syntax & Important Differences
| Form | Syntax | Hoisted? | Own `this`? | Own `arguments`? | Constructible (`new`)? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Declaration** | `function add(a, b) { return a + b; }` | **Yes** (body hoisted) | Yes (call-site) | Yes | Yes |
| **Expression (anonymous / named)** | `const add = function sum(a, b) { ... };` | Binding only (`TDZ` if `const`) | Yes (call-site) | Yes | Yes |
| **Arrow Function (ES6)** | `const add = (a, b) => a + b;` | Binding only | **No** (lexical `this`) | **No** (use `...args`) | **No** (`TypeError`) |

- **Named function expressions** (`const f = function factorial(n) { ... }`) keep stack traces readable and let the function reference itself safely even if the outer variable is reassigned.
- **Returning object literal implicitly from arrow function:** wrap in parentheses `() => ({ username: "Vivek" })` so `{}` isn't parsed as a function block!

See [`examples/01-functions-and-arrows.js`](./examples/01-functions-and-arrows.js).

---

## 2. Parameters, Arguments, Default & Rest Parameters

- **Parameters** are variables listed in the function definition; **Arguments** are values passed when calling it.
- **Default Parameters (ES6):** `function greet(name = "Guest") { ... }` — triggers **only** when the argument is `undefined` (not `null` or `0`).
- **Rest Parameters (`...nums`):** Collects all remaining arguments into a **real `Array`** (`function sum(...nums)`). Must be the **last** parameter. Preferred over the legacy array-like `arguments` object.

---

## 3. Return Statements & Function Hoisting

- A function without a `return` statement (or with bare `return;`) implicitly returns `undefined`.
- **Hoisting:** Function declarations are hoisted completely before execution (so you can call `addOne(5)` before its declaration). Function expressions assigned to `const`/`let` sit in the Temporal Dead Zone until the assignment line runs.

---

## 4. First-Class, Higher-Order & Callback Functions

- **First-Class Functions:** Functions can be stored in variables, passed as arguments, and returned from other functions.
- **Higher-Order Function (HOF):** A function that accepts a function as an argument and/or returns a function (e.g., `Array.prototype.map`, `setTimeout`, middleware factories).
- **Callback Function:** A function passed to another function to be invoked later.
- **Callback Hell:** Deeply nested callbacks (`step1(() => step2(() => step3(...)))`) that make error handling and control flow hard to read—solved in modern JS by Promises and `async`/`await` (Module 12).

See [`examples/02-hof-callbacks-pure-recursion.js`](./examples/02-hof-callbacks-pure-recursion.js).

---

## 5. Pure vs Impure Functions

- **Pure Function:**
  1. Given identical inputs, always returns identical output (deterministic).
  2. Causes **no observable side effects** (doesn't mutate external variables, input objects/arrays, DOM, console, or network).
- **Impure Function:** Relies on or mutates external state, `Date.now()`, `Math.random()`, I/O, etc.
- **Why Pure Functions Matter:** Easy unit testing, safe caching/memoization, predictable React state updates.

---

## 6. Immediately Invoked Function Expressions (IIFE)

### Syntax & Why It Exists
`(function init() { /* private scope */ })();`
Executed immediately upon definition to create an isolated scope and avoid polluting the global namespace (crucial before ES Modules existed). Remember to place a semicolon `;` before an IIFE if the previous statement might lack one!

See [`examples/03-iife-scope-and-closures.js`](./examples/03-iife-scope-and-closures.js).

---

## 7. Recursive Functions

A function that calls itself to solve smaller subproblems. Every recursive function **must** have:
1. **Base case:** condition that stops recursion.
2. **Recursive step:** moves closer to the base case.
Without a base case, the Call Stack overflows (`RangeError: Maximum call stack size exceeded`).

---

## 8. Function Scope, Lexical Scope & Closures

### Definitions & How They Work
- **Lexical Scope:** Variable visibility is determined by where functions are **written in source code**, not where they are called. Inner functions can read variables from outer functions; outer functions cannot read inner variables.
- **Closure:** A function bundled together with references to its surrounding lexical environment. Even after the outer function finishes and pops off the Call Stack, its retained variables remain alive in heap memory as long as the inner function is reachable.

### Classic Loop Closure Example (`var` vs `let`)
- `for (var i = 1; i <= 3; i++) setTimeout(() => console.log(i), 0);` prints `4, 4, 4` because all three closures capture the **single** function-scoped `i`.
- Using `let i` creates a **fresh block binding per iteration**, printing `1, 2, 3`.

See [`examples/03-iife-scope-and-closures.js`](./examples/03-iife-scope-and-closures.js).

---

## 9. Common Mistakes & Real-World Applications

### Common Mistakes
1. Writing `const fn = (a) => { a * 2 }` — `{}` is a block without `return`, so it returns `undefined`.
2. Writing `const fn = () => { name: "Vivek" }` — returns `undefined` (parsed as labeled statement); must be `() => ({ name: "Vivek" })`.
3. Using arrow functions as object methods that rely on dynamic `this` (`user.greet()`).
4. Missing base case in recursion -> stack overflow.
5. Retaining huge unused objects inside long-lived closures -> memory leaks.

### Real-World Applications
- Closures for private state (`buildCounter`), debounce/throttle wrappers, memoization, and React hooks.
- Higher-order functions for middleware pipelines, event handlers, and array transformations.

---

## 10. Interview Questions

1. **What is the difference between `function foo() {}` and `const foo = function() {}`?**  
   Hoisting: declarations are hoisted with their body; `const` expressions stay in the TDZ until executed.
2. **Why don't arrow functions have their own `this`?**  
   Arrow functions lexically inherit `this` from their enclosing scope, making them ideal for callbacks inside methods/classes, but unsuitable as dynamic methods or constructors.
3. **What is a closure? Give a practical use case.**  
   A function retaining access to its lexical outer scope after the outer function returns. Used for data encapsulation (private counters/caches), currying, and event callbacks.
4. **Why does `for (var i = 0; i < 3; i++)` inside `setTimeout` log `3, 3, 3`?**  
   `var` creates one shared variable across all iterations; by the time callbacks run, the loop has finished and `i` is `3`. Fix with `let` or an IIFE.
