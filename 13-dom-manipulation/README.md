# Module 13: DOM Manipulation

> **Environment Note:** The Document Object Model (`document`, `HTMLElement`, `NodeList`) exists in **Web Browsers** (not in Node.js). Open the HTML files in `examples/` inside any browser and inspect DevTools Console to run and observe them interactively.

## Table of Contents
1. [What is the DOM & the DOM Tree?](#1-what-is-the-dom--the-dom-tree)
2. [Selecting Elements (`getElementById`, `querySelector`, `querySelectorAll`)](#2-selecting-elements)
3. [Modifying Text & HTML (`innerHTML` vs `textContent` vs `innerText`)](#3-innerhtml-vs-textcontent-vs-innertext)
4. [Modifying CSS & `classList`](#4-modifying-css--classlist)
5. [Creating, Inserting & Removing Elements](#5-creating-inserting--removing-elements)
6. [DOM Traversal (Parent, Child, Sibling)](#6-dom-traversal)
7. [Attributes, Properties & `dataset` API](#7-attributes-properties--dataset-api)
8. [DOM Performance (`DocumentFragment`, Reflows/Repaints, `MutationObserver`)](#8-dom-performance)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What is the DOM & the DOM Tree?

### Definition & Why It Exists
The **Document Object Model (DOM)** is a live, in-memory **tree of node objects** constructed by the browser when parsing HTML. It exposes a standardized JavaScript API (`document`) so scripts can read, create, style, update, and remove page content dynamically.

---

## 2. Selecting Elements

| Method | Return Type | Live or Static? | Notes |
| :--- | :--- | :--- | :--- |
| `document.getElementById("title")` | `Element \| null` | N/A | Fastest single ID lookup |
| `document.querySelector(".card")` | `Element \| null` | N/A | First match for any CSS selector |
| `document.querySelectorAll("li.item")` | `NodeList` | **Static** | Supports `.forEach()`; does not auto-update when DOM changes |
| `document.getElementsByClassName("day")` | `HTMLCollection` | **Live** | Auto-updates with DOM; convert via `Array.from()` to use `.map()` |

---

## 3. `innerHTML` vs `textContent` vs `innerText`

| Property | Parses HTML tags? | Respects CSS (`display: none`)? | Triggers Reflow? | Security (XSS) |
| :--- | :--- | :--- | :--- | :--- |
| **`textContent`** | No (plain text) | No (returns hidden text too) | No | **Safe** |
| **`innerText`** | No (plain text) | **Yes** (skips `display: none` text) | **Yes** (layout-aware) | **Safe** |
| **`innerHTML`** | **Yes** (parses HTML) | No | Yes | **XSS Risk** if fed untrusted user input! |

**Rule:** Always use `textContent` when inserting user-provided text!

---

## 4. Modifying CSS & `classList`

- Inline styles: `el.style.backgroundColor = "teal";` (camelCase CSS properties).
- **Preferred (`classList`):** Toggle CSS classes cleanly without inline style clutter:
  - `el.classList.add("active")`
  - `el.classList.remove("hidden")`
  - `el.classList.toggle("open")`
  - `el.classList.contains("active")`
  - `el.classList.replace("old", "new")`

---

## 5. Creating, Inserting & Removing Elements

- Create: `const li = document.createElement("li"); li.textContent = "GoLang";`
- Modern insertion: `parent.append(el)` (end), `parent.prepend(el)` (start), `target.before(el)`, `target.after(el)`.
- Replace & Remove: `oldEl.replaceWith(newEl)`, `el.remove()`.

---

## 6. DOM Traversal

- **Children:** `parent.children` (elements only, skips text/whitespace nodes!), `parent.firstElementChild`, `parent.lastElementChild`.
- **Parents:** `el.parentElement`, `el.closest(".card")` (walks upward to nearest matching ancestor—invaluable in event delegation!).
- **Siblings:** `el.previousElementSibling`, `el.nextElementSibling`.
*(Avoid `childNodes` / `firstChild` / `nextSibling` unless you intentionally want whitespace text & comment nodes!)*

---

## 7. Attributes, Properties & `dataset` API

- `el.getAttribute("href")`, `el.setAttribute("aria-expanded", "true")`, `el.removeAttribute("disabled")`.
- **`data-*` attributes (`dataset`):** `<button data-user-id="42" data-role="admin">` maps automatically to `btn.dataset.userId === "42"` and `btn.dataset.role === "admin"`.

---

## 8. DOM Performance & `MutationObserver`

- **Reflow (Layout) & Repaint:** Reading layout properties (`offsetHeight`) right after writing styles in a loop causes **layout thrashing**. Batch DOM insertions off-screen using `document.createDocumentFragment()` and append once!
- **`MutationObserver`:** Asynchronously observes changes to child lists, attributes, or text content in a DOM subtree.

### Interactive Browser Examples
1. [`examples/01-selectors-and-text.html`](./examples/01-selectors-and-text.html) (upgrades `03_DOM/1.html`)
2. [`examples/02-traversal-and-crud.html`](./examples/02-traversal-and-crud.html) (combines & upgrades `03_DOM/2.html`, `3.html`, `4.html`)
3. [`examples/03-fragment-classlist-dataset-observer.html`](./examples/03-fragment-classlist-dataset-observer.html) (upgrades `03_DOM/5.html` + `classList` + `dataset`)

---

## 9. Interview Questions

1. **Difference between `textContent`, `innerText`, and `innerHTML`?**  
   `textContent` reads/writes raw text fast without layout; `innerText` respects CSS visibility/styling and triggers layout reflow; `innerHTML` parses HTML markup and introduces XSS risk with untrusted strings.
2. **Difference between `NodeList` and `HTMLCollection`?**  
   `HTMLCollection` is always live and contains only Element nodes; `querySelectorAll` returns a static `NodeList` with `.forEach()`.
3. **Why does `DocumentFragment` improve performance?**  
   Appending 1,000 nodes directly triggers repeated DOM mutations; building inside an off-screen `DocumentFragment` transfers all children in a single DOM insertion.
