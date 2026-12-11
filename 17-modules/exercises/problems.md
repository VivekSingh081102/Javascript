# Module 17: Exercises

1. **Conversion:** Convert a CommonJS file exporting `formatCurrency` and `TAX_RATE` into an ES Module (`.mjs`) with a default export and a named export.
2. **Barrel File:** Explain when barrel files (`index.js` re-exporting everything) help organization and when they can hurt tree-shaking or startup time in large codebases.
3. **Live Binding vs Copy:** Demonstrate why destructuring a primitive in CommonJS (`const { count } = require('./counter')`) stops reflecting updates, whereas ESM `import { count }` stays live.
4. **Circular Fix:** Describe how to break a circular dependency between `userService.js` and `authService.js`.
