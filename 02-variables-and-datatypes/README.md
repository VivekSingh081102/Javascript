# Module 2: Variables and Data Types

## Table of Contents
1. [`var`, `let`, and `const` (Declaration, Initialization, Reassignment, Scope)](#1-var-let-and-const)
2. [Primitive vs Reference Data Types](#2-primitive-vs-reference-data-types)
3. [All 7 Primitive Types (`String`, `Number`, `Boolean`, `Undefined`, `Null`, `BigInt`, `Symbol`)](#3-all-7-primitive-types)
4. [`typeof` Operator & Its Peculiarities](#4-typeof-operator--its-peculiarities)
5. [Type Coercion: Explicit vs Implicit Conversion](#5-type-coercion-explicit-vs-implicit-conversion)
6. [Truthy and Falsy Values](#6-truthy-and-falsy-values)
7. [`NaN`, `Infinity`, and Safe Numbers / Math / Dates](#7-nan-infinity-and-numbers--dates)
8. [Dynamic Typing](#8-dynamic-typing)
9. [Pass-by-Value vs Object Reference Behavior](#9-pass-by-value-vs-object-reference-behavior)
10. [Common Mistakes & Real-World Applications](#10-common-mistakes--real-world-applications)
11. [Interview Questions](#11-interview-questions)
12. [Exercises & Solutions](./exercises/problems.md)

---

## 1. `var`, `let`, and `const`

### Definition & Why It Exists
Variables bind names to values in memory. Originally JS only had `var` (function-scoped, hoisted with `undefined`, redeclarable), which caused subtle loop and block-scope bugs. ES6 introduced `let` and `const` (block-scoped, Temporal Dead Zone protected).

### How It Works & Important Differences
| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| Scope | Function / Global | Block `{ ... }` | Block `{ ... }` |
| Hoisted & initialized? | Yes (`undefined`) | Hoisted, **uninitialized (TDZ)** | Hoisted, **uninitialized (TDZ)** |
| Re-declarable in same scope? | Yes | No (`SyntaxError`) | No (`SyntaxError`) |
| Re-assignable? | Yes | Yes | No (`TypeError`) |
| Must initialize at declaration? | No (`undefined`) | No (`undefined`) | **Yes** (`SyntaxError`) |
| Attaches to `window` in browser global? | Yes | No | No |

### Syntax & Basic Example (Environment: Node.js)
See [`examples/01-variables-and-scope.js`](./examples/01-variables-and-scope.js):
```javascript
"use strict";

const accountId = 1444553;
let accountEmail = "something@gmail.com";
let accountCity = "Jaipur";
let accountState; // initialized to undefined

accountEmail = "new@gmail.com";
accountCity = "Bengaluru";

console.table({ accountId, accountEmail, accountCity, accountState });
```
> **Note on `const` and objects:** `const` prevents **reassignment of the binding**, NOT mutation of the object/array contents (`const user = { name: "A" }; user.name = "B";` is valid).

---

## 2. Primitive vs Reference Data Types

- **Primitive Types (7 total):** `string`, `number`, `boolean`, `undefined`, `null`, `bigint`, `symbol`.
  - **Immutable** values. Compared by **value**. Copying creates an independent value copy.
- **Reference Types (Objects):** Plain `{}` objects, `Array`, `Function`, `Date`, `RegExp`, `Map`, `Set`, etc.
  - **Mutable** collections/structures stored in heap memory; variables hold a **reference** (memory handle) to the object. Copying the variable copies the reference, not the underlying object.

---

## 3. All 7 Primitive Types

1. **`String`:** UTF-16 character sequences (`"Vivek"`, `'JS'`, `` `Hello` ``).
2. **`Number`:** IEEE-754 64-bit double-precision floating-point numbers. Safe exact integers lie between `Number.MIN_SAFE_INTEGER` ($-(2^{53}-1)$) and `Number.MAX_SAFE_INTEGER` ($2^{53}-1 = 9007199254740991$).
3. **`Boolean`:** Logical `true` or `false`.
4. **`Undefined`:** Default value of an uninitialized variable, missing function argument, or missing object property.
5. **`Null`:** Intentional absence of any object value (explicitly assigned by developers).
6. **`BigInt`:** Arbitrary-precision integers created with `n` suffix (`324635478265n`) or `BigInt(...)`. Cannot be mixed directly with `Number` in arithmetic.
7. **`Symbol`:** Guaranteed unique immutable identifier (`Symbol("id")`), often used as collision-free object property keys.

---

## 4. `typeof` Operator & Its Peculiarities

`typeof value` returns a string describing the type. Known quirks:
- `typeof null === "object"` — historical bug from JS v1 (1995) kept for backward compatibility! Check `value === null` explicitly.
- `typeof NaN === "number"` — `NaN` is a numeric "Not-a-Number" sentinel.
- `typeof [] === "object"` — use `Array.isArray(arr)` to detect arrays.
- `typeof function() {} === "function"` — functions are callable objects with a special `typeof` result.

See [`examples/02-datatypes-and-typeof.js`](./examples/02-datatypes-and-typeof.js).

---

## 5. Type Coercion: Explicit vs Implicit Conversion

### Explicit Conversion
- `Number("33")` -> `33`, `Number("33abc")` -> `NaN`, `Number(null)` -> `0`, `Number(undefined)` -> `NaN`, `Number(true)` -> `1`
- `Number.parseInt("42px", 10)` -> `42`, `Number.parseFloat("3.14em")` -> `3.14`
- `String(123)` -> `"123"`, `Boolean("")` -> `false`, `Boolean("Vivek")` -> `true`

### Implicit Coercion
- `+` with a string triggers string concatenation: `"1" + 2 + 2` -> `"122"`, whereas `1 + 2 + "2"` -> `"32"` (evaluated left-to-right!).
- `-`, `*`, `/` always coerce operands to numbers: `"10" - 3` -> `7`.
- `if (value)` coerces `value` using `ToBoolean`.

See [`examples/03-type-conversion-and-coercion.js`](./examples/03-type-conversion-and-coercion.js).

---

## 6. Truthy and Falsy Values

JavaScript has **exactly 8 falsy values** (everything else is truthy!):
`false`, `0`, `-0`, `0n`, `""` (empty string), `null`, `undefined`, `NaN` (plus browser-only `document.all`).

Common truthy traps: `"0"`, `"false"`, `" "`, `[]`, `{}`, `function() {}` are ALL **truthy**.
To check empty arrays/objects: `arr.length === 0` and `Object.keys(obj).length === 0`.

See [`examples/04-truthy-falsy.js`](./examples/04-truthy-falsy.js).

---

## 7. `NaN`, `Infinity`, and Numbers & Dates

- **`NaN`:** Result of invalid numeric math (`0 / 0`, `Number("abc")`). `NaN !== NaN`! Always check with `Number.isNaN(x)` (NOT global `isNaN("abc")`, which coerces `"abc"` to `NaN` and returns `true`).
- **`Infinity` / `-Infinity`:** Returned on `1 / 0`, `-1 / 0`, or numeric overflow. Check finite numbers with `Number.isFinite(x)`.
- **Floating-Point Precision:** `0.1 + 0.2 === 0.30000000000000004` due to binary IEEE-754 representation. Use integer cents for money or tolerance `Number.EPSILON`.
- **`Math` & `Date`:** `Math.floor(Math.random() * (max - min + 1)) + min` produces an inclusive integer in `[min, max]`. `Date.now()` returns milliseconds since **January 1, 1970 00:00:00 UTC** (the Unix Epoch).

See [`examples/05-numbers-math-and-dates.js`](./examples/05-numbers-math-and-dates.js).

---

## 8. Dynamic Typing

JavaScript is **dynamically typed**: variables do not have fixed static types; **values** have types. A variable holding a `number` can later hold a `string`, though keeping variable types consistent makes code far easier to maintain and optimize by V8 hidden classes.

---

## 9. Pass-by-Value vs Object Reference Behavior

JavaScript is **always pass-by-value**:
- For primitives, the value itself is copied.
- For objects/arrays, **the reference (pointer) is copied by value**. Mutating a property via the copy (`userTwo.email = "..."`) mutates the shared heap object, while **reassigning** the parameter (`userTwo = { ... }`) does NOT affect `userOne`!

See [`examples/06-memory-and-references.js`](./examples/06-memory-and-references.js).

---

## 10. Common Mistakes & Real-World Applications

### Common Mistakes
1. Using `new String("abc")` or `new Number(100)` instead of primitives (`"abc"`, `100`) — wrapper objects have `typeof === "object"` and break strict equality and truthiness (`new Boolean(false)` is **truthy**!).
2. Using `isNaN("hello")` instead of `Number.isNaN("hello")`.
3. Checking `if (typeof x === "object")` without excluding `null` and arrays.
4. Assuming `const arr = [1, 2]` makes the array immutable.
5. Comparing `0.1 + 0.2 === 0.3` directly in financial calculations.

### Real-World Applications
- Parsing & validating API payloads / environment variables (`Number.isFinite`, `Boolean`, `??`).
- Using `Symbol` keys for metadata without colliding with user JSON keys.
- Using `BigInt` for 64-bit database IDs (Snowflake IDs) that exceed `Number.MAX_SAFE_INTEGER`.

---

## 11. Interview Questions

1. **Why does `typeof null` return `"object"`?**  
   In JS's first implementation, values were stored with a 3-bit type tag (`000` for objects), and `null` was represented as the null pointer (`0x00`), matching the object tag. It was kept for web compatibility.
2. **Difference between `undefined` and `null`?**  
   `undefined` means a variable/property has not been assigned a value; `null` is an intentional assignment representing "no value".
3. **Difference between `isNaN(x)` and `Number.isNaN(x)`?**  
   Global `isNaN` converts `x` to a number first (`isNaN("foo")` -> `true`); `Number.isNaN` returns `true` only if `x` is already of type `number` and equals `NaN`.
4. **Is JavaScript pass-by-value or pass-by-reference?**  
   Strictly pass-by-value. For objects, the value passed is a copy of the reference, allowing property mutation of the shared object, but preventing reassignment of the caller's variable.
5. **What is the output of `console.log(0.1 + 0.2 === 0.3)` and why?**  
   `false`, because `0.1` and `0.2` have infinite repeating binary fractions in IEEE-754 double precision, summing to `0.30000000000000004`.
