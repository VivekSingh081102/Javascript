"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { createDebouncedSearcher } = require("../debounced-search.js");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

describe("Project 14: Debounced Search", () => {
  it("coalesces rapid keystrokes into one search call", async () => {
    const calls = [];
    let latest = [];
    const searcher = createDebouncedSearcher(
      async (q) => {
        calls.push(q);
        return [`match:${q}`];
      },
      { delayMs: 25, onResults: (res) => { latest = res; } }
    );

    searcher.search("j");
    searcher.search("ja");
    searcher.search("jav");
    await wait(60);

    assert.deepStrictEqual(calls, ["jav"]);
    assert.deepStrictEqual(latest, ["match:jav"]);
  });
});
