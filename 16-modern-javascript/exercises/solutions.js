// Module 16: Exercise Solutions (Executable)
// Environment: Node.js 22+

"use strict";

// Exercise 1:
const letters = ["a", "b", "c", "d"];
const replaced = letters.with(2, "Z");
console.log("Ex 1:", { letters, replaced });

// Exercise 2:
const parity = Object.groupBy([1, 2, 3, 4, 5, 6], (n) => (n % 2 === 0 ? "even" : "odd"));
console.log("Ex 2:", { even: parity.even, odd: parity.odd });

// Exercise 3:
const obj = { user: { name: "" } };
const userName = obj?.user?.name ?? "Anon";
console.log("Ex 3:", JSON.stringify(userName));

// Exercise 4:
function createSignal() {
  const { promise, resolve } = Promise.withResolvers();
  return { wait: () => promise, trigger: resolve };
}
const sig = createSignal();
sig.wait().then((val) => console.log("Ex 4 signal:", val));
sig.trigger("ready");

// Expected Output:
// Ex 1: { letters: [ 'a', 'b', 'c', 'd' ], replaced: [ 'a', 'b', 'Z', 'd' ] }
// Ex 2: { even: [ 2, 4, 6 ], odd: [ 1, 3, 5 ] }
// Ex 3: ""
// Ex 4 signal: ready
