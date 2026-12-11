// Topic: Default Parameter Edge Cases, Independent Closures, Named Expressions & Recursion Guard
// Environment: Node.js

"use strict";

// 1. Default parameter triggers on `undefined`, NOT `null` or `0`
function greet(name = "Guest", retries = 3) {
  return `Hello ${name}, retries=${retries}`;
}
console.log("undefined triggers default:", greet(undefined, undefined));
console.log("null does NOT trigger default:", greet(null, 0));

// 2. Fresh default array created on EVERY call (unlike Python mutable default trap!)
function appendItem(item, list = []) {
  list.push(item);
  return list;
}
console.log("Call 1:", appendItem("a"));
console.log("Call 2 (fresh array):", appendItem("b"));

// 3. Two independent closures from the same factory
function createStepCounter(step = 1) {
  let value = 0;
  return () => {
    value += step;
    return value;
  };
}
const byTwo = createStepCounter(2);
const byFive = createStepCounter(5);
console.log("byTwo:", byTwo(), byTwo(), "| byFive:", byFive(), byFive());

// 4. Named function expression survives outer variable reassignment
let calcFact = function factorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
};
const alias = calcFact;
calcFact = null; // Even after nulling outer variable, `factorial` inside still works!
console.log("Named expression alias(5):", alias(5));

// Expected Output:
// undefined triggers default: Hello Guest, retries=3
// null does NOT trigger default: Hello null, retries=0
// Call 1: [ 'a' ]
// Call 2 (fresh array): [ 'b' ]
// byTwo: 2 4 | byFive: 5 10
// Named expression alias(5): 120
