# Module 17: Solutions

1. ```javascript
   // currency.mjs
   export const TAX_RATE = 0.18;
   export default function formatCurrency(amount) {
     return `₹${amount.toFixed(2)}`;
   }
   ```
2. **Barrel files** simplify consumer import paths (`import { Button, Card } from './ui'`), but importing one tiny helper from a huge barrel file that re-exports 200 modules can force Node/test-runners/bundlers to parse all 200 files if side-effect flags aren't configured.
3. In CommonJS, `const { count } = require(...)` copies the primitive value `0` into a local `const` at load time. In ESM, `count` is a read-only live reference to the exporting module's variable slot.
4. Extract shared types/session state into a third lower-level module `sessionStore.js` imported by both `userService.js` and `authService.js`.
