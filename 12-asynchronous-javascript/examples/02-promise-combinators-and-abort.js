// Topic: Promise.all, allSettled, race, any, Sequential vs Parallel, AbortController
// Environment: Node.js

"use strict";

const delay = (ms, value, shouldReject = false) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldReject) reject(new Error(`Failed: ${value}`));
      else resolve(value);
    }, ms);
  });

async function runDemos() {
  // 1. Promise.all (fail-fast)
  const allRes = await Promise.all([delay(20, "A"), delay(10, "B")]);
  console.log("Promise.all:", allRes);

  // 2. Promise.allSettled (collects all outcomes)
  const settled = await Promise.allSettled([
    delay(10, "OK"),
    delay(15, "Boom", true),
  ]);
  console.log(
    "Promise.allSettled:",
    settled.map((s) => (s.status === "fulfilled" ? s.value : s.reason.message))
  );

  // 3. Promise.race (first to settle wins, even if rejected)
  const fastest = await Promise.race([delay(30, "Slow"), delay(5, "Fast")]);
  console.log("Promise.race:", fastest);

  // 4. Promise.any (first to FULFILL wins; ignores earlier rejections)
  const firstSuccess = await Promise.any([
    Promise.reject(new Error("Instant mirror down")),
    delay(15, "Backup OK"),
  ]);
  console.log("Promise.any:", firstSuccess);

  // 4b. setInterval + clearInterval + Sequential vs Parallel execution
  let ticks = 0;
  await new Promise((resolve) => {
    const intervalId = setInterval(() => {
      ticks++;
      if (ticks === 2) {
        clearInterval(intervalId);
        resolve();
      }
    }, 5);
  });
  console.log("setInterval ticks before clearInterval:", ticks);

  const [p1, p2] = await Promise.all([delay(10, "parallel-1"), delay(10, "parallel-2")]);
  console.log("Parallel results:", p1, p2);

  // 5. AbortController cancellation pattern
  const controller = new AbortController();
  const cancellableTask = (signal) =>
    new Promise((resolve, reject) => {
      if (signal.aborted) return reject(new Error("Aborted immediately"));
      const timer = setTimeout(() => resolve("Completed"), 500);
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        reject(new Error(`Cancelled: ${signal.reason}`));
      });
    });

  setTimeout(() => controller.abort("User navigated away"), 15);
  try {
    await cancellableTask(controller.signal);
  } catch (err) {
    console.log("AbortController caught:", err.message);
  }
}

runDemos();

// Expected Output:
// Promise.all: [ 'A', 'B' ]
// Promise.allSettled: [ 'OK', 'Failed: Boom' ]
// Promise.race: Fast
// Promise.any: Backup OK
// setInterval ticks before clearInterval: 2
// Parallel results: parallel-1 parallel-2
// AbortController caught: Cancelled: User navigated away
