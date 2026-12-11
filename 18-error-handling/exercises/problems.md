# Module 18: Exercises

1. **Custom HttpError:** Create an `HttpError(status, message)` class and a helper `assertOk(response)` that throws `HttpError` if `!response.ok`.
2. **Error Wrapping:** Wrap `JSON.parse(str)` in `parseConfig(str)` so invalid JSON throws a `ConfigError` with the original `SyntaxError` attached as `err.cause`.
3. **Selective Rethrow:** Write `safeDivide(a, b)` that throws `RangeError` when `b === 0` and `TypeError` if either argument isn't a finite number, then catch only `RangeError` in a caller and let `TypeError` bubble up.
4. **Finally Override Trap:** Predict what `function test() { try { return 1; } finally { return 2; } }` returns and explain why it's an anti-pattern.
