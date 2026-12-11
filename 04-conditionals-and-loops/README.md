# Module 4: Conditionals and Loops

> **Who this is for:** Beginners learning how programs make decisions and repeat work efficiently, plus subtle loop bugs that trip up even experienced developers.

## Table of Contents
1. [`if`, `else if`, `else` — Branching Execution & Guard Clauses](#1-if-else-if-else--guard-clauses)
2. [`switch` Statements — Internal Matching, Scope & Fall-Through](#2-switch-statements-internals)
3. [`for`, `while`, and `do-while` Loops — Execution Flow](#3-for-while-and-do-while-loops)
4. [`for...of` vs `for...in` — How They Differ Internally](#4-forof-vs-forin-internals)
5. [`break`, `continue`, Nested Loops & Labeled Statements](#5-break-continue-nested-loops--labeled-statements)
6. [Loop Optimization, Edge Cases & Common Mistakes](#6-loop-optimization-edge-cases--common-mistakes)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `if`, `else if`, `else` & Guard Clauses

### How JavaScript Executes Branching
When JS reaches `if (condition)`:
1. Evaluates `condition` and converts the result to a boolean using internal `ToBoolean`.
2. Runs **only the first** truthy branch in an `if / else if / else` chain and **skips all remaining branches**—even if a later condition would also be true!
3. Therefore, always order conditions from **most specific to most general** (e.g., check `i % 15 === 0` before `i % 3 === 0` in FizzBuzz).

### Guard Clauses (Early Returns)
Deeply nested `if` blocks ("arrow code") force readers to hold 4–5 mental contexts at once. Returning early when invalid cases appear keeps the happy path flat and readable.

---

## 2. `switch` Statements Internals

### How It Works Internally
1. Evaluates the switch expression **once**.
2. Compares against each `case` value using **strict equality (`===`)**—so `switch ("3") { case 3: }` does **not** match!
3. Once a `case` matches, execution **falls straight through** into every subsequent `case` until it hits `break`, `return`, or the end of the `switch` block.
4. **Gotcha — Shared Block Scope:** All `case` clauses share **one** `{ ... }` block! Declaring `const msg = "hi";` in `case 1:` and `const msg = "bye";` in `case 2:` throws `SyntaxError: Identifier 'msg' has already been declared`. Wrap case bodies in `{ ... }` if declaring `let`/`const` inside them!

See [`examples/01-conditionals-and-switch.js`](./examples/01-conditionals-and-switch.js).

---

## 3. `for`, `while`, and `do-while` Loops

### Step-by-Step Lifecycle of `for (init; condition; update)`
1. `init` (`let i = 0`) executes **once** at the very start.
2. `condition` (`i < 3`) is checked **before** every iteration; if falsy, loop exits.
3. Loop body runs.
4. `update` (`i++`) runs **after** the body finishes, then goes back to step 2.

*(Important detail: with `let i = 0`, JavaScript actually creates a **fresh lexical binding for `i` on every single iteration**, which is why closures inside `for (let i...)` capture each iteration's value instead of the final value!)*

### `while` vs `do-while`
- **`while (cond)`:** Checks `cond` *before* running the body (runs `0` or more times). Used when iteration count is unknown (e.g., reading paginated API pages until `nextCursor === null`).
- **`do { ... } while (cond);`:** Runs body *first*, then checks `cond` (guaranteed to run **at least 1 time**, e.g., retrying a prompt or initial game turn).

---

## 4. `for...of` vs `for...in` Internals

Beginners frequently mix these up because their names look nearly identical:

| Aspect | `for...of` (ES6) | `for...in` (ES1) |
| :--- | :--- | :--- |
| **Internal mechanism** | Calls `[Symbol.iterator]().next()` | Enumerates string property keys on object + prototype chain |
| **What variable receives** | **Values** (`10, 20, 30`) | **Keys as strings** (`"0", "1", "2"`, or `"name"`) |
| **Works on Arrays?** | **Yes** (best choice!) | **Avoid** (visits custom properties, skips sparse holes, arbitrary order on numeric-like keys) |
| **Works on Plain `{}` Objects?** | **No** (`TypeError: obj is not iterable`) | Yes (always guard with `if (Object.hasOwn(obj, k))`) |
| **Works on `Map` / `Set` / `String`?** | **Yes** | No (does nothing on `Map`/`Set`) |

**Best Practice:**
- For Arrays, Strings, `Map`, `Set`: use **`for...of`**.
- For Plain Objects `{}`: use **`for (const [k, v] of Object.entries(obj))`** (cleaner and skips inherited properties automatically!).

See [`examples/02-loops-for-of-and-for-in.js`](./examples/02-loops-for-of-and-for-in.js).

---

## 5. `break`, `continue`, Nested Loops & Labeled Statements

- **`break`:** Immediately terminates the innermost enclosing loop or `switch`.
- **`continue`:** Immediately stops the *current* iteration and jumps to the update/condition check for the next iteration.
- **Labeled Statements (`outer: for (...)`):** A label names an outer loop so `break outer;` exits **both** inner and outer loops cleanly (e.g., searching a 2D grid or matrix).

See [`examples/03-break-continue-labels-optimization.js`](./examples/03-break-continue-labels-optimization.js).

---

## 6. Loop Optimization, Edge Cases & Common Mistakes

1. **Mutating an array forward during `for (let i = 0; i < arr.length; i++)`:** Calling `arr.splice(i, 1)` shifts later items left by 1, causing `i++` to **skip** the element immediately after the removed one! Fix: iterate **backward** (`for (let i = arr.length - 1; i >= 0; i--)`) or build a new array with `.filter()`.
2. **Using `for...in` on an array:** Gives `"0"` (a **string**, not number `0`, so `key + 1 === "01"`!) and includes non-index keys.
3. **Expensive work inside loop conditions or bodies:** Avoid `document.querySelectorAll` or `arr.includes()` inside nested loops ($O(n^2)$); convert the lookup array into a `Set` ($O(1)$ `.has()`) before the loop!
4. **Infinite loop:** Forgetting to advance a `while` counter or having an unreachable exit condition freezes the single JS thread.

---

## 7. Interview Questions

1. **What happens if you declare `let x = 1` inside two different `case` clauses of a `switch` without `{}`?**  
   `SyntaxError: Identifier 'x' has already been declared`, because a `switch` shares one lexical block across all cases. Wrap each `case` in `{ ... }`.
2. **Why does `for...of` fail on `{ a: 1, b: 2 }`?**  
   Plain objects don't implement `[Symbol.iterator]`. Use `Object.keys/values/entries(obj)` with `for...of`.
3. **Why is `Set.has()` inside a loop faster than `Array.includes()` inside a loop?**  
   `Array.includes()` scans linearly ($O(n)$ per check → $O(n^2)$ total), whereas `Set.has()` is hash-based ($O(1)$ average → $O(n)$ total).
