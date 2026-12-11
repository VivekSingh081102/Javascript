// Topic: CommonJS Exporting Module
// Environment: Node.js (.cjs)

"use strict";

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

module.exports = { add, subtract, VERSION: "1.0.0" };
