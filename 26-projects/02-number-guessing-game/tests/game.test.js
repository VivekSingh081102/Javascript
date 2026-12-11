"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { createGame } = require("../game.js");

describe("Project 02: Number Guessing Game", () => {
  it("rejects out-of-range guesses without losing attempts", () => {
    const game = createGame({ secret: 42 });
    const res = game.submitGuess(150);
    assert.strictEqual(res.valid, false);
    assert.strictEqual(game.getState().remaining, 10);
  });

  it("guides high/low and detects win", () => {
    const game = createGame({ secret: 50 });
    assert.match(game.submitGuess(20).message, /Too low/);
    assert.match(game.submitGuess(80).message, /Too high/);
    const win = game.submitGuess(50);
    assert.strictEqual(win.status, "won");
    assert.strictEqual(win.remaining, 7);
  });

  it("ends game on loss after maxAttempts", () => {
    const game = createGame({ maxAttempts: 2, secret: 99 });
    game.submitGuess(1);
    const lost = game.submitGuess(2);
    assert.strictEqual(lost.status, "lost");
    assert.strictEqual(lost.remaining, 0);
  });
});
