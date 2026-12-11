// Topic: Map, Set, WeakMap, WeakSet
// Environment: Node.js 22+

"use strict";

// 1. Map with object keys
const requestCounts = new Map();
const clientA = { ip: "10.0.0.1" };
const clientB = { ip: "10.0.0.2" };

requestCounts.set(clientA, 3);
requestCounts.set(clientB, 1);
console.log("Map size:", requestCounts.size, "| clientA count:", requestCounts.get(clientA));

// 2. Set & ES2025 Set operations
const backendTags = new Set(["node", "sql", "api"]);
const frontendTags = new Set(["js", "css", "api"]);

console.log("Intersection:", [...backendTags.intersection(frontendTags)]);
console.log("Union:", [...backendTags.union(frontendTags)]);
console.log("Difference (backend - frontend):", [...backendTags.difference(frontendTags)]);

// 3. WeakSet for cycle/visited tracking without leaking memory
function hasVisited(visitedSet, node) {
  if (visitedSet.has(node)) return true;
  visitedSet.add(node);
  return false;
}
const visited = new WeakSet();
const node1 = { id: 1 };
console.log("First visit:", hasVisited(visited, node1));
console.log("Second visit:", hasVisited(visited, node1));

// Expected Output:
// Map size: 2 | clientA count: 3
// Intersection: [ 'api' ]
// Union: [ 'node', 'sql', 'api', 'js', 'css' ]
// Difference (backend - frontend): [ 'node', 'sql' ]
// First visit: false
// Second visit: true
