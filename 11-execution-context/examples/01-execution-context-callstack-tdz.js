// Topic: Execution Context (Creation & Execution Phases), Call Stack, Hoisting, TDZ
// Environment: Node.js
// Replaces & fixes broken legacy 02_Basics_2/10_JSExecutionContext.js

"use strict";

// 1. Creation Phase vs Execution Phase walkthrough
const val1 = 10;
const val2 = 5;

function addNum(num1, num2) {
  const total = num1 + num2;
  return total;
}

const result1 = addNum(val1, val2);
const result2 = addNum(10, 3);
console.log({ result1, result2 });

// 2. Call Stack visualization
function third() {
  return "third";
}
function second() {
  return "second -> " + third();
}
function first() {
  return "first -> " + second();
}
console.log("Call stack chain:", first());

// 3. Hoisting: `var` vs `let`/`const` (TDZ) vs `function` declaration
console.log("Hoisted var before assignment:", hoistedVar); // undefined
var hoistedVar = "assigned later";

console.log("Hoisted function call:", hoistedFn());
function hoistedFn() {
  return "I was available in Creation Phase!";
}

// Proof that `let` IS hoisted (into TDZ) and shadows outer variables:
const shadow = "outer";
{
  try {
    // Accessing `shadow` here sees the inner block's uninitialized `let shadow` (TDZ), NOT "outer"!
    console.log(shadow);
  } catch (err) {
    console.log("TDZ proof:", err.name, "-", err.message);
  }
  const shadow = "inner";
  console.log("After initialization:", shadow);
}

// Expected Output:
// { result1: 15, result2: 13 }
// Call stack chain: first -> second -> third
// Hoisted var before assignment: undefined
// Hoisted function call: I was available in Creation Phase!
// TDZ proof: ReferenceError - Cannot access 'shadow' before initialization
// After initialization: inner
