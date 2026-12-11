# JavaScript Interview Preparation Guide

A high-yield revision handbook covering conceptual questions, output-prediction traps, live coding/polyfill drills, and system/browser architecture topics.

---

## 1. High-Frequency Conceptual Questions

1. **Difference between `var`, `let`, and `const`?**  
   Function scope + `undefined` hoisting (`var`) vs block scope + Temporal Dead Zone (`let`/`const`). `const` prevents binding reassignment, not object mutation.
2. **Explain Hoisting and the Temporal Dead Zone (TDZ).**  
   During the Execution Context Creation Phase, declarations are registered in the Environment Record. Function declarations are fully initialized; `var` initializes to `undefined`; `let`/`const`/`class` remain uninitialized in the TDZ until their line executes (`ReferenceError` if accessed early).
3. **What is a Closure and how does it work internally?**  
   An inner function retaining a `[[Environment]]` link to its outer Lexical Environment on the heap after the outer function pops off the Call Stack. Used for private state, currying, debounce/throttle, memoization.
4. **How do `==`, `===`, and `Object.is()` differ?**  
   `==` coerces operands; `===` requires matching type and value (`NaN === NaN` is `false`, `+0 === -0` is `true`); `Object.is()` treats `NaN` as equal to `NaN` and `+0` as distinct from `-0`.
5. **Explain the Event Loop, Call Stack, Microtasks, and Macrotasks.**  
   Sync code runs on the Call Stack -> once empty, the Microtask Queue (`Promise.then`, `await`, `queueMicrotask`) drains completely -> one Macrotask (`setTimeout`, I/O) runs -> repeat.
6. **Explain JavaScript's 4 `this` binding rules.**  
   In priority order: `new` binding -> explicit (`call`/`apply`/`bind`) -> implicit (`obj.fn()`) -> default (`undefined` in strict mode, `globalThis` in sloppy mode). Arrow functions capture lexical `this` instead.
7. **Prototype Chain vs ES6 Classes?**  
   `class` is syntactic sugar over prototypal delegation (`Object.getPrototypeOf(instance) === ClassName.prototype`), adding strict mode, non-enumerable methods, `#private` enforcement, and `super`.
8. **CommonJS vs ES Modules?**  
   CJS (`require`) is synchronous and copies exported primitives; ESM (`import`) is statically analyzable, async-capable, supports live read-only bindings, tree-shaking, and top-level `await`.
9. **How do you prevent XSS, CSRF, and Prototype Pollution?**  
   - **XSS:** Never put untrusted data into `innerHTML`/`eval()`; use `textContent`, sanitize HTML, and set CSP headers.
   - **CSRF:** `SameSite=Lax/Strict` cookies + CSRF tokens.
   - **Prototype Pollution:** Reject `__proto__`, `constructor`, `prototype` keys during object merges or use `Map` / `Object.create(null)`.

---

## 2. Classic Output-Prediction Drills

### Drill 1: Event Loop Order
```javascript
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Output: 1, 4, 3, 2
```

### Drill 2: Loop Closure Trap
```javascript
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3, 3, 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0); // 0, 1, 2
```

### Drill 3: `this` Extraction
```javascript
"use strict";
const user = { name: "Vivek", greet() { return this.name; } };
const fn = user.greet;
// fn(); // TypeError: Cannot read properties of undefined (reading 'name')
```

### Drill 4: Coercion & Operators
```javascript
console.log(1 + "2" + 3);  // "123"
console.log(1 + 2 + "3");  // "33"
console.log(null == 0);    // false
console.log(null >= 0);    // true
console.log(0 ?? 10);      // 0
console.log(0 || 10);      // 10
```

---

## 3. Must-Know Live Coding & Polyfill Checklist

Verify you can implement these from scratch without notes:
- [ ] `debounce(fn, delay)` and `throttle(fn, limit)` → [`24-advanced-javascript/examples/01-...`](24-advanced-javascript/examples/01-this-call-apply-bind-memo-debounce.js)
- [ ] `Array.prototype.map`, `filter`, `reduce` → [`24-advanced-javascript/examples/02-...`](24-advanced-javascript/examples/02-polyfills-and-deep-clone.js)
- [ ] `Function.prototype.bind` → [`24-advanced-javascript/examples/02-...`](24-advanced-javascript/examples/02-polyfills-and-deep-clone.js)
- [ ] `Promise.all` and `Promise.allSettled` → [`24-advanced-javascript/exercises/solutions.js`](24-advanced-javascript/exercises/solutions.js)
- [ ] `deepClone(obj)` handling circular references → [`24-advanced-javascript/examples/02-...`](24-advanced-javascript/examples/02-polyfills-and-deep-clone.js)
- [ ] `curry(fn)` and `pipe(...fns)` → [`21-functional-programming/examples/01-...`](21-functional-programming/examples/01-fp-compose-curry-reduce.js)
- [ ] `LRUCache(capacity)` in $O(1)$ using `Map` → [`24-advanced-javascript/exercises/solutions.js`](24-advanced-javascript/exercises/solutions.js)
- [ ] `EventEmitter` (`on`, `once`, `off`, `emit`) → [`practice/advanced/solutions.js`](practice/advanced/solutions.js)
- [ ] Concurrency-limited async task runner → [`26-projects/13-promise-task-scheduler/scheduler.js`](26-projects/13-promise-task-scheduler/scheduler.js)
