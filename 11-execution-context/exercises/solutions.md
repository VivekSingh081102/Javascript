# Module 11: Solutions

1. **Creation Phase:** `a: undefined`, `square: <function>`, `res: undefined`. **Execution Phase:** `a = 2`, `square(2)` pushes a new FEC (`n = 2`, returns `4`, pops), `res = 4`.
2. `neverDeclared` is not in any scope's Environment Record so `typeof` safely returns `"undefined"`. `myLet` IS hoisted into the block's Environment Record, so `typeof` finds it in the TDZ and throws `ReferenceError`.
3–4. See [`solutions.js`](./solutions.js).
