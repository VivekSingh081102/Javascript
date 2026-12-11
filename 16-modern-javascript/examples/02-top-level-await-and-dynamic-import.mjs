// Topic: Top-Level await & Dynamic import() in ES Modules
// Environment: Node.js (ES Module .mjs)

// Top-level await directly at module root (no async IIFE needed)
const greeting = await Promise.resolve("Top-level await resolved!");
console.log(greeting);

// Dynamic import() loads built-in or local modules conditionally on demand
const shouldLoadPath = true;
if (shouldLoadPath) {
  const pathMod = await import("node:path");
  console.log("Dynamically imported node:path basename:", pathMod.basename("/app/src/index.js"));
}

// Expected Output:
// Top-level await resolved!
// Dynamically imported node:path basename: index.js
