// Topic: IIFE, Lexical Scope, Closures, and Loop Closure Trap
// Environment: Node.js
// Preserves & expands legacy 02_Basics_2/9_IIFE.js and 17_Closures_LexicalScoping.js

"use strict";

// 1. IIFE (Immediately Invoked Function Expression)
(function connectDB() {
  console.log("Named IIFE: DB CONNECTED");
})();

((name) => {
  console.log(`Arrow IIFE: DB CONNECTED for ${name}`);
})("Vivek");

// 2. Lexical scoping
function outer() {
  const username = "Vivek";
  function inner() {
    console.log("inner() reads outer username:", username);
  }
  inner();
}
outer();

// 3. Closure with private state (Module/Counter pattern)
function buildCounter(initial = 0) {
  let count = initial; // Enclosed private variable
  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    getCount() {
      return count;
    },
  };
}

const counter = buildCounter();
console.log("Initial:", counter.getCount());
console.log("Inc 1:", counter.increment());
console.log("Inc 2:", counter.increment());
console.log("Dec:", counter.decrement());

// 4. Loop closure trap: var (shared binding) vs let (per-iteration binding)
const varClosures = [];
for (var i = 1; i <= 3; i++) {
  varClosures.push(() => i);
}

const letClosures = [];
for (let j = 1; j <= 3; j++) {
  letClosures.push(() => j);
}

console.log("var loop closures:", varClosures.map((fn) => fn()));
console.log("let loop closures:", letClosures.map((fn) => fn()));

// Expected Output:
// Named IIFE: DB CONNECTED
// Arrow IIFE: DB CONNECTED for Vivek
// inner() reads outer username: Vivek
// Initial: 0
// Inc 1: 1
// Inc 2: 2
// Dec: 1
// var loop closures: [ 4, 4, 4 ]
// let loop closures: [ 1, 2, 3 ]
