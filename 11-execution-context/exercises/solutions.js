// Module 11: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 2 verification:
console.log("Ex 2 undeclared typeof:", typeof neverDeclaredAnywhere);

// Exercise 3:
function safeCountdown(n, depth = 0) {
  if (depth > 1000) throw new RangeError("Max safe depth exceeded");
  if (n <= 0) return 0;
  return safeCountdown(n - 1, depth + 1);
}
console.log("Ex 3:", safeCountdown(5));

// Exercise 4: Clean interval lifecycle
function createPoller(task, intervalMs) {
  let timerId = setInterval(task, intervalMs);
  return {
    stop() {
      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
    },
  };
}
let ticks = 0;
const poller = createPoller(() => {
  ticks++;
  if (ticks >= 1) {
    poller.stop();
    console.log("Ex 4 poller stopped cleanly after tick:", ticks);
  }
}, 10);

// Expected Output:
// Ex 2 undeclared typeof: undefined
// Ex 3: 0
// Ex 4 poller stopped cleanly after tick: 1
