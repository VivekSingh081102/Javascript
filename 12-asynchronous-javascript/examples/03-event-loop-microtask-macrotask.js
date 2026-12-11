// Topic: Event Loop, Microtask Queue vs Macrotask Queue Execution Order
// Environment: Node.js

"use strict";

console.log("1: Script start (Sync)");

setTimeout(() => {
  console.log("6: setTimeout 1 (Macrotask)");
  Promise.resolve().then(() => {
    console.log("7: Microtask inside Macrotask 1");
  });
}, 0);

setTimeout(() => {
  console.log("8: setTimeout 2 (Macrotask)");
}, 0);

Promise.resolve()
  .then(() => {
    console.log("3: Promise.then 1 (Microtask)");
  })
  .then(() => {
    console.log("5: Promise.then 2 (Chained Microtask)");
  });

queueMicrotask(() => {
  console.log("4: queueMicrotask (Microtask)");
});

console.log("2: Script end (Sync)");

// Expected Output:
// 1: Script start (Sync)
// 2: Script end (Sync)
// 3: Promise.then 1 (Microtask)
// 4: queueMicrotask (Microtask)
// 5: Promise.then 2 (Chained Microtask)
// 6: setTimeout 1 (Macrotask)
// 7: Microtask inside Macrotask 1
// 8: setTimeout 2 (Macrotask)
