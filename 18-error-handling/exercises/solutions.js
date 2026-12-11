// Module 18: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}
function assertOk(response) {
  if (!response.ok) throw new HttpError(response.status, `Request failed (${response.status})`);
}
try {
  assertOk({ ok: false, status: 404 });
} catch (err) {
  console.log("Ex 1:", err.name, err.status, err.message);
}

// Exercise 2:
class ConfigError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "ConfigError";
  }
}
function parseConfig(str) {
  try {
    return JSON.parse(str);
  } catch (err) {
    throw new ConfigError("Failed to parse config JSON", { cause: err });
  }
}
try {
  parseConfig("{bad}");
} catch (err) {
  console.log("Ex 2:", err.name, "| cause:", err.cause.name);
}

// Exercise 3:
function safeDivide(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new TypeError("Operands must be finite numbers");
  }
  if (b === 0) throw new RangeError("Cannot divide by zero");
  return a / b;
}

function divideWithFallback(a, b) {
  try {
    return safeDivide(a, b);
  } catch (err) {
    if (err instanceof RangeError) return 0; // Handle expected divide-by-zero
    throw err; // Rethrow unexpected TypeError
  }
}
console.log("Ex 3 div by zero fallback:", divideWithFallback(10, 0));

// Expected Output:
// Ex 1: HttpError 404 Request failed (404)
// Ex 2: ConfigError | cause: SyntaxError
// Ex 3 div by zero fallback: 0
