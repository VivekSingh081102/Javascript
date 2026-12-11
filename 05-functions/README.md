# Module 5: Functions

> **Who this is for:** Learners starting from scratch. Functions are the heart of JavaScript—understanding how declarations, arrow functions, callbacks, recursion, and closures work internally unlocks 80% of intermediate and advanced JS.

## Table of Contents
1. [What Is a Function & Why Does It Exist?](#1-what-is-a-function--why-does-it-exist)
2. [Function Declarations vs Expressions vs Named Expressions vs Arrow Functions](#2-four-ways-to-write-functions)
3. [Parameters, Arguments, Default & Rest Parameters](#3-parameters-arguments-default--rest-parameters)
4. [Return Statements & Function Hoisting Internals](#4-return-statements--function-hoisting-internals)
5. [First-Class, Higher-Order & Callback Functions (+ Callback Hell)](#5-first-class-higher-order--callbacks)
6. [Pure vs Impure Functions](#6-pure-vs-impure-functions)
7. [Immediately Invoked Function Expressions (IIFE)](#7-iife)
8. [Recursive Functions & The Call Stack](#8-recursive-functions--the-call-stack)
9. [Scope, Lexical Scope & Closures (Deep Internal Walkthrough)](#9-scope-lexical-scope--closures)
10. [Common Mistakes & Real-World Use Cases](#10-common-mistakes--real-world-use-cases)
11. [Interview Questions](#11-interview-questions)
12. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is a Function & Why Does It Exist?

### Plain-English Mental Model
A function is a reusable recipe with **inputs (parameters)** and an **output (return value)**. Instead of copying the same 10 lines of discount calculation across 5 pages, you write `calculateDiscount(price, pct)` once and call it anywhere.

**How JS treats functions internally:** In JavaScript, a function is actually a special **callable object** (`typeof fn === "function"`). It can have properties, be stored inside a variable or array, be passed as an argument, and be returned from another function.

---

## 2. Four Ways to Write Functions

1. **Function Declaration:**
   ```javascript
   function add(a, b) {
     return a + b;
   }
   ```
   - Hoisted completely (callable before its line in code). Has its own dynamic `this` and `arguments`.
2. **Anonymous Function Expression:**
   ```javascript
   const add = function (a, b) {
     return a + b;
   };
   ```
   - Not hoisted for execution before assignment (if `const`/`let`, sits in TDZ).
3. **Named Function Expression:**
   ```javascript
   const fact = function factorial(n) {
     return n <= 1 ? 1 : n * factorial(n - 1);
   };
   ```
   - `factorial` is visible *only inside itself* (safe self-recursion even if `fact` is later reassigned) and appears cleanly in stack traces instead of `(anonymous)`.
4. **Arrow Function (ES6):**
   ```javascript
   const add = (a, b) => a + b;
   const makeUser = (name) => ({ name }); // Parentheses required around object literal!
   ```
   - **Critical Internal Differences:** Arrow functions do **NOT** create their own `this`, `arguments`, or `prototype`. They inherit `this` lexically from the outer surrounding function/scope, and cannot be called with `new`.

See [`examples/01-functions-and-arrows.js`](./examples/01-functions-and-arrows.js).

---

## 3. Parameters, Arguments, Default & Rest Parameters

- **Parameters** = placeholders in the definition `(a, b)`. **Arguments** = actual values passed `add(3, 4)`.
- **Omitted arguments** automatically become `undefined` (extra arguments are ignored unless captured).
- **Default Parameters (`name = "Guest"`):** Trigger **only when the argument is `undefined`** (explicit `null`, `0`, `""`, or `false` will NOT trigger the default!). Default expressions are evaluated freshly on *each* call (`function add(item, list = [])` creates a brand-new array per call!).
- **Rest Parameters (`...prices`):** Collects all remaining arguments into a **real Array** (`prices.reduce(...)`). Must always be the last parameter.

---

## 4. Return Statements & Function Hoisting Internals

- Every function returns something. If no `return` runs (or bare `return;`), JS returns `undefined`.
- `return` immediately exits the function—any code after `return` inside the same block never runs.
- **Why declarations hoist while expressions don't:** During the Execution Context *Creation Phase*, `function addOne()` stores its complete function object immediately in memory; `const addTwo = ...` only reserves the uninitialized `addTwo` name in the TDZ until execution reaches that line.

---

## 5. First-Class, Higher-Order & Callbacks

- **First-Class Citizens:** Functions are values just like numbers or strings (`const ops = [add, subtract];`).
- **Higher-Order Function (HOF):** Either takes a function as an input (`arr.map(fn)`, `setTimeout(fn, 1000)`) OR returns a new function (`withLogging(fn)`).
- **Callback Function:** The function you hand to an HOF so it can "call you back" later.
- **Callback Hell:** Nesting 4–5 async callbacks inside each other (`login(u, () => getProfile(() => getOrders(() => ...)))`) creates deep rightward indentation and duplicated error checks—modern JS replaces this with `Promise` chains and `async`/`await` (Module 12).

---

## 6. Pure vs Impure Functions

| Property | Pure Function | Impure Function |
| :--- | :--- | :--- |
| Same input → same output? | **Always** | Not guaranteed (may depend on `let rate`, `Date.now()`, `Math.random()`) |
| Mutates external state or args? | **Never** | Mutates globals, input arrays/objects, DOM, console, or files |
| Testability & Caching | Trivial to unit test & memoize | Requires mocks or setup/teardown |

---

## 7. IIFE (Immediately Invoked Function Expression)

```javascript
(function initApp() {
  const secretToken = "local-only";
  console.log("Initialized once without leaking globals");
})();
```
**Why it existed:** Before ES6 blocks (`let`/`const`) and ES Modules (`import`/`export`), JS only had function scope. Wrapping initialization code in `(function() { ... })()` ran it once while keeping helper variables private. Remember to ensure the previous line ends with `;` so ASI doesn't merge it!

---

## 8. Recursive Functions & The Call Stack

Every recursive call pushes a **new Execution Context frame** onto the Call Stack with its own parameters and local variables:
```text
factorial(3) waits for 3 * factorial(2)
  └─ factorial(2) waits for 2 * factorial(1)
       └─ factorial(1) hits base case -> returns 1
  └─ resumes: 2 * 1 = 2 -> returns 2
└─ resumes: 3 * 2 = 6 -> returns 6
```
**Edge case:** Forgetting a base case (or calling with negative numbers when base case checks `n === 0`) overflows the Call Stack (`RangeError: Maximum call stack size exceeded`, ~10,000 frames in V8).

See [`examples/02-hof-callbacks-pure-recursion.js`](./examples/02-hof-callbacks-pure-recursion.js).

---

## 9. Scope, Lexical Scope & Closures (Deep Internal Walkthrough)

### What Happens Internally When a Closure Is Created
Consider:
```javascript
function makeCounter() {
  let count = 0;
  return function increment() {
    count += 1;
    return count;
  };
}
const inc = makeCounter();
```
1. `makeCounter()` runs and creates a Lexical Environment containing `{ count: 0 }`.
2. Inside it, `increment` is created. Every JS function stores a hidden internal property **`[[Environment]]`** pointing to the Lexical Environment where it was *written* (lexical scope).
3. `makeCounter()` returns `increment` and pops off the Call Stack.
4. Normally `count` would be garbage-collected—**but** `inc.[[Environment]]` still points to `{ count: 0 }`! So the engine keeps `{ count: 0 }` alive on the heap.
5. Each call `inc()` reads and mutates that exact private `count` variable! Calling `makeCounter()` a second time creates a *brand-new* independent `{ count: 0 }` closure.

### Classic `var` vs `let` Loop Closure Trap Explained
- `for (var i = 1; i <= 3; i++)` creates **one** `i` shared across the whole function; all 3 callbacks point to that single `i`, which is `4` when the loop ends.
- `for (let i = 1; i <= 3; i++)` creates a **new Lexical Environment per iteration**, so each closure captures its own `1`, `2`, `3`.

See [`examples/03-iife-scope-and-closures.js`](./examples/03-iife-scope-and-closures.js) and [`examples/04-closure-and-recursion-edge-cases.js`](./examples/04-closure-and-recursion-edge-cases.js).

---

## 10. Common Mistakes & Real-World Use Cases

1. **Arrow function returning object without `()`:** `x => { val: x }` returns `undefined`! Must be `x => ({ val: x })`.
2. **Assuming default parameter handles `null`:** `fn(null)` passes `null`, NOT the default! Use `??` inside the function if `null` should also fall back.
3. **Using arrow functions for object/class prototype methods that need dynamic `this`.**
4. **Mutating input arrays/objects inside helper functions**, causing invisible bugs elsewhere in the app.

**When developers use closures & HOFs in real apps:** Debouncing search bars, rate-limiting API calls, React hooks/custom hooks, Express middleware factories, private state in modules, and memoizing expensive calculations.

---

## 11. Interview Questions

1. **What is the difference between Lexical Scope and Dynamic Scope? Which does JS use?**  
   Lexical scope resolves variables based on where functions are *written* in source code; dynamic scope resolves based on where functions are *called*. JavaScript uses **lexical scope** (except `this`, which is dynamically bound for regular functions!).
2. **Can two closures created from the same factory share state, or are they independent?**  
   Each invocation of the outer factory creates a separate Lexical Environment, so each returned closure has independent private state.
3. **Why can't arrow functions be used as constructors with `new`?**  
   Arrow functions have no `[[Construct]]` internal method, no `.prototype`, and no own `this` binding.
