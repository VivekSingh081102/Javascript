// Module 15: Exercise 1 Solution (Executable in Node.js)
// Environment: Node.js

"use strict";

function buildSearchUrl(base, paramsObj = {}) {
  const url = new URL(base);
  for (const [key, value] of Object.entries(paramsObj)) {
    if (value !== null && value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

console.log(
  "Ex 1:",
  buildSearchUrl("https://api.example.com/search", {
    q: "js tutorials",
    page: 1,
    filter: undefined,
    archived: null,
  })
);

// Expected Output:
// Ex 1: https://api.example.com/search?q=js+tutorials&page=1
