# Module 9: Advanced Object Concepts and Prototypes

## Table of Contents
1. [The Prototype Chain & Property Lookup](#1-the-prototype-chain--property-lookup)
2. [`Object.create()` & `Object.getPrototypeOf()` / `Object.setPrototypeOf()`](#2-objectcreate-and-prototype-accessors)
3. [Constructor Functions & How `new` Works Internally](#3-constructor-functions--how-new-works-internally)
4. [`__proto__` vs `.prototype` (Critical Distinction)](#4-__proto__-vs-prototype)
5. [Prototypal Inheritance Mechanisms](#5-prototypal-inheritance-mechanisms)
6. [Object Composition vs Deep Prototype Chains](#6-object-composition-vs-deep-prototype-chains)
7. [Built-in Prototype Mutation Anti-Pattern](#7-built-in-prototype-mutation-anti-pattern)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. The Prototype Chain & Property Lookup

### Definition & Why It Exists
JavaScript is a **prototype-based** object-oriented language. Every object has an internal hidden link `[[Prototype]]` pointing either to another object or to `null`. When you access `obj.prop`, the engine searches:
1. Own properties on `obj`.
2. `obj.[[Prototype]]`.
3. Up the chain until `Object.prototype`, whose `[[Prototype]]` is `null` (chain ends -> returns `undefined`).

This lets thousands of instances share one set of methods in memory instead of duplicating functions on every instance.

---

## 2. `Object.create()` & Prototype Accessors

- **`Object.create(proto)`:** Creates a brand-new object whose `[[Prototype]]` is `proto`. Passing `null` (`Object.create(null)`) creates a pure dictionary with no inherited keys (`toString`, `hasOwnProperty`, etc.).
- **`Object.getPrototypeOf(obj)`:** Standard way to inspect an object's `[[Prototype]]`.
- **`Object.setPrototypeOf(obj, proto)`:** Standard (though slow if used on hot objects) replacement for legacy `__proto__`.

See [`examples/01-prototype-chain-and-object-create.js`](./examples/01-prototype-chain-and-object-create.js).

---

## 3. Constructor Functions & How `new` Works Internally

When you call `new User("Vivek", 5)`:
1. A new empty plain object `{}` is created.
2. Its `[[Prototype]]` is linked to `User.prototype`.
3. `User` is invoked with `this` bound to the new object.
4. If `User` doesn't explicitly return another non-primitive object, `this` (the new object) is automatically returned.

---

## 4. `__proto__` vs `.prototype`

| Property | Where it lives | What it points to |
| :--- | :--- | :--- |
| **`Fn.prototype`** | On **functions/classes** (used as constructors) | The blueprint object that becomes the `[[Prototype]]` of instances created by `new Fn()` |
| **`obj.__proto__`** (legacy getter/setter) | On **instances** (via `Object.prototype`) | The instance's actual `[[Prototype]]` (`Object.getPrototypeOf(obj)`) |

So `Object.getPrototypeOf(user) === User.prototype` is `true`!

See [`examples/02-constructors-new-and-inheritance.js`](./examples/02-constructors-new-and-inheritance.js).

---

## 5. Prototypal Inheritance & Object Composition

- **Constructor Inheritance:** `Child.prototype = Object.create(Parent.prototype); Child.prototype.constructor = Child;` + calling `Parent.call(this, ...)` inside `Child`.
- **Object Composition (Behavior Mixing):** Combining small focused behaviors (`canEat`, `canFly`) using `Object.assign` or factory functions avoids rigid hierarchy chains.

---

## 6. Built-in Prototype Mutation Anti-Pattern

Mutating `Object.prototype` or `Array.prototype` globally (e.g., `Object.prototype.myHelper = ...`) is dangerous in real applications: it causes name collisions with future ECMAScript methods and leaks properties into `for...in` loops across third-party libraries. Prefer standalone utility functions or subclasses (`class EnhancedString` / helper functions like `trueLength(str)`).

---

## 7. Interview Questions

1. **Explain the 4 steps of the `new` keyword.**  
   Creates empty object -> links `[[Prototype]]` to `Constructor.prototype` -> calls `Constructor` with `this` = new object -> returns `this` (unless constructor returns a different object).
2. **What is the difference between `__proto__` and `prototype`?**  
   `prototype` is a property on constructor functions specifying the prototype for created instances; `__proto__` is the deprecated accessor on any object referencing its own `[[Prototype]]` (use `Object.getPrototypeOf` instead).
3. **Why does `Object.create(null)` behave differently from `{}`?**  
   `Object.create(null)` has no prototype (`Object.getPrototypeOf(o) === null`), so it lacks `toString`, `valueOf`, and `hasOwnProperty`—making it immune to prototype pollution when used as a string dictionary.
