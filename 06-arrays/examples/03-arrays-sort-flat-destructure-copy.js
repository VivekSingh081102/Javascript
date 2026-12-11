// Topic: sort/toSorted, reverse/toReversed, flat/flatMap, Destructuring, Shallow vs Deep Copy
// Environment: Node.js

"use strict";

// 1. sort trap vs numeric comparator & ES2023 immutable toSorted
const unsorted = [10, 2, 100, 25];
console.log("Lexicographic sort trap:", [...unsorted].sort());
console.log("Numeric ascending (toSorted):", unsorted.toSorted((a, b) => a - b));
console.log("Original untouched:", unsorted);
console.log("Immutable reverse (toReversed):", unsorted.toReversed());

// 2. flat & flatMap
const nested = [1, 2, [3, 4], [5, [6, 7]]];
console.log("flat(Infinity):", nested.flat(Infinity));

const sentences = ["JavaScript rocks", "Learn deeply"];
const words = sentences.flatMap((s) => s.split(" "));
console.log("flatMap words:", words);

// 3. Destructuring & Rest
const [first, , third, ...restNums] = [10, 20, 30, 40, 50];
console.log({ first, third, restNums });

// 4. Multidimensional array + Shallow vs Deep Copy
const matrix = [
  [1, 2],
  [3, 4],
];
const shallowCopy = [...matrix];
const deepCopy = structuredClone(matrix);

shallowCopy[0][0] = 999; // Mutates original matrix[0][0]!
deepCopy[1][1] = 888;    // Does NOT mutate original matrix[1][1]

console.log("Original matrix:", matrix);
console.log("Deep copy:", deepCopy);

// Expected Output:
// Lexicographic sort trap: [ 10, 100, 2, 25 ]
// Numeric ascending (toSorted): [ 2, 10, 25, 100 ]
// Original untouched: [ 10, 2, 100, 25 ]
// Immutable reverse (toReversed): [ 25, 100, 2, 10 ]
// flat(Infinity): [
//   1, 2, 3, 4,
//   5, 6, 7
// ]
// flatMap words: [ 'JavaScript', 'rocks', 'Learn', 'deeply' ]
// { first: 10, third: 30, restNums: [ 40, 50 ] }
// Original matrix: [ [ 999, 2 ], [ 3, 4 ] ]
// Deep copy: [ [ 1, 2 ], [ 3, 888 ] ]
