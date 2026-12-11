// Topic: CommonJS Circular Dependency Demonstration (Module A)
// Environment: Node.js (.cjs)
"use strict";

exports.loadedBeforeB = true;
const b = require("./03-circular-b.cjs");
console.log("In A, b.fromB:", b.fromB);
exports.loadedAfterB = true;
