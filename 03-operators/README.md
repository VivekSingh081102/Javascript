# Module 3: Operators

> **Who this is for:** Learners building a rock-solid understanding of every JavaScript operator, how JS evaluates expressions internally, subtle coercion traps, and modern ES2020–ES2021 operators (`?.`, `??`, `??=`).

## Table of Contents
1. [Arithmetic Operators & Exponentiation / Remainder Edge Cases](#1-arithmetic-operators--edge-cases)
2. [Assignment & Logical Assignment (`+=`, `??=`, `||=`, `&&=`)](#2-assignment--logical-assignment)
3. [Unary, Prefix (`++x`) & Postfix (`x++`) Internals](#3-unary-prefix--postfix-internals)
4. [Comparison & Equality: `==` vs `===` vs `Object.is()`](#4-comparison--equality-deep-dive)
5. [Logical Operators & Short-Circuit Evaluation](#5-logical-operators--short-circuit-evaluation)
6. [Ternary (`?:`), Nullish Coalescing (`??`), and Optional Chaining (`?.`)](#6-ternary-nullish-coalescing-and-optional-chaining)
7. [Bitwise Operators (How 32-Bit Signed Operations Work)](#7-bitwise-operators)
8. [Operator Precedence & Associativity](#8-operator-precedence--associativity)
9. [Common Mistakes & Real-World Use Cases](#9-common-mistakes--real-world-use-cases)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Arithmetic Operators & Edge Cases

- `+`, `-`, `*`, `/`, `%` (remainder), `**` (exponentiation).
- **Important `%` Behavior:** `%` is the **remainder** operator, not mathematical modulo. The result keeps the sign of the left operand (`-7 % 3 === -1`). If you need a non-negative cyclic index (e.g., wrapping a carousel backward), write `((i % n) + n) % n`.
- **Division by zero:** Unlike C/Java/Python which throw an exception or crash, IEEE-754 JS math returns `Infinity`, `-Infinity`, or `NaN` (`0 / 0`)!

---

## 2. Assignment & Logical Assignment

- Standard compound assignments: `x += 5` (`x = x + 5`), `x -= 2`, `x *= 3`, `x **= 2`.
- **ES2021 Logical Assignment (Short-Circuiting!):**
  - `a ??= b` → assigns `b` to `a` **only if `a` is `null` or `undefined`** (great for default config options without mutating setters unnecessarily!).
  - `a ||= b` → assigns `b` if `a` is falsy.
  - `a &&= b` → assigns `b` if `a` is truthy.

---

## 3. Unary, Prefix & Postfix Internals

- **Unary `+`:** Fastest shorthand for `Number(x)` (`+"42" === 42`, `+true === 1`), but throws `TypeError` on `BigInt` (`+10n` -> `TypeError`).
- **`delete obj.prop`:** Removes a property from an object (never use on arrays—it leaves an empty sparse hole `<1 empty item>` without shifting indices!).
- **Prefix (`++x`) vs Postfix (`x++`):**
  ```javascript
  let x = 5;
  const a = x++; // Step 1: read old value 5 -> assign to a; Step 2: x becomes 6
  const b = ++x; // Step 1: x becomes 7; Step 2: read new value 7 -> assign to b
  ```

---

## 4. Comparison & Equality Deep Dive

### Why `==` Causes Bugs (Abstract Equality Algorithm)
When you write `a == b` and types differ, JS tries to convert both operands into numbers:
- `"" == 0` → `Number("") == 0` → `0 == 0` → **`true`**!
- `" \t\n " == 0` → **`true`**!
- `false == "0"` → `0 == 0` → **`true`**!
- `[0] == false` → `"0" == 0` → **`true`**!
- **One spec exception:** `null == undefined` is `true`, and `null`/`undefined` equal *nothing else* with `==` (`null == 0` is `false`).

### `===` (Strict Equality) vs `Object.is()`
- **`===`:** Checks type first—if types differ, immediately returns `false` without coercion.
  - Two edge cases: `NaN === NaN` is `false`, and `+0 === -0` is `true`.
- **`Object.is(a, b)`:** Exact value identity (`Object.is(NaN, NaN)` is `true`, `Object.is(+0, -0)` is `false`). Used internally by React (`useState` bailout checks) and `Map`/`Set` key matching (SameValueZero).

### Relational Operators (`<`, `>`, `<=`, `>=`) Quirk
Unlike `==`, relational operators **always convert `null` to `0`** (`ToNumber(null)`):
- `null > 0` → `0 > 0` → `false`
- `null == 0` → `false`
- `null >= 0` → `0 >= 0` → **`true`**!

See [`examples/01-arithmetic-comparison-equality.js`](./examples/01-arithmetic-comparison-equality.js).

---

## 5. Logical Operators & Short-Circuit Evaluation

### How `&&` and `||` Actually Work
In JavaScript, `&&` and `||` do **not** convert the result to `true`/`false`—they evaluate left-to-right and **return the actual deciding operand**:
- `a || b`: Evaluates `a`. If `Boolean(a)` is `true`, **stops immediately** and returns `a`. Otherwise evaluates and returns `b`.
- `a && b`: Evaluates `a`. If `Boolean(a)` is `false`, **stops immediately** and returns `a`. Otherwise evaluates and returns `b`.

**When developers use short-circuiting:**
- Guarded execution: `isReady && startEngine()`
- Conditional React JSX rendering: `{items.length > 0 && <List items={items} />}` *(Careful: `{0 && <Comp />}` renders `0` in JSX—use `items.length > 0`!)*

---

## 6. Ternary, Nullish Coalescing (`??`), and Optional Chaining (`?.`)

- **Ternary (`cond ? valTrue : valFalse`):** Unlike `if/else`, ternary is an **expression** so it can appear inside `const msg = ...`, template literals, or `return`. Avoid nesting ternaries more than 1 level deep.
- **Nullish Coalescing (`??`):** Created specifically to fix the `||` bug with valid falsy values (`0`, `""`, `false`):
  - `0 || 3000` → `3000` (BUG if port/count `0` is valid!)
  - `0 ?? 3000` → `0` (only falls back on `null` or `undefined`)
- **Optional Chaining (`?.`):** Checks if the left side is `null` or `undefined`. If so, **short-circuits the entire remaining chain** and evaluates to `undefined`:
  - `user?.profile?.getEmail?.()` — safe even if `user`, `profile`, or `getEmail` is nullish!
  - **Edge case:** `?.` only prevents errors if the property is `null`/`undefined`. If `user.getEmail` is `"not-a-function"`, `user.getEmail?.()` still throws `TypeError`!

See [`examples/02-logical-nullish-optional-ternary.js`](./examples/02-logical-nullish-optional-ternary.js).

---

## 7. Bitwise Operators

JavaScript converts operands of `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>` to **32-bit signed integers** (truncating decimals and wrapping numbers $> 2^{31}-1$!), performs bit-level operations, and returns a JS Number:
- `|` sets bit flags (`READ | WRITE`)
- `&` checks bit flags (`(mask & READ) !== 0`)
- `^` toggles bit flags (`mask ^= WRITE`)
- `~n` flips all bits (`~n === -(n + 1)`)

See [`examples/03-bitwise-and-precedence.js`](./examples/03-bitwise-and-precedence.js).

---

## 8. Operator Precedence & Associativity

- **Precedence** determines *which operator runs first* (`()` > postfix `++` > unary `!`/`typeof` > `**` > `*`/`/`/`%` > `+`/`-` > `<`/`>` > `===` > `&&` > `||`/`??` > `?:` > `=`).
- **Associativity** breaks ties of equal precedence:
  - Left-to-right: `10 - 3 - 2` = `(10 - 3) - 2 = 5`.
  - Right-to-left: `2 ** 3 ** 2` = `2 ** (3 ** 2) = 512`, and `a = b = 5` = `a = (b = 5)`.
- **Spec Rule:** Mixing `??` with `&&` or `||` without parentheses (`a || b ?? c`) is a **`SyntaxError`**. Always parenthesize `(a || b) ?? c`.

---

## 9. Common Mistakes & Real-World Use Cases

1. **Chained comparison bug:** Writing `10 < 20 < 30` (works by luck) vs `30 > 20 > 10` (`(30 > 20) > 10` → `true > 10` → `1 > 10` → **`false`**!). Always write `30 > 20 && 20 > 10`.
2. **Using `||` for numeric/boolean defaults:** Breaks when `0`, `""`, or `false` is intentional—use `??`.
3. **Using `delete arr[1]`:** Leaves an undefined hole instead of shrinking the array—use `splice` or `filter`.

---

## 10. Interview Questions

1. **What does `console.log(3 > 2 > 1)` output and why?**  
   `false`. `>` is left-to-right associative: `(3 > 2)` evaluates to `true`, then `true > 1` coerces `true` to `1`, and `1 > 1` is `false`.
2. **Why is `a || b ?? c` a SyntaxError in JavaScript?**  
   TC39 intentionally disallowed mixing `??` with `&&` or `||` without explicit parentheses to prevent subtle precedence bugs.
3. **When does `Object.is(a, b)` differ from `a === b`?**  
   Only for `NaN` (`Object.is(NaN, NaN) === true`) and signed zero (`Object.is(+0, -0) === false`).
