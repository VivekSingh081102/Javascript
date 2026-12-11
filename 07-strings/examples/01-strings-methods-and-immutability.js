// Topic: String Creation, Immutability, Template Literals, Core Methods
// Environment: Node.js
// Preserves & expands legacy 01_Basics_1/7_string.js

"use strict";

const name = "Vivek";
const repoCount = 50;

// 1. Template literals & interpolation
console.log(`Hello, my name is ${name} and my repo count is ${repoCount}`);

// 2. String immutability
const gameName = "Vivek";
const upper = gameName.toUpperCase();
console.log("Original remains unchanged:", gameName, "| Upper:", upper);

try {
  // Attempt to mutate index 0 fails with TypeError in strict mode
  gameName[0] = "B";
} catch (err) {
  console.log("Mutation error:", err.name);
}

// 3. Character access: at() supports negative indexing
console.log("First char:", gameName.at(0), "| Last char:", gameName.at(-1));
console.log("indexOf('e'):", gameName.indexOf("e"));

// 4. Slicing: slice(start, end) vs substring(start, end)
console.log("substring(0, 4):", gameName.substring(0, 4));
console.log("slice(-5, 3):", gameName.slice(-5, 3));

// 5. Trimming, replacing, splitting, padding
const paddedInput = "    Vivek    ";
console.log("trim():", JSON.stringify(paddedInput.trim()));

const url = "https://brooklyn.com/vivek%20singh%20dev";
console.log("replaceAll:", url.replaceAll("%20", "-"));
console.log("includes('vivek'):", url.includes("vivek"));

const handle = "Vivek-Singh-0811";
console.log("split('-'):", handle.split("-"));

const lastFour = "4242";
console.log("Masked card:", lastFour.padStart(16, "*"));
console.log("padEnd label:", "JS".padEnd(6, "."));
console.log("startsWith('https') / endsWith('dev'):", url.startsWith("https"), url.endsWith("dev"));
console.log("lastIndexOf('%20'):", url.lastIndexOf("%20"));
console.log("Escape chars:", "Line1\tTabbed\\Slash\u{1F680}");

// Expected Output:
// Hello, my name is Vivek and my repo count is 50
// Original remains unchanged: Vivek | Upper: VIVEK
// Mutation error: TypeError
// First char: V | Last char: k
// indexOf('e'): 3
// substring(0, 4): Vive
// slice(-5, 3): Viv
// trim(): "Vivek"
// replaceAll: https://brooklyn.com/vivek-singh-dev
// includes('vivek'): true
// split('-'): [ 'Vivek', 'Singh', '0811' ]
// Masked card: ************4242
// padEnd label: JS....
// startsWith('https') / endsWith('dev'): true true
// lastIndexOf('%20'): 32
// Escape chars: Line1	Tabbed\Slash🚀
