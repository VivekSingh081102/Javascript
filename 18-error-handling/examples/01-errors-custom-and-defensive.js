// Topic: Built-in Errors, Custom Errors with cause, try/catch/finally, Console Tools, Defensive Coding
// Environment: Node.js

"use strict";

// 1. Built-in error types demonstration
try {
  JSON.parse("{invalid");
} catch (err) {
  console.log("1. SyntaxError:", err instanceof SyntaxError, "-", err.message);
}

try {
  new Array(-5);
} catch (err) {
  console.log("2. RangeError:", err instanceof RangeError, "-", err.message);
}

// 2. Custom Error subclass with ES2022 `cause`
class ValidationError extends Error {
  constructor(message, field, options) {
    super(message, options);
    this.name = "ValidationError";
    this.field = field;
  }
}

function parseUserAge(rawInput) {
  if (typeof rawInput !== "string" && typeof rawInput !== "number") {
    throw new TypeError("Age input must be string or number");
  }
  const parsed = Number(rawInput);
  if (!Number.isInteger(parsed) || parsed < 0 || parsed > 150) {
    throw new ValidationError("Age must be an integer between 0 and 150", "age");
  }
  return parsed;
}

function registerUser(payload) {
  try {
    const age = parseUserAge(payload.age);
    return { ok: true, age };
  } catch (err) {
    if (err instanceof ValidationError) {
      return { ok: false, field: err.field, error: err.message };
    }
    throw new Error("Unexpected registration failure", { cause: err });
  } finally {
    // Cleanup runs on both success and failure
  }
}

console.log("Valid age:", registerUser({ age: "25" }));
console.log("Invalid age:", registerUser({ age: -10 }));

// 3. Async error handling + console assertion & timing
async function fetchWithCatch() {
  try {
    await Promise.reject(new Error("Async timeout"));
  } catch (err) {
    console.log("Async try/catch:", err.message);
  }
}

fetchWithCatch().then(() => {
  console.assert(2 + 2 === 4, "Math broke!");
  console.table([{ stage: "validate", ok: true }]);
  console.time("loop-bench");
  let sum = 0;
  for (let i = 0; i < 10_000; i++) sum += i;
  console.timeEnd("loop-bench");
});

// Expected Output (timing duration will vary slightly):
// 1. SyntaxError: true - Expected property name or '}' in JSON at position 1 (line 1 column 2)
// 2. RangeError: true - Invalid array length
// Valid age: { ok: true, age: 25 }
// Invalid age: { ok: false, field: 'age', error: 'Age must be an integer between 0 and 150' }
// Async try/catch: Async timeout
// ┌─────────┬────────────┬──────┐
// │ (index) │ stage      │ ok   │
// ├─────────┼────────────┼──────┤
// │ 0       │ 'validate' │ true │
// └─────────┴────────────┴──────┘
// loop-bench: ...ms
