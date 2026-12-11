# Module 19: Regular Expressions

> **Who this is for:** Beginners who find regex unreadable (`/^[a-z0-9._%+-]+@.../` looks scary at first!)—broken down step-by-step from simple literal matching to groups, lookarounds, backtracking pitfalls, and real-world validation.

## Table of Contents
1. [What Is a Regular Expression & When Should You Use One?](#1-what-is-a-regular-expression)
2. [Regex Literals vs `new RegExp()` & All Flags](#2-literals-vs-new-regexp--flags)
3. [Character Classes, Anchors & Quantifiers](#3-character-classes-anchors--quantifiers)
4. [How the Regex Engine Matches: Greedy vs Lazy & Backtracking](#4-greedy-vs-lazy--backtracking)
5. [Groups: Capturing, Non-Capturing `(?:...)` & Named `(?<name>...)`](#5-groups)
6. [Lookahead & Lookbehind Assertions (Zero-Width Context Checks)](#6-lookahead--lookbehind-assertions)
7. [`String` vs `RegExp` Methods & The `/g` `lastIndex` Trap](#7-string-vs-regexp-methods--lastindex-trap)
8. [Common Mistakes, Security (ReDoS) & Real-World Validators](#8-common-mistakes-redos--real-world-use-cases)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is a Regular Expression?

### Plain-English Mental Model
Imagine searching a 500-line log file for every line shaped like `2026-04-01 ERROR User=42`. Plain `.includes()` or `.indexOf()` can only find exact fixed strings—not *"4 digits, a hyphen, 2 digits..."*.
A **Regular Expression (Regex)** is a compact mini-language for describing **text patterns**:
- **Use regex for:** Validating formats (emails, slugs, dates), extracting structured tokens from logs/URLs, cleaning whitespace, search-and-replace patterns.
- **Do NOT use regex for:** Parsing full nested HTML or JSON! (Nested structures require a real parser / DOMParser / `JSON.parse`.)

---

## 2. Literals vs `new RegExp()` & Flags

- **Regex Literal (`/pattern/flags`):** Compiled once at parse time (`const re = /\d+/g;`). Best for fixed patterns.
- **Constructor (`new RegExp(str, flags)`):** Used when pattern comes dynamically from a variable or user search query. **Important:** Remember to double-escape backslashes inside strings (`new RegExp("\\d+", "g")`), and escape special regex symbols (`.`, `*`, `?`, `+`, `[`) from untrusted input!
- **Flags:**
  - `g` — Global: find **all** matches instead of stopping at the first.
  - `i` — Case-insensitive: `/hello/i` matches `"HELLO"`.
  - `m` — Multiline: `^` and `$` match start/end of *each line* (`\n`), not just whole string.
  - `s` — DotAll: allows `.` to match newline `\n` too.
  - `u` — Unicode: handles emojis/surrogate pairs properly (`/^.$/u.test("🚀") === true`, whereas `/^.$/` without `u` is `false`!).

---

## 3. Character Classes, Anchors & Quantifiers

### Building Blocks
- **Character Classes (match 1 character):**
  - `.` → any character except `\n` (unless `/s`)
  - `\d` / `\D` → digit `[0-9]` / non-digit `[^0-9]`
  - `\w` / `\W` → word char `[A-Za-z0-9_]` / non-word
  - `\s` / `\S` → whitespace (space, tab, `\n`) / non-whitespace
  - `[aeiou]` → custom set; `[^0-9]` → negated set (`^` inside `[]` means **NOT**!)
- **Anchors (match a *position*, consuming 0 characters):**
  - `^` → start of string (or line with `/m`)
  - `$` → end of string (or line with `/m`)
  - `\b` → word boundary (between `\w` and `\W`, e.g., `/\bcat\b/` matches `"cat"` in `"the cat sat"`, NOT `"caterpillar"`!)
- **Quantifiers (apply to the token right before them):**
  - `*` → 0 or more
  - `+` → 1 or more
  - `?` → 0 or 1 (optional)
  - `{3}` → exactly 3; `{2,5}` → between 2 and 5; `{3,}` → 3 or more

---

## 4. Greedy vs Lazy & Backtracking

### How the Engine Executes Internally
By default, `+` and `*` are **greedy**:
1. Given `"<b>one</b> and <b>two</b>"` and `/<b>.*<\/b>/`:
   - `.*` immediately swallows *everything* to the end of the string.
   - Then it tries to match `<\/b>`, fails at the end, and **backtracks** character-by-character backward until it finds the **last** `</b>`!
   - Result: `"<b>one</b> and <b>two</b>"` (one giant match!).
2. Adding `?` (`*?`, `+?`) makes it **lazy (reluctant)**:
   - `.*?` matches as few characters as possible first, expanding one char at a time until the **earliest** `</b>`.
   - Result with `/g`: `["<b>one</b>", "<b>two</b>"]`.

---

## 5. Groups: Capturing, Non-Capturing & Named

- **Capturing `(abc)`:** Groups tokens AND saves matched substring in `match[1]`, `$1` in `.replace()`, or backreference `\1` (e.g., `/(\w+)\s+\1/` finds repeated words like `"the the"`!).
- **Non-Capturing `(?:abc)`:** Groups for alternation `(?:http|https)` or quantifiers without wasting a capture index.
- **Named Capturing `(?<year>\d{4})`:** Stores match cleanly on `match.groups.year`—far easier to read and maintain than `match[3]`!

---

## 6. Lookahead & Lookbehind Assertions

Zero-width assertions verify surrounding text **without consuming it** in the match:
- **Positive Lookahead `(?=...)`:** `X(?=Y)` matches `X` *only if* followed by `Y`.
- **Negative Lookahead `(?!...)`:** `X(?!Y)` matches `X` *only if NOT* followed by `Y`.
- **Positive Lookbehind `(?<=...)`:** `(?<=Y)X` matches `X` *only if* preceded by `Y` (e.g., `/(?<=\$)\d+/` extracts `"45"` without `"$"`).
- **Negative Lookbehind `(?<!...)`:** `(?<!Y)X` matches `X` *only if NOT* preceded by `Y`.

**Real-world use case — Password rules:**
`/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/` checks lowercase, uppercase, and digit anywhere in the string simultaneously using overlapping zero-width lookaheads!

---

## 7. `String` vs `RegExp` Methods & The `/g` `lastIndex` Trap

| Method | Best For | Returns |
| :--- | :--- | :--- |
| `regex.test(str)` | Boolean validation check | `true` / `false` |
| `str.match(regex)` | Quick single match (no `/g`) or array of match strings (with `/g`) | Match array or `null` |
| `str.matchAll(globalRegex)` | **All** matches **including capture groups**! | Iterator of full match objects |
| `str.replace(regex, fnOrStr)` | Pattern replacement (supports `$1` or replacer callback) | New string |
| `str.split(regex)` | Splitting by variable delimiters (`str.split(/\s*,\s*/)`) | Array of strings |

### Classic Bug: Stateful `/g` on `.test()`
A `RegExp` with `/g` stores a mutable `.lastIndex` property!
```javascript
const re = /\d+/g;
re.test("123"); // true  (re.lastIndex becomes 3!)
re.test("123"); // FALSE (starts searching at index 3, hits end of string, resets lastIndex to 0!)
```
**Rule:** Never put the `/g` flag on a regex used with `.test()`!

See [`examples/01-regex-patterns-groups-lookaround.js`](./examples/01-regex-patterns-groups-lookaround.js).

---

## 8. Common Mistakes & ReDoS Security

1. **Forgetting `^` and `$` in validators:** `/\d{4}/` returns `true` for `"abc1234xyz"`! Always anchor full-string validators with `/^\d{4}$/`.
2. **ReDoS (Catastrophic Backtracking):** Nested quantifiers like `/^(a+)+$/` on `"aaaaaaaaaaaaaaaaaaaa!"` cause exponential backtracking that freezes Node.js/browser threads. Avoid nested ambiguous quantifiers!
3. **Forgetting `.matchAll()` requires `/g`:** Calling `str.matchAll(/\d+/)` without `g` throws `TypeError`.

---

## 9. Interview Questions

1. **Why does `/\d+/g.test("123")` alternate between `true` and `false`?**  
   Global (`/g`) RegExp instances are stateful and advance `regex.lastIndex` on each match; the second call begins searching at index `3` and fails, resetting `lastIndex` back to `0`.
2. **Difference between `(?:abc)` and `(abc)`?**  
   `(?:abc)` groups for precedence/quantifiers without allocating a capturing group slot; `(abc)` captures the matched text into `match[1]`.
3. **How do you validate that a string has at least 8 chars, 1 digit, and 1 uppercase letter in one regex?**  
   Use independent anchored lookaheads: `/^(?=.*\d)(?=.*[A-Z]).{8,}$/`.
