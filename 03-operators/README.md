# Module 3: Operators

## Table of Contents
1. [Arithmetic & Assignment Operators](#1-arithmetic--assignment-operators)
2. [Unary, Increment (`++`), and Decrement (`--`)](#2-unary-increment--and-decrement--)
3. [Comparison Operators & Equality (`==` vs `===` vs `Object.is`)](#3-comparison-operators--equality)
4. [Logical Operators & Short-Circuit Evaluation](#4-logical-operators--short-circuit-evaluation)
5. [Ternary (`?:`), Nullish Coalescing (`??`), and Optional Chaining (`?.`)](#5-ternary-nullish-coalescing-and-optional-chaining)
6. [Bitwise Operators](#6-bitwise-operators)
7. [Operator Precedence & Associativity](#7-operator-precedence--associativity)
8. [Common Mistakes & Real-World Applications](#8-common-mistakes--real-world-applications)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Arithmetic & Assignment Operators

### Definition & Why It Exists
Operators perform computations, comparisons, and logical decisions on operands (values/variables).
- **Arithmetic:** `+`, `-`, `*`, `/`, `%` (remainder), `**` (exponentiation, right-associative).
- **Assignment:** `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=`, plus **Logical Assignment (ES2021):** `&&=`, `||=`, `??=`.

### Important Difference: `%` is Remainder, Not Mathematical Modulo
In JavaScript, `-7 % 3 === -1` (keeps the sign of the dividend), whereas mathematical modulo is positive (`2`).

---

## 2. Unary, Increment (`++`), and Decrement (`--`)

- **Unary `+` / `-`:** Coerces operand to Number (`+"42"` -> `42`, `-true` -> `-1`).
- **`typeof`, `delete`, `void`:** Inspect type, remove object properties, or evaluate expression returning `undefined`.
- **Prefix (`++x`) vs Postfix (`x++`):**
  - `++x` increments `x` **first** and evaluates to the **new** value.
  - `x++` evaluates to the **old** value first, then increments `x`.

---

## 3. Comparison Operators & Equality

### `==` (Abstract / Loose Equality) vs `===` (Strict Equality) vs `Object.is()`
- **`==`:** Performs type coercion if types differ (`"2" == 2` is `true`; `null == undefined` is `true`; `null == 0` is `false`).
- **`===`:** Checks **both value and type** without coercion (`"2" === 2` is `false`; `NaN === NaN` is `false`; `+0 === -0` is `true`). **Always default to `===` and `!==`.**
- **`Object.is(a, b)`:** Same as `===` except `Object.is(NaN, NaN)` is `true` and `Object.is(+0, -0)` is `false`.
- **Relational quirk (`<`, `>`, `<=`, `>=`):** Unlike `==`, relational comparisons convert `null` to `0` (`null >= 0` is `true`, `null > 0` is `false`, `null == 0` is `false`!).

See [`examples/01-arithmetic-comparison-equality.js`](./examples/01-arithmetic-comparison-equality.js).

---

## 4. Logical Operators & Short-Circuit Evaluation

### How It Works
`&&` (AND) and `||` (OR) do **not** necessarily return a Boolean—they return **one of the operand values**:
- `a || b`: returns `a` if `a` is truthy; otherwise evaluates and returns `b`.
- `a && b`: returns `a` if `a` is falsy; otherwise evaluates and returns `b`.
- `!a`: coerces `a` to boolean and negates it (`!!a` converts any value to a strict boolean).

**Short-Circuiting:** If the left operand already determines the result (`false && expensiveFn()`, `true || expensiveFn()`), the right side is **never executed**.

---

## 5. Ternary (`?:`), Nullish Coalescing (`??`), and Optional Chaining (`?.`)

- **Ternary:** `condition ? exprIfTrue : exprIfFalse` — expression-based conditional.
- **Nullish Coalescing (`??`):** Returns right side **only** when left side is `null` or `undefined`!
  - **Crucial difference from `||`:** `0 || 10` -> `10` (buggy if `0` is valid!), whereas `0 ?? 10` -> `0`, `"" ?? "default"` -> `""`.
- **Optional Chaining (`?.`):** Short-circuits to `undefined` instead of throwing `TypeError` when accessing properties/methods/indices on `null` or `undefined`:
  - `user?.address?.city`
  - `callback?.()`
  - `arr?.[0]`

See [`examples/02-logical-nullish-optional-ternary.js`](./examples/02-logical-nullish-optional-ternary.js).

---

## 6. Bitwise Operators

Operate on **32-bit signed integers**:
- `&` (AND), `|` (OR), `^` (XOR), `~` (NOT: `~n === -(n + 1)`), `<<` (left shift), `>>` (sign-propagating right shift), `>>>` (unsigned zero-fill right shift).
- **Real-world uses:** Permission bitmasks (`READ | WRITE`), RGB color channel extraction, binary protocols, fast `| 0` integer truncation (only for 32-bit safe range).

See [`examples/03-bitwise-and-precedence.js`](./examples/03-bitwise-and-precedence.js).

---

## 7. Operator Precedence & Associativity

- **Precedence** decides which operator binds tighter (`*` before `+`, `**` before `*`, `&&` before `||`, `=` near the bottom).
- **Associativity** decides direction for equal precedence: most binary operators are **left-to-right** (`10 - 3 - 2 === 5`), while `**`, unary operators, ternary `?:`, and assignment `=` are **right-to-left** (`2 ** 3 ** 2 === 2 ** 9 === 512`).
- **Rule of thumb:** Always use parentheses `(...)` for non-trivial expressions. Note also that mixing `??` directly with `&&` or `||` without parentheses is a `SyntaxError` in JavaScript!

---

## 8. Common Mistakes & Real-World Applications

### Common Mistakes
1. Using `port = envPort || 3000` when `0` is a valid setting—use `??` instead (`0 ?? 3000 === 0`).
2. Using `==` and accidentally matching `"" == 0` (`true`) or `" \t\n" == 0` (`true`).
3. Writing `a < b < c` (in JS `10 < 5 < 3` evaluates `(10 < 5) < 3` -> `false < 3` -> `0 < 3` -> `true`!). Always write `a < b && b < c`.
4. Mixing `a || b ?? c` without parentheses (`SyntaxError`).

---

## 9. Interview Questions

1. **What does `console.log(1 < 2 < 3)` and `console.log(3 > 2 > 1)` print?**  
   `1 < 2 < 3` -> `true < 3` -> `1 < 3` -> `true`.  
   `3 > 2 > 1` -> `true > 1` -> `1 > 1` -> `false`!
2. **Why does `null >= 0` evaluate to `true` while `null == 0` is `false`?**  
   Relational operators (`>=`) perform `ToNumber(null)` which is `0` (`0 >= 0` is `true`). Loose equality (`==`) defines `null` as equal only to `null` and `undefined`.
3. **Explain the difference between `||` and `??` with examples.**  
   `||` falls back on any falsy value (`0`, `""`, `false`, `NaN`, `null`, `undefined`); `??` falls back only on `null` and `undefined`.
4. **Why is `a && b ?? c` a SyntaxError?**  
   ECMAScript intentionally forbids unparenthesized mixing of `??` with `&&`/`||` to prevent precedence ambiguity bugs.
