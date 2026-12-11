// Topic: Design Patterns (Observer, Factory, Proxy), Concurrency Pool, and Prototype Pollution Guard
// Environment: Node.js

"use strict";

// 1. Observer Pattern (Pub/Sub Store)
function createObservableStore(initialState) {
  let state = initialState;
  const listeners = new Set();
  return {
    getState: () => state,
    setState(updater) {
      state = typeof updater === "function" ? updater(state) : updater;
      for (const listener of listeners) listener(state);
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
const store = createObservableStore({ count: 0 });
const unsub = store.subscribe((s) => console.log("Observer state:", s.count));
store.setState((s) => ({ count: s.count + 1 }));
unsub();
store.setState({ count: 99 }); // Listener unsubscribed, won't log

// 2. Proxy Validation Pattern
const validatedUser = new Proxy(
  { age: 20 },
  {
    set(target, prop, value) {
      if (prop === "age" && (typeof value !== "number" || value < 0)) {
        throw new RangeError("age must be a non-negative number");
      }
      target[prop] = value;
      return true;
    },
  }
);
validatedUser.age = 25;
console.log("Proxy age:", validatedUser.age);

// 3. Concurrency Limiter (run at most N async tasks simultaneously)
async function runWithConcurrency(taskFactories, limit = 2) {
  const results = new Array(taskFactories.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < taskFactories.length) {
      const idx = nextIndex++;
      results[idx] = await taskFactories[idx]();
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, taskFactories.length) }, worker));
  return results;
}

runWithConcurrency(
  [1, 2, 3, 4].map((n) => async () => n * 10),
  2
).then((res) => console.log("Concurrency pool results:", res));

// 4. Safe Deep Merge (protects against Prototype Pollution!)
const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (UNSAFE_KEYS.has(key)) continue; // Block prototype pollution
    if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
      target[key] = safeMerge(target[key] && typeof target[key] === "object" ? target[key] : {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

const maliciousPayload = JSON.parse('{"__proto__":{"polluted":true},"theme":"dark"}');
const safeTarget = safeMerge({}, maliciousPayload);
console.log("Safe merge result:", safeTarget, "| Object.prototype.polluted:", {}.polluted);

// Expected Output:
// Observer state: 1
// Proxy age: 25
// Safe merge result: { theme: 'dark' } | Object.prototype.polluted: undefined
// Concurrency pool results: [ 10, 20, 30, 40 ]
