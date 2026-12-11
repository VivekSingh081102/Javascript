# Module 18: Solutions

Exercises 1–3 are runnable in [`solutions.js`](./solutions.js).
4. `test()` returns `2`, because a `return` inside `finally` overrides any pending `return` (or even uncaught `throw`!) from `try`. Never place `return` inside `finally`.
