# Module 3: Solutions

1. - `0 == ""` -> `true` (`""` coerces to `0`)
   - `0 === ""` -> `false` (different types)
   - `null == undefined` -> `true` (spec rule)
   - `null === undefined` -> `false`
   - `Object.is(-0, +0)` -> `false`
2. Use `??` (not `||`) and optional chaining `overrides?.prop ?? defaultVal`. See [`solutions.js`](./solutions.js).
3. `hasRole = (mask, role) => (mask & role) === role;` and `addRole = (mask, role) => mask | role;`.
4. `a++` evaluates to `1` (`a` becomes `2`), then `++a` increments `a` to `3` and evaluates to `3`. So `b = 1 + 3 = 4`, `a = 3`.
