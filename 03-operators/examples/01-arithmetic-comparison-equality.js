// Topic: Arithmetic, Unary, Increment/Decrement, Comparison, and Equality
// Environment: Node.js
// Preserves & expands legacy 01_Basics_1/4_conversionOperation.js (operators) and 5_comparison.js

"use strict";

// 1. Arithmetic, Compound Assignment & Unary Operators
let score = 10;
score += 5;  // 15
score *= 2;  // 30
const tempObj = { temp: 1, keep: 2 };
delete tempObj.temp;
console.log("score:", score, "| unary neg:", -score, "| delete result:", tempObj);
console.log("2 ** 3:", 2 ** 3);
console.log("7 % 3:", 7 % 3, "| -7 % 3:", -7 % 3);

// 2. Prefix vs Postfix increment
let x = 5;
const post = x++; // returns 5, then x becomes 6
const pre = ++x;  // x becomes 7, then returns 7
console.log("post:", post, "pre:", pre, "final x:", x);

// 3. Equality: == vs === vs Object.is
console.log('"2" == 2:', "2" == 2);
console.log('"2" === 2:', "2" === 2);
console.log("NaN === NaN:", NaN === NaN);
console.log("Object.is(NaN, NaN):", Object.is(NaN, NaN));
console.log("+0 === -0:", +0 === -0);
console.log("Object.is(+0, -0):", Object.is(+0, -0));

// 4. Null comparison quirks
console.log("null > 0:", null > 0);
console.log("null == 0:", null == 0);
console.log("null >= 0:", null >= 0);

// 5. Chained comparison trap
console.log("3 > 2 > 1 (trap!):", 3 > 2 > 1);
console.log("3 > 2 && 2 > 1 (correct):", 3 > 2 && 2 > 1);

// Expected Output:
// score: 30 | unary neg: -30 | delete result: { keep: 2 }
// 2 ** 3: 8
// 7 % 3: 1 | -7 % 3: -1
// post: 5 pre: 7 final x: 7
// "2" == 2: true
// "2" === 2: false
// NaN === NaN: false
// Object.is(NaN, NaN): true
// +0 === -0: true
// Object.is(+0, -0): false
// null > 0: false
// null == 0: false
// null >= 0: true
// 3 > 2 > 1 (trap!): false
// 3 > 2 && 2 > 1 (correct): true
