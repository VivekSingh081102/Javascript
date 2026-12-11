"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { formatClock } = require("../clock.js");

describe("Project 06: Digital Clock", () => {
  it("formats 24-hour and 12-hour time with zero padding", () => {
    const sample = new Date(2026, 0, 1, 14, 5, 9);
    assert.strictEqual(formatClock(sample, { hour12: false }).time, "14:05:09");
    assert.strictEqual(formatClock(sample, { hour12: true }).time, "02:05:09 PM");
  });

  it("handles midnight as 12 AM in 12-hour mode", () => {
    const midnight = new Date(2026, 0, 1, 0, 0, 5);
    assert.strictEqual(formatClock(midnight, { hour12: true }).time, "12:00:05 AM");
  });
});
