// Module 3: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
console.log("Ex 1:", 0 == "", 0 === "", null == undefined, null === undefined, Object.is(-0, +0));

// Exercise 2:
function createUserConfig(overrides) {
  return {
    retries: overrides?.retries ?? 3,
    timeout: overrides?.timeout ?? 5000,
    debug: overrides?.debug ?? false,
  };
}
console.log("Ex 2:", createUserConfig({ retries: 0, debug: false }));

// Exercise 3:
const ROLE_VIEW = 1;
const ROLE_EDIT = 2;
const ROLE_ADMIN = 4;
const addRole = (mask, role) => mask | role;
const hasRole = (mask, role) => (mask & role) === role;

let userMask = addRole(ROLE_VIEW, ROLE_EDIT);
console.log("Ex 3:", hasRole(userMask, ROLE_EDIT), hasRole(userMask, ROLE_ADMIN));

// Exercise 4:
let a = 1;
let b = a++ + ++a;
console.log("Ex 4:", { a, b });

// Expected Output:
// Ex 1: true false true false false
// Ex 2: { retries: 0, timeout: 5000, debug: false }
// Ex 3: true false
// Ex 4: { a: 3, b: 4 }
