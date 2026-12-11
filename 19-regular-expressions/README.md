# Module 19: Regular Expressions

## Table of Contents
1. [Regex Fundamentals, Literals vs `RegExp`, and Flags](#1-regex-fundamentals-and-flags)
2. [Character Classes, Anchors & Quantifiers](#2-character-classes-anchors--quantifiers)
3. [Greedy vs Lazy Matching](#3-greedy-vs-lazy-matching)
4. [Groups (Capturing, Non-Capturing `(?:...)`, Named `(?<name>...)`)](#4-groups)
5. [Lookahead & Lookbehind Assertions](#5-lookahead--lookbehind-assertions)
6. [`String` & `RegExp` Methods (and the `/g` `lastIndex` Trap)](#6-string--regexp-methods)
7. [Practical Validation Examples](#7-practical-validation-examples)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Regex Fundamentals and Flags

### Definition & Why It Exists
A **Regular Expression (RegExp)** is a declarative pattern for matching, searching, extracting, and replacing substrings efficiently.
- **Literal (static patterns):** `/pattern/flags` (compiled at parse time).
- **Constructor (dynamic patterns):** `new RegExp(userPattern, "gi")` (remember to escape special characters with `RegExp.escape()` or manual escaping if built from user input!).
- **Common Flags:** `g` (global), `i` (case-insensitive), `m` (multiline `^`/`$`), `s` (dotAll `.` matches `\n`), `u` (Unicode-aware), `v` (set notation/Unicode properties).

---

## 2. Character Classes, Anchors & Quantifiers

- **Character Classes:** `\d` (digit `[0-9]`), `\w` (`[A-Za-z0-9_]`), `\s` (whitespace), `.` (any char except newline unless `/s`), `[a-f0-9]` (custom set), `[^0-9]` (negated set).
- **Anchors:** `^` (start), `$` (end), `\b` (word boundary).
- **Quantifiers:** `*` (0+), `+` (1+), `?` (0 or 1), `{n}` (exact), `{n,m}` (range).

---

## 3. Greedy vs Lazy Matching

By default, quantifiers (`*`, `+`) are **greedy**—they consume as much text as possible while still matching. Adding `?` (`*?`, `+?`) makes them **lazy**—they stop at the **earliest** valid match:
- Given `"<b>one</b><b>two</b>"`:
  - `/<b>.*<\/b>/` matches the **entire string** `"<b>one</b><b>two</b>"`.
  - `/<b>.*?<\/b>/g` matches `["<b>one</b>", "<b>two</b>"]`.

---

## 4. Groups (Capturing, Non-Capturing, Named)

- **Capturing `(abc)`:** Stores match in `match[1]` / backreference `\1`.
- **Non-Capturing `(?:abc)`:** Groups for quantifiers/alternation without allocating a capture slot.
- **Named Capturing `(?<year>\d{4})`:** Accessible cleanly via `match.groups.year`!

---

## 5. Lookahead & Lookbehind Assertions

Zero-width assertions check surrounding context without consuming characters:
- **Positive lookahead `(?=...)`:** `/\d+(?=px)/` matches `"12"` in `"12px"`.
- **Negative lookahead `(?!...)`:** `/\d+(?!px)/` matches numbers NOT followed by `"px"`.
- **Positive lookbehind `(?<=...)`:** `/(?<=\$)\d+/` matches `"99"` in `"$99"`.
- **Negative lookbehind `(?<!...)`:** `/(?<!-)\b\d+\b/` matches positive integers not preceded by `-`.

---

## 6. `String` & `RegExp` Methods (and `/g` `lastIndex` Trap)

- `regex.test(str)` -> boolean. **Trap:** Calling `.test()` repeatedly on a `/g` regex advances `regex.lastIndex`, causing alternating `true`/`false` results! Never put `/g` on `.test()` validators.
- `regex.exec(str)` -> detailed match array or `null`.
- `str.match(regex)`, `str.matchAll(globalRegex)` (returns iterator of all full capture details!), `str.replace(regex, replacer)`, `str.search(regex)`, `str.split(regex)`.

See [`examples/01-regex-patterns-groups-lookaround.js`](./examples/01-regex-patterns-groups-lookaround.js).

---

## 7. Interview Questions

1. **Why can `regex.test()` return `true` once and `false` on the second call with the exact same string?**  
   If `regex` has the `/g` (or `/y`) flag, `.test()` updates `regex.lastIndex` after a match and starts the next search from that offset.
2. **Difference between greedy `.*` and lazy `.*?`?**  
   Greedy matches the longest possible substring; lazy matches the shortest possible substring.
3. **What is ReDoS (Regular Expression Denial of Service)?**  
   Catastrophic backtracking caused by nested ambiguous quantifiers (e.g., `/^(a+)+$/`) on crafted non-matching input, freezing the single JS thread. Keep patterns specific and linear.
