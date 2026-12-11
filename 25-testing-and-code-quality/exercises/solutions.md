# Module 25: Solutions

1–2. See runnable test solution in [`solutions.test.js`](./solutions.test.js) (run with `node --test 25-testing-and-code-quality/exercises/solutions.test.js`).
3. Issues fixed:
   - `var total` unused -> remove or use `const`/`let` where needed.
   - `x == "5"` -> strict equality `x === "5"`.
   - `unused = 10` -> undeclared implicit global (use `const` or remove dead code).
   - Add `"use strict";` / type guard for `x + y`.
