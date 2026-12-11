# Module 8: Objects

## Table of Contents
1. [Object Creation, Properties, Methods & Access](#1-object-creation-properties-methods--access)
2. [Computed Properties, Shorthand, Destructuring & Spread](#2-computed-properties-shorthand-destructuring--spread)
3. [Inspecting Objects (`keys`, `values`, `entries`, `Object.hasOwn`)](#3-inspecting-objects)
4. [Property Descriptors, Getters & Setters](#4-property-descriptors-getters--setters)
5. [Immutability Controls (`freeze`, `seal`, `preventExtensions`)](#5-immutability-controls)
6. [Cloning (`Object.assign`, Spread, `structuredClone`) & JSON Edge Cases](#6-cloning--json-edge-cases)
7. [The `this` Keyword in Objects](#7-the-this-keyword-in-objects)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Object Creation, Properties, Methods & Access

### Definition & Why It Exists
An `Object` is an unordered collection of key-value pairs (string or `Symbol` keys) used to model structured entities, configurations, and dictionaries.
- Both `{}` and `new Object()` create plain (non-singleton) objects. Prefer object literal `{}`.
- **Dot (`obj.email`) vs Bracket (`obj["full name"]`):** Bracket notation is required for keys with spaces/hyphens, dynamic variable keys (`obj[key]`), and `Symbol` keys (`obj[mySym]`).

---

## 2. Computed Properties, Shorthand, Destructuring & Spread

- **Property Shorthand:** `{ name, age }` instead of `{ name: name, age: age }`.
- **Method Shorthand:** `{ greet() { ... } }`.
- **Computed Property Names:** `{ [dynamicKey]: value }`.
- **Destructuring with Rename & Defaults:** `const { courseInstructor: instructor = "Staff" } = course;`.
- **Spread Merge:** `const merged = { ...obj1, ...obj2 };` (later keys overwrite earlier ones; creates a **shallow** copy).

See [`examples/01-objects-basics-and-destructuring.js`](./examples/01-objects-basics-and-destructuring.js).

---

## 3. Inspecting Objects

- `Object.keys(obj)` / `Object.values(obj)` / `Object.entries(obj)` return arrays of **own enumerable string-keyed** properties (excludes `Symbol` keys).
- `Object.fromEntries(entries)` converts `[key, value]` pairs back into an object.
- **`Object.hasOwn(obj, key)` (ES2022) vs `obj.hasOwnProperty(key)`:** Always prefer `Object.hasOwn(obj, key)`! It works safely even on `Object.create(null)` objects (which lack `Object.prototype`) or objects that define a property named `"hasOwnProperty"`.

---

## 4. Property Descriptors, Getters & Setters

Every property has a descriptor with 4 attributes (data descriptor):
- `value`, `writable` (can change value?), `enumerable` (appears in `Object.keys` / `for...in`?), `configurable` (can delete or change descriptor?).
- Accessor properties use `get prop()` and `set prop(val)` for computed values and validation.

See [`examples/02-descriptors-getters-immutability.js`](./examples/02-descriptors-getters-immutability.js).

---

## 5. Immutability Controls

| Method | Add new properties? | Delete properties? | Modify existing values? |
| :--- | :---: | :---: | :---: |
| `Object.preventExtensions(obj)` | No | Yes | Yes |
| `Object.seal(obj)` | No | No | Yes |
| `Object.freeze(obj)` | No | No | **No** (shallow only!) |

**Important:** `Object.freeze()` is **shallow**—nested objects inside a frozen object can still be mutated unless recursively frozen!

---

## 6. Cloning & JSON Edge Cases

- **Shallow copy (`{ ...obj }`, `Object.assign({}, obj)`):** Nested objects remain shared references.
- **JSON Trick (`JSON.parse(JSON.stringify(obj))`) Pitfalls:**
  - Silently drops `undefined`, functions, and `Symbol` keys!
  - Converts `Date` objects into ISO strings (not `Date` instances).
  - Throws `TypeError` on `BigInt` and circular references!
- **Modern Deep Clone (`structuredClone(obj)`):** Preserves `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, and handles circular references! (Does not clone functions.)

See [`examples/03-cloning-json-and-this.js`](./examples/03-cloning-json-and-this.js).

---

## 7. The `this` Keyword in Objects

Inside a regular method call `user.greet()`, `this` refers to the object before the dot (`user`). If you extract the method (`const fn = user.greet; fn()`), `this` is lost (`undefined` in strict mode). Arrow functions defined directly as object properties inherit `this` from the surrounding scope (NOT the object itself!), so avoid arrow functions for object methods that need `this`.

---

## 8. Interview Questions

1. **Difference between `Object.freeze()` and `Object.seal()`?**  
   `seal` prevents adding/removing properties but allows modifying existing writable property values; `freeze` also makes data properties non-writable. Both are shallow.
2. **Why is `Object.hasOwn(obj, "key")` safer than `obj.hasOwnProperty("key")`?**  
   Objects created via `Object.create(null)` have no prototype and lack `.hasOwnProperty`, and objects can shadow `.hasOwnProperty` with a custom key.
3. **What are the limitations of `JSON.parse(JSON.stringify(obj))` for deep cloning?**  
   Drops `undefined`/functions/Symbols, turns `Date` into string, fails on `BigInt` and circular references, turns `NaN`/`Infinity` into `null`.
4. **Why should you avoid arrow functions for object methods?**  
   Arrow functions bind `this` lexically from their outer scope rather than the receiver object.
