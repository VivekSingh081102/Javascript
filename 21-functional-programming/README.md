# Module 21: Functional Programming

## Table of Contents
1. [Declarative vs Imperative Programming](#1-declarative-vs-imperative-programming)
2. [Pure Functions, Immutability & Referential Transparency](#2-pure-functions-immutability--referential-transparency)
3. [First-Class & Higher-Order Functions](#3-first-class--higher-order-functions)
4. [Function Composition (`compose` & `pipe`)](#4-function-composition-compose--pipe)
5. [Currying & Partial Application](#5-currying--partial-application)
6. [`map`, `filter`, `reduce` in Depth](#6-map-filter-reduce-in-depth)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Declarative vs Imperative Programming

- **Imperative:** Describes **how** step-by-step (`for` loops, manual index mutation, temporary accumulators).
- **Declarative:** Describes **what** transformation you want (`users.filter(isActive).map(getName)`). Easier to read, compose, and reason about.

---

## 2. Pure Functions, Immutability & Referential Transparency

- **Referential Transparency:** An expression/function call can be replaced directly with its return value without changing program behavior (only possible for pure functions!). Enables safe memoization and parallel reasoning.
- **Immutability:** Never mutate inputs; produce new objects/arrays (`{ ...user, active: true }`, `arr.toSorted(...)`).

---

## 3. Function Composition (`compose` & `pipe`)

Combine small single-purpose functions into a pipeline:
- **`compose(f, g, h)(x)`:** Right-to-left (`f(g(h(x)))`), matching math notation.
- **`pipe(f, g, h)(x)`:** Left-to-right (`h(g(f(x)))`), matching natural top-to-bottom reading order.

---

## 4. Currying & Partial Application

- **Currying:** Transforms a multi-argument function `f(a, b, c)` into a chain of **unary** functions `f(a)(b)(c)`.
- **Partial Application:** Pre-fills **some** arguments of a function, returning a new function expecting the remaining arguments (`multiplyBy(10, ...)`).

See [`examples/01-fp-compose-curry-reduce.js`](./examples/01-fp-compose-curry-reduce.js).

---

## 5. `map`, `filter`, `reduce` in Depth

`reduce` is the foundational universal fold: both `map` and `filter` can be expressed using `reduce`! Using `reduce` to build lookup maps, pipelines, and aggregations eliminates intermediate array allocations when processing large lists.

---

## 6. Interview Questions

1. **Difference between Currying and Partial Application?**  
   Currying converts an $n$-arity function into $n$ nested single-argument functions (`f(a)(b)(c)`). Partial application fixes a subset of arguments now and returns a function taking the rest (`partial(f, a)(b, c)`).
2. **What is Referential Transparency?**  
   A function call is referentially transparent if replacing it with its return value has zero effect on program state—requiring purity and immutability.
3. **Why is `pipe` often preferred over `compose` in JS?**  
   `pipe` reads left-to-right in the exact order transformations execute, matching `arr.filter(...).map(...)` chaining.
