// Topic: Array Creation, push/pop/shift/unshift, slice vs splice, concat, join
// Environment: Node.js
// Preserves & fixes legacy 02_Basics_2/1_Arrays.js and 2_Arrays2.js

"use strict";

// 1. Creation & Static Helpers
const myArr = [0, 1, 2, 3, 4, 5];
console.log("Array.isArray('Vivek'):", Array.isArray("Vivek"));
console.log("Array.from('Vivek'):", Array.from("Vivek"));
console.log("Array.from({ name: 'Vivek' }):", Array.from({ name: "Vivek" })); // [] (not iterable/array-like)
console.log("Array.of(100, 200, 300):", Array.of(100, 200, 300));

// 2. push/pop (end) and unshift/shift (start)
const stack = [1, 2, 3];
stack.push(4);       // [1, 2, 3, 4]
const popped = stack.pop(); // 4
stack.unshift(0);    // [0, 1, 2, 3]
const shifted = stack.shift(); // 0 (shift takes no arguments)
console.log({ stack, popped, shifted });

// 3. slice (non-mutating) vs splice (mutating: start, deleteCount, ...insertItems)
const original = [10, 20, 30, 40, 50];
const sliced = original.slice(1, 3); // indices 1 and 2 -> [20, 30]
console.log("After slice(1,3):", { sliced, original });

const spliced = original.splice(1, 3, 99); // deletes 3 items starting at index 1, inserts 99
console.log("After splice(1,3,99):", { spliced, original });

// 4. Combining arrays safely (concat & spread) vs nested push pitfall
const marvel = ["Thor", "Ironman", "Spiderman"];
const dc = ["Superman", "Flash", "Batman"];
console.log("concat:", marvel.concat(dc));
console.log("spread:", [...marvel, ...dc]);
console.log("join(' | '):", dc.join(" | "));

// Expected Output:
// Array.isArray('Vivek'): false
// Array.from('Vivek'): [ 'V', 'i', 'v', 'e', 'k' ]
// Array.from({ name: 'Vivek' }): []
// Array.of(100, 200, 300): [ 100, 200, 300 ]
// { stack: [ 1, 2, 3 ], popped: 4, shifted: 0 }
// After slice(1,3): { sliced: [ 20, 30 ], original: [ 10, 20, 30, 40, 50 ] }
// After splice(1,3,99): { spliced: [ 20, 30, 40 ], original: [ 10, 99, 50 ] }
// concat: [ 'Thor', 'Ironman', 'Spiderman', 'Superman', 'Flash', 'Batman' ]
// spread: [ 'Thor', 'Ironman', 'Spiderman', 'Superman', 'Flash', 'Batman' ]
// join(' | '): Superman | Flash | Batman
