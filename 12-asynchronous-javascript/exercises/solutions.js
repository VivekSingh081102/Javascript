// Module 12: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 2: sleep with optional AbortSignal
function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new Error("Aborted"));
    const id = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(id);
        reject(new Error("Aborted"));
      },
      { once: true }
    );
  });
}

// Exercise 3: withTimeout
function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Operation timed out")), ms)
  );
  return Promise.race([promise, timeout]);
}

// Exercise 4: retryAsync
async function retryAsync(fn, maxAttempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function main() {
  await sleep(10);
  console.log("Ex 2: slept 10ms");

  try {
    await withTimeout(sleep(100), 15);
  } catch (err) {
    console.log("Ex 3:", err.message);
  }

  let calls = 0;
  const result = await retryAsync(async () => {
    calls++;
    if (calls < 3) throw new Error("Transient failure");
    return `Succeeded on attempt ${calls}`;
  }, 3);
  console.log("Ex 4:", result);
}

main();

// Expected Output:
// Ex 2: slept 10ms
// Ex 3: Operation timed out
// Ex 4: Succeeded on attempt 3
