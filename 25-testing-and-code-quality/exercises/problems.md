# Module 25: Exercises

1. **TDD Slugifier:** Write `node:test` assertions first for `slugify(text)` (handling spaces, uppercase, punctuation, empty string), then implement it.
2. **Spy on Logger:** Write a test verifying a `registerUser(email, logger)` function calls `logger.info` exactly once with the registered email.
3. **Lint Cleanup:** Spot and fix 4 code-quality / ESLint issues in:
   ```javascript
   var total = 0;
   function add(x, y) {
     if (x == "5") {
       unused = 10;
     }
     return x + y;
   }
   ```
