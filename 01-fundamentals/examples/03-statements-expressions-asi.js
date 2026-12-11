// Topic: Statements, Expressions, and ASI (Automatic Semicolon Insertion)
// Environment: Node.js

"use strict";

// Expressions evaluate to a value:
const sum = 10 + 20; // `10 + 20` is an expression; `const sum = 10 + 20;` is a declaration statement
const status = sum > 25 ? "High" : "Low"; // Ternary is an expression (can be assigned)
console.log("Status:", status);

// Statements perform actions and cannot be assigned directly:
// const bad = if (true) { 1 }; // SyntaxError!

// ASI Pitfall #1: Newline after `return`
function brokenReturn() {
  return
  {
    ok: true
  };
}

function properReturn() {
  return {
    ok: true,
  };
}

console.log("brokenReturn():", brokenReturn());
console.log("properReturn():", properReturn());

// ASI Pitfall #2: Line starting with `(` or `[` without a preceding semicolon
const a = 5;
const b = 10; // Without `;` on `const b = 10`, a following `(function(){})()` would try to call `10(...)`!
(function () {
  console.log("IIFE executed cleanly after semicolon.");
})();

// Expected Output:
// Status: High
// brokenReturn(): undefined
// properReturn(): { ok: true }
// IIFE executed cleanly after semicolon.
