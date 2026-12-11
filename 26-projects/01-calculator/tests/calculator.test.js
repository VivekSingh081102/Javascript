"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const Engine = require("../calculator.js");

describe("Project 01: Calculator Engine", () => {
  it("adds and chains arithmetic operations", () => {
    let s = Engine.createInitialState();
    s = Engine.inputDigit(s, "1");
    s = Engine.inputDigit(s, "2");
    s = Engine.chooseOperator(s, "+");
    s = Engine.inputDigit(s, "8");
    s = Engine.evaluate(s);
    assert.strictEqual(s.display, "20");
  });

  it("handles floating-point precision cleanly (0.1 + 0.2)", () => {
    let s = Engine.createInitialState();
    s = Engine.inputDigit(s, "0");
    s = Engine.inputDecimal(s);
    s = Engine.inputDigit(s, "1");
    s = Engine.chooseOperator(s, "+");
    s = Engine.inputDigit(s, "0");
    s = Engine.inputDecimal(s);
    s = Engine.inputDigit(s, "2");
    s = Engine.evaluate(s);
    assert.strictEqual(s.display, "0.3");
  });

  it("handles division by zero safely", () => {
    let s = Engine.createInitialState();
    s = Engine.inputDigit(s, "9");
    s = Engine.chooseOperator(s, "/");
    s = Engine.inputDigit(s, "0");
    s = Engine.evaluate(s);
    assert.match(s.display, /Division by 0/);
  });
});
