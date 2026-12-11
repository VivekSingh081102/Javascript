# Module 11: Exercises

1. **Phase Trace:** Trace the Creation Phase and Execution Phase for:
   ```javascript
   var a = 2;
   function square(n) { return n * n; }
   var res = square(a);
   ```
2. **TDZ Puzzle:** Why does `typeof myLet` throw `ReferenceError` inside a block before `let myLet = 1`, whereas `typeof neverDeclared` returns `"undefined"`?
3. **Stack Overflow Guard:** Write a recursive countdown function that tracks depth and stops safely with a clean error if depth exceeds `1000`.
4. **Memory Leak Fix:** Identify and fix the memory leak in an interval-based poller that never cleans up when `.stop()` is called.
