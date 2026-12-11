// Module 2: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 2 verification:
console.log("Ex 2:", Number(" "), Number("12px"), Boolean([]), Boolean(""), "5" + 3 - 2);

// Exercise 3:
function describeType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (Number.isNaN(value)) return "nan";
  return typeof value;
}

console.log("Ex 3:", describeType(null), describeType([1, 2]), describeType(NaN), describeType(42n));

// Exercise 4:
function addPrices(a, b) {
  const centsA = Math.round(a * 100);
  const centsB = Math.round(b * 100);
  return (centsA + centsB) / 100;
}

console.log("Ex 4:", addPrices(0.1, 0.2));

// Expected Output:
// Ex 2: 0 NaN true false 51
// Ex 3: null array nan bigint
// Ex 4: 0.3
