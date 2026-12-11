// Module 6: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
const uniqueValues = (arr) => [...new Set(arr)];
console.log("Ex 1:", uniqueValues([1, 2, 2, 3, 1, 4]));

// Exercise 2:
const users = [
  { name: "Alice", role: "admin" },
  { name: "Bob", role: "member" },
  { name: "Carol", role: "admin" },
];
const grouped = users.reduce((acc, user) => {
  acc[user.role] ??= [];
  acc[user.role].push(user);
  return acc;
}, {});
console.log("Ex 2:", grouped);

// Exercise 3:
const todos = [
  { id: 1, done: false },
  { id: 2, done: false },
];
const updatedTodos = todos.map((t) => (t.id === 2 ? { ...t, done: true } : t));
console.log("Ex 3:", { originalDone: todos[1].done, updatedDone: updatedTodos[1].done });

// Exercise 4:
const students = [
  { name: "Sam", score: 78 },
  { name: "Riya", score: 95 },
  { name: "Alex", score: 88 },
];
const topTwo = students
  .toSorted((a, b) => b.score - a.score)
  .slice(0, 2)
  .map((s) => s.name);
console.log("Ex 4:", topTwo);

// Exercise 5:
const posts = [{ tags: ["js", "web"] }, { tags: ["js", "node"] }];
const sortedTags = [...new Set(posts.flatMap((p) => p.tags))].toSorted();
console.log("Ex 5:", sortedTags);

// Expected Output:
// Ex 1: [ 1, 2, 3, 4 ]
// Ex 2: {
//   admin: [
//     { name: 'Alice', role: 'admin' },
//     { name: 'Carol', role: 'admin' }
//   ],
//   member: [ { name: 'Bob', role: 'member' } ]
// }
// Ex 3: { originalDone: false, updatedDone: true }
// Ex 4: [ 'Riya', 'Alex' ]
// Ex 5: [ 'js', 'node', 'web' ]
