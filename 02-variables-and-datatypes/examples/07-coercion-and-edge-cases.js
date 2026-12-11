// Topic: Edge Cases in Coercion, Wrapper Objects, BigInt, Symbols, and Reference Equality
// Environment: Node.js

"use strict";

// 1. Wrapper object pitfall (why you NEVER use `new Boolean(false)` or `new Number(5)`)
const wrappedFalse = new Boolean(false);
console.log("typeof new Boolean(false):", typeof wrappedFalse);
console.log("Is new Boolean(false) truthy?!:", Boolean(wrappedFalse)); // true because objects are always truthy!

// 2. Object equality is by reference, NOT structure
const a = { id: 1 };
const b = { id: 1 };
const c = a;
console.log("a === b (two objects):", a === b);
console.log("a === c (same reference):", a === c);

// 3. Array + Array / Object coercion curiosities (and why explicit conversion matters)
console.log("[] + []:", JSON.stringify([] + [])); // "" (both convert to "")
console.log("Number([]):", Number([]), "| Number([5]):", Number([5]), "| Number([1,2]):", Number([1, 2]));

// 4. BigInt cannot mix directly with Number
const big = 100n;
console.log("BigInt + BigInt:", big + 50n);
try {
  // @ts-ignore intentional TypeError demo
  console.log(big + 50);
} catch (err) {
  console.log("Mixing BigInt and Number:", err.name, "-", err.message);
}

// 5. parseInt vs Number() edge cases
console.log('Number("42px"):', Number("42px"), '| parseInt("42px", 10):', Number.parseInt("42px", 10));
console.log('Number(""):', Number(""), '| parseInt("", 10):', Number.parseInt("", 10));

// Expected Output:
// typeof new Boolean(false): object
// Is new Boolean(false) truthy?!: true
// a === b (two objects): false
// a === c (same reference): true
// [] + []: ""
// Number([]): 0 | Number([5]): 5 | Number([1,2]): NaN
// BigInt + BigInt: 150n
// Mixing BigInt and Number: TypeError - Cannot mix BigInt and other types, use explicit conversions
// Number("42px"): NaN | parseInt("42px", 10): 42
// Number(""): 0 | parseInt("", 10): NaN
