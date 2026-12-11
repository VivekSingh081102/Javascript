# Module 7: Strings

> **Who this is for:** Beginners learning text processing in JavaScript, including how strings are encoded (UTF-16), why they cannot be mutated in place, and how modern string methods + tagged templates work.

## Table of Contents
1. [String Creation & Immutability (What Happens in Memory)](#1-string-creation--immutability)
2. [UTF-16 Encoding: Why `"🚀".length === 2`!](#2-utf-16-encoding-and-unicode)
3. [Template Literals, Interpolation & Escape Characters](#3-template-literals-interpolation--escape-characters)
4. [Complete String Methods Reference (Search, Extract, Replace, Pad, Split)](#4-complete-string-methods-reference)
5. [`slice()` vs `substring()` & `charAt()` vs `at()`](#5-slice-vs-substring--charat-vs-at)
6. [String Comparison & `localeCompare()`](#6-string-comparison--localecompare)
7. [Tagged Template Literals (How Libraries Build Safe HTML / SQL)](#7-tagged-template-literals)
8. [Common Mistakes & Real-World Use Cases](#8-common-mistakes--real-world-use-cases)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. String Creation & Immutability

### Plain-English Mental Model
A string is a read-only sequence of characters (`"Vivek"`, `'JS'`, `` `Hello` ``).
- **Never use `new String("abc")`:** That creates an Object wrapper (`typeof new String("abc") === "object"`), which breaks `===` comparisons (`new String("a") === "a"` is `false`) and wastes memory.
- **Why Strings Are Immutable:** Once `"Vivek"` is created in memory, its characters cannot be altered (`str[0] = "B"` fails with `TypeError` in strict mode). Methods like `.toUpperCase()`, `.trim()`, and `.replace()` **always allocate and return a brand-new string**, leaving the original untouched. Immutability allows safe string sharing, interning, and predictable keys in `Map`/objects.

---

## 2. UTF-16 Encoding and Unicode

JavaScript stores strings as sequences of **16-bit UTF-16 code units**.
- Standard English/ASCII characters fit in 1 code unit (`"A".length === 1`).
- Emojis and rare scripts sit outside the 16-bit Basic Multilingual Plane, so JS stores them as a **surrogate pair** of 2 code units (`"🚀".length === 2`!).
- **What happens if you slice or reverse `"🚀"` carelessly?** Splitting by `.split("")` or indexing `str[0]` tears the surrogate pair in half, producing broken replacement characters (``)!
- **Safe way to count/iterate visual characters (code points):** Use `[...str]` or `for (const ch of str)` (iterates by Unicode code point, so `[..."🚀"].length === 1`) and `str.codePointAt(0)`!

---

## 3. Template Literals, Interpolation & Escape Characters

- Backticks (`` `Hello, ${name}!` ``) evaluate any JS expression inside `${...}`, convert it to a string, and concatenate cleanly—even across multiple lines without `\n`.
- **Escape sequences:** `\n` (newline), `\t` (tab), `\\` (literal `\`), `\'`, `\"`, `\u{1F680}` (`🚀`).

---

## 4. Complete String Methods Reference

| Category | Method | Behavior & Edge Cases |
| :--- | :--- | :--- |
| **Search** | `includes(sub, pos)` | Case-sensitive boolean |
| | `startsWith(sub)` / `endsWith(sub)` | Prefix/suffix check |
| | `indexOf(sub)` / `lastIndexOf(sub)` | Index or `-1` (`indexOf("") === 0`!) |
| **Extract** | `slice(start, end)` | **Preferred.** Negative indices count from end; `end` excluded |
| | `substring(start, end)` | Negative args treated as `0`; swaps if `start > end` |
| **Replace** | `replace(target, rep)` | Replaces **ONLY the first match** when given a string! |
| | `replaceAll(target, rep)` | ES2021: replaces **all** matches (string or `/g` regex) |
| **Trim** | `trim()`, `trimStart()`, `trimEnd()` | Strips spaces, tabs, newlines |
| **Pad** | `padStart(len, ch)`, `padEnd(len, ch)` | Zero-padding `"5".padStart(2, "0")` → `"05"`, card masking |
| **Split** | `split(sep, limit)` | `"a,b,c".split(",")` → `["a", "b", "c"]` |

See [`examples/01-strings-methods-and-immutability.js`](./examples/01-strings-methods-and-immutability.js).

---

## 5. `slice()` vs `substring()` & `charAt()` vs `at()`

- `"Vivek".slice(-3)` → `"vek"` (last 3 chars). `"Vivek".substring(-3)` → `"Vivek"` (clamps `-3` to `0`!).
- `"Vivek".at(-1)` → `"k"` (ES2022 negative indexing!). `"Vivek".charAt(-1)` → `""`; `"Vivek"[-1]` → `undefined`.

---

## 6. String Comparison & `localeCompare()`

Raw comparison (`"Apple" < "banana"`) compares UTF-16 numeric codes, where **all** ASCII uppercase letters (`A=65..Z=90`) come before lowercase letters (`a=97..z=122`), so `"Zebra" < "apple"` is `true`!
Always use `a.localeCompare(b)` when sorting names, cities, or UI tables alphabetically.

---

## 7. Tagged Template Literals

### How It Works Internally
When you write `` safeHtml`<p>Hi ${userInput}</p>` ``, JS splits the template into:
1. `strings`: an array of static literal pieces `["<p>Hi ", "</p>"]`
2. `...values`: the evaluated interpolated expressions `[userInput]`

Your tag function inspects/escapes every dynamic value *separately* before assembling the output—preventing XSS and SQL injection automatically!

See [`examples/02-tagged-templates-and-comparison.js`](./examples/02-tagged-templates-and-comparison.js).

---

## 8. Common Mistakes & Real-World Use Cases

1. Calling `str.replace(" ", "-")` expecting all spaces to be replaced (it only replaces the first space—use `replaceAll` or `/ /g`).
2. Using `str.split("").reverse().join("")` on strings containing emojis (corrupts surrogate pairs—use `[...str].reverse().join("")`).
3. Forgetting `.trim()` before checking `if (input === "")` on user forms.
4. Forgetting that `replaceAll(regexWithoutG, ...)` throws `TypeError` (regex passed to `replaceAll` MUST include `/g`).

**When developers use strings heavily:** Form normalization/validation, URL slug generation, log parsing, masking PII/tokens, XSS-safe HTML templating, CSV parsing.

---

## 9. Interview Questions

1. **Why does `"hello".replace("l", "x")` return `"hexlo"` instead of `"hexxo"`?**  
   `replace` with a string search target only replaces the *first* match; use `replaceAll("l", "x")` or `/l/g`.
2. **Why is `str.at(-1)` better than `str.charAt(str.length - 1)`?**  
   Cleaner syntax, supports negative offsets directly, and returns `undefined` (instead of `""`) on out-of-bounds indices.
3. **Why does `"🚀".length` equal `2`, and how do you get its visual character count?**  
   UTF-16 stores code points outside the Basic Multilingual Plane as a 2-unit surrogate pair; `[..."🚀"].length` (or `Intl.Segmenter` for combined emojis like `"👨‍👩‍👧"`) gives accurate character/grapheme counts.
