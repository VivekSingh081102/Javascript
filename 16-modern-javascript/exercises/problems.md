# Module 16: Exercises

1. **Immutable Replacement:** Use `Array.prototype.with()` to update index `2` of `["a", "b", "c", "d"]` to `"Z"` without mutating the original array.
2. **ES2024 Grouping:** Use `Object.groupBy()` to group numbers `[1, 2, 3, 4, 5, 6]` into `"even"` and `"odd"`.
3. **Modern Refactor:** Rewrite `var a = obj && obj.user && obj.user.name ? obj.user.name : "Anon"` cleanly using ES2020+ syntax (`?.` and `??`)—keeping `""` intact if `name === ""`!
4. **Deferred Promise:** Use `Promise.withResolvers()` to create a helper `waitForEvent()` that resolves when `trigger("ready")` is called.
