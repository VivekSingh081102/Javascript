"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { TaskScheduler } = require("../scheduler.js");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

describe("Project 13: Promise Task Scheduler", () => {
  it("respects max concurrency and priority order", async () => {
    const scheduler = new TaskScheduler({ concurrency: 2 });
    let active = 0;
    let peak = 0;
    const executed = [];

    const makeTask = (name, ms) => async () => {
      active++;
      peak = Math.max(peak, active);
      await wait(ms);
      executed.push(name);
      active--;
      return name;
    };

    await Promise.all([
      scheduler.schedule(makeTask("t1", 20), { priority: 1 }),
      scheduler.schedule(makeTask("t2", 20), { priority: 1 }),
      scheduler.schedule(makeTask("low", 5), { priority: 1 }),
      scheduler.schedule(makeTask("urgent", 5), { priority: 10 }),
    ]);

    assert.strictEqual(peak, 2);
    assert.ok(executed.indexOf("urgent") < executed.indexOf("low"));
  });

  it("retries transient failures", async () => {
    const scheduler = new TaskScheduler({ concurrency: 1 });
    let count = 0;
    const res = await scheduler.schedule(
      async () => {
        count++;
        if (count < 3) throw new Error("Flaky");
        return "ok";
      },
      { retries: 2 }
    );
    assert.strictEqual(res, "ok");
    assert.strictEqual(count, 3);
  });
});
