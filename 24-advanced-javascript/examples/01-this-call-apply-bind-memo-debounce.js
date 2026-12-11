// Topic: this Binding Rules, call/apply/bind, Debounce, Throttle, Memoization
// Environment: Node.js

"use strict";

// 1. call, apply, bind
function introduce(greeting, punctuation) {
  return `${greeting}, I am ${this.name}${punctuation}`;
}
const person = { name: "Vivek" };
console.log("call:", introduce.call(person, "Hello", "!"));
console.log("apply:", introduce.apply(person, ["Hi", "."]));
const boundIntro = introduce.bind(person, "Hey");
console.log("bind:", boundIntro("?"));

// 2. Memoization for pure recursive Fibonacci
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

let fibCalls = 0;
const fastFib = memoize((n) => {
  fibCalls++;
  if (n <= 1) return n;
  return fastFib(n - 1) + fastFib(n - 2);
});
console.log("fastFib(20):", fastFib(20), "| total computations:", fibCalls);

// 3. Debounce & Throttle
function debounce(fn, delay) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, limit) {
  let locked = false;
  return function (...args) {
    if (locked) return;
    fn.apply(this, args);
    locked = true;
    setTimeout(() => {
      locked = false;
    }, limit);
  };
}

const debouncedLog = debounce((msg) => console.log("Debounced:", msg), 15);
debouncedLog("first");
debouncedLog("second (wins)");

const throttledLog = throttle((msg) => console.log("Throttled:", msg), 50);
throttledLog("call 1 (runs)");
throttledLog("call 2 (ignored)");

// Expected Output:
// call: Hello, I am Vivek!
// apply: Hi, I am Vivek.
// bind: Hey, I am Vivek?
// fastFib(20): 6765 | total computations: 21
// Throttled: call 1 (runs)
// Debounced: second (wins)
