# Project 03: To-Do List

## Problem Statement
Build a reactive, persistent To-Do List application supporting adding tasks, toggling completion, deleting tasks, filtering (`all`, `active`, `completed`), clearing completed items, and `localStorage` persistence.

## Requirements
- Reject empty/whitespace-only task titles.
- Support toggle completion, delete, filter views, and summary counts.
- Render safely via DOM nodes (`textContent`) without XSS risk.
- Persist state in `localStorage` in the browser.

## Concepts Used
- Immutable array operations (`map`, `filter`) (`Module 6`, `Module 21`)
- Event delegation (`Module 14`)
- `localStorage` + JSON serialization (`Module 15`)
- Unit testing (`Module 25`)

## Folder Structure
```text
03-todo-list/
├── README.md
├── todo-store.js
├── index.html
└── tests/
    └── todo.test.js
```

## Expected Output
- Adding `"Learn JS"` creates `{ id, title: "Learn JS", completed: false }`.
- Filtering `"completed"` returns only completed tasks.

## Testing Instructions
```bash
node --test 26-projects/03-todo-list/tests/todo.test.js
```

## Possible Improvements
- Inline task editing on double-click and drag-and-drop reordering.
