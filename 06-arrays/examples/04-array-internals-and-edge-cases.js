// Topic: Array Internals (new Array trap, .length truncation, sparse holes, vacuous truth, flatMap filter+map)
// Environment: Node.js

"use strict";

// 1. `new Array(3)` vs `Array.of(3)` vs `Array.from({ length: 3 })`
const holey = new Array(3);
const single = Array.of(3);
const generated = Array.from({ length: 3 }, (_, idx) => (idx + 1) * 10);
console.log("holey:", holey, "| 0 in holey:", 0 in holey);
console.log("Array.of(3):", single, "| Array.from:", generated);

// 2. `.length` truncation
const items = ["a", "b", "c", "d"];
items.length = 2; // Truncates permanently!
console.log("After length=2:", items);

// 3. `delete arr[i]` trap leaves sparse hole without shifting indices
const letters = ["x", "y", "z"];
delete letters[1];
console.log("After delete letters[1]:", letters, "| length stays:", letters.length);

// 4. Empty array `.every()` vs `.some()` edge case
console.log("[].every(x => x > 10):", [].every((x) => x > 10)); // true (vacuous truth)
console.log("[].some(x => x > 10):", [].some((x) => x > 10));   // false

// 5. `flatMap` as combined filter + map in one pass
const rawInputs = ["10", "bad", "25", ""];
const validNumbers = rawInputs.flatMap((s) => {
  const n = Number(s);
  return s.trim() !== "" && Number.isFinite(n) ? [n] : [];
});
console.log("flatMap parsed numbers:", validNumbers);

// Expected Output:
// holey: [ <3 empty items> ] | 0 in holey: false
// Array.of(3): [ 3 ] | Array.from: [ 10, 20, 30 ]
// After length=2: [ 'a', 'b' ]
// After delete letters[1]: [ 'x', <1 empty item>, 'z' ] | length stays: 3
// [].every(x => x > 10): true
// [].some(x => x > 10): false
// flatMap parsed numbers: [ 10, 25 ]
