// Topic: Tagged Template Literals, Unicode Code Points, and String Comparison
// Environment: Node.js

"use strict";

// 1. UTF-16 length vs visual Unicode code points
const rocket = "🚀";
console.log("UTF-16 length of 🚀:", rocket.length, "| Code points:", [...rocket].length);

// 2. Tagged template literal for HTML escaping (XSS safety)
function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function safeHtml(strings, ...values) {
  return strings.reduce((acc, str, i) => {
    const val = i < values.length ? escapeHtml(values[i]) : "";
    return acc + str + val;
  }, "");
}

const untrustedInput = `<script>alert("xss")</script>`;
const rendered = safeHtml`<p>Hello, ${untrustedInput}!</p>`;
console.log("Escaped HTML:", rendered);

// 3. String comparison: raw < vs localeCompare
const words = ["banana", "Apple", "cherry"];
console.log("Default UTF-16 sort (uppercase first):", [...words].sort());
console.log("localeCompare sort:", [...words].sort((a, b) => a.localeCompare(b)));

// Expected Output:
// UTF-16 length of 🚀: 2 | Code points: 1
// Escaped HTML: <p>Hello, &lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;!</p>
// Default UTF-16 sort (uppercase first): [ 'Apple', 'banana', 'cherry' ]
// localeCompare sort: [ 'Apple', 'banana', 'cherry' ]
