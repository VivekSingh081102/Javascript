# Module 13: DOM Manipulation

> **Who this is for:** Beginners learning how JavaScript talks to HTML pages in the browser. Zero prior DOM knowledge is assumed.  
> **Environment Note:** `document` and DOM elements exist only in **Web Browsers** (open `.html` files in `examples/` and inspect DevTools Console).

## Table of Contents
1. [What Is the DOM & How Does the Browser Build the DOM Tree?](#1-what-is-the-dom--the-dom-tree)
2. [Selecting Elements (`getElementById`, `querySelector`, Live vs Static Collections)](#2-selecting-elements)
3. [Reading & Modifying Text and HTML (`textContent` vs `innerText` vs `innerHTML`)](#3-textcontent-vs-innertext-vs-innerhtml)
4. [Styling & `classList` vs Inline `style`](#4-styling--classlist)
5. [Creating, Inserting, Replacing & Removing Nodes](#5-creating-inserting-replacing--removing-nodes)
6. [DOM Traversal (Element-Only vs All-Nodes)](#6-dom-traversal)
7. [Attributes, DOM Properties & `dataset` API](#7-attributes-properties--dataset-api)
8. [DOM Performance: Reflows, Repaints, Layout Thrashing & `DocumentFragment`](#8-dom-performance)
9. [Common Mistakes & Real-World Use Cases](#9-common-mistakes--real-world-use-cases)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is the DOM & the DOM Tree?

### Plain-English Mental Model
When your browser downloads an HTML file (`<html><body><h1>Hi</h1></body></html>`), HTML text itself cannot be clicked or updated dynamically. So the browser parses the HTML into a **live tree of JavaScript objects** in memory called the **Document Object Model (DOM)**:
- `document` (Root object)
  - `<html>` (`Element` node)
    - `<body>` (`Element` node)
      - `<h1>` (`Element` node) → `"Hi"` (`Text` node)

Every tag (`<div>`, `<li>`, `<button>`) becomes an `Element` object with properties (`.textContent`, `.classList`, `.style`) and methods (`.append()`, `.remove()`). Changing a DOM object immediately updates what the user sees on screen!

---

## 2. Selecting Elements

| Method | Matches | Return Type | Live or Static? |
| :--- | :--- | :--- | :--- |
| `document.getElementById("title")` | Single element by `id` | `Element \| null` | N/A |
| `document.querySelector(".card")` | **First** match for CSS selector | `Element \| null` | N/A |
| `document.querySelectorAll("li.item")` | **All** matches for CSS selector | `NodeList` | **Static** snapshot (safe while mutating DOM!) |
| `document.getElementsByClassName("day")` | Elements with class | `HTMLCollection` | **Live** (auto-updates if elements are added/removed!) |

**Why Live vs Static Matters:** If you loop over a **live** `HTMLCollection` while removing elements (`collection[i].remove()`), the collection shrinks *mid-loop* and skips elements! Prefer `querySelectorAll` (static `NodeList` with `.forEach()`).

See [`examples/01-selectors-and-text.html`](./examples/01-selectors-and-text.html).

---

## 3. `textContent` vs `innerText` vs `innerHTML`

| Property | Reads/Writes | CSS-aware (`display:none`)? | Performance | XSS Security |
| :--- | :--- | :--- | :--- | :--- |
| **`textContent`** | Raw text of node & descendants | No (includes hidden spans) | **Fast** (no layout needed) | **Safe** (escapes tags as plain text) |
| **`innerText`** | Visible rendered text only | **Yes** (skips hidden elements) | **Slower** (forces layout reflow!) | **Safe** |
| **`innerHTML`** | HTML markup string | No | Parses HTML + rebuilds nodes | **DANGEROUS** with user input! |

**Security Example (XSS):** If a user sets their username to `<img src=x onerror="stealCookies()">`:
- `el.textContent = username` renders literally `<img src=x ...>` as harmless text.
- `el.innerHTML = username` executes the attacker's JavaScript!

---

## 4. Styling & `classList`

- Inline `el.style.backgroundColor = "teal";` sets `style="..."` directly on the element (highest specificity, mixes CSS into JS).
- **Preferred (`classList`):** Keep CSS rules in stylesheets and toggle classes cleanly:
  - `el.classList.add("open", "highlight")`
  - `el.classList.remove("hidden")`
  - `el.classList.toggle("active", isLoggedIn)` (optional 2nd boolean argument forces add/remove!)
  - `el.classList.contains("active")`

---

## 5. Creating, Inserting, Replacing & Removing Nodes

Modern ergonomic DOM methods:
1. Create: `const li = document.createElement("li"); li.textContent = "Rust";`
2. Insert: `ul.append(li)` (end), `ul.prepend(li)` (start), `target.before(li)`, `target.after(li)`.
3. Replace & Remove: `oldEl.replaceWith(newEl)` and `el.remove()`.

See [`examples/02-traversal-and-crud.html`](./examples/02-traversal-and-crud.html).

---

## 6. DOM Traversal

HTML whitespace/newlines between tags create invisible `#text` nodes!
- **Always use Element-only traversal** to skip whitespace & comment nodes:
  - `parent.children`, `parent.firstElementChild`, `parent.lastElementChild`
  - `el.parentElement`, `el.closest(".card")` (walks upward to nearest matching ancestor)
  - `el.previousElementSibling`, `el.nextElementSibling`
- *(Avoid `childNodes`, `firstChild`, `nextSibling` unless you intentionally need raw text/comment nodes.)*

---

## 7. Attributes, Properties & `dataset` API

- **HTML Attribute vs DOM Property:** Attributes sit in HTML (`<input value="hello">`); properties live on the JS DOM object (`input.value`). Typing into an `<input>` updates the `input.value` *property*, NOT the initial `getAttribute("value")` HTML attribute!
- **`dataset` (`data-*`):** `<button data-user-id="42" data-plan="pro">` automatically converts kebab-case to camelCase: `btn.dataset.userId === "42"`, `btn.dataset.plan === "pro"`.

---

## 8. DOM Performance: Reflows, Repaints & `DocumentFragment`

Every time you change geometry (width, font-size, adding nodes), the browser performs:
1. **Reflow (Layout):** Recalculating exact `(x, y, width, height)` positions of elements on the page (expensive!).
2. **Repaint:** Drawing pixels on screen.

**Two Performance Rules:**
1. **Batch insertions with `DocumentFragment`:** Build 100 `<li>` elements inside `const frag = document.createDocumentFragment()`, then call `ul.appendChild(frag)` **once** (1 reflow instead of 100!).
2. **Avoid Layout Thrashing:** Don't read `el.offsetHeight` right after writing `el.style.width` inside a loop—group all reads first, then all writes!

See [`examples/03-fragment-classlist-dataset-observer.html`](./examples/03-fragment-classlist-dataset-observer.html).

---

## 9. Common Mistakes & Real-World Use Cases

1. Using `innerHTML` with user-controlled strings (XSS vulnerability) or calling `ul.innerHTML += "<li>...</li>"` inside a loop (destroys existing child event listeners!).
2. Querying `document.querySelector(...)` and calling `.addEventListener` without checking for `null`.
3. Iterating `parent.childNodes` and getting unexpected `#text` whitespace nodes instead of `parent.children`.

---

## 10. Interview Questions

1. **Difference between `HTMLCollection` and `NodeList`?**  
   `HTMLCollection` (`getElementsByClassName`) is always live and element-only; `querySelectorAll` returns a static `NodeList` supporting `.forEach()`.
2. **What is Layout Thrashing and how do you prevent it?**  
   Repeatedly interleaving DOM style writes and layout reads (`offsetWidth`, `getBoundingClientRect`) in a loop forces synchronous layout recalculations on every iteration. Batch reads before writes, or use `DocumentFragment` / `requestAnimationFrame`.
3. **Why does `input.getAttribute("value")` differ from `input.value` after the user types?**  
   `getAttribute("value")` reads the initial HTML attribute; `input.value` reads the live DOM property reflecting current user input.
