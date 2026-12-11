// Topic: CommonJS Circular Dependency Demonstration (Module B)
// Environment: Node.js (.cjs)
"use strict";

const a = require("./03-circular-a.cjs");
// Note: `a.loadedAfterB` is undefined here because A paused at `require('./03-circular-b.cjs')`!
console.log("In B, a.loadedBeforeB:", a.loadedBeforeB, "| a.loadedAfterB (not yet set!):", a.loadedAfterB);
exports.fromB = "ready";
