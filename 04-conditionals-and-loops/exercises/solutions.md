# Module 4: Solutions

See runnable code and verified outputs in [`solutions.js`](./solutions.js).
1. Check negative conditions early and `return false;` immediately; return `true` at the end.
2. Group cases `1, 2, 3` -> `"Q1"`, etc., without `break` between grouped cases.
3. Always check `i % 15 === 0` (divisible by both 3 and 5) **before** checking `3` or `5` individually.
4. Use `for (const [fruit, qty] of Object.entries(inventory))`.
5. Label the outer loop `matrixLoop:` and `break matrixLoop;` when `matrix[r][c] < 0`.
