# Module 13: Solutions

```javascript
// 1. XSS-Safe Card Builder
function createUserCard(name, bio) {
  const card = document.createElement("article");
  card.className = "user-card";
  const h3 = document.createElement("h3");
  h3.textContent = name;
  const p = document.createElement("p");
  p.textContent = bio;
  card.append(h3, p);
  return card;
}

// 2. Dataset Filter
function filterByCategory(category) {
  document.querySelectorAll("li[data-category]").forEach((li) => {
    const shouldHide = category !== "all" && li.dataset.category !== category;
    li.classList.toggle("hidden", shouldHide);
  });
}

// 3. Efficient Table Render
function renderRows(tbody, rows) {
  const fragment = document.createDocumentFragment();
  for (const rowData of rows) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.textContent = String(rowData);
    tr.appendChild(td);
    fragment.appendChild(tr);
  }
  tbody.appendChild(fragment);
}

// 4. DOM Traversal
function highlightRow(cell) {
  const row = cell.closest("tr");
  if (!row) return;
  for (const td of row.children) {
    td.classList.add("row-highlight");
  }
}
```
