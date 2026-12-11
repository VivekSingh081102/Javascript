// Topic: Promises, Chaining, async/await, and try/catch/finally
// Environment: Node.js (self-contained, no external network required)
// Preserves & expands legacy 02_Basics_2/16_Promises_AsyncAwait.js

"use strict";

// 1. Creating and consuming a Promise
const promiseOne = new Promise((resolve) => {
  setTimeout(() => {
    resolve({ username: "Vivek", email: "vivek@example.com" });
  }, 30);
});

promiseOne
  .then((user) => {
    console.log("Promise 1 resolved:", user.username);
    return user.email; // Passed to next .then()
  })
  .then((email) => {
    console.log("Chained email:", email);
  })
  .finally(() => {
    console.log("Promise 1 chain finished (finally).");
  });

// 2. async / await with try / catch / finally
function fetchUserMock(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("ERROR: JS service unavailable"));
      } else {
        resolve({ username: "javascript_master", role: "engineer" });
      }
    }, 20);
  });
}

async function loadProfile() {
  try {
    const user = await fetchUserMock(false);
    console.log("Async/Await user:", user.username);
    await fetchUserMock(true); // Triggers catch
  } catch (err) {
    console.log("Async/Await caught:", err.message);
  }
}

loadProfile();

// Expected Output:
// Async/Await user: javascript_master
// Promise 1 resolved: Vivek
// Chained email: vivek@example.com
// Promise 1 chain finished (finally).
// Async/Await caught: ERROR: JS service unavailable
