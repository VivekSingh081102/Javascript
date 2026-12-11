"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { formatElapsed, createStopwatch, createCountdown } = require("../timer-engine.js");

describe("Project 07: Stopwatch & Countdown", () => {
  it("formats elapsed milliseconds accurately", () => {
    assert.strictEqual(formatElapsed(65430), "01:05.43");
  });

  it("tracks start, pause, resume, and laps with injected clock", () => {
    let time = 1000;
    const sw = createStopwatch(() => time);
    sw.start();
    time += 2500;
    sw.lap();
    sw.pause();
    time += 5000; // paused duration should not count
    sw.start();
    time += 500;

    assert.strictEqual(sw.getElapsed(), 3000);
    assert.deepStrictEqual(sw.getLaps(), [2500]);
  });

  it("counts down to zero without going negative", () => {
    let time = 0;
    const cd = createCountdown(3000, () => time);
    cd.start();
    time = 3500;
    assert.strictEqual(cd.getRemaining(), 0);
    assert.strictEqual(cd.isDone(), true);
  });
});
