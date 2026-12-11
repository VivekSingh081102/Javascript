// Topic: Closures Internally, Scope Chain, WeakMap Cache (Leak Prevention), Event Loop Basics
// Environment: Node.js

"use strict";

// 1. Scope chain & closure retaining outer Lexical Environment
function createMultiplier(factor) {
  // `factor` lives in createMultiplier's LexicalEnvironment on the heap
  return function multiply(n) {
    return n * factor;
  };
}
const triple = createMultiplier(3);
console.log("triple(7):", triple(7));

// 2. Avoiding cache memory leaks with WeakMap (keys are garbage-collectible)
const metadataCache = new WeakMap();
function attachMeta(obj, tag) {
  metadataCache.set(obj, { tag, timestamp: 1700000000000 });
}
let tempUser = { id: 1 };
attachMeta(tempUser, "session-user");
console.log("WeakMap has tempUser:", metadataCache.has(tempUser));
tempUser = null; // Original object is now eligible for GC along with its WeakMap entry

// 3. Basic Event Loop order (Sync -> Microtask -> Macrotask)
console.log("A: Sync start");
setTimeout(() => console.log("D: Macrotask (setTimeout 0)"), 0);
Promise.resolve().then(() => console.log("C: Microtask (Promise.then)"));
console.log("B: Sync end");

// Expected Output:
// triple(7): 21
// WeakMap has tempUser: true
// A: Sync start
// B: Sync end
// C: Microtask (Promise.then)
// D: Macrotask (setTimeout 0)
