"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { createNotesRepo, createMemoryStorage } = require("../notes-app.js");

describe("Project 12: Notes Repository", () => {
  it("persists across repository instances and sorts pinned notes first", () => {
    const storage = createMemoryStorage();
    const repo1 = createNotesRepo(storage, "test_notes");
    const n1 = repo1.create({ title: "First Note", body: "Learn closures" });
    repo1.create({ title: "Second Note", body: "Learn promises" });
    repo1.togglePin(n1.id);

    const repo2 = createNotesRepo(storage, "test_notes");
    const list = repo2.list();
    assert.strictEqual(list.length, 2);
    assert.strictEqual(list[0].title, "First Note");
    assert.strictEqual(repo2.list("promises").length, 1);
  });
});
