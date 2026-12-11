// Topic: Object Literals, Symbols, Destructuring, Spread, Inspection, Object.hasOwn
// Environment: Node.js
// Preserves & fixes legacy 02_Basics_2/3_Objects.js, 4_Objects2.js, 5_Objects3.js

"use strict";

const mySym = Symbol("key1");

const jsUser = {
  name: "Vivek",
  "full name": "Vivek Singh",
  [mySym]: "myKey1", // Computed Symbol key
  age: 18,
  location: "Jaipur",
  email: "viveksingh@gmail.com",
  isLoggedIn: false,
  greeting() {
    return `Hello JS User, ${this.name}`;
  },
};

console.log("Dot access:", jsUser.email);
console.log("Bracket access (spaces):", jsUser["full name"]);
console.log("Symbol access:", jsUser[mySym]);
console.log("Method call:", jsUser.greeting());

// Object Destructuring with rename & default value
const course = {
  courseName: "JavaScript Mastery",
  price: 999,
  courseInstructor: "Hitesh Sir",
};
const { courseInstructor: instructor, rating = 5 } = course;
console.log({ instructor, rating });

// Merging with spread (shallow) vs Object.assign
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 99, c: 3 };
const merged = { ...obj1, ...obj2 };
const assigned = Object.assign({}, obj1, obj2);
console.log("Merged:", merged, "| Object.assign matches:", JSON.stringify(merged) === JSON.stringify(assigned));

// Nested object + Inspection & safe own-property checks
const regularUser = { email: "v@dev.io", fullName: { first: "Vivek", last: "Singh" } };
console.log("Nested:", regularUser.fullName.last);
console.log("Keys:", Object.keys(obj1), "| Values:", Object.values(obj1));
console.log("Entries:", Object.entries(obj1), "| fromEntries:", Object.fromEntries([["x", 10]]));
console.log("Object.hasOwn(jsUser, 'email'):", Object.hasOwn(jsUser, "email"));

const dict = Object.create(null); // null-prototype object
dict.token = "abc";
console.log("Object.hasOwn on null-proto:", Object.hasOwn(dict, "token"));

// Expected Output:
// Dot access: viveksingh@gmail.com
// Bracket access (spaces): Vivek Singh
// Symbol access: myKey1
// Method call: Hello JS User, Vivek
// { instructor: 'Hitesh Sir', rating: 5 }
// Merged: { a: 1, b: 99, c: 3 } | Object.assign matches: true
// Nested: Singh
// Keys: [ 'a', 'b' ] | Values: [ 1, 2 ]
// Entries: [ [ 'a', 1 ], [ 'b', 2 ] ] | fromEntries: { x: 10 }
// Object.hasOwn(jsUser, 'email'): true
// Object.hasOwn on null-proto: true
