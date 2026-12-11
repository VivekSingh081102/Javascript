// Topic: break, continue, Nested Loops, Labeled Statements, and Loop Pitfalls
// Environment: Node.js

"use strict";

// 1. break & continue
const oddNumbersBeforeSeven = [];
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // skip even numbers
  if (i >= 7) break;         // stop once reaching 7
  oddNumbersBeforeSeven.push(i);
}
console.log("Odd < 7:", oddNumbersBeforeSeven);

// 2. Labeled break in nested loops (finding coordinates in a 2D grid)
const grid = [
  [10, 20, 30],
  [40, 99, 60],
  [70, 80, 90],
];

let foundAt = null;
searchGrid: for (let row = 0; row < grid.length; row++) {
  for (let col = 0; col < grid[row].length; col++) {
    if (grid[row][col] === 99) {
      foundAt = [row, col];
      break searchGrid; // Exits BOTH loops immediately
    }
  }
}
console.log("Found 99 at:", foundAt);

// 3. Common mistake: mutating an array forward while iterating vs iterating backward
const nums = [1, 2, 3, 4, 5, 6];
// Iterating backward safely removes all even numbers without skipping indices
for (let i = nums.length - 1; i >= 0; i--) {
  if (nums[i] % 2 === 0) {
    nums.splice(i, 1);
  }
}
console.log("After safe backward removal of evens:", nums);

// Expected Output:
// Odd < 7: [ 1, 3, 5 ]
// Found 99 at: [ 1, 1 ]
// After safe backward removal of evens: [ 1, 3, 5 ]
