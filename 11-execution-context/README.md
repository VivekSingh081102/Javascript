# Module 11: Execution Context and JavaScript Internals

> **Who this is for:** Learners ready to look *inside* the JavaScript engine. Once you understand Execution Contexts, the Call Stack, Lexical Environments, and Garbage Collection, hoisting, closures, TDZ, and memory leaks stop feeling like magic.

## Table of Contents
1. [What Is an Execution Context? (Global vs Function)](#1-what-is-an-execution-context)
2. [Creation Phase vs Execution Phase (Step-by-Step Memory Trace)](#2-creation-phase-vs-execution-phase)
3. [The Call Stack & Memory Heap](#3-the-call-stack--memory-heap)
4. [Hoisting & Temporal Dead Zone (TDZ) Explained Internally](#4-hoisting--temporal-dead-zone-tdz)
5. [Lexical Environment, Environment Records & The Scope Chain](#5-lexical-environment-environment-records--scope-chain)
6. [How Closures Work Internally in Memory](#6-how-closures-work-internally)
7. [Garbage Collection (Mark-and-Sweep) & 4 Real Memory Leaks](#7-garbage-collection--memory-leaks)
8. [Event Loop Fundamentals (Big Picture)](#8-event-loop-fundamentals)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is an Execution Context?

### Plain-English Mental Model
Before a chef cooks a recipe, they set up a workstation with the ingredients and utensils that recipe needs. An **Execution Context (EC)** is the "workstation" JavaScript creates whenever it runs code:
- **Global Execution Context (GEC):** Created **once** when your script starts. Sets up the global object (`window` in browsers, `global` in Node.js) and global `this`.
- **Function Execution Context (FEC):** Created **brand-new on every single function call** (`add(1, 2)` and `add(3, 4)` each get their own isolated FEC!), and destroyed when the function `return`s.

---

## 2. Creation Phase vs Execution Phase

Every Execution Context runs in **two distinct passes** over the code:

Let's trace this exact program:
```javascript
var val1 = 10;
let val2 = 5;
function addNum(a, b) {
  return a + b;
}
const result = addNum(val1, val2);
```

### Pass 1: Creation Phase (Memory Allocation — Before Line 1 Runs!)
1. Scans the scope for declarations and builds the **Environment Record**:
   - `val1` (`var`) → allocated and initialized to **`undefined`**.
   - `val2` (`let`) → allocated, marked **`<uninitialized>` (TDZ)**.
   - `addNum` (`function`) → **entire function object** allocated and bound immediately!
   - `result` (`const`) → allocated, marked **`<uninitialized>` (TDZ)**.
2. Sets `this` binding and links `[[OuterEnv]]` (reference to parent Lexical Environment).

### Pass 2: Execution Phase (Line-by-Line Evaluation)
- Line 1: `val1` changes from `undefined` → `10`.
- Line 2: `val2` leaves TDZ and becomes `5`.
- Line 3: Skipped (already registered in Creation Phase).
- Line 6: Calls `addNum(10, 5)` → **pushes a brand-new FEC onto the Call Stack** (`a = 10`, `b = 5`), evaluates `15`, pops FEC off the Call Stack, and stores `15` in `result`!

See [`examples/01-execution-context-callstack-tdz.js`](./examples/01-execution-context-callstack-tdz.js).

---

## 3. The Call Stack & Memory Heap

- **Call Stack (LIFO — Last In, First Out):** Tracks *where* execution currently is. When `first()` calls `second()` which calls `third()`:
  1. Stack: `[GEC]` → `[GEC, first]` → `[GEC, first, second]` → `[GEC, first, second, third]`
  2. `third` returns → `[GEC, first, second]` → `second` returns → `[GEC, first]` → `first` returns → `[GEC]`.
  - **Stack Overflow:** Infinite recursion pushes frames until V8 hits its limit (~10,000 frames) and throws `RangeError: Maximum call stack size exceeded`.
- **Memory Heap:** Unstructured pool where objects, arrays, and closure environments live dynamically.

---

## 4. Hoisting & Temporal Dead Zone (TDZ)

- **"Hoisting"** is NOT JS physically moving lines to the top of the file! It is a side-effect of the **Creation Phase** registering declarations before execution begins.
- **Why TDZ Exists:** If `let` and `const` initialized to `undefined` like `var`, reading a `const` before its initialization line would silently read `undefined` and later magically change! Instead, JS keeps `let`/`const`/`class` in the **Temporal Dead Zone** from the top of their `{}` block until their declaration line runs, throwing `ReferenceError` immediately to expose bugs.

---

## 5. Lexical Environment, Environment Records & Scope Chain

Every Execution Context has a **Lexical Environment** made of two parts:
1. **Environment Record:** Key-value map of local variables, parameters, and functions in that scope.
2. **Outer Reference (`[[OuterEnv]]`):** Pointer to the Lexical Environment of the scope where the code was *written* (lexically).

**How Variable Lookup Works (Scope Chain):**
When `inner()` reads `username`:
1. Check `inner`'s Environment Record → not found.
2. Follow `[[OuterEnv]]` to `outer`'s Environment Record → found `"Vivek"`!
3. If not found all the way up to Global (`[[OuterEnv]] === null`) → `ReferenceError`.

---

## 6. How Closures Work Internally

Normally, when `outer()` finishes, its Execution Context pops off the Call Stack and local variables die.
**However**, if `outer()` returns `inner()`, `inner` carries a hidden internal link `inner.[[Environment]]` pointing to `outer`'s Lexical Environment on the heap! Because `outer`'s Lexical Environment is still reachable from `inner`, the Garbage Collector **keeps those closed-over variables alive**.

*(V8 optimization note: modern V8 only promotes variables actually referenced by inner functions into the heap `Context`—unreferenced locals are still freed!)*

---

## 7. Garbage Collection & 4 Real Memory Leaks

### How Mark-and-Sweep Works
1. Starts from **GC Roots** (global object, active Call Stack local variables).
2. Traverses every reachable object reference and **marks** it alive.
3. **Sweeps** (frees) everything in the heap that was not marked!

### 4 Common Memory Leaks & Fixes
| Leak Pattern | Why It Leaks | How to Fix |
| :--- | :--- | :--- |
| **1. Uncleaned `setInterval`** | Timer callback keeps closure & objects reachable forever | Store ID and call `clearInterval(id)` on stop/unmount |
| **2. Detached DOM nodes** | `el.remove()` removes node from screen, but a JS array/cache still holds `el` | Null out references / use `WeakMap` or `WeakRef` |
| **3. Forgotten listeners** | `window.addEventListener(...)` holds closure over component state | Call `removeEventListener` or pass `{ signal: controller.signal }` |
| **4. Unbounded `Map` / array cache** | Grows infinitely as keys/users arrive | Use `WeakMap` for object keys or an **LRU Cache** with a max capacity |

See [`examples/02-closures-internals-and-gc.js`](./examples/02-closures-internals-and-gc.js).

---

## 8. Event Loop Fundamentals

JavaScript has **one Call Stack**, yet browsers stay responsive while waiting on timers or network calls:
1. Run all synchronous code on the Call Stack.
2. When the Call Stack is empty, **drain the entire Microtask Queue** (`Promise.then`, `await`, `queueMicrotask`).
3. Pick **one** task from the Macrotask Queue (`setTimeout`, UI click, I/O), run it on the Call Stack, then drain Microtasks again!
*(Deep dive with execution-order puzzles in Module 12!)*

---

## 9. Interview Questions

1. **What is the difference between Lexical Environment and Variable Environment?**  
   Historically in ECMAScript, `VariableEnvironment` tracks `var` declarations (function-scoped), while `LexicalEnvironment` tracks `let`/`const`/`class` block scopes; both are Lexical Environment structures.
2. **If `var` is garbage-collected after a function returns, why aren't closures collected?**  
   Because the returned inner function's `[[Environment]]` keeps a live reference to the outer Lexical Environment, keeping it reachable from GC roots.
3. **Prove that `const`/`let` are hoisted even though accessing them early throws `ReferenceError`.**  
   If an outer scope has `const x = 1;` and an inner block reads `x` before `const x = 2;`, JS throws `ReferenceError: Cannot access 'x' before initialization` instead of reading `1`—proving the inner `x` was already registered in the inner scope during Creation Phase!
