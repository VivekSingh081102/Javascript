// Topic: Declarations, Expressions, Arrow Functions, Parameters, Hoisting
// Environment: Node.js
// Preserves & expands legacy 02_Basics_2/6_Function.js, 7_ScopeOfFunction.js, 8_ArrowFunction.js

"use strict";

// 1. Function declaration is hoisted completely
console.log("Hoisted addOne(5):", addOne(5));
function addOne(num) {
  return num + 1;
}

// 2. Function expression is NOT callable before initialization
// addTwo(5); // ReferenceError (TDZ)
const addTwo = function (num) {
  return num + 2;
};
console.log("Expression addTwo(5):", addTwo(5));

// 3. Default parameters + Rest parameters
function createOrderSummary(customer = "Guest", ...prices) {
  const total = prices.reduce((sum, price) => sum + price, 0);
  return `${customer} ordered ${prices.length} item(s) totaling $${total}`;
}
console.log(createOrderSummary(undefined, 100, 200, 300));
console.log(createOrderSummary("Vivek", 99, 49));

// 4. Arrow functions: implicit return & returning an object literal
const multiply = (a, b) => a * b;
const makeUser = (username) => ({ username, active: true });
console.log("multiply(3, 4):", multiply(3, 4));
console.log("makeUser:", makeUser("Vivek"));

// 5. `this` in regular method vs arrow function
const account = {
  username: "Vivek",
  welcomeRegular() {
    return `Welcome, ${this.username}`;
  },
  welcomeNestedArrow() {
    // Arrow inherits `this` lexically from `welcomeNestedArrow`
    const format = () => `Nested arrow sees: ${this.username}`;
    return format();
  },
};
console.log(account.welcomeRegular());
console.log(account.welcomeNestedArrow());

// Expected Output:
// Hoisted addOne(5): 6
// Expression addTwo(5): 7
// Guest ordered 3 item(s) totaling $600
// Vivek ordered 2 item(s) totaling $148
// multiply(3, 4): 12
// makeUser: { username: 'Vivek', active: true }
// Welcome, Vivek
// Nested arrow sees: Vivek
