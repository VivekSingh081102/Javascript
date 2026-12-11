// Topic: Hello JavaScript, Official Docs, and Runtime Detection
// Environment: Node.js (also works in Browser DevTools Console)
// Preserves & expands legacy 01_Basics_1/1_Test.js and runtime notes from 3_dataTypes.js

"use strict";

console.log("Hello, JavaScript!");

// Official References:
// 1. ECMAScript Specification: https://tc39.es/ecma262/
// 2. MDN Web Docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript

// Cross-environment global object (ES2020)
console.log("globalThis available:", typeof globalThis === "object");

// Detecting current runtime safely
const isNode =
  typeof process !== "undefined" &&
  process.versions != null &&
  typeof process.versions.node === "string";

const isBrowser =
  typeof window !== "undefined" && typeof document !== "undefined";

console.log("Running in Node.js:", isNode);
console.log("Running in Browser:", isBrowser);

// Note: alert(3 + 3) only exists in browsers; calling it in Node.js throws ReferenceError.
console.log("alert exists here:", typeof alert !== "undefined");

// Expected Output (in Node.js):
// Hello, JavaScript!
// globalThis available: true
// Running in Node.js: true
// Running in Browser: false
// alert exists here: false
