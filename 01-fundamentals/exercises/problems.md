# Module 1: Exercises

1. **Conceptual:** Explain why `alert("Hello")` works in Chrome DevTools Console but throws `ReferenceError` in Node.js.
2. **Conceptual:** Why is `<script src="app.js" defer></script>` generally preferred over `<script src="app.js"></script>` inside `<head>`?
3. **Debugging (ASI):** Why does the function below return `undefined` instead of `[1, 2, 3]`? Fix it.
   ```javascript
   function getItems() {
     return
       [1, 2, 3];
   }
   ```
4. **Expression vs Statement:** Identify which of the following are expressions and which are statements:
   - `x = 5`
   - `if (x > 0) {}`
   - `x > 0 ? "pos" : "neg"`
   - `for (let i = 0; i < 3; i++) {}`
   - `Math.max(4, 9)`
5. **Strict Mode Coding:** Write a strict-mode Node.js script that safely attempts to assign to an undeclared variable and modify a frozen configuration object, catching and printing both error names.
