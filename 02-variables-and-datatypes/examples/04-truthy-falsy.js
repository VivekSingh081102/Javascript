// Topic: Truthy and Falsy Values
// Environment: Node.js
// Preserves & expands legacy 02_Basics_2/13_TrutthyFalsy.js

"use strict";

// All 8 falsy values in JavaScript (in Node/standard ECMAScript):
const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];

console.log(
  "All 8 falsy check:",
  falsyValues.map((v) => Boolean(v))
);

// Common truthy surprises:
const surprisingTruthies = ["0", "false", " ", [], {}, function () {}];
console.log(
  "Surprising truthies:",
  surprisingTruthies.map((v) => Boolean(v))
);

// Checking empty array and empty object properly:
const userEmails = [];
if (userEmails.length === 0) {
  console.log("Array is empty!");
}

const emptyObj = {};
if (Object.keys(emptyObj).length === 0) {
  console.log("Object is empty!");
}

// Expected Output:
// All 8 falsy check: [
//   false, false,
//   false, false,
//   false, false,
//   false, false
// ]
// Surprising truthies: [ true, true, true, true, true, true ]
// Array is empty!
// Object is empty!
