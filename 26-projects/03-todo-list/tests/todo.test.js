"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { createTodoStore } = require("../todo-store.js");

describe("Project 03: To-Do List Store", () => {
  it("adds, toggles, filters, and removes tasks", () => {
    const store = createTodoStore();
    const t1 = store.add("  Read Module 6  ");
    store.add("Build Project");
    store.toggle(t1.id);

    assert.strictEqual(store.list("completed").length, 1);
    assert.strictEqual(store.list("active").length, 1);
    assert.deepStrictEqual(store.stats(), { total: 2, completed: 1, active: 1 });

    store.clearCompleted();
    assert.strictEqual(store.list().length, 1);
  });

  it("rejects empty task titles", () => {
    const store = createTodoStore();
    assert.throws(() => store.add("   "), /cannot be empty/);
  });
});
