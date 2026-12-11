// Topic: Conditionals (if/else if/else, guard clauses) and switch statements
// Environment: Node.js
// Preserves & fixes legacy 02_Basics_2/11_IfElseTernary.js and 12_Switch.js

"use strict";

// 1. Ordered if / else if / else (most specific first)
const score = 85;
let grade;

if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B";
} else if (score >= 70) {
  grade = "C";
} else {
  grade = "Needs Improvement";
}
console.log("Grade:", grade);

// 2. Nested condition vs Guard clauses (flat, readable alternative)
function canAccessAdmin(user) {
  if (user) {
    if (user.role === "admin") {
      return "Nested: Admin granted";
    }
  }
  return "Nested: Denied";
}
console.log(canAccessAdmin({ role: "admin" }));

function checkout(user, cartItems) {
  if (!user) return "Error: Login required";
  if (!user.verified) return "Error: Verify email first";
  if (cartItems.length === 0) return "Error: Cart is empty";
  return `Order confirmed for ${user.name} (${cartItems.length} items)`;
}

console.log(checkout({ name: "Vivek", verified: true }, ["Book", "Pen"]));

// 3. switch uses strict equality (===) and supports intentional grouped fall-through
const month = 3;
switch (month) {
  case 1:
    console.log("January");
    break;
  case 2:
    console.log("February");
    break;
  case 3:
    console.log("March");
    break;
  default:
    console.log("Other month");
}

function getDayType(day) {
  switch (day) {
    case "Saturday":
    case "Sunday": // Grouped cases share one handler
      return "Weekend";
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
      return "Weekday";
    default:
      return "Unknown day";
  }
}
console.log("Saturday is:", getDayType("Saturday"));

// Expected Output:
// Grade: B
// Nested: Admin granted
// Order confirmed for Vivek (2 items)
// March
// Saturday is: Weekend
