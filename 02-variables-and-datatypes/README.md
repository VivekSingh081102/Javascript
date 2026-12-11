# Module 2: Variables and Data Types

> **Who this is for:** Learners starting from zero. This chapter explains how JavaScript creates variables in memory, why it has 7 primitive types + objects, what happens internally during type conversion, and how references actually work.

## Table of Contents
1. [Variables in Memory: Declaration, Initialization, Assignment](#1-variables-in-memory)
2. [`var` vs `let` vs `const` (Deep Comparison & Internal Scoping)](#2-var-vs-let-vs-const)
3. [Dynamic Typing: Values Have Types, Not Variables](#3-dynamic-typing)
4. [Primitive vs Reference Types (Immutability & Memory Behavior)](#4-primitive-vs-reference-types)
5. [All 7 Primitive Types Explained Deeply](#5-all-7-primitive-types-explained-deeply)
6. [The `typeof` Operator & Its Historical Quirks](#6-the-typeof-operator--its-quirks)
7. [Type Conversion (Explicit) vs Type Coercion (Implicit)](#7-type-conversion-vs-type-coercion)
8. [Truthy and Falsy Values](#8-truthy-and-falsy-values)
9. [`NaN`, `Infinity`, Floating-Point Math & `Date`](#9-nan-infinity-floating-point-math--date)
10. [Pass-by-Value vs Object Reference Behavior](#10-pass-by-value-vs-object-reference-behavior)
11. [Common Mistakes & Real-World Use Cases](#11-common-mistakes--real-world-use-cases)
12. [Interview Questions](#12-interview-questions)
13. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Variables in Memory

### Definition & Why It Exists
A variable is a **named binding** stored inside the current scope's *Environment Record* that points to a value in memory. Three distinct lifecycle events happen:
1. **Declaration:** Registering the variable name in the scope (`let age;`).
2. **Initialization:** Giving it an initial value (for `var`, `undefined` is assigned automatically during Creation Phase; for `let`, `undefined` is assigned when execution reaches `let age;`).
3. **Assignment / Reassignment:** Updating the value (`age = 25;`).

---

## 2. `var` vs `let` vs `const`

### Why `let` and `const` Replaced `var`
Before ES6 (2015), `var` was the only way to declare variables. It caused three major bugs:
1. **No block scope:** A `var` inside an `if (...) { var x = 1; }` or `for (var i = 0; ...)` **leaks outside** the `{}` block into the entire enclosing function or global object!
2. **Silent redeclaration:** Writing `var name = "A"; var name = "B";` accidentally overwrites variables without warning.
3. **Hoisted as `undefined`:** Reading a `var` before its line silently returns `undefined` instead of catching the bug early.

### Side-by-Side Comparison
| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| Scope | Function or Global | Block `{ ... }` | Block `{ ... }` |
| Before declaration line | `undefined` | `ReferenceError` (**TDZ**) | `ReferenceError` (**TDZ**) |
| Redeclare in same scope? | Allowed (dangerous) | `SyntaxError` | `SyntaxError` |
| Reassign variable? | Allowed | Allowed | `TypeError` |
| Must initialize immediately? | No | No (`undefined`) | **Yes** (`SyntaxError`) |

### Crucial Mental Model: `const` Means Constant **Binding**, Not Immutable Value
```javascript
const user = { name: "Vivek" };
user.name = "Asha"; // ALLOWED! The binding still points to the same object.
// user = { name: "Other" }; // TypeError! Cannot rebind `user` to a new object.
```
**When developers use them:** Default to **`const`** for everything. Use **`let`** only when you genuinely need to reassign (loop counters, accumulators, toggled state). Never use `var` in modern code.

See [`examples/01-variables-and-scope.js`](./examples/01-variables-and-scope.js).

---

## 3. Dynamic Typing

In statically typed languages (Java, C++), you declare `int age = 22;` and `age` can never hold text. JavaScript is **dynamically typed**: variables have no fixed type—**values** have types. You can assign `let data = 42;` and later `data = "forty-two";`.
- *Why it's convenient:* Fast prototyping, flexible JSON handling.
- *Why to be careful:* Unexpected types cause bugs (`"5" + 1 === "51"`), and changing a variable's type repeatedly prevents V8 from optimizing it cleanly. Keep variable types consistent!

---

## 4. Primitive vs Reference Types

| Aspect | Primitive Types (7) | Reference Types (`Object`, `Array`, `Function`, `Date`, `Map`, ...) |
| :--- | :--- | :--- |
| Mutability | **Immutable** (cannot alter characters of a string or bits of a number) | **Mutable** (can add/change properties or push elements) |
| Storage model | Value is copied directly on assignment | Variable holds a **reference** (address/handle) to heap object |
| Equality (`===`) | Compared **by value** (`"hi" === "hi"` is `true`) | Compared **by reference** (`{} === {}` is **`false`** — two distinct objects!) |

---

## 5. All 7 Primitive Types Explained Deeply

1. **`String`:** Immutable sequence of UTF-16 code units (`"Vivek"`, `'JS'`, `` `Hello` ``).
2. **`Number`:** Single numeric type for both integers and decimals using **IEEE-754 64-bit double-precision floating-point**.
   - Exact integers are safe only up to `Number.MAX_SAFE_INTEGER` = $2^{53} - 1 = 9007199254740991$. Beyond that, `9007199254740992 === 9007199254740993` becomes `true` (precision loss)!
3. **`Boolean`:** `true` or `false`.
4. **`Undefined`:** What JS gives you automatically when a value hasn't been provided yet (uninitialized `let x;`, omitted function parameter, missing object key `obj.missing`).
5. **`Null`:** What a *developer* assigns intentionally to mean "explicitly empty / no object here" (`let selectedUser = null;`).
6. **`BigInt` (ES2020):** Arbitrary-precision integers (`1234567890123456789012345n`). Used for 64-bit database IDs or cryptography. Cannot be mixed directly with `Number` (`1n + 2` throws `TypeError`).
7. **`Symbol` (ES6):** Every `Symbol("id")` call creates a **guaranteed unique** token, even with identical descriptions (`Symbol("id") === Symbol("id")` is `false`). Used for collision-free object keys and built-in JS protocols (`Symbol.iterator`).

See [`examples/02-datatypes-and-typeof.js`](./examples/02-datatypes-and-typeof.js).

---

## 6. The `typeof` Operator & Its Quirks

`typeof value` inspects the type of a value and returns a lowercase string. Memorize these 4 edge cases:
- `typeof null === "object"` — A 1995 bug (null pointer shared the `000` object tag) preserved forever so old websites don't break. Always check `value === null`.
- `typeof NaN === "number"` — `NaN` stands for "Not-a-Number" *value* inside the IEEE-754 Number type.
- `typeof [1, 2] === "object"` — Arrays are specialized objects; use **`Array.isArray(val)`**.
- `typeof (() => {}) === "function"` — Functions are callable objects that `typeof` reports specially as `"function"`.

---

## 7. Type Conversion vs Type Coercion

- **Explicit Type Conversion (Type Casting):** You intentionally convert using `Number(x)`, `String(x)`, `Boolean(x)`, `Number.parseInt(str, 10)`, `Number.parseFloat(str)`.
- **Implicit Type Coercion:** JavaScript automatically converts types behind your back when an operator receives mismatched types!

### How `Number(x)` Works Internally (`ToNumber` Table)
| Input | `Number(input)` | Why? |
| :--- | :--- | :--- |
| `"33"` | `33` | Valid numeric string |
| `"   "` or `""` | `0` | Empty/whitespace strings convert to `0`! |
| `"33abc"` | `NaN` | Any non-numeric suffix fails `Number()` (`parseInt("33abc", 10)` gives `33`) |
| `true` / `false` | `1` / `0` | Boolean numeric mapping |
| `null` | `0` | Spec rule (`ToNumber(null) === +0`) |
| `undefined` | `NaN` | Spec rule (`ToNumber(undefined) === NaN`) |

### How `+` vs `-` Coerces Strings
- `+` does **two** jobs (string concatenation AND numeric addition). If **either** operand is a string (or becomes a string via `ToPrimitive`), `+` concatenates:
  - `"1" + 2 + 2` → left-to-right: `("1" + 2)` is `"12"`, then `"12" + 2` is `"122"`.
  - `1 + 2 + "2"` → `(1 + 2)` is `3`, then `3 + "2"` is `"32"`.
- `-`, `*`, `/` only do math, so `"10" - 3` converts `"10"` to `10` → `7`!

See [`examples/03-type-conversion-and-coercion.js`](./examples/03-type-conversion-and-coercion.js).

---

## 8. Truthy and Falsy Values

Whenever JS expects a boolean (`if (x)`, `while (x)`, `!x`), it runs the internal `ToBoolean` operation.
Instead of memorizing truthy values, memorize the **only 8 falsy values** in JavaScript:
`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN` *(plus legacy `document.all` in browsers)*.

**Every other value is truthy!** Including surprising ones: `"0"`, `"false"`, `" "` (space), `[]` (empty array), `{}` (empty object), `function() {}`.
- *Real-world mistake:* `if (items)` is ALWAYS true for `items = []`! Check `if (items.length === 0)` instead.

See [`examples/04-truthy-falsy.js`](./examples/04-truthy-falsy.js).

---

## 9. `NaN`, `Infinity`, Floating-Point Math & `Date`

- **`NaN` is toxic and never equals itself:** `NaN === NaN` is **`false`**! Never write `if (x === NaN)`—always use **`Number.isNaN(x)`** (do NOT use global `isNaN("hello")`, which coerces `"hello"` to `NaN` first and returns `true`!).
- **Binary Floating-Point Quirk:** `0.1 + 0.2 === 0.30000000000000004` because `0.1` and `0.2` cannot be represented finitely in base-2 binary.
  - **When developers handle money:** Store amounts in **integer cents/paise** (`1999` instead of `19.99`) or compare floats with `Math.abs(a - b) < Number.EPSILON`.
- **`Date` & Unix Epoch:** `Date.now()` returns milliseconds elapsed since **January 1, 1970 00:00:00 UTC**. Remember `date.getMonth()` is **0-indexed** (`0` = January, `11` = December), so add `+ 1` for human display!

See [`examples/05-numbers-math-and-dates.js`](./examples/05-numbers-math-and-dates.js) and [`examples/07-coercion-and-edge-cases.js`](./examples/07-coercion-and-edge-cases.js).

---

## 10. Pass-by-Value vs Object Reference Behavior

A common myth is that JS passes objects "by reference." **JavaScript is strictly pass-by-value:**
- For primitives, the variable holds the value itself (`"Brooklyn"`), so copying `let b = a` creates two independent values.
- For objects, the variable holds a **reference value** (pointer to the heap object). Copying `let userTwo = userOne` copies that pointer.
  - Modifying a property (`userTwo.email = "x"`) mutates the shared heap object (visible via `userOne.email`).
  - Reassigning a function parameter (`obj = { email: "other" }`) only points the local parameter at a brand-new object—it **cannot** rebind the caller's variable `userOne`!

See [`examples/06-memory-and-references.js`](./examples/06-memory-and-references.js).

---

## 11. Common Mistakes & Real-World Use Cases

### Common Mistakes
1. Using `new String("abc")`, `new Number(5)`, or `new Boolean(false)` — these create **object wrappers** (`typeof === "object"`), and `Boolean(new Boolean(false))` is **`true`**! Always use primitive literals.
2. Calling `parseInt("08")` without radix (always pass `10`: `Number.parseInt(val, 10)`).
3. Checking `if (typeof val === "object")` without checking `val !== null` and `!Array.isArray(val)`.
4. Relying on `NaN === NaN` or `isNaN("text")` instead of `Number.isNaN(val)`.

### Real-World Use Cases
- Using `Number.isFinite(val)` to validate numeric API query parameters (`?limit=20`).
- Using integer cents in e-commerce/banking ledgers (`Project 04`, `Project 11`).
- Using `BigInt` for 64-bit IDs returned by PostgreSQL/Twitter APIs.

---

## 12. Interview Questions

1. **Why is `typeof null === "object"`?**  
   Historical 1995 V8/Netscape 32-bit value tag bug where `null` (`0x00`) shared the `000` object type tag.
2. **Difference between `isNaN(x)` and `Number.isNaN(x)`?**  
   `isNaN` converts `x` with `Number(x)` first (`isNaN("abc") === true`); `Number.isNaN` returns `true` only if `x` is already type `number` and is `NaN`.
3. **Explain why `{} === {}` is `false` while `"abc" === "abc"` is `true`.**  
   Primitives are compared by value; objects are compared by memory reference identity, and each `{}` allocates a separate object.
4. **What does `Number("")`, `Number(null)`, and `Number(undefined)` return?**  
   `0`, `0`, and `NaN` respectively.
