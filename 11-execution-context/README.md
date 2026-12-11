# Module 11: Execution Context and JavaScript Internals

## Table of Contents
1. [Global & Function Execution Contexts](#1-global--function-execution-contexts)
2. [Creation Phase vs Execution Phase](#2-creation-phase-vs-execution-phase)
3. [The Call Stack & Memory Allocation](#3-the-call-stack--memory-allocation)
4. [Hoisting & Temporal Dead Zone (TDZ)](#4-hoisting--temporal-dead-zone-tdz)
5. [Lexical Environment, Environment Records & Scope Chain](#5-lexical-environment-environment-records--scope-chain)
6. [How Closures Work Internally](#6-how-closures-work-internally)
7. [Garbage Collection & Common Memory Leaks](#7-garbage-collection--common-memory-leaks)
8. [Event Loop Fundamentals](#8-event-loop-fundamentals)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Global & Function Execution Contexts

### Definition & Why It Exists
An **Execution Context (EC)** is the abstract internal environment in which JavaScript code is evaluated and executed.
- **Global Execution Context (GEC):** Created once when a script starts. Creates the global object (`window`/`global`) and `this` binding.
- **Function Execution Context (FEC):** Created fresh on **every single function invocation**, and popped off when the function returns.

---

## 2. Creation Phase vs Execution Phase

Every Execution Context runs in two phases:
1. **Creation Phase (Memory Setup):**
   - Creates `LexicalEnvironment` and `VariableEnvironment` (containing `EnvironmentRecord` + `outer` reference).
   - Allocates function declarations in memory (full function body stored).
   - Allocates `var` bindings initialized to `undefined`.
   - Allocates `let` / `const` / `class` bindings **uninitialized** (placed in the **Temporal Dead Zone**).
   - Sets up `this` binding.
2. **Execution Phase:**
   - Executes code line-by-line, assigns values (`val1 = 10`), evaluates expressions, and invokes functions (pushing new FECs onto the Call Stack).

See [`examples/01-execution-context-callstack-tdz.js`](./examples/01-execution-context-callstack-tdz.js) (replaces and fixes broken `02_Basics_2/10_JSExecutionContext.js`).

---

## 3. The Call Stack & Memory Allocation

- **Call Stack (LIFO):** Tracks currently executing Execution Contexts. Exceeding stack depth (e.g., infinite recursion) throws `RangeError: Maximum call stack size exceeded`.
- **Memory Heap:** Unstructured memory region where objects, closures, and arrays are allocated.

---

## 4. Hoisting & Temporal Dead Zone (TDZ)

- **Hoisting:** The engine registers declarations in their scope's Environment Record during the Creation Phase before line-by-line execution begins.
- **Temporal Dead Zone (TDZ):** The period from entering a block scope until the `let`/`const`/`class` initialization line runs. Accessing the variable inside its TDZ throws `ReferenceError: Cannot access '...' before initialization`—even if an outer variable with the same name exists!

---

## 5. Lexical Environment, Environment Records & Scope Chain

- An **Environment Record** stores identifier-value bindings for a scope.
- Each Lexical Environment holds an `[[OuterEnv]]` pointer to its lexical parent.
- **Scope Chain:** Resolving a variable walks current Environment Record -> `outer` -> `outer` -> Global Environment Record -> `ReferenceError` if not found.

---

## 6. How Closures Work Internally

Normally, when a function returns, its FEC pops off the Call Stack. However, if an inner function survives (e.g., returned or passed to `setTimeout`), that inner function's `[[Environment]]` internal slot holds a reference to the outer function's **Lexical Environment** on the heap. Because it is still reachable, the Garbage Collector keeps those referenced variables alive!

---

## 7. Garbage Collection & Common Memory Leaks

### Mark-and-Sweep Algorithm
Modern JS engines (V8 Orinoco) start from **GC Roots** (global object, active Call Stack frames), **mark** all reachable objects, and **sweep** unreachable objects.

### 4 Common Memory Leaks in Production
1. **Forgotten timers / intervals:** `setInterval` referencing large objects without `clearInterval`.
2. **Detached DOM nodes:** Removing an element from the page while still keeping a JS reference to it in an array/map.
3. **Unremoved event listeners:** Adding listeners to `window`/`document` in single-page app views without calling `removeEventListener` on unmount.
4. **Unbounded global caches / maps:** Caching forever in a `Map` instead of `WeakMap` or an LRU cache.

See [`examples/02-closures-internals-and-gc.js`](./examples/02-closures-internals-and-gc.js).

---

## 8. Event Loop Fundamentals

JavaScript executes synchronous code on a **single Call Stack**. Host APIs (timers, network, I/O) run outside the Call Stack and push callbacks into queues when ready:
1. Run current Call Stack to completion.
2. Drain **all Microtasks** (`Promise.then`, `queueMicrotask`, `MutationObserver`) before rendering or taking the next macrotask.
3. Run **one Macrotask / Task** (`setTimeout`, `setInterval`, I/O), then drain Microtasks again!

---

## 9. Interview Questions

1. **Are `let` and `const` hoisted?**  
   Yes! Their bindings are registered in the scope's Environment Record during the Creation Phase, but remain uninitialized in the TDZ until their declaration statement executes (proven by `typeof x` throwing `ReferenceError` inside a shadowed block).
2. **Explain the difference between Call Stack and Memory Heap.**  
   Call Stack manages execution frames in LIFO order; Memory Heap stores dynamically allocated objects and closure environments.
3. **What causes memory leaks in a garbage-collected language like JavaScript?**  
   Unintended retained references (detached DOM nodes, uncleaned intervals/listeners, unbounded caches, accidental globals) that remain reachable from GC roots.
4. **How does V8 know what variables a closure needs?**  
   During parsing, V8 allocates closed-over variables in a heap `Context` object rather than solely on the stack frame.
