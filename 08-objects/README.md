# Module 8: Objects

> **Who this is for:** Beginners learning structured key-value data in JavaScript, plus deeper internals: property attributes (descriptors), `Object.hasOwn()`, shallow vs deep cloning (`structuredClone`), JSON edge cases, and `this`.

## Table of Contents
1. [What Is an Object & Why Does It Exist?](#1-what-is-an-object--why-does-it-exist)
2. [Creation, Dot vs Bracket Access & Symbol Keys](#2-creation-dot-vs-bracket-access--symbol-keys)
3. [Shorthand, Computed Keys, Destructuring & Spread](#3-shorthand-computed-keys-destructuring--spread)
4. [Inspecting Objects & `Object.hasOwn()` vs `in` vs `hasOwnProperty`](#4-inspecting-objects--objecthasown)
5. [Property Descriptors (`writable`, `enumerable`, `configurable`) & Getters/Setters](#5-property-descriptors--getters-setters)
6. [Immutability Controls (`preventExtensions`, `seal`, `freeze`)](#6-immutability-controls)
7. [Cloning (`{...obj}`, `JSON`, `structuredClone`) & JSON Edge Cases](#7-cloning--json-edge-cases)
8. [The `this` Keyword Inside Object Methods](#8-the-this-keyword-inside-object-methods)
9. [Common Mistakes & Real-World Use Cases](#9-common-mistakes--real-world-use-cases)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is an Object & Why Does It Exist?

### Plain-English Mental Model
Arrays store ordered lists (`[10, 20, 30]`), whereas **Objects** store named fields describing an entity (`{ name: "Vivek", age: 22, verified: true }`).
- Keys are always **Strings** or **Symbols** (if you write `{ 1: "a" }`, JS coerces `1` to `"1"` automatically!).
- Both `{}` and `new Object()` create plain non-singleton objects—always prefer `{}`.

---

## 2. Dot vs Bracket Access & Symbol Keys

- **Dot notation (`user.email`):** Cleanest, fastest to read, works only for valid identifier names.
- **Bracket notation (`user["full name"]`, `user[dynamicKey]`):** Required when:
  1. The key contains spaces, hyphens, or starts with a digit (`"first-name"`).
  2. The key name is stored in a variable (`const field = "age"; user[field]`).
  3. The key is a `Symbol` (`user[mySym]`—writing `user.mySym` looks up the literal string `"mySym"`!).

---

## 3. Shorthand, Computed Keys, Destructuring & Spread

- **Shorthand:** `{ name, email }` equals `{ name: name, email: email }`.
- **Computed Keys:** `{ [prefix + "_id"]: 42 }` evaluates the expression inside `[]` as the key name.
- **Destructuring with rename, defaults, and nested extraction:**
  ```javascript
  const { name, address: { city } = { city: "Unknown" }, role: userRole = "member" } = user;
  ```
- **Spread (`{ ...a, ...b }`):** Copies own enumerable properties left-to-right (later keys overwrite earlier keys). Creates a **shallow** copy!

See [`examples/01-objects-basics-and-destructuring.js`](./examples/01-objects-basics-and-destructuring.js).

---

## 4. Inspecting Objects & `Object.hasOwn()`

- `Object.keys(obj)` / `Object.values(obj)` / `Object.entries(obj)` → return arrays of **own, enumerable, string-keyed** properties (skipping Symbols, non-enumerable properties, and inherited prototype keys).
- `Object.fromEntries(entries)` → rebuilds an object from `[key, value]` pairs (handy after filtering/mapping `Object.entries(obj)`!).
- **Three ways to check if a key exists — Important Differences:**
  1. `"toString" in obj` → **`true`**! Because `in` searches the **entire prototype chain**.
  2. `obj.hasOwnProperty("key")` → checks own properties only, **but crashes** on `Object.create(null)` objects or if `obj` defines a property named `"hasOwnProperty"`!
  3. **`Object.hasOwn(obj, "key")` (ES2022 — Always Prefer):** Checks own properties safely on *all* objects.

---

## 5. Property Descriptors & Getters/Setters

Under the hood, every object property isn't just a value—it has a **Property Descriptor** with 4 metadata flags:
- `value`: the stored value (or `get` / `set` functions for accessor properties)
- `writable`: `true` if value can be reassigned
- `enumerable`: `true` if visible in `Object.keys()`, `for...in`, `{ ...obj }`, and `JSON.stringify`
- `configurable`: `true` if property can be deleted or its attributes changed

*(Properties added via `{ a: 1 }` default all three flags to `true`; properties added via `Object.defineProperty` default omitted flags to **`false`**!)*

See [`examples/02-descriptors-getters-immutability.js`](./examples/02-descriptors-getters-immutability.js).

---

## 6. Immutability Controls

- `Object.preventExtensions(obj)`: Blocks adding new keys (can still edit/delete existing).
- `Object.seal(obj)`: Blocks adding AND deleting keys (can still edit writable values).
- `Object.freeze(obj)`: Blocks adding, deleting, AND modifying existing top-level data properties. **Warning:** `freeze` is **shallow**—nested objects inside remain mutable unless recursively frozen (`deepFreeze`).

---

## 7. Cloning & JSON Edge Cases

| Technique | Copies nested objects? | Preserves `Date`/`Map`/`Set`? | Handles `undefined`/Functions? | Handles Circular Refs? |
| :--- | :---: | :---: | :---: | :---: |
| `{ ...obj }` / `Object.assign` | No (Shallow) | Kept by reference | Kept | N/A (top-level only) |
| `JSON.parse(JSON.stringify(obj))` | Yes | Turns `Date` into string; empties `Map`/`Set` | **Drops them!** | **Throws `TypeError`** |
| **`structuredClone(obj)`** | **Yes** | **Yes** | Keeps `undefined`; **throws on functions** | **Yes!** |

See [`examples/03-cloning-json-and-this.js`](./examples/03-cloning-json-and-this.js).

---

## 8. The `this` Keyword Inside Object Methods

When you call `user.greeting()`, JS sees `user` to the left of the dot and sets `this = user`.
**Classic Bug:** Extracting a method (`const fn = user.greeting; fn();`) strips away the `user.` receiver, so `this` becomes `undefined` in strict mode (`TypeError: Cannot read properties of undefined`)! Fix by calling `user.greeting.bind(user)` or wrapping in `() => user.greeting()`.

---

## 9. Common Mistakes & Real-World Use Cases

1. Checking `if (obj.count)` when `count` can be `0` (use `Object.hasOwn(obj, "count")` or `obj.count !== undefined`).
2. Using `Object.assign(obj1, obj2)` instead of `Object.assign({}, obj1, obj2)` — mutates `obj1` in place!
3. Using `JSON.parse(JSON.stringify(obj))` on objects containing `Date`, `Set`, `Map`, `BigInt`, or `undefined`.
4. Using arrow functions for object methods (`{ name: "V", say: () => this.name }`) where `this` does NOT point to the object.

---

## 10. Interview Questions

1. **Difference between `"key" in obj` and `Object.hasOwn(obj, "key")`?**  
   `in` checks both own properties and inherited prototype properties (`"toString" in {} === true`); `Object.hasOwn` checks own properties only and works even on `Object.create(null)`.
2. **Why is `Object.freeze()` called shallow, and how do you freeze deeply?**  
   `Object.freeze()` only marks top-level properties non-writable/non-configurable. To freeze deeply, recursively call `Object.freeze()` on every nested object/array value.
3. **What happens when you `JSON.stringify` an object containing `undefined`, a function, `NaN`, or a `Date`?**  
   `undefined` and function keys are omitted; `NaN`/`Infinity` become `null`; `Date` becomes an ISO string.
