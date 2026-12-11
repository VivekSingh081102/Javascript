// Module 24: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
function myPromiseAllSettled(promises) {
  return Promise.all(
    Array.from(promises).map((p) =>
      Promise.resolve(p).then(
        (value) => ({ status: "fulfilled", value }),
        (reason) => ({ status: "rejected", reason })
      )
    )
  );
}
myPromiseAllSettled([Promise.resolve("ok"), Promise.reject("fail")]).then((r) =>
  console.log("Ex 1:", r)
);

// Exercise 2:
function createLatestRunner(asyncFn) {
  let latestToken = 0;
  return async (...args) => {
    const token = ++latestToken;
    const value = await asyncFn(...args);
    return token === latestToken ? { stale: false, value } : { stale: true, value: null };
  };
}
const delayVal = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const latestSearch = createLatestRunner(delayVal);
latestSearch(40, "old-query").then((r) => console.log("Ex 2 call 1:", r));
latestSearch(10, "new-query").then((r) => console.log("Ex 2 call 2:", r));

// Exercise 3: O(1) LRU Cache using Map
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val); // Refresh to most-recent
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) {
      const oldestKey = this.map.keys().next().value;
      this.map.delete(oldestKey);
    }
    this.map.set(key, value);
  }
}
const lru = new LRUCache(2);
lru.put("a", 1);
lru.put("b", 2);
lru.get("a"); // "b" is now oldest
lru.put("c", 3); // evicts "b"
console.log("Ex 3 LRU get('b'):", lru.get("b"), "| get('a'):", lru.get("a"));

// Exercise 4:
function createPaymentProcessor(provider) {
  const strategies = {
    stripe: { pay: (amt) => `Charged $${amt} via Stripe` },
    razorpay: { pay: (amt) => `Charged ₹${amt} via Razorpay` },
  };
  const proc = strategies[provider];
  if (!proc) throw new Error(`Unsupported provider: ${provider}`);
  return proc;
}
console.log("Ex 4:", createPaymentProcessor("razorpay").pay(499));

// Expected Output:
// Ex 3 LRU get('b'): -1 | get('a'): 1
// Ex 4: Charged ₹499 via Razorpay
// Ex 1: [
//   { status: 'fulfilled', value: 'ok' },
//   { status: 'rejected', reason: 'fail' }
// ]
// Ex 2 call 2: { stale: false, value: 'new-query' }
// Ex 2 call 1: { stale: true, value: null }
