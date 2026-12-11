// Topic: Custom Polyfills (myMap, myFilter, myReduce, myBind, myPromiseAll) & Custom Deep Clone
// Environment: Node.js

"use strict";

// 1. Custom map, filter, reduce (implemented as standalone utilities / prototype demos)
function myMap(arr, callback, thisArg) {
  const result = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) result[i] = callback.call(thisArg, arr[i], i, arr);
  }
  return result;
}

function myFilter(arr, predicate, thisArg) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (i in arr && predicate.call(thisArg, arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }
  return result;
}

function myReduce(arr, reducer, initialValue) {
  if (arr.length === 0 && arguments.length < 3) {
    throw new TypeError("Reduce of empty array with no initial value");
  }
  let acc = arguments.length >= 3 ? initialValue : arr[0];
  let startIndex = arguments.length >= 3 ? 0 : 1;
  for (let i = startIndex; i < arr.length; i++) {
    if (i in arr) acc = reducer(acc, arr[i], i, arr);
  }
  return acc;
}

console.log("myMap:", myMap([1, 2, 3], (n) => n * 2));
console.log("myFilter:", myFilter([1, 2, 3, 4], (n) => n % 2 === 0));
console.log("myReduce:", myReduce([1, 2, 3, 4], (a, b) => a + b, 0));

// 2. Custom bind polyfill
function myBind(fn, context, ...presetArgs) {
  return function (...laterArgs) {
    return fn.apply(context, [...presetArgs, ...laterArgs]);
  };
}
const greet = function (hi, name) {
  return `${hi}, ${name} from ${this.city}`;
};
const boundGreet = myBind(greet, { city: "Jaipur" }, "Namaste");
console.log("myBind:", boundGreet("Vivek"));

// 3. Custom Promise.all polyfill
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const items = Array.from(promises);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let completed = 0;
    items.forEach((p, idx) => {
      Promise.resolve(p).then((val) => {
        results[idx] = val;
        completed++;
        if (completed === items.length) resolve(results);
      }, reject);
    });
  });
}
myPromiseAll([Promise.resolve(10), 20, Promise.resolve(30)]).then((res) =>
  console.log("myPromiseAll:", res)
);

// 4. Deep Clone handling Dates, Arrays, Objects, and Circular References
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== "object") return value;
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);
  if (seen.has(value)) return seen.get(value);

  const clone = Array.isArray(value) ? [] : {};
  seen.set(value, clone);
  for (const key of Reflect.ownKeys(value)) {
    clone[key] = deepClone(value[key], seen);
  }
  return clone;
}

const orig = { a: 1, date: new Date(0) };
orig.self = orig;
const cloned = deepClone(orig);
console.log("deepClone circular preserved:", cloned !== orig && cloned.self === cloned);

// Expected Output:
// myMap: [ 2, 4, 6 ]
// myFilter: [ 2, 4 ]
// myReduce: 10
// myBind: Namaste, Vivek from Jaipur
// deepClone circular preserved: true
// myPromiseAll: [ 10, 20, 30 ]
