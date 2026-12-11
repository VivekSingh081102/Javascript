// Topic: First-Class, Higher-Order Functions, Callbacks, Pure vs Impure, Recursion
// Environment: Node.js

"use strict";

// 1. Pure vs Impure function
let taxRate = 0.1; // external state

function calculateTotalPure(price, rate) {
  return Number((price * (1 + rate)).toFixed(2));
}
function calculateTotalImpure(price) {
  return Number((price * (1 + taxRate)).toFixed(2)); // depends on external mutable state
}
console.log("Pure:", calculateTotalPure(100, 0.1));
console.log("Impure:", calculateTotalImpure(100));

// 2. Higher-Order Function: takes a function & returns a function
function withLogging(fn, label) {
  return function (...args) {
    const result = fn(...args);
    console.log(`[LOG ${label}] args=${JSON.stringify(args)} -> ${result}`);
    return result;
  };
}

const loggedAdd = withLogging((a, b) => a + b, "sum");
loggedAdd(10, 15);

// 3. Callback example (custom filter)
function filterArray(arr, predicate) {
  const output = [];
  for (const item of arr) {
    if (predicate(item)) output.push(item);
  }
  return output;
}
console.log("Custom callback filter (evens):", filterArray([1, 2, 3, 4, 5, 6], (n) => n % 2 === 0));

// 4. Recursion with clear base case
function factorial(n) {
  if (n < 0) throw new RangeError("Factorial undefined for negative numbers");
  if (n <= 1) return 1; // Base case
  return n * factorial(n - 1); // Recursive step
}
console.log("factorial(5):", factorial(5));

// 5. Synchronous illustration of callback nesting ("Callback Hell" shape)
function step(val, next) {
  return next(val + 1);
}
const nestedResult = step(1, (a) =>
  step(a, (b) =>
    step(b, (c) => `Final after 3 nested steps: ${c}`)
  )
);
console.log(nestedResult);

// Expected Output:
// Pure: 110
// Impure: 110
// [LOG sum] args=[10,15] -> 25
// Custom callback filter (evens): [ 2, 4, 6 ]
// factorial(5): 120
// Final after 3 nested steps: 4
