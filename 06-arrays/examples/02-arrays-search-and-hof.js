// Topic: Searching (includes, find*, some, every) and HOFs (map, filter, reduce, forEach)
// Environment: Node.js
// Preserves & expands legacy 02_Basics_2/15_FilterMapReduce.js

"use strict";

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// 1. Search methods
console.log("includes(5):", nums.includes(5));
console.log("indexOf(5):", nums.indexOf(5), "| indexOf(99):", nums.indexOf(99));
console.log("lastIndexOf(2) in [1,2,3,2]:", [1, 2, 3, 2].lastIndexOf(2));
console.log("find > 5:", nums.find((n) => n > 5), "| findIndex > 5:", nums.findIndex((n) => n > 5));
console.log("findLast even:", nums.findLast((n) => n % 2 === 0));
console.log("findLastIndex even:", nums.findLastIndex((n) => n % 2 === 0));

// 2. some & every
console.log("some > 8:", nums.some((n) => n > 8));
console.log("every > 0:", nums.every((n) => n > 0));

// 3. map, filter, and chaining
const chained = nums
  .map((n) => n * 10)
  .map((n) => n + 1)
  .filter((n) => n >= 51);
console.log("Chained map+filter:", chained);

// 4. forEach returns undefined
const forEachReturn = [1, 2, 3].forEach((n) => n * 2);
console.log("forEach return value:", forEachReturn);

// 5. reduce: Shopping Cart Total & Book Filtering (from original curriculum)
const shoppingCart = [
  { itemName: "JS Course", price: 2999 },
  { itemName: "Python Course", price: 999 },
  { itemName: "Mobile Dev Course", price: 5999 },
  { itemName: "Data Science Course", price: 12999 },
];

const totalPrice = shoppingCart.reduce((acc, item) => acc + item.price, 0);
console.log("Shopping cart total:", totalPrice);

// Expected Output:
// includes(5): true
// indexOf(5): 4 | indexOf(99): -1
// lastIndexOf(2) in [1,2,3,2]: 3
// find > 5: 6 | findIndex > 5: 5
// findLast even: 8
// findLastIndex even: 7
// some > 8: true
// every > 0: true
// Chained map+filter: [ 51, 61, 71, 81, 91 ]
// forEach return value: undefined
// Shopping cart total: 22996
