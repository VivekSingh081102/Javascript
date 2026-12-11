// Topic: Running Circular Dependency Demo
// Environment: Node.js (.cjs)
"use strict";

const a = require("./03-circular-a.cjs");
console.log("In main after cycle completes, a:", a);

// Expected Output:
// In B, a.loadedBeforeB: true | a.loadedAfterB (not yet set!): undefined
// In A, b.fromB: ready
// In main after cycle completes, a: { loadedBeforeB: true, loadedAfterB: true }
