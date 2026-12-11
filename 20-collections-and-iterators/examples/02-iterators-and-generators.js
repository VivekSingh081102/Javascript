// Topic: Custom Iterables (Symbol.iterator), for...of Internals, Generators (yield, yield*)
// Environment: Node.js

"use strict";

// 1. Custom Iterable Range using Symbol.iterator
const range = {
  from: 1,
  to: 4,
  [Symbol.iterator]() {
    let current = this.from;
    const end = this.to;
    return {
      next() {
        return current <= end ? { value: current++, done: false } : { done: true };
      },
    };
  },
};
console.log("Custom iterable spread:", [...range]);

// 2. Manual simulation of for...of internals
const iterator = range[Symbol.iterator]();
const collected = [];
while (true) {
  const step = iterator.next();
  if (step.done) break;
  collected.push(step.value);
}
console.log("Manual iterator loop:", collected);

// 3. Lazy Infinite Fibonacci Generator
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

function take(iterable, count) {
  const out = [];
  for (const val of iterable) {
    out.push(val);
    if (out.length >= count) break; // Stops generator cleanly!
  }
  return out;
}
console.log("First 7 Fibonacci:", take(fibonacci(), 7));

// 4. Generator delegation with yield*
function* combinedSequence() {
  yield "start";
  yield* [10, 20];
  yield "end";
}
console.log("yield* sequence:", [...combinedSequence()]);

// Expected Output:
// Custom iterable spread: [ 1, 2, 3, 4 ]
// Manual iterator loop: [ 1, 2, 3, 4 ]
// First 7 Fibonacci: [
//   0, 1, 1, 2,
//   3, 5, 8
// ]
// yield* sequence: [ 'start', 10, 20, 'end' ]
