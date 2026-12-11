// Module 1: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 3 fix:
function getItems() {
  return [1, 2, 3];
}
console.log("Exercise 3:", getItems());

// Exercise 5:
try {
  undeclaredVar = "oops";
} catch (error) {
  console.log("Exercise 5a:", error.name);
}

const appConfig = Object.freeze({ version: 1 });
try {
  appConfig.version = 2;
} catch (error) {
  console.log("Exercise 5b:", error.name);
}

// Expected Output:
// Exercise 3: [ 1, 2, 3 ]
// Exercise 5a: ReferenceError
// Exercise 5b: TypeError
