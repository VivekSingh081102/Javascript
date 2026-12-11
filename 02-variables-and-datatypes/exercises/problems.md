# Module 2: Exercises

1. **Scope Debugging:** Predict the output and explain why:
   ```javascript
   for (var i = 0; i < 3; i++) {}
   console.log(i);
   for (let j = 0; j < 3; j++) {}
   // console.log(j);
   ```
2. **Type Coercion:** Evaluate without running first, then verify:
   - `Number(" ")`
   - `Number("12px")`
   - `Boolean([])`
   - `Boolean("")`
   - `"5" + 3 - 2`
3. **Safe Type Checker:** Write a function `describeType(value)` that returns `"null"`, `"array"`, `"nan"`, or the standard `typeof value` accurately.
4. **Money Precision:** Write a function `addPrices(a, b)` that returns the exact sum of two dollar amounts rounded cleanly to 2 decimal places (avoiding `0.1 + 0.2 = 0.30000000000000004`).
5. **Pass-by-Value Check:** Explain why mutating `arr.push(4)` inside a function modifies the caller's array, while `arr = [9, 9]` inside the function does not.
