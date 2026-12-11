# Module 7: Strings

## Table of Contents
1. [String Creation, Immutability & Unicode (UTF-16)](#1-string-creation-immutability--unicode)
2. [Template Literals, Interpolation & Escape Characters](#2-template-literals-interpolation--escape-characters)
3. [Essential String Methods](#3-essential-string-methods)
4. [Character Access & String Comparison (`localeCompare`)](#4-character-access--string-comparison)
5. [Tagged Template Literals](#5-tagged-template-literals)
6. [Common Mistakes & Real-World Applications](#6-common-mistakes--real-world-applications)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. String Creation, Immutability & Unicode

### Definition & How It Works
Strings represent immutable sequences of UTF-16 code units.
- **Always use primitives** (`"hello"`, `'hello'`, `` `hello` ``), **NOT** `new String("hello")` (which creates a wrapper object whose `typeof` is `"object"`).
- **Immutability:** Calling `str.toUpperCase()` or `str.replace(...)` never alters `str`; it always returns a **new** string. Assigning `str[0] = "X"` silently fails in sloppy mode and throws `TypeError` in strict mode.
- **Unicode Note:** Emojis and rare characters can take **2 UTF-16 code units** (surrogate pairs). `"🚀".length === 2`, while `[..."🚀"].length === 1`!

---

## 2. Template Literals, Interpolation & Escape Characters

- **Backticks (`` ` ``):** Support multi-line strings and `${expression}` interpolation.
- **Escape Characters:** `\n` (newline), `\t` (tab), `\\` (backslash), `\'`, `\"`, `\u{1F680}` (Unicode code point).

---

## 3. Essential String Methods

| Category | Methods | Notes |
| :--- | :--- | :--- |
| **Searching** | `includes()`, `startsWith()`, `endsWith()`, `indexOf()`, `lastIndexOf()` | Case-sensitive |
| **Extracting** | `slice(start, end)`, `substring(start, end)` | Prefer `slice()`—supports negative indices (`slice(-5, -1)`); `substring()` treats negatives as `0` and swaps `start > end`. |
| **Replacing** | `replace(target, rep)`, `replaceAll(target, rep)` | `replace("a", "b")` only replaces the **first** match unless using `/g` regex or `replaceAll`. |
| **Trimming & Padding** | `trim()`, `trimStart()`, `trimEnd()`, `padStart(len, ch)`, `padEnd(len, ch)` | Great for aligning table columns, masking card digits (`"4242".padStart(16, "*")`). |
| **Splitting & Joining** | `str.split(sep)` + `arr.join(sep)` | Converts string ↔ array. |
| **Case** | `toLowerCase()`, `toUpperCase()` | Returns new string. |

See [`examples/01-strings-methods-and-immutability.js`](./examples/01-strings-methods-and-immutability.js).

---

## 4. Character Access & String Comparison

- **`str.at(-1)` (ES2022):** Clean negative-index character access (returns `"k"` for `"Vivek"`), better than `str[str.length - 1]` or `str.charAt()`.
- **`str.localeCompare(other)`:** Locale-aware alphabetical sorting (handles accents and case properly instead of raw UTF-16 code-unit order where `"Z" < "a"`).

---

## 5. Tagged Template Literals

### Definition & Why It Exists
A **tag function** precedes a template literal (`` tag`Hello ${name}!` ``) and receives `(stringsArray, ...interpolatedValues)`. This lets libraries sanitize HTML against XSS, style CSS (`styled-components`), or build safe SQL queries (`sql\`SELECT * FROM users WHERE id = ${id}\``).

See [`examples/02-tagged-templates-and-comparison.js`](./examples/02-tagged-templates-and-comparison.js).

---

## 6. Common Mistakes & Real-World Applications

1. Using `new String("abc")` instead of `"abc"`.
2. Assuming `.replace("a", "b")` replaces all occurrences (it only replaces the first—use `replaceAll`).
3. Using `str.length` on strings containing emojis (`"👍🏽".length === 4`).
4. Comparing strings with `<` / `>` for UI alphabetical sorting instead of `localeCompare`.

---

## 7. Interview Questions

1. **Difference between `slice()` and `substring()`?**  
   `slice` accepts negative indices counting from the end and returns `""` if `start > end`. `substring` clamps negative indices to `0` and swaps `start` and `end` if `start > end`.
2. **Why does `"🚀".length` equal `2`?**  
   JS strings use UTF-16 encoding; characters outside the Basic Multilingual Plane occupy a surrogate pair (two 16-bit code units).
3. **How do tagged template literals prevent SQL injection or XSS?**  
   The tag function receives static template parts separately from interpolated values, allowing it to escape/parameterize every dynamic value before joining.
