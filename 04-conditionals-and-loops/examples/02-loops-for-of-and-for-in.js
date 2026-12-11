// Topic: for, while, do-while, for...of, and for...in
// Environment: Node.js
// Preserves & corrects legacy 02_Basics_2/14_Iterators.js

"use strict";

// 1. Standard for loop
const squares = [];
for (let i = 1; i <= 5; i++) {
  squares.push(i * i);
}
console.log("Squares:", squares);

// 2. while vs do-while (while runs 0+ times; do-while runs at least once)
let remaining = 3;
const countdown = [];
while (remaining > 0) {
  countdown.push(remaining);
  remaining--;
}
console.log("while countdown:", countdown);

let count = 11;
do {
  console.log("do-while ran once with count =", count);
  count++;
} while (count <= 10);

// 3. for...of iterates VALUES of iterables (Array, String, Map, Set)
const map = new Map();
map.set("IN", "India");
map.set("USA", "United States of America");
map.set("FR", "France");
map.set("IN", "India"); // Overwrites duplicate key; Map keys are unique (values may repeat)

for (const [code, country] of map) {
  console.log(`${code} => ${country}`);
}

// 4. for...in iterates ENUMERABLE KEYS of objects (including inherited keys if not guarded)
const languages = {
  js: "JavaScript",
  py: "Python",
  ts: "TypeScript",
};

for (const key in languages) {
  if (Object.hasOwn(languages, key)) {
    console.log(`${key} is shortcut for ${languages[key]}`);
  }
}

// 5. Iterating plain object entries safely with for...of + Object.entries()
for (const [ext, name] of Object.entries(languages)) {
  console.log(`Entry: .${ext} -> ${name}`);
}

// Expected Output:
// Squares: [ 1, 4, 9, 16, 25 ]
// while countdown: [ 3, 2, 1 ]
// do-while ran once with count = 11
// IN => India
// USA => United States of America
// FR => France
// js is shortcut for JavaScript
// py is shortcut for Python
// ts is shortcut for TypeScript
// Entry: .js -> JavaScript
// Entry: .py -> Python
// Entry: .ts -> TypeScript
