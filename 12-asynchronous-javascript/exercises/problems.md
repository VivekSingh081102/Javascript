# Module 12: Exercises

1. **Execution Order Puzzle:** Predict the exact console output order:
   ```javascript
   console.log("A");
   setTimeout(() => console.log("B"), 0);
   async function fn() {
     console.log("C");
     await Promise.resolve();
     console.log("D");
   }
   fn();
   console.log("E");
   ```
2. **Sleep Helper:** Implement `sleep(ms)` returning a Promise that resolves after `ms` milliseconds, and support optional `AbortSignal` cancellation.
3. **Timeout Wrapper:** Implement `withTimeout(promise, ms)` using `Promise.race` so any slow promise rejects with `"Operation timed out"` after `ms`.
4. **Retry with Backoff:** Write `retryAsync(fn, maxAttempts)` that retries a failing async function up to `maxAttempts` times.
