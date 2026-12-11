# Module 24: Exercises

1. **Custom `Promise.allSettled` Polyfill:** Write `myPromiseAllSettled(promises)` returning `{ status: "fulfilled", value }` or `{ status: "rejected", reason }`.
2. **Stale Response Guard:** Write `createLatestRunner(asyncFn)` so that if a second call starts before the first finishes, the first call's result is marked stale / ignored.
3. **LRU Cache:** Build an `LRUCache(capacity)` class using `Map` (leveraging insertion-order tracking for $O(1)$ `get` and `put`).
4. **Factory Pattern:** Write `createPaymentProcessor(provider)` returning `{ pay(amount) }` for `"stripe"` or `"razorpay"`, throwing on unknown providers.
