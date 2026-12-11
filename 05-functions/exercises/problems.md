# Module 5: Exercises

1. **Arrow & Object Return:** Fix this arrow function so it returns `{ id: 1, name: "Item" }` instead of `undefined`:
   `const makeItem = (id, name) => { id, name };`
2. **Higher-Order Function (`once`):** Write a function `once(fn)` that returns a wrapper function which executes `fn` at most one time and returns the first result on all subsequent calls.
3. **Closure Bank Account:** Create `createBankAccount(initialBalance)` returning `{ deposit(amount), withdraw(amount), getBalance() }`. Reject negative deposits or overdrafts cleanly without exposing `balance` directly.
4. **Recursion:** Write a recursive `sumNested(arr)` that sums all numbers inside arbitrarily nested arrays (e.g., `[1, [2, [3, 4]], 5]` -> `15`).
5. **Pure Function Refactor:** Convert this impure function into a pure function:
   ```javascript
   const items = ["a", "b"];
   function addItem(item) { items.push(item); return items; }
   ```
