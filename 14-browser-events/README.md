# Module 14: Browser Events

> **Who this is for:** Beginners learning how websites respond to clicks, typing, form submissions, and custom interactions—plus why Event Bubbling and Event Delegation matter in real engineering.  
> **Environment Note:** Runs in **Web Browsers**. Open the HTML files in `examples/` inside any browser.

## Table of Contents
1. [What Is an Event & Why `addEventListener` Wins](#1-what-is-an-event--why-addeventlistener-wins)
2. [The Event Object (`e.target` vs `e.currentTarget`, Modern Keys)](#2-the-event-object)
3. [Event Propagation: Capturing, Target & Bubbling Phases](#3-event-propagation-3-phases)
4. [`preventDefault()`, `stopPropagation()` & `stopImmediatePropagation()`](#4-preventdefault-and-stoppropagation)
5. [Event Delegation (`closest()` Pattern)](#5-event-delegation)
6. [Keyboard, Mouse, Form & Validation Events](#6-keyboard-mouse-form--validation-events)
7. [Debouncing & Throttling UI Events](#7-debouncing--throttling-ui-events)
8. [Custom Events (`CustomEvent`)](#8-custom-events)
9. [Common Mistakes & Real-World Use Cases](#9-common-mistakes--real-world-use-cases)
10. [Interview Questions](#10-interview-questions)
11. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is an Event & Why `addEventListener` Wins

Events are signals fired by the browser when something happens (`click`, `input`, `keydown`, `submit`, `DOMContentLoaded`).
- **Inline (`<button onclick="...">`):** Avoid—mixes JS into HTML and fails CSP.
- **Property (`btn.onclick = fn`):** Assigning a second handler silently **overwrites** the first.
- **`btn.addEventListener(type, handler, options)` (Standard):** Supports multiple listeners, `{ once: true }`, `{ capture: true }`, `{ passive: true }` (tells browser `scroll`/`touchstart` won't call `preventDefault()`, enabling smooth 60fps scrolling), and `{ signal: controller.signal }` for effortless cleanup!

---

## 2. The Event Object

When an event fires, the browser passes an `Event` object `e`:
- **`e.target` vs `e.currentTarget` (Critical!):**
  - `e.target`: the deepest element that actually triggered the click (e.g., `<span>Delete</span>` inside `<button>`).
  - `e.currentTarget`: the element where the listener is attached (e.g., `<ul id="list">`).
- **Keyboard:** `e.key` (character/key meaning: `"Enter"`, `"a"`, `"Escape"`) and `e.code` (physical key location: `"KeyA"`, `"Space"`). *Avoid deprecated `e.keyCode`!*

---

## 3. Event Propagation (3 Phases)

Suppose you click `<button>` inside `<li>` inside `<ul>`:
```text
1. CAPTURING (Top → Down): window → document → html → body → ul → li
2. TARGET:                 button (e.target)
3. BUBBLING (Bottom → Up): li → ul → body → html → document → window
```
By default, `addEventListener("click", fn)` listens in the **Bubbling** phase (`capture: false`). Passing `{ capture: true }` (or `true`) runs the listener during **Capturing** on the way down!
*(Note: `focus`, `blur`, `mouseenter`, `mouseleave`, and `scroll` do NOT bubble—use `focusin`/`focusout` if bubbling focus is needed.)*

---

## 4. `preventDefault()` and `stopPropagation()`

- **`e.preventDefault()`:** Stops the browser's built-in native action (reloading page on `<form>` submit, following `<a href>`, opening context menu), while **still letting the event bubble**!
- **`e.stopPropagation()`:** Stops the event from traveling to parent/child elements in the DOM tree (does **not** prevent native link navigation unless `preventDefault()` is also called!).
- **`e.stopImmediatePropagation()`:** Stops propagation AND cancels remaining listeners on the *same* element.

See [`examples/01-propagation-and-prevent-default.html`](./examples/01-propagation-and-prevent-default.html).

---

## 5. Event Delegation

### Why It Exists & How It Works
Imagine a dynamic shopping list with 500 `<li>` items and a Delete `<button>` per item. Attaching 500 individual click listeners wastes memory AND breaks whenever you add a new `<li>` later!
With **Event Delegation**, you attach **one** listener to the parent `<ul>`:
```javascript
list.addEventListener("click", (e) => {
  const removeBtn = e.target.closest(".remove-btn"); // Handles clicks on nested icons/spans too!
  if (!removeBtn) return;
  removeBtn.closest("li")?.remove();
});
```
Because clicks bubble up to `<ul>`, one listener handles both existing and future items automatically!

See [`examples/02-event-delegation.html`](./examples/02-event-delegation.html).

---

## 6. Forms, Validation, Debounce/Throttle & `CustomEvent`

- **`submit` event:** Always attach to `<form>` (not `<button>` click!), because pressing `Enter` in an input triggers `"submit"`, not always button click; call `e.preventDefault()` to handle via JS/Fetch.
- **Debouncing (`input`):** Delays search API calls until user pauses typing for e.g. 300ms.
- **Throttling (`scroll`/`resize`):** Caps firing rate to once per `N` ms.
- **`CustomEvent`:** Allows decoupled components to communicate (`el.dispatchEvent(new CustomEvent("cart:updated", { bubbles: true, detail: { count: 2 } }))`).

See [`examples/03-forms-debounce-custom-events.html`](./examples/03-forms-debounce-custom-events.html).

---

## 7. Common Mistakes & Real-World Use Cases

1. Checking `e.target.className === "btn"` (breaks if element has `"btn primary"` or user clicks an `svg` icon inside the button—use `e.target.closest(".btn")`!).
2. Listening for `click` on a submit button instead of `submit` on the `<form>`.
3. Forgetting `{ once: true }` or `AbortController` cleanup on temporary modal/window listeners (memory leak).

---

## 8. Interview Questions

1. **Difference between `e.target` and `e.currentTarget`?**  
   `e.target` is the element where the event originated; `e.currentTarget` is the element whose listener is currently executing.
2. **Why is `e.target.closest(".btn")` better than `e.target.classList.contains("btn")` in delegation?**  
   If `<button class="btn"><span>Save</span></button>` is clicked on the `<span>`, `e.target` is the `<span>`, not `<button>`—`closest(".btn")` walks up to find the button reliably.
3. **Can `e.stopPropagation()` prevent a `<form>` submission reload or `<a>` navigation?**  
   No—`stopPropagation()` only halts DOM bubbling/capturing; `e.preventDefault()` cancels the browser's default action.
