// Topic: Logical Operators, Short-Circuiting, ??, ?., and Ternary
// Environment: Node.js
// Preserves & expands legacy 02_Basics_2/13_TrutthyFalsy.js (??), 4_Objects2.js (?.), 11_IfElseTernary.js (?:)

"use strict";

// 1. Short-circuit evaluation returns operand value, not always boolean
let sideEffectCalls = 0;
function expensiveCheck() {
  sideEffectCalls++;
  return true;
}

const shortOr = "cached" || expensiveCheck(); // "cached" is truthy -> right side skipped
const shortAnd = false && expensiveCheck();  // false is falsy -> right side skipped
console.log("shortOr:", shortOr, "| shortAnd:", shortAnd, "| calls:", sideEffectCalls);

// 2. Logical OR (||) vs Nullish Coalescing (??)
const itemCount = 0;
console.log("Using || with 0 (buggy default):", itemCount || 10);
console.log("Using ?? with 0 (preserves 0):", itemCount ?? 10);
console.log("Using ?? with null/undefined:", null ?? undefined ?? 25 ?? 50);

// 3. Logical Assignment Operators (ES2021)
const config = { retries: 0, timeout: null };
config.retries ??= 3; // stays 0 because 0 is not nullish
config.timeout ??= 5000; // becomes 5000
console.log("Updated config:", config);

// 4. Optional Chaining (?.)
const user = {
  name: "Vivek",
  address: { city: "Jaipur" },
  greet() {
    return `Hi, ${this.name}`;
  },
};
console.log("City:", user?.address?.city);
console.log("Missing zip:", user?.address?.postal?.zip ?? "N/A");
console.log("Method call:", user.greet?.());
console.log("Missing method call:", user.nonExistent?.());

// 5. Ternary expression
const iceTeaPrice = 100;
const label = iceTeaPrice >= 80 ? "Costly" : "Affordable";
console.log("Ternary label:", label);

// Expected Output:
// shortOr: cached | shortAnd: false | calls: 0
// Using || with 0 (buggy default): 10
// Using ?? with 0 (preserves 0): 0
// Using ?? with null/undefined: 25
// Updated config: { retries: 0, timeout: 5000 }
// City: Jaipur
// Missing zip: N/A
// Method call: Hi, Vivek
// Missing method call: undefined
// Ternary label: Costly
