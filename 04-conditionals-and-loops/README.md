# Module 4: Conditionals and Loops

## Table of Contents
1. [`if`, `else if`, `else`, and Guard Clauses](#1-if-else-if-else-and-guard-clauses)
2. [`switch` Statements (Strict Equality & Fall-Through)](#2-switch-statements)
3. [`for`, `while`, and `do-while` Loops](#3-for-while-and-do-while-loops)
4. [`for...of` vs `for...in` (Crucial Differences)](#4-forof-vs-forin)
5. [`break`, `continue`, Nested Loops & Labeled Statements](#5-break-continue-nested-loops--labeled-statements)
6. [Loop Optimization & Common Mistakes](#6-loop-optimization--common-mistakes)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `if`, `else if`, `else`, and Guard Clauses

### Definition & Why It Exists
Conditional statements branch execution based on boolean (or truthy/falsy) conditions.

### Best Practice: Guard Clauses over Deep Nesting
Instead of nesting `if` inside `if` inside `if` (the "pyramid of doom"), return early when preconditions fail:
```javascript
function processOrder(order) {
  if (!order) return "Missing order";
  if (order.items.length === 0) return "Empty cart";
  return `Processing ${order.items.length} items`;
}
```
Also remember: in an `if / else if` chain, the **first** truthy branch runs and all subsequent branches are skipped—order conditions from most specific to most general!

---

## 2. `switch` Statements

### How It Works
`switch (expr)` compares `expr` against each `case` using **strict equality (`===`)**—no type coercion occurs.
- Missing `break;` causes **fall-through** into the next `case` (useful only when intentionally grouping cases like `case "Sat": case "Sun":`).
- Variables declared inside `case` blocks share the `switch` block scope unless wrapped in `{ ... }`.

See [`examples/01-conditionals-and-switch.js`](./examples/01-conditionals-and-switch.js).

---

## 3. `for`, `while`, and `do-while` Loops

- **`for (init; condition; update)`:** Best when iteration count or index is known.
- **`while (condition)`:** Best when iterating until a condition changes (e.g., reading tokens, queue draining).
- **`do { ... } while (condition)`:** Executes the loop body **at least once** before checking the condition.

---

## 4. `for...of` vs `for...in`

| Feature | `for...of` (ES6) | `for...in` (ES1) |
| :--- | :--- | :--- |
| Iterates over | **Values** of iterables (`Array`, `String`, `Map`, `Set`) | **Enumerable string keys** (including inherited prototype keys!) |
| Works on plain `{}` objects? | No (`TypeError: obj is not iterable`) | Yes (use `Object.hasOwn(obj, key)` guard) |
| Recommended for Arrays? | **Yes** | **No** (visits non-index properties & arbitrary order) |
| Works on `Map` / `Set`? | **Yes** | No (logs nothing) |

See [`examples/02-loops-for-of-and-for-in.js`](./examples/02-loops-for-of-and-for-in.js).

---

## 5. `break`, `continue`, Nested Loops & Labeled Statements

- `break`: Exits the innermost loop (or `switch`) immediately.
- `continue`: Skips the rest of the current iteration and jumps to the next iteration.
- **Labeled Statements (`outer: for (...)`):** Allows `break outer;` or `continue outer;` to exit or skip an **outer** nested loop cleanly without boolean flag clutter.

See [`examples/03-break-continue-labels-optimization.js`](./examples/03-break-continue-labels-optimization.js).

---

## 6. Loop Optimization & Common Mistakes

### Common Mistakes
1. Using `var` instead of `let` in `for` loops with async callbacks (`setTimeout`)—every callback shares the same `var` binding.
2. Mutating an array (e.g., `arr.splice`) while iterating forward over it with `i++`, causing skipped elements.
3. Forgetting `break` in a `switch` case.
4. Writing infinite `while` loops by forgetting to update the loop variable.
5. Using `for...in` on an array when `Array.prototype` might be extended or sparse indices exist.

### Optimization Tips
- Break early (`break` / `return` / `.some()` / `.find()`) when searching instead of scanning the entire dataset.
- Avoid DOM queries or heavy allocations inside tight loops; cache `arr.length` if mutated or use `DocumentFragment` for DOM writes.

---

## 7. Interview Questions

1. **Does `switch` use `==` or `===`?**  
   Strict equality (`===`). `switch ("1") { case 1: ... }` will NOT match `case 1`.
2. **Why should you avoid `for...in` on arrays?**  
   It iterates over all enumerable property keys (including custom properties and inherited prototype properties) as strings, not just numeric elements. Use `for`, `for...of`, or array methods.
3. **Why can't you iterate a plain object with `for...of`?**  
   Plain objects do not implement `[Symbol.iterator]` by default. Use `Object.entries(obj)` with `for (const [k, v] of Object.entries(obj))`.
4. **How do you exit two nested loops at once without extra flag variables?**  
   Use a labeled loop (`outerLoop: for (...) { for (...) { break outerLoop; } }`) or extract the loops into a function and use `return`.
