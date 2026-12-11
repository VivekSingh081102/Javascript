# Module 12: Solutions

1. Output order: `A`, `C`, `E`, `D`, `B`. (`fn()` runs synchronously up to `await`; `D` is scheduled as a microtask after `await`; `E` finishes sync code; `D` drains from microtasks; `B` runs from macrotasks.)
2–4. See runnable code in [`solutions.js`](./solutions.js).
