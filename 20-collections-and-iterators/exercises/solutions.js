// Module 20: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
function wordFreq(text) {
  const map = new Map();
  for (const word of text.toLowerCase().split(/\s+/)) {
    if (!word) continue;
    map.set(word, (map.get(word) ?? 0) + 1);
  }
  return map;
}
console.log("Ex 1:", Object.fromEntries(wordFreq("JS is great and js is fast")));

// Exercise 2:
function* chunk(arr, size) {
  for (let i = 0; i < arr.length; i += size) {
    yield arr.slice(i, i + size);
  }
}
console.log("Ex 2:", [...chunk([1, 2, 3, 4, 5], 2)]);

// Exercise 3:
function* walkTree(node) {
  yield node.value;
  for (const child of node.children ?? []) {
    yield* walkTree(child);
  }
}
const tree = {
  value: "root",
  children: [{ value: "A", children: [{ value: "A1" }] }, { value: "B" }],
};
console.log("Ex 3:", [...walkTree(tree)]);

// Exercise 4:
function detectCycle(obj, seen = new WeakSet()) {
  if (obj === null || typeof obj !== "object") return false;
  if (seen.has(obj)) return true;
  seen.add(obj);
  return Object.values(obj).some((val) => detectCycle(val, seen));
}
const cyclic = { name: "node" };
cyclic.self = cyclic;
console.log("Ex 4 cycle detected:", detectCycle(cyclic), "| non-cyclic:", detectCycle({ a: { b: 1 } }));

// Expected Output:
// Ex 1: { js: 2, is: 2, great: 1, and: 1, fast: 1 }
// Ex 2: [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]
// Ex 3: [ 'root', 'A', 'A1', 'B' ]
// Ex 4 cycle detected: true | non-cyclic: false
