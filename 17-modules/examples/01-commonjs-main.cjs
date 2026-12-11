// Topic: CommonJS Importing Module
// Environment: Node.js (.cjs)

"use strict";

const { add, subtract, VERSION } = require("./01-commonjs-math.cjs");

console.log("CJS add(10, 5):", add(10, 5));
console.log("CJS subtract(10, 5):", subtract(10, 5));
console.log("CJS VERSION:", VERSION);

// Expected Output:
// CJS add(10, 5): 15
// CJS subtract(10, 5): 5
// CJS VERSION: 1.0.0
