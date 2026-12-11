# Module 20: JavaScript Collections and Iteration

## Table of Contents
1. [`Map` vs Plain Objects](#1-map-vs-plain-objects)
2. [`Set` & Set Operations](#2-set--set-operations)
3. [`WeakMap` & `WeakSet` (Garbage-Collection Safe)](#3-weakmap--weakset)
4. [Iteration Protocols: Iterable & Iterator (`Symbol.iterator`)](#4-iteration-protocols)
5. [How `for...of` Works Internally](#5-how-forof-works-internally)
6. [Generators (`function*`, `yield`, `yield*`)](#6-generators)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `Map` vs Plain Objects

| Feature | `Map` | Plain Object `{}` |
| :--- | :--- | :--- |
| Key types | **Any value** (objects, functions, primitives) | Strings and Symbols only |
| Key order | Guaranteed insertion order | Special integer-index ordering first |
| Size lookup | `map.size` ($O(1)$) | `Object.keys(obj).length` ($O(n)$) |
| Prototype collisions | None | Inherits `toString`, `constructor`, etc. |
| Direct iteration | `for (const [k, v] of map)` | Not directly iterable (`Object.entries`) |

---

## 2. `Set` & Set Operations

`Set` stores **unique** values (checked via SameValueZero: `NaN` equals `NaN`, `+0` equals `-0`).
Modern Node 22+ / ES2025 also adds native Set methods: `setA.union(setB)`, `intersection()`, `difference()`, `symmetricDifference()`, `isSubsetOf()`.

---

## 3. `WeakMap` & `WeakSet`

- Keys in `WeakMap` (and values in `WeakSet`) **must be objects** (or non-registered Symbols).
- They hold **weak references**: if no other reference to the key object exists, the Garbage Collector frees it automatically!
- Not iterable (`size`, `keys()`, `clear()` do not exist) because GC timing is non-deterministic.
- **Use cases:** Private instance metadata, DOM element metadata without leaks, tracking visited objects in graph/cycle detection.

---

## 4. Iteration Protocols & `for...of` Internals

- **Iterable Protocol:** An object implementing `[Symbol.iterator]()` returning an **Iterator**.
- **Iterator Protocol:** An object with a `.next()` method returning `{ value, done }`.
- **`for (const x of iterable)`** internally calls `const it = iterable[Symbol.iterator]()`, loops calling `it.next()`, yields `step.value` until `step.done === true` (and automatically calls `it.return?.()` if broken out early!).

---

## 5. Generators (`function*`, `yield`, `yield*`)

A **Generator function** (`function*`) returns a Generator object (which is **both** an Iterable and an Iterator) that can **pause** at `yield` and **resume** later preserving local state!
- `yield value` pauses and emits `value`.
- `yield* otherIterable` delegates iteration to another generator/iterable.
- Ideal for **lazy evaluation** and infinite sequences (Fibonacci, pagination cursors, ID generators) without allocating huge arrays in memory.

See [`examples/01-collections-map-set-weak.js`](./examples/01-collections-map-set-weak.js) and [`examples/02-iterators-and-generators.js`](./examples/02-iterators-and-generators.js).

---

## 6. Interview Questions

1. **When should you use `Map` instead of `{}`?**  
   When keys are non-strings (objects/numbers), keys come from untrusted user input (avoiding `__proto__` collisions), frequent additions/deletions occur, or `O(1)` `.size` is needed.
2. **Why can't you iterate over a `WeakMap`?**  
   Because entries can be garbage-collected at any unpredictable moment; exposing iteration would make runtime behavior non-deterministic.
3. **What does `yield*` do inside a generator?**  
   Delegates control to another iterable/generator, yielding all of its values one by one.
