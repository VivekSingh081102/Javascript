// Topic: Modern ECMAScript Features (ES2020–ES2024+)
// Environment: Node.js 22+ (verified on Node v25.6.1)

"use strict";

// 1. Numeric separators & BigInt (ES2020/ES2021)
const annualBudget = 1_500_000;
console.log("Numeric separator:", annualBudget);

// 2. Enhanced object literals + shorthand + computed keys
const key = "status";
const service = {
  name: "Billing",
  [key]: "healthy",
  ping() {
    return `${this.name}: ${this[key]}`;
  },
};
console.log(service.ping());

// 3. Immutable Array methods (ES2023): with(), toSorted(), toReversed(), toSpliced()
const scores = [40, 10, 30, 20];
console.log("scores.with(1, 99):", scores.with(1, 99));
console.log("scores.toSorted():", scores.toSorted((a, b) => a - b));
console.log("Original scores unchanged:", scores);

// 4. Object.groupBy (ES2024)
const tasks = [
  { title: "Write tests", done: true },
  { title: "Deploy app", done: false },
  { title: "Review PR", done: true },
];
const grouped = Object.groupBy(tasks, (t) => (t.done ? "completed" : "pending"));
console.log("Completed count:", grouped.completed.length, "| Pending count:", grouped.pending.length);

// 5. Promise.withResolvers (ES2024)
function createDeferred() {
  return Promise.withResolvers();
}
const deferred = createDeferred();
deferred.resolve("Resolved externally!");
deferred.promise.then((msg) => console.log("withResolvers:", msg));

// Expected Output:
// Numeric separator: 1500000
// Billing: healthy
// scores.with(1, 99): [ 40, 99, 30, 20 ]
// scores.toSorted(): [ 10, 20, 30, 40 ]
// Original scores unchanged: [ 40, 10, 30, 20 ]
// Completed count: 2 | Pending count: 1
// withResolvers: Resolved externally!
