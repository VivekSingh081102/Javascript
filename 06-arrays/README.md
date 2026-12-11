# Module 6: Arrays

> **Who this is for:** Beginners learning lists in JavaScript from scratch, plus developers wanting to understand how JS arrays work under the hood (sparse arrays, `length` mutations, `sort` comparators, shallow vs deep copy, and `reduce`).

## Table of Contents
1. [What Is an Array & How JS Stores It Internally](#1-what-is-an-array--how-js-stores-it-internally)
2. [Creation, Indexing, `.length` Traps & Static Helpers](#2-creation-indexing-length-traps--static-helpers)
3. [Adding, Removing & Slicing (`push/pop/shift/unshift`, `slice` vs `splice`)](#3-mutating-vs-non-mutating-methods)
4. [Searching Methods (`includes`, `indexOf`, `find`, `findLast`, `some`, `every`)](#4-searching-methods)
5. [Transforming Arrays (`forEach`, `map`, `filter`, `reduce`, `flat`, `flatMap`)](#5-transforming-arrays)
6. [Sorting & Reversing (`sort` UTF-16 Trap vs `toSorted` / `toReversed`)](#6-sorting--reversing)
7. [Destructuring, Spread, Rest & Multidimensional Arrays](#7-destructuring-spread-rest--multidimensional-arrays)
8. [Array Copying: Shallow Copy vs Deep Copy](#8-array-copying-shallow-vs-deep-copy)
9. [Common Mistakes & Real-World Use Cases](#9-common-mistakes--real-world-use-cases)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is an Array & How JS Stores It Internally

### Plain-English Mental Model
An array is an ordered list of values accessed by numeric position (`0, 1, 2, ...`).
**How JS handles arrays internally:** Unlike C arrays (contiguous fixed-size memory blocks of one type), a JavaScript `Array` is actually a **specialized Object** whose string keys `"0"`, `"1"`, `"2"` are managed with an auto-updating `.length` property.
- **Fast ("packed") arrays:** When you keep contiguous elements of similar types (`[10, 20, 30]`), V8 stores them in fast C-style contiguous backing arrays.
- **Slow ("holey" / dictionary) arrays:** If you skip indices (`arr[1000] = 5`) or use `delete arr[1]`, V8 creates *sparse holes* (`<empty item>`) and degrades performance. **Always keep arrays dense!**

---

## 2. Creation, Indexing, `.length` Traps & Static Helpers

- **Literal (Preferred):** `const nums = [10, 20, 30];`
- **The `new Array(n)` Trap:** `new Array(5)` creates `[ <5 empty items> ]` (length 5 with **no values**!), whereas `new Array(5, 6)` creates `[5, 6]`. Use `Array.of(5)` → `[5]` or `Array.from({ length: 5 }, (_, i) => i)` → `[0, 1, 2, 3, 4]`.
- **`.length` is writable:** Setting `arr.length = 2` **truncates** the array permanently! Setting `arr.length = 0` empties an array in place.
- **`arr.at(-1)` (ES2022):** Reads from the end cleanly (`[10, 20, 30].at(-1) === 30`) instead of `arr[arr.length - 1]`.
- **`Array.isArray(x)`:** Essential because `typeof [1, 2]` returns `"object"`.

---

## 3. Mutating vs Non-Mutating Methods

Knowing which methods **modify the original array** vs **return a new array** prevents 90% of state bugs in React/Node apps:

| Operation | Method | Mutates Original? | Time Complexity | Notes |
| :--- | :--- | :---: | :--- | :--- |
| End add / remove | `push(x)` / `pop()` | **Yes** | $O(1)$ | Fastest way to grow/shrink |
| Start add / remove | `unshift(x)` / `shift()` | **Yes** | $O(n)$ | Must re-index every element! |
| Extract subarray | `slice(start, end)` | No | $O(k)$ | `end` is exclusive; supports negative indices |
| Edit in place | `splice(start, deleteCount, ...items)` | **Yes** | $O(n)$ | 2nd arg is **count to delete**, NOT end index! |
| Immutable edit (ES2023) | `toSpliced(start, deleteCount, ...items)` | No | $O(n)$ | Returns a brand-new modified array |
| Join / Merge | `join(sep)` / `concat(...)` | No | $O(n)$ | `join` converts elements to string |

See [`examples/01-arrays-basics-slice-splice.js`](./examples/01-arrays-basics-slice-splice.js).

---

## 4. Searching Methods

- **`includes(val)`:** Uses *SameValueZero* (so `[NaN].includes(NaN)` is `true`!). Best for checking existence of primitives.
- **`indexOf(val)` / `lastIndexOf(val)`:** Uses strict `===` (so `[NaN].indexOf(NaN)` is `-1`!).
- **`find(fn)` / `findIndex(fn)`:** Stops immediately on the **first** element where `fn(el)` returns truthy (`undefined` / `-1` if none).
- **`findLast(fn)` / `findLastIndex(fn)` (ES2023):** Scans from right to left without copying/reversing the array.
- **`some(fn)` / `every(fn)`:** Short-circuiting boolean checks (`some` stops at first `true`; `every` stops at first `false`).
  - *Edge case (Vacuous truth):* `[].every(x => x > 10)` returns **`true`**; `[].some(...)` returns **`false`**!

---

## 5. Transforming Arrays (`forEach`, `map`, `filter`, `reduce`, `flatMap`)

### Step-by-Step: How `reduce` Works Internally
```javascript
[10, 20, 30].reduce((acc, curr, index, arr) => acc + curr, 0);
```
- Call 1: `acc = 0` (initialValue), `curr = 10` → returns `10`
- Call 2: `acc = 10`, `curr = 20` → returns `30`
- Call 3: `acc = 30`, `curr = 30` → returns `60`
**Rule:** Always provide an `initialValue` (`0`, `{}`, `[]`). Without it, `[].reduce(...)` throws `TypeError`, and a 1-element array skips calling your reducer entirely!

### `forEach` vs `map` vs `filter` vs `flatMap`
- **`forEach`:** Always returns `undefined`; `break`/`continue` don't work (`return` inside callback only skips the current item).
- **`map`:** Returns a **new** array of the **exact same length** (transforming each element 1-to-1).
- **`filter`:** Returns a **new** array keeping elements whose predicate returned truthy (length $\le$ original).
- **`flatMap`:** Runs `.map()` followed by `.flat(1)` in a single pass—great for conditionally expanding or dropping items (`[1, 2, 3].flatMap(n => n % 2 === 0 ? [n * 10] : [])` → `[20]`).

See [`examples/02-arrays-search-and-hof.js`](./examples/02-arrays-search-and-hof.js).

---

## 6. Sorting & Reversing

### Why `[10, 2, 1].sort()` Returns `[1, 10, 2]`
Without a comparator function, `.sort()` converts every element to a **UTF-16 string** (`"10"`, `"2"`, `"1"`) and compares character by character (`"10" < "2"` because `"1" < "2"`). **AND `.sort()` mutates the original array in place!**

- **Comparator contract `(a, b) => number`:**
  - Return `< 0` → `a` comes before `b`
  - Return `> 0` → `b` comes before `a`
  - Return `0` → keep relative order (ES2019+ guarantees **stable** sort!)
- **Numeric ascending:** `(a, b) => a - b`
- **Immutable modern versions (ES2023):** `arr.toSorted(...)`, `arr.toReversed()`, `arr.with(idx, val)`.

---

## 7. Destructuring, Spread, Rest & Multidimensional Arrays

- `const [first, second = "fallback", ...rest] = items;`
- Swapping two variables without a temp variable: `[a, b] = [b, a];`
- Multidimensional arrays (`matrix[row][col]`): Arrays nested inside arrays represent grids, tables, and game boards.

---

## 8. Array Copying: Shallow Copy vs Deep Copy

- **Shallow Copy (`[...arr]`, `arr.slice()`, `Array.from(arr)`):** Creates a new outer array, **but** any objects or inner arrays inside are **still shared references**! Mutating `copy[0].name = "X"` mutates `original[0].name` too!
- **Deep Copy (`structuredClone(arr)`):** Recursively clones nested arrays and objects so changes are 100% isolated.

See [`examples/03-arrays-sort-flat-destructure-copy.js`](./examples/03-arrays-sort-flat-destructure-copy.js) and [`examples/04-array-internals-and-edge-cases.js`](./examples/04-array-internals-and-edge-cases.js).

---

## 9. Common Mistakes & Real-World Use Cases

1. Calling `.sort()` on numbers without `(a, b) => a - b` or forgetting `.sort()` mutates state in place.
2. Using `.map()` just to execute `console.log()` or `push()` (creates an unused array of `undefined`s—use `forEach` or `for...of`).
3. Using `splice(1, 3)` thinking `3` is the ending index (it is `deleteCount`!).
4. Using `[...nestedList]` expecting a deep clone.

**When developers use arrays:** Rendering UI lists, pagination, cart totals (`reduce`), API batch processing, search/filter dashboards (`Project 10`), and undo/redo history stacks.

---

## 10. Interview Questions

1. **Difference between `slice()` and `splice()`?**  
   `slice(start, end)` is non-mutating and `end` is exclusive; `splice(start, deleteCount, ...items)` mutates the original array and returns removed items.
2. **Why does `[1, 2, 10].sort()` return `[1, 10, 2]`?**  
   Default `.sort()` coerces elements to strings and compares UTF-16 code units lexicographically.
3. **What does `[].every(fn)` return, and why?**  
   `true` (vacuous truth—no element fails the predicate).
4. **How do you remove duplicates from an array of primitives vs objects?**  
   Primitives: `[...new Set(arr)]`. Objects by key: `new Map(arr.map(o => [o.id, o])).values()`.
