# Module 14: Browser Events

> **Environment Note:** DOM events (`addEventListener`, `MouseEvent`, `KeyboardEvent`, `CustomEvent`) run in **Web Browsers**. Open the HTML files in `examples/` in a browser.

## Table of Contents
1. [Event Handling: Inline vs `onclick` vs `addEventListener()`](#1-event-handling)
2. [The Event Object (Modern Properties)](#2-the-event-object)
3. [Event Propagation: Capturing, Target & Bubbling](#3-event-propagation)
4. [`preventDefault()` & `stopPropagation()`](#4-preventdefault--stoppropagation)
5. [Event Delegation (`e.target.closest()`)](#5-event-delegation)
6. [Keyboard, Mouse, Form & Validation Events](#6-keyboard-mouse-form--validation-events)
7. [Debouncing & Throttling Events](#7-debouncing--throttling-events)
8. [Custom Events (`CustomEvent`)](#8-custom-events)
9. [Interview Questions](#9-interview-questions)
10. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Event Handling

- **Inline HTML (`onclick="..."`):** Avoid—mixes markup and logic, fails CSP.
- **DOM Property (`btn.onclick = fn`):** Only allows **one** handler (later assignment overwrites earlier ones).
- **`element.addEventListener(type, listener, options)` (Recommended):** Supports multiple listeners, `{ capture: true }`, `{ once: true }`, `{ passive: true }`, and clean removal via `removeEventListener` or `AbortController` (`{ signal }`).

---

## 2. The Event Object

Key standard properties passed to listeners `(e) => { ... }`:
- `e.type`, `e.timeStamp`, `e.defaultPrevented`
- `e.target` (actual element clicked/triggered) vs `e.currentTarget` (element the listener is attached to!)
- Mouse: `e.clientX`, `e.clientY`, `e.button`
- Keyboard: `e.key` (`"Enter"`, `" "`, `"a"`), `e.code` (`"KeyA"`, `"Space"`), `e.ctrlKey`, `e.shiftKey`, `e.altKey`, `e.metaKey` *(avoid deprecated `e.keyCode`, `e.srcElement`, `e.toElement`)*.

---

## 3. Event Propagation (3 Phases)

1. **Capturing Phase (Top → Down):** `window` -> `document` -> `html` -> `body` -> parent -> target. Triggered when passing `true` or `{ capture: true }` as the 3rd arg of `addEventListener`.
2. **Target Phase:** Event reaches `e.target`.
3. **Bubbling Phase (Bottom → Up):** Target -> parent -> ... -> `window` (default when 3rd arg is omitted or `false`).

Note: Some events like `focus`, `blur`, and `scroll` do not bubble (`focusin` and `focusout` bubble!).

---

## 4. `preventDefault()` & `stopPropagation()`

- **`e.preventDefault()`:** Cancels the browser's default action (stopping form submission page reload, link navigation, or right-click menu).
- **`e.stopPropagation()`:** Stops the event from traveling further up/down the DOM tree (does **not** stop other listeners on the same element—use `e.stopImmediatePropagation()` for that).

---

## 5. Event Delegation

Instead of attaching 1,000 listeners to 1,000 `<li>` buttons (wastes memory and misses dynamically added items), attach **one** listener to the parent `<ul>` and use `e.target.closest(".remove-btn")` (or `classList.contains`) to handle clicks cleanly!

See [`examples/01-propagation-and-prevent-default.html`](./examples/01-propagation-and-prevent-default.html) (upgrades `04_Events/one.html`) and [`examples/02-event-delegation.html`](./examples/02-event-delegation.html) (upgrades `04_Events/two_event_delegation.html`).

---

## 6. Keyboard, Mouse, Form Events, Debounce/Throttle & `CustomEvent`

- **Form Validation:** Listen to `"submit"` (`e.preventDefault()`) and `"input"` for live validation.
- **Debouncing:** Waits until user stops typing for `N` ms (search input).
- **Throttling:** Limits execution to at most once every `N` ms (`scroll`, `resize`).
- **`CustomEvent`:** `el.dispatchEvent(new CustomEvent("cart:updated", { bubbles: true, detail: { count: 3 } }))`.

See [`examples/03-forms-debounce-custom-events.html`](./examples/03-forms-debounce-custom-events.html).

---

## 7. Interview Questions

1. **Difference between `e.target` and `e.currentTarget`?**  
   `e.target` is the element where the event originated (e.g., `<button>` inside `<li>`); `e.currentTarget` is the element whose listener is currently running (e.g., `<ul>`).
2. **How does Event Delegation work and why use `closest()`?**  
   It relies on event bubbling to a shared ancestor. `e.target.closest("button")` ensures clicks on nested icons/spans inside a button still match the button.
3. **Difference between `e.preventDefault()` and `e.stopPropagation()`?**  
   `preventDefault()` cancels native browser behavior (like navigating an `<a>` link); `stopPropagation()` stops the event from bubbling/capturing to ancestor/descendant listeners.
