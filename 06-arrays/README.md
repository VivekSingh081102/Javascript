# Module 6: Arrays

## Table of Contents
1. [Array Creation, Indexing, Length & Static Helpers](#1-array-creation-indexing-length--static-helpers)
2. [Mutating vs Non-Mutating Methods (`push/pop/shift/unshift`, `splice` vs `slice`)](#2-mutating-vs-non-mutating-methods)
3. [Searching Methods (`indexOf`, `lastIndexOf`, `includes`, `find*`)](#3-searching-methods)
4. [Higher-Order Array Methods (`map`, `filter`, `reduce`, `forEach`, `some`, `every`)](#4-higher-order-array-methods)
5. [Sorting, Reversing & Flattening (`sort`, `toSorted`, `reverse`, `flat`, `flatMap`)](#5-sorting-reversing--flattening)
6. [Destructuring, Spread & Rest Syntax](#6-destructuring-spread--rest-syntax)
7. [Multidimensional Arrays & Copying (Shallow vs Deep Copy)](#7-multidimensional-arrays--copying)
8. [Common Mistakes & Real-World Applications](#8-common-mistakes--real-world-applications)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Array Creation, Indexing, Length & Static Helpers

### Definition & Why It Exists
An `Array` in JavaScript is an ordered, dynamically resizable, zero-indexed list-like object capable of storing mixed data types.

### Creation & Static Methods
- **Literal (Preferred):** `const nums = [10, 20, 30];`
- **Avoid `new Array(5)` trap:** `new Array(5)` creates 5 **empty slots** (`[ <5 empty items> ]`), NOT `[5]`! Use `Array.of(5)` -> `[5]`.
- **`Array.isArray(val)`:** Reliable check for arrays (`typeof []` returns `"object"`).
- **`Array.from(iterableOrArrayLike, mapFn)`:** Converts strings, Sets, NodeLists, or `{ length: 5 }` into real arrays (`Array.from({ name: "Vivek" })` returns `[]` because plain objects have neither `Symbol.iterator` nor `.length`!).

---

## 2. Mutating vs Non-Mutating Methods

| Operation | Method | Mutates Original? | Return Value |
| :--- | :--- | :--- | :--- |
| Add/remove at end | `push(x)` / `pop()` | Yes | New length / removed item |
| Add/remove at start | `unshift(x)` / `shift()` | Yes (`O(n)` shift) | New length / removed item |
| Extract range | `slice(start, end)` | **No** | New array (`end` excluded) |
| Remove/replace/insert | `splice(start, deleteCount, ...items)` | **Yes** | Array of deleted items |
| Immutable splice (ES2023) | `toSpliced(start, deleteCount, ...items)` | **No** | New modified array |
| Combine / stringify | `concat(...)` / `join(sep)` | **No** | New array / string |

> **Important Correction:** `arr.splice(1, 3)` does **not** mean "index 1 through index 3"—the second argument is **`deleteCount`** (remove 3 elements starting at index 1). Also `shift()` takes **no arguments**.

See [`examples/01-arrays-basics-slice-splice.js`](./examples/01-arrays-basics-slice-splice.js).

---

## 3. Searching Methods

- **`includes(val)`:** Returns boolean; handles `NaN` correctly (`[NaN].includes(NaN) === true`).
- **`indexOf(val)` / `lastIndexOf(val)`:** Uses `===` (`-1` if not found; cannot find `NaN`).
- **`find(fn)` / `findIndex(fn)`:** Returns first matching element (`undefined` if none) or its index (`-1` if none).
- **`findLast(fn)` / `findLastIndex(fn)` (ES2023):** Scans from the end backward—great for finding the most recent log/event without reversing!

---

## 4. Higher-Order Array Methods

- **`forEach(fn)`:** Executes `fn(item, index, arr)` for side effects; **always returns `undefined`** (cannot break out early without throwing).
- **`map(fn)`:** Transforms every element 1-to-1 into a **new array of identical length** without mutating the original.
- **`filter(fn)`:** Returns a **new array** keeping elements where `fn` returns truthy.
- **`reduce(fn, initialValue)`:** Folds all elements into a single accumulated value (sum, frequency map, grouped object). Always pass an explicit `initialValue` to avoid crashes on empty arrays!
- **`some(fn)` / `every(fn)`:** Short-circuiting boolean checks (like logical OR / AND across an array).

See [`examples/02-arrays-search-and-hof.js`](./examples/02-arrays-search-and-hof.js).

---

## 5. Sorting, Reversing & Flattening

- **`sort()` Trap:** Without a comparator, `arr.sort()` converts elements to **strings** and sorts lexicographically (`[10, 2, 1].sort()` -> `[1, 10, 2]`) **AND mutates `arr` in place**!
  - Numeric ascending sort: `arr.sort((a, b) => a - b)`.
  - Immutable sort (ES2023): `arr.toSorted((a, b) => a - b)`.
- **`reverse()` vs `toReversed()`:** `reverse()` mutates in place; `toReversed()` (ES2023) returns a new reversed array.
- **`flat(depth)` & `flatMap(fn)`:** `flat(Infinity)` flattens arbitrarily nested arrays; `flatMap(fn)` maps then flattens 1 level (faster and cleaner than `.map().flat()`).

---

## 6. Destructuring, Spread & Rest Syntax

```javascript
const [first, second, ...others] = [10, 20, 30, 40];
const merged = [...arr1, ...arr2];
```
Skips work too: `const [, , third] = [1, 2, 3];`.

---

## 7. Multidimensional Arrays & Copying

- **Shallow Copy (`[...arr]`, `arr.slice()`, `Array.from(arr)`):** Copies only the top-level array; nested objects/arrays inside are still shared references!
- **Deep Copy (`structuredClone(arr)`):** Built-in standard deep copy for nested arrays, objects, Dates, Maps, Sets.

See [`examples/03-arrays-sort-flat-destructure-copy.js`](./examples/03-arrays-sort-flat-destructure-copy.js).

---

## 8. Common Mistakes & Real-World Applications

### Common Mistakes
1. Calling `[10, 2, 5].sort()` without `(a, b) => a - b`.
2. Forgetting that `sort()`, `reverse()`, and `splice()` mutate the original array (breaking React/Redux immutability).
3. Using `map()` when you don't use the returned array (use `forEach` or `for...of` instead).
4. Omitting `initialValue` in `reduce()` on potentially empty arrays (`[].reduce((a, b) => a + b)` throws `TypeError`).
5. Assuming `[...nestedArr]` deep-clones inner objects.

### Real-World Applications
- E-commerce shopping cart totals (`reduce`), product filtering (`filter`), API response projection (`map`), permission checks (`some`/`every`), immutable state updates (`toSorted`, `toSpliced`, spread).

---

## 9. Interview Questions

1. **Difference between `slice()` and `splice()`?**  
   `slice(start, end)` is non-mutating and extracts up to `end` (exclusive). `splice(start, deleteCount, ...items)` mutates the original array and returns the deleted items.
2. **Difference between `map()` and `forEach()`?**  
   `map()` allocates and returns a new transformed array; `forEach()` returns `undefined` and is meant solely for side effects.
3. **Why does `[1, 2, 10].sort()` return `[1, 10, 2]`?**  
   Default `.sort()` converts elements to UTF-16 strings (`"10" < "2"`). Provide `(a, b) => a - b` for numeric sorting.
4. **How do you deep clone an array containing nested objects in modern JS?**  
   Use `structuredClone(arr)` (native in Node 17+ and modern browsers).
