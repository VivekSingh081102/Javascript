# Module 9: Advanced Object Concepts and Prototypes

> **Who this is for:** Learners ready to understand JavaScript's actual object model—how objects share methods without duplicating memory, what happens when you write `new Foo()`, and why `class` is built on top of prototypes.

## Table of Contents
1. [Why Prototypes Exist (Solving Method Duplication)](#1-why-prototypes-exist)
2. [How the Prototype Chain & Property Lookup Work Internally](#2-the-prototype-chain--property-lookup)
3. [`Object.create()`, `Object.getPrototypeOf()`, `Object.setPrototypeOf()`](#3-objectcreate-and-prototype-accessors)
4. [Constructor Functions & The 4 Internal Steps of `new`](#4-constructor-functions--the-4-steps-of-new)
5. [`__proto__` vs `.prototype` (Clear Mental Model)](#5-__proto__-vs-prototype)
6. [Prototypal Inheritance Mechanisms (ES5 vs ES6)](#6-prototypal-inheritance-mechanisms)
7. [Object Composition vs Deep Prototype Chains](#7-object-composition-vs-deep-prototype-chains)
8. [Edge Cases & Built-in Prototype Mutation Anti-Pattern](#8-edge-cases--anti-patterns)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Why Prototypes Exist

Imagine creating 10,000 `User` objects. If every `User` stored its own copy of `.login()`, `.logout()`, and `.getProfile()` functions directly on the object, you'd allocate 30,000 duplicate function objects in RAM!
Instead, JavaScript uses **Prototypal Delegation**: all 10,000 `user` instances keep only their unique data (`name`, `email`), while linking via a hidden internal reference **`[[Prototype]]`** to one shared `User.prototype` object holding the methods.

---

## 2. The Prototype Chain & Property Lookup

### What Happens Step-by-Step When You Access `obj.prop`
1. JS checks if `obj` itself has an **own property** named `"prop"`. If yes → return it (even if its value is `undefined`!).
2. If not, JS follows `obj.[[Prototype]]` to the parent prototype object and checks there.
3. Repeats up the chain (`teacher` → `userBase` → `Object.prototype`) until either found or `[[Prototype]] === null`.
4. If reached `null` without finding `"prop"` → returns `undefined`.

**Crucial asymmetry (Read vs Write):**
- **Reading** walks *up* the prototype chain.
- **Writing** (`vivek.role = "mentor"`) almost always creates/updates an **own property** directly on `vivek` (shadowing the prototype's `role`, without mutating the shared prototype!). *(Exception: if the prototype defines a `setter` or a `writable: false` data property.)*

---

## 3. `Object.create()` and Prototype Accessors

- **`Object.create(proto)`:** Allocates a fresh `{}` whose `[[Prototype]]` is `proto`.
  - `Object.create(null)` creates a pure key-value dictionary with **no prototype** (doesn't inherit `toString`, `valueOf`, or `__proto__`—ideal for untrusted string keys!).
- **`Object.getPrototypeOf(obj)`:** Modern standard way to read an object's `[[Prototype]]`.
- **`Object.setPrototypeOf(obj, proto)`:** Re-links `[[Prototype]]` dynamically (avoid in performance-critical loops because it invalidates V8 hidden-class inline caches; prefer `Object.create` at creation time!).

See [`examples/01-prototype-chain-and-object-create.js`](./examples/01-prototype-chain-and-object-create.js).

---

## 4. Constructor Functions & The 4 Steps of `new`

Before ES6 `class`, developers used regular functions invoked with `new`:
```javascript
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hello, ${this.name}`;
};
const p = new Person("Vivek");
```
### What `new Person("Vivek")` Does Internally
1. Creates a brand-new empty plain object: `const obj = {};`.
2. Sets `obj.[[Prototype]] = Person.prototype`.
3. Invokes `Person.call(obj, "Vivek")` so `this` inside `Person` points to `obj`.
4. Checks the return value of `Person`: if it explicitly returned an object, returns that object; otherwise automatically returns `obj`.

**Edge case:** Calling `Person("Vivek")` *without* `new` runs `Person` as a normal function (`this === undefined` in strict mode → `TypeError: Cannot set properties of undefined`)! ES6 `class` prevents this mistake automatically.

---

## 5. `__proto__` vs `.prototype`

This is one of the most tested JavaScript concepts:

| Property | Lives On | Purpose |
| :--- | :--- | :--- |
| **`Fn.prototype`** | Constructor functions / classes | The **blueprint object** that will become `[[Prototype]]` of every instance created via `new Fn()` |
| **`instance.__proto__`** | Instances (inherited getter/setter on `Object.prototype`) | Legacy accessor pointing to the instance's actual `[[Prototype]]` (use `Object.getPrototypeOf(instance)` instead!) |

Therefore:
`Object.getPrototypeOf(new Person("V")) === Person.prototype` → **`true`**!  
And `Person.prototype.constructor === Person` → **`true`**!

---

## 6. Prototypal Inheritance Mechanisms & 7. Composition

- **Constructor Inheritance:**
  1. Inherit instance fields: `Parent.call(this, ...args)` inside `Child`.
  2. Link prototype chain: `Child.prototype = Object.create(Parent.prototype);` (never `Child.prototype = Parent.prototype`, which would share the same object so mutating Child mutates Parent!).
  3. Restore constructor reference: `Child.prototype.constructor = Child;`.
- **Object Composition:** Instead of rigid `Animal -> Mammal -> Dog -> PoliceDog` chains, assemble small behavior factories (`withLogger`, `withRetry`, `withCache`) into objects. Easier to refactor and test!

See [`examples/02-constructors-new-and-inheritance.js`](./examples/02-constructors-new-and-inheritance.js).

---

## 8. Edge Cases & Built-in Prototype Mutation Anti-Pattern

- **Never modify `Object.prototype`, `Array.prototype`, or `String.prototype` in production apps!** Extending `Object.prototype` injects enumerable/non-standard properties into *every* object across your codebase and third-party packages, causing subtle `for...in` bugs and breaking future ECMAScript methods (historically called "SmooshGate").
- **Primitives have temporary boxing:** How does `"vivek".toUpperCase()` work if `"vivek"` is a primitive? Temporarily during property access, JS wraps `"vivek"` in a `String` object to look up `String.prototype.toUpperCase`, runs it, and discards the wrapper!

---

## 9. Interview Questions

1. **Explain the 4 steps that happen when you run `new User("Vivek")`.**  
   Create empty object → link its `[[Prototype]]` to `User.prototype` → execute `User` with `this` bound to the object → return the object (unless `User` explicitly returns another non-primitive object).
2. **Difference between `__proto__` and `prototype`?**  
   `.prototype` is a property on constructor functions defining the prototype for new instances; `__proto__` is the legacy accessor on an instance pointing to its actual `[[Prototype]]`.
3. **Why should `Child.prototype = Object.create(Parent.prototype)` be used instead of `Child.prototype = Parent.prototype` or `new Parent()`?**  
   `Child.prototype = Parent.prototype` shares one object (child methods pollute parent); `new Parent()` invokes Parent's constructor prematurely with missing arguments. `Object.create(Parent.prototype)` creates a clean intermediate object delegating to `Parent.prototype`.
