// Project 03: To-Do Store (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.TodoStore = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createTodoStore(initialTodos = []) {
    let todos = initialTodos.map((t) => ({ ...t }));
    let nextId = todos.reduce((max, t) => Math.max(max, t.id), 0) + 1;

    return {
      add(rawTitle) {
        const title = String(rawTitle ?? "").trim();
        if (!title) throw new Error("Task title cannot be empty");
        const item = { id: nextId++, title, completed: false };
        todos = [...todos, item];
        return item;
      },
      toggle(id) {
        todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
      },
      remove(id) {
        todos = todos.filter((t) => t.id !== id);
      },
      clearCompleted() {
        todos = todos.filter((t) => !t.completed);
      },
      list(filter = "all") {
        if (filter === "active") return todos.filter((t) => !t.completed);
        if (filter === "completed") return todos.filter((t) => t.completed);
        return [...todos];
      },
      stats() {
        const completed = todos.filter((t) => t.completed).length;
        return { total: todos.length, completed, active: todos.length - completed };
      },
    };
  }

  return { createTodoStore };
});
