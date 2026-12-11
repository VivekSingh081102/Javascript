// Topic: Value Copy (Primitives) vs Shared Reference Copy (Objects)
// Environment: Node.js
// Preserves & clarifies legacy 01_Basics_1/6_memory.js

"use strict";

// 1. Primitive value copy (independent copies)
let myYoutubeMain = "Ballestico";
let anotherName = myYoutubeMain;
anotherName = "Brooklyn";

console.log("Original primitive:", myYoutubeMain);
console.log("Copied primitive:", anotherName);

// 2. Object reference copy (both variables hold a reference to the same object)
const userOne = {
  email: "user@gmail.com",
  upi: "user@ybl",
};

const userTwo = userOne; // Reference value copied
userTwo.email = "something@gmail.com"; // Mutates shared object

console.log("userOne.email after mutating userTwo:", userOne.email);
console.log("userTwo.email:", userTwo.email);

// 3. Proof JS is pass-by-value (reassigning parameter does NOT rebind caller variable)
function tryReassign(obj) {
  obj.email = "mutated@gmail.com"; // Mutates caller's object
  obj = { email: "new-object@gmail.com" }; // Reassigns local parameter only
  return obj;
}

const returned = tryReassign(userOne);
console.log("userOne.email after tryReassign:", userOne.email);
console.log("returned.email:", returned.email);

// Expected Output:
// Original primitive: Ballestico
// Copied primitive: Brooklyn
// userOne.email after mutating userTwo: something@gmail.com
// userTwo.email: something@gmail.com
// userOne.email after tryReassign: mutated@gmail.com
// returned.email: new-object@gmail.com
