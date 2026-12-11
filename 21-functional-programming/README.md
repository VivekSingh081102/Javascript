# Module 21: Functional Programming

> **Who this is for:** Learners starting Functional Programming (FP) without any math/category-theory background—explaining how pure functions, immutability, composition (`pipe`/`compose`), currying, partial application, and `reduce` make real JavaScript codebases dramatically easier to test and debug.

## Table of Contents
1. [What Is Functional Programming & Why Do Developers Use It?](#1-what-is-functional-programming)
2. [Imperative vs Declarative Programming](#2-imperative-vs-declarative-programming)
3. [Pure Functions, Side Effects & Referential Transparency](#3-pure-functions-side-effects--referential-transparency)
4. [Immutability in JavaScript (Why Mutations Cause Bugs)](#4-immutability-in-javascript)
5. [First-Class & Higher-Order Functions + Closures in FP](#5-first-class-hofs--closures-in-fp)
6. [Function Composition (`pipe` vs `compose`) — Step-by-Step Trace](#6-function-composition-pipe-vs-compose)
7. [Currying vs Partial Application (Internal Mechanics)](#7-currying-vs-partial-application)
8. [`map`, `filter`, `reduce` in Depth](#8-map-filter-reduce-in-depth)
9. [Common Mistakes & Real-World Use Cases](#9-common-mistakes--real-world-use-cases)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is Functional Programming?

### Plain-English Mental Model
Think of an assembly line in a factory: raw material enters Station 1 (`trim`), moves to Station 2 (`toLower`), moves to Station 3 (`replaceSpaces`), and comes out finished—**without** any station secretly reaching across the factory to modify someone else's machine!

Functional Programming structures software as **small, pure data-transformation functions** composed into pipelines rather than mutating shared variables step-by-step.

---

## 2. Imperative vs Declarative Programming

- **Imperative ("HOW step-by-step"):** You manage loop counters, temporary empty arrays, and `.push()` mutations manually:
  ```javascript
  const activeEmails = [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].active) activeEmails.push(users[i].email.toLowerCase());
  }
  ```
- **Declarative ("WHAT result you want"):**
  ```javascript
  const activeEmails = users
    .filter((u) => u.active)
    .map((u) => u.email.toLowerCase());
  ```
  Less boilerplate, zero index off-by-one bugs, and reads like English.

---

## 3. Pure Functions, Side Effects & Referential Transparency

A function is **pure** if and only if:
1. Same inputs **always** produce the exact same output (no hidden reliance on `let taxRate`, `Date.now()`, `Math.random()`, or global state).
2. Zero **side effects** (doesn't mutate input objects/arrays, write files, update DOM, or make network calls).

**Referential Transparency:** Because a pure call like `add(2, 3)` has no side effects and always yields `5`, you (or a compiler/cache) can replace `add(2, 3)` directly with `5` anywhere without changing program behavior! This is why React `useMemo`, Redux reducers, and memoization rely on pure functions.

*(Important perspective: Real apps MUST perform side effects—reading DBs, rendering DOM, logging—so good FP architecture keeps pure business logic in the center and pushes I/O side effects to the thin outer edges!)*

---

## 4. Immutability in JavaScript

Mutating an object passed into a helper (`user.role = "admin"; return user;`) creates **spooky action at a distance**: callers still holding references to `user` suddenly see unexpected changes, and React/Redux shallow reference checks (`prevState === nextState`) fail to detect updates!
Instead, return a new copy using spread (`{ ...user, role: "admin" }`), `map`, `filter`, or ES2023 `toSorted`/`toReversed`/`with`.

---

## 5. First-Class, Higher-Order Functions & Closures in FP

Closures let an outer factory configure behavior and return a specialized inner function:
`const hasMinLength = (min) => (str) => str.length >= min;`
Here `min` is remembered via closure, allowing `hasMinLength(8)` to plug straight into `passwords.every(hasMinLength(8))` or form validation schemas (`Project 05`)!

---

## 6. Function Composition (`pipe` vs `compose`)

Suppose you have three tiny unary functions: `trim`, `toLower`, `replaceSpaces`.
- **Nested calls (hard to read inside-out):** `replaceSpaces(toLower(trim(str)))`
- **`compose(replaceSpaces, toLower, trim)(str)`:** Uses `reduceRight`, executing right-to-left like $f(g(h(x)))$.
- **`pipe(trim, toLower, replaceSpaces)(str)`:** Uses `reduce`, executing left-to-right in natural reading order:
  1. Start `acc = "  Hello Functional JS  "`
  2. `acc = trim(acc)` → `"Hello Functional JS"`
  3. `acc = toLower(acc)` → `"hello functional js"`
  4. `acc = replaceSpaces(acc)` → `"hello-functional-js"`

---

## 7. Currying vs Partial Application

| Concept | Definition | Example |
| :--- | :--- | :--- |
| **Currying** | Converts an $n$-arg function `f(a, b, c)` into chained **1-arg** functions `f(a)(b)(c)` | `formatPrice("₹")(2)(1499.5)` |
| **Partial Application** | Pre-fills *some* arguments now and returns a function accepting the remaining arguments | `const add10 = partial(add, 10); add10(5, 3)` |

**How generic `curry(fn)` works internally:** It checks `args.length >= fn.length` (the declared arity of `fn`). If enough arguments have arrived, it executes `fn(...args)`; otherwise it returns a closure collecting `(...nextArgs)` and recurses! *(Caveat: `fn.length` ignores rest parameters `...args` and parameters with defaults.)*

---

## 8. `map`, `filter`, `reduce` in Depth

`reduce` is the universal list-folding primitive—you can build `map`, `filter`, `groupBy`, and `pipe` itself out of `reduce`!
- **Performance tip:** Chaining `.filter(...).map(...).filter(...)` on a 1,000,000-item array allocates multiple intermediate arrays. A single `reduce` (or a generator pipeline / transducer) processes all steps in **one pass**!

See [`examples/01-fp-compose-curry-reduce.js`](./examples/01-fp-compose-curry-reduce.js).

---

## 9. Common Mistakes & Real-World Use Cases

1. Deep-cloning massive objects on every tiny update instead of **structural sharing** (`{ ...state, user: { ...state.user, name: "V" } }` reuses untouched branches!).
2. Confusing `curry(fn)` with `fn` that uses default parameters (`((a, b = 1) => ...).length === 1`!).
3. Over-engineering tiny 2-line operations into unreadable 6-layer curried chains.

---

## 10. Interview Questions

1. **Difference between Currying and Partial Application?**  
   Currying transforms a function of arity $N$ into $N$ nested unary functions; partial application binds $K < N$ arguments upfront and returns a function of arity $N - K$.
2. **How do you implement `pipe(...fns)` from scratch?**  
   `const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);`
3. **Why does Redux/React require pure reducers and immutable updates?**  
   Predictable state transitions, cheap $O(1)$ reference equality checks (`prev !== next`) to trigger re-renders, and time-travel debugging.
