// Module 4: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
function canDownload(user, file) {
  if (!user || !user.isActive) return false;
  if (!file || file.sizeMB > 50) return false;
  return true;
}
console.log("Ex 1:", canDownload({ isActive: true }, { sizeMB: 20 }));

// Exercise 2:
function getQuarter(month) {
  switch (month) {
    case 1: case 2: case 3: return "Q1";
    case 4: case 5: case 6: return "Q2";
    case 7: case 8: case 9: return "Q3";
    case 10: case 11: case 12: return "Q4";
    default: return "Invalid month";
  }
}
console.log("Ex 2:", getQuarter(8), getQuarter(13));

// Exercise 3:
function fizzBuzz(n) {
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push("FizzBuzz");
    else if (i % 3 === 0) out.push("Fizz");
    else if (i % 5 === 0) out.push("Buzz");
    else out.push(i);
  }
  return out;
}
console.log("Ex 3:", fizzBuzz(15).join(", "));

// Exercise 4:
const inventory = { apples: 4, oranges: 0, bananas: 7, pears: 0 };
const inStock = [];
for (const [fruit, qty] of Object.entries(inventory)) {
  if (qty > 0) inStock.push(fruit);
}
console.log("Ex 4:", inStock);

// Exercise 5:
function findFirstNegative(matrix) {
  let result = null;
  matrixLoop: for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[row].length; col++) {
      if (matrix[row][col] < 0) {
        result = { row, col, value: matrix[row][col] };
        break matrixLoop;
      }
    }
  }
  return result;
}
console.log("Ex 5:", findFirstNegative([[1, 2], [3, -5], [-9, 4]]));

// Expected Output:
// Ex 1: true
// Ex 2: Q3 Invalid month
// Ex 3: 1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz
// Ex 4: [ 'apples', 'bananas' ]
// Ex 5: { row: 1, col: 1, value: -5 }
