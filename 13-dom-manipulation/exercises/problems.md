# Module 13: Exercises (Browser DOM)

1. **XSS-Safe Card Builder:** Write `createUserCard(name, bio)` using `document.createElement` and `textContent` (never `innerHTML`) so `<img src=x onerror=alert(1)>` renders harmlessly as plain text.
2. **Dataset Filter:** Given `<li data-category="fruit">Apple</li>` elements, write a function `filterByCategory(cat)` that hides non-matching items using `classList.toggle("hidden", ...)`.
3. **Efficient Table Render:** Render 500 table rows into `<tbody>` using `DocumentFragment`.
4. **DOM Traversal:** Given a `<td>` element, select the parent `<tr>` using `closest("tr")` and highlight all sibling `<td>` cells inside it.
