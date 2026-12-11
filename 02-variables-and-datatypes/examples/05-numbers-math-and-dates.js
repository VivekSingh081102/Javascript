// Topic: Numbers, NaN, Infinity, Math, and Dates
// Environment: Node.js
// Preserves & fixes legacy 01_Basics_1/8_NumsAndMaths.js and 01_Basics_1/9_DateAndTime.js

"use strict";

// 1. Primitive numbers vs Number methods
const score = 400;
const balance = 100;
console.log("toFixed(2):", balance.toFixed(2));

const price = 123.5557;
console.log("toPrecision(4):", price.toPrecision(4));

const population = 1000000;
console.log("en-US:", population.toLocaleString("en-US"));
console.log("en-IN:", population.toLocaleString("en-IN"));

// 2. NaN & Infinity
console.log("0 / 0:", 0 / 0);
console.log("1 / 0:", 1 / 0);
console.log("NaN === NaN:", NaN === NaN);
console.log('isNaN("abc") [coerces!]:', isNaN("abc"));
console.log('Number.isNaN("abc") [safe]:', Number.isNaN("abc"));
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));
console.log("Number.isFinite(Infinity):", Number.isFinite(Infinity));

// 3. Floating-point precision quirk
console.log("0.1 + 0.2 === 0.3:", 0.1 + 0.2 === 0.3);
console.log("Epsilon comparison:", Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);

// 4. Math utilities & inclusive random integer in [min, max]
console.log("Math.round(6.5):", Math.round(6.5), "Math.floor(5.9):", Math.floor(5.9), "Math.ceil(6.1):", Math.ceil(6.1));
function randomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const sample = randomIntInclusive(10, 20);
console.log("Random [10, 20] in range:", sample >= 10 && sample <= 20);

// 5. Dates (Unix Epoch is January 1, 1970 00:00:00 UTC)
const fixedDate = new Date("2023-01-14T10:30:00Z");
console.log("ISO Date:", fixedDate.toISOString());
console.log("Epoch ms:", fixedDate.getTime());
console.log("Zero-indexed month (+1):", fixedDate.getUTCMonth() + 1);
console.log("UTC Day of month:", fixedDate.getUTCDate());

// Expected Output:
// toFixed(2): 100.00
// toPrecision(4): 123.6
// en-US: 1,000,000
// en-IN: 10,00,000
// 0 / 0: NaN
// 1 / 0: Infinity
// NaN === NaN: false
// isNaN("abc") [coerces!]: true
// Number.isNaN("abc") [safe]: false
// Number.isNaN(NaN): true
// Number.isFinite(Infinity): false
// 0.1 + 0.2 === 0.3: false
// Epsilon comparison: true
// Math.round(6.5): 7 Math.floor(5.9): 5 Math.ceil(6.1): 7
// Random [10, 20] in range: true
// ISO Date: 2023-01-14T10:30:00.000Z
// Epoch ms: 1673692200000
// Zero-indexed month (+1): 1
// UTC Day of month: 14
