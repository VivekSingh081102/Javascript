// Topic: All 7 Primitive Types, Reference Types, and typeof Quirks
// Environment: Node.js
// Preserves & expands legacy 01_Basics_1/3_dataTypes.js

"use strict";

// 7 Primitive Data Types:
const userName = "Vivek"; // 1. String
const age = 22; // 2. Number (safe exact integers up to 2^53 - 1)
const isLoggedIn = false; // 3. Boolean
let notAssigned; // 4. Undefined
const emptyValue = null; // 5. Null (intentional absence of value)
const bigNumber = 324635478265987654321n; // 6. BigInt
const id1 = Symbol("123"); // 7. Symbol
const id2 = Symbol("123");

console.log("Symbols with same description are unique:", id1 === id2);

// Non-Primitive (Reference) Data Types:
const heroes = ["Shaktimaan", "Nagraaj", "Doga"];
const myObject = { name: "Vivek", age: 22 };
const myFunction = function () {
  return "Hello World!";
};

// typeof checks & famous quirks:
console.log("typeof userName:", typeof userName);
console.log("typeof age:", typeof age);
console.log("typeof isLoggedIn:", typeof isLoggedIn);
console.log("typeof notAssigned:", typeof notAssigned);
console.log("typeof emptyValue (quirk!):", typeof emptyValue); // "object"
console.log("typeof bigNumber:", typeof bigNumber);
console.log("typeof id1:", typeof id1);
console.log("typeof NaN (quirk!):", typeof NaN); // "number"
console.log("typeof heroes:", typeof heroes, "| Array.isArray:", Array.isArray(heroes));
console.log("typeof myObject:", typeof myObject);
console.log("typeof myFunction:", typeof myFunction);

// Safe Integer limits:
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("Precision loss beyond MAX_SAFE_INTEGER:", 9007199254740992 === 9007199254740993);
console.log("BigInt keeps precision:", 9007199254740992n === 9007199254740993n);

// Expected Output:
// Symbols with same description are unique: false
// typeof userName: string
// typeof age: number
// typeof isLoggedIn: boolean
// typeof notAssigned: undefined
// typeof emptyValue (quirk!): object
// typeof bigNumber: bigint
// typeof id1: symbol
// typeof NaN (quirk!): number
// typeof heroes: object | Array.isArray: true
// typeof myObject: object
// typeof myFunction: function
// MAX_SAFE_INTEGER: 9007199254740991
// Precision loss beyond MAX_SAFE_INTEGER: true
// BigInt keeps precision: false
