// Project 13 Demo (Environment: Node.js)
"use strict";

const { TaskScheduler } = require("./scheduler.js");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const scheduler = new TaskScheduler({ concurrency: 2 });
  const order = [];

  const results = await Promise.all([
    scheduler.schedule(async () => { await sleep(20); order.push("A"); return "A"; }, { priority: 1 }),
    scheduler.schedule(async () => { await sleep(20); order.push("B"); return "B"; }, { priority: 1 }),
    scheduler.schedule(async () => { await sleep(5); order.push("LOW"); return "LOW"; }, { priority: 1 }),
    scheduler.schedule(async () => { await sleep(5); order.push("HIGH"); return "HIGH"; }, { priority: 10 }),
  ]);

  console.log("Results:", results);
  console.log("Execution completion order (HIGH beat LOW):", order);
}

main();

// Expected Output:
// Results: [ 'A', 'B', 'LOW', 'HIGH' ]
// Execution completion order (HIGH beat LOW): [ 'A', 'B', 'HIGH', 'LOW' ]
