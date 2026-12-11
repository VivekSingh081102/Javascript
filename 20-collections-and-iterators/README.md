# Module 20: JavaScript Collections and Iteration

> **Who this is for:** Learners ready to go beyond plain `{}` objects and `[]` arrays—understanding hash-based `Map` & `Set`, memory-safe `WeakMap` & `WeakSet`, how `for...of` works internally via `Symbol.iterator`, and how Generators pause and resume execution lazily.

## Table of Contents
1. [`Map` vs Plain Objects (`{}`) — Internals & When to Use Each](#1-map-vs-plain-objects)
2. [`Set` vs Arrays (`[]`) & ES2025 Set Algebra Methods](#2-set-vs-arrays--set-algebra)
3. [`WeakMap` & `WeakSet` (How Garbage Collection Interacts with Them)](#3-weakmap--weakset)
4. [Iteration Protocols: Iterable vs Iterator (`Symbol.iterator`)](#4-iteration-protocols)
5. [How `for...of`, Spread (`...`), and Destructuring Work Internally](#5-how-forof-works-internally)
6. [Generators (`function*`, `yield`, `yield*`) & Lazy Evaluation](#6-generators--lazy-evaluation)
7. [Common Mistakes & Real-World Use Cases](#7-common-mistakes--real-world-use-cases)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `Map` vs Plain Objects (`{}`)

### Why `Map` Exists
Plain `{}` objects were designed as records for entities (`{ name: "Vivek" }`), NOT arbitrary lookup tables (hash maps):
- Plain `{}` forces all keys to strings/Symbols (`obj[{ id: 1 }]` turns the key into `"[object Object]"`!).
- Plain `{}` inherits prototype keys like `"toString"` or `"constructor"`—user input `"__proto__"` can even cause security bugs!
- Counting keys requires `Object.keys(obj).length` ($O(n)$).

### `Map` Fixes Every One of Those
| Feature | `Map` | Plain Object `{}` |
| :--- | :--- | :--- |
| Key types allowed | **Any value** (objects, functions, `NaN`, primitives) | Strings & Symbols only |
| Key equality | SameValueZero (`NaN` matches `NaN`!) | String coercion |
| Iteration order | Guaranteed insertion order | Integer-like keys sorted first, then insertion order |
| Size check | `map.size` ($O(1)$) | `Object.keys(obj).length` ($O(n)$) |
| Prototype keys | **None** (100% safe for arbitrary keys) | Inherits `Object.prototype` |
| JSON support | Needs conversion (`Object.fromEntries(map)` or `[...map]`) | Native `JSON.stringify(obj)` |

**When developers use `Map`:** Frequency counters, LRU caches, associating metadata with object instances, and dynamic dictionaries with arbitrary/untrusted keys.

---

## 2. `Set` vs Arrays & Set Algebra

- A `Set` stores **unique** values with $O(1)$ average `.has(val)`, `.add(val)`, and `.delete(val)` lookup (vs $O(n)$ for `Array.includes()`!).
- **Order preserved:** Iterating a `Set` yields elements in insertion order.
- **ES2025 Native Set Methods (Node 22+ & modern browsers):**
  - `a.union(b)` ($A \cup B$)
  - `a.intersection(b)` ($A \cap B$)
  - `a.difference(b)` ($A \setminus B$)
  - `a.symmetricDifference(b)`, `a.isSubsetOf(b)`, `a.isSupersetOf(b)`

---

## 3. `WeakMap` & `WeakSet`

### Why They Exist (Preventing Memory Leaks)
Suppose you store private cache data per DOM element or per `User` object inside a regular `Map`:
```javascript
const cache = new Map();
cache.set(domElement, { clicks: 5 });
domElement.remove();
domElement = null; // STILL IN RAM! `cache` holds a strong reference to domElement forever!
```
In a **`WeakMap`** (or **`WeakSet`**):
- Keys **must be objects** (or unregistered Symbols).
- References are **weak**: if `domElement` has no other references left in the program, the Garbage Collector automatically frees `domElement` **AND** removes its `WeakMap` entry!
- **Why `.size`, `.keys()`, and `for...of` don't exist on `WeakMap`:** GC runs unpredictably in the background; exposing size/iteration would leak non-deterministic GC state!

See [`examples/01-collections-map-set-weak.js`](./examples/01-collections-map-set-weak.js).

---

## 4. Iteration Protocols (`Symbol.iterator`)

JavaScript separates **Iterable** (can be looped over) from **Iterator** (tracks current position):
1. **Iterable:** Any object with a `[Symbol.iterator]()` method that returns an Iterator (`Array`, `String`, `Map`, `Set`, `NodeList`).
2. **Iterator:** Any object with a `.next()` method returning `{ value: ..., done: boolean }`.

---

## 5. How `for...of` Works Internally

When you write `for (const x of range)`:
1. JS calls `const it = range[Symbol.iterator]();`.
2. On each loop iteration, JS calls `const step = it.next();`.
3. If `step.done` is `true`, loop ends.
4. Otherwise `x = step.value`, runs loop body.
5. If you `break` or `throw` early inside `for...of`, JS automatically calls `it.return?.()` so iterators/generators can run `finally` cleanup!
*(Exact same protocol powers `[...iterable]` spread and `const [a, b] = iterable` destructuring!)*

---

## 6. Generators (`function*`, `yield`, `yield*`)

### Plain-English Mental Model & Execution Mechanics
A regular function runs from top to bottom and cannot pause mid-way. A **Generator (`function*`)** is a **pausable state machine**:
1. Calling `const gen = fibonacci();` does **NOT** execute the body yet—it returns a suspended Generator object (which is *both* an Iterable and an Iterator!).
2. Calling `gen.next()` runs until the first `yield value`, **freezes** all local variables and instruction pointer, and returns `{ value, done: false }`.
3. Calling `gen.next()` again resumes right after that `yield`!
4. `yield* otherIterable` delegates yielding to every item inside another generator or array (essential for recursive tree traversal!).

**Why Lazy Evaluation Matters:** Generating 1,000,000 Fibonacci numbers or reading 1,000 paginated API records with a generator uses **$O(1)$ memory** because values are computed **on demand** one at a time, and stops immediately if the caller `break`s after 7 items!

See [`examples/02-iterators-and-generators.js`](./examples/02-iterators-and-generators.js).

---

## 7. Common Mistakes & Real-World Use Cases

1. Trying to use `JSON.stringify(new Map(...))` or `JSON.stringify(new Set(...))` directly → outputs `"{}"`! Convert via `[...set]` or `Object.fromEntries(map)` first.
2. Putting duplicate objects `{ id: 1 }` and `{ id: 1 }` into a `Set` expecting deduplication — they are two distinct object references, so `Set` keeps **both**!
3. Exhausting a single-use Generator once and trying to loop over it a second time (second `for...of` produces nothing!).

---

## 8. Interview Questions

1. **Difference between `Map` and `WeakMap`?**  
   `Map` accepts any key type, holds strong references (preventing GC), and is iterable with `.size`. `WeakMap` only accepts object/non-registered-Symbol keys, holds weak references so unused keys are garbage-collected, and is not iterable.
2. **How can you make a plain object `{ from: 1, to: 5 }` work with `for...of` and `[...obj]`?**  
   Implement `[Symbol.iterator]()` returning an iterator with `.next() -> { value, done }` (or use a generator method `*[Symbol.iterator]() { ... }`).
3. **Why use Generators when arrays already exist?**  
   Generators evaluate lazily in $O(1)$ memory, represent infinite sequences safely, and compose cleanly with `yield*` for trees, streams, and paginated async data (`async function*`).
