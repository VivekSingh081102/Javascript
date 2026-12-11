// Topic: var, let, const, Scope, and Reassignment
// Environment: Node.js
// Preserves & fixes legacy 01_Basics_1/2_Variables.js (which threw ReferenceError on undeclared accountCity)

"use strict";

// 1. const: cannot be reassigned, must be initialized immediately
const accountId = 1444553;

// 2. let: block-scoped, can be reassigned, can be declared without initial value
let accountEmail = "something@gmail.com";
let accountCity = "Jaipur"; // Properly declared with `let` (safe in strict mode)
let accountState; // undefined

accountEmail = "new@gmail.com";
accountCity = "Bengaluru";

console.log("Account ID:", accountId);
console.table([{ accountId, accountEmail, accountCity, accountState }]);

// 3. Block scope: `let` and `const` stay inside `{ ... }`, whereas `var` leaks out
{
  const blockSecret = "inside-block";
  let blockUser = "Vivek";
  var leakedVar = "I escaped the block!";
}

console.log("leakedVar outside block:", leakedVar);
// console.log(blockSecret); // ReferenceError
// console.log(blockUser);   // ReferenceError

// 4. `const` with objects: binding is constant, properties are still mutable
const profile = { name: "Vivek", role: "Learner" };
profile.role = "Engineer"; // Allowed!
console.log("Mutated const object:", profile);

// 5. Dynamic typing: variables hold values of any type at runtime
let dynamicValue = 42;
const type1 = typeof dynamicValue;
dynamicValue = "forty-two";
const type2 = typeof dynamicValue;
console.log("Dynamic typing:", type1, "->", type2);

// Expected Output:
// Account ID: 1444553
// ┌─────────┬───────────┬─────────────────┬─────────────┬──────────────┐
// │ (index) │ accountId │ accountEmail    │ accountCity │ accountState │
// ├─────────┼───────────┼─────────────────┼─────────────┼──────────────┤
// │ 0       │ 1444553   │ 'new@gmail.com' │ 'Bengaluru' │ undefined    │
// └─────────┴───────────┴─────────────────┴─────────────┴──────────────┘
// leakedVar outside block: I escaped the block!
// Mutated const object: { name: 'Vivek', role: 'Engineer' }
// Dynamic typing: number -> string
