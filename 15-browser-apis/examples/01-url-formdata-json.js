// Topic: URL, URLSearchParams, FormData, and JSON Handling
// Environment: Node.js (and Browsers — WHATWG standard Web APIs)

"use strict";

// 1. URL & URLSearchParams (safe query string building & parsing)
const apiUrl = new URL("https://api.example.com/v1/products");
apiUrl.searchParams.set("category", "books & audio");
apiUrl.searchParams.set("page", "2");
apiUrl.searchParams.append("tag", "js");
apiUrl.searchParams.append("tag", "es2024");

console.log("Encoded URL:", apiUrl.toString());
console.log("Category:", apiUrl.searchParams.get("category"));
console.log("All tags:", apiUrl.searchParams.getAll("tag"));

// 2. FormData construction & iteration
const formData = new FormData();
formData.append("username", "vivek_dev");
formData.append("role", "engineer");

console.log("FormData entries:", Object.fromEntries(formData.entries()));

// 3. Safe JSON parsing helper
function safeJsonParse(raw, fallback = null) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

console.log("Valid JSON:", safeJsonParse('{"theme":"dark"}'));
console.log("Corrupt JSON fallback:", safeJsonParse("{bad-json", { theme: "light" }));

// Expected Output:
// Encoded URL: https://api.example.com/v1/products?category=books+%26+audio&page=2&tag=js&tag=es2024
// Category: books & audio
// All tags: [ 'js', 'es2024' ]
// FormData entries: { username: 'vivek_dev', role: 'engineer' }
// Valid JSON: { theme: 'dark' }
// Corrupt JSON fallback: { theme: 'light' }
