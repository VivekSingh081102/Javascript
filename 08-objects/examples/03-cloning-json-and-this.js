// Topic: Shallow vs Deep Cloning, JSON.stringify/parse Edge Cases, and `this`
// Environment: Node.js

"use strict";

// 1. JSON edge cases vs structuredClone
const original = {
  name: "Vivek",
  createdAt: new Date("2025-01-01T00:00:00Z"),
  optionalNote: undefined, // Dropped by JSON.stringify!
  nested: { score: 10 },
};

const jsonCloned = JSON.parse(JSON.stringify(original));
const deepCloned = structuredClone(original);

deepCloned.nested.score = 99;
console.log("Original nested.score:", original.nested.score);
console.log("jsonCloned createdAt type:", typeof jsonCloned.createdAt, "| has optionalNote:", "optionalNote" in jsonCloned);
console.log("structuredClone createdAt instanceof Date:", deepCloned.createdAt instanceof Date);

// 2. `this` in object method vs extracted function
const user = {
  name: "Vivek",
  speak() {
    return `I am ${this.name}`;
  },
};
console.log("Method call:", user.speak());
const detachedSpeak = user.speak;
try {
  detachedSpeak();
} catch (err) {
  console.log("Detached call `this` is undefined:", err.name);
}

// Expected Output:
// Original nested.score: 10
// jsonCloned createdAt type: string | has optionalNote: false
// structuredClone createdAt instanceof Date: true
// Method call: I am Vivek
// Detached call `this` is undefined: TypeError
