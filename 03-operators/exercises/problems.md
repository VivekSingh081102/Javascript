# Module 3: Exercises

1. **Equality Predictions:** Predict the boolean output of each expression, then verify:
   - `0 == ""`
   - `0 === ""`
   - `null == undefined`
   - `null === undefined`
   - `Object.is(-0, +0)`
2. **Short-Circuit & Nullish:** Write a function `createUserConfig(overrides)` that accepts an optional `overrides` object and returns `{ retries, timeout, debug }` with defaults `retries: 3`, `timeout: 5000`, `debug: false`—making sure explicit `0` or `false` values in `overrides` are **preserved**!
3. **Bitmask Flags:** Implement `hasRole(mask, role)` and `addRole(mask, role)` using bitwise operators.
4. **Precedence Puzzle:** What is the value of `let a = 1; let b = a++ + ++a;`? Trace step by step.
