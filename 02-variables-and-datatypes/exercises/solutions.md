# Module 2: Solutions

1. `i` prints `3` because `var` is function/global-scoped and leaks outside the `for` loop. `j` throws `ReferenceError` because `let` is block-scoped to the loop.
2. - `Number(" ")` -> `0` (whitespace trims to empty string, which converts to `0`)
   - `Number("12px")` -> `NaN`
   - `Boolean([])` -> `true` (all objects are truthy)
   - `Boolean("")` -> `false`
   - `"5" + 3 - 2` -> `"53" - 2` -> `51` (`+` concatenates, then `-` converts `"53"` to number `53`).
3. See [`solutions.js`](./solutions.js).
4. See [`solutions.js`](./solutions.js).
5. The function receives a copy of the array reference. Calling `.push(4)` follows that reference to the shared array in memory; reassigning `arr = [9, 9]` only changes the local parameter variable.
