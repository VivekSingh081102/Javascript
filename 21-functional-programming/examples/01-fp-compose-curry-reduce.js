// Topic: FP Composition (pipe/compose), Currying, Partial Application, Immutability, Reduce Depth
// Environment: Node.js

"use strict";

// 1. pipe (left-to-right) & compose (right-to-left)
const pipe = (...fns) => (initial) => fns.reduce((acc, fn) => fn(acc), initial);
const compose = (...fns) => (initial) => fns.reduceRight((acc, fn) => fn(acc), initial);

const trim = (s) => s.trim();
const toLower = (s) => s.toLowerCase();
const replaceSpaces = (s) => s.replace(/\s+/g, "-");

const slugifyPipe = pipe(trim, toLower, replaceSpaces);
const slugifyCompose = compose(replaceSpaces, toLower, trim);

console.log("pipe:", slugifyPipe("  Hello Functional JS  "));
console.log("compose:", slugifyCompose("  Hello Functional JS  "));

// 2. Generic Curry helper (supports f(a, b, c), f(a)(b, c), f(a)(b)(c))
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
}

const formatPrice = curry((currency, decimals, amount) => `${currency}${amount.toFixed(decimals)}`);
const inr = formatPrice("₹")(2);
console.log("Curried INR:", inr(1499.5));
console.log("Curried USD:", formatPrice("$", 2, 49.9));

// 3. Partial Application
function partial(fn, ...presetArgs) {
  return (...laterArgs) => fn(...presetArgs, ...laterArgs);
}
const add = (a, b, c) => a + b + c;
const addTen = partial(add, 10);
console.log("Partial addTen(5, 3):", addTen(5, 3));

// 4. Implementing map and filter via reduce
const mapWithReduce = (arr, fn) =>
  arr.reduce((acc, item, idx) => {
    acc.push(fn(item, idx, arr));
    return acc;
  }, []);

const filterWithReduce = (arr, pred) =>
  arr.reduce((acc, item, idx) => {
    if (pred(item, idx, arr)) acc.push(item);
    return acc;
  }, []);

console.log("mapWithReduce:", mapWithReduce([1, 2, 3], (n) => n * 10));
console.log("filterWithReduce:", filterWithReduce([1, 2, 3, 4], (n) => n % 2 === 0));

// Expected Output:
// pipe: hello-functional-js
// compose: hello-functional-js
// Curried INR: ₹1499.50
// Curried USD: $49.90
// Partial addTen(5, 3): 18
// mapWithReduce: [ 10, 20, 30 ]
// filterWithReduce: [ 2, 4 ]
