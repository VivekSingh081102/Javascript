// Topic: ES Module Imports, Aliases, Live Bindings, and Dynamic import()
// Environment: Node.js (.mjs)

import formatResult, { multiply as mul, counter, increment } from "./02-esm-barrel.mjs";

console.log(formatResult("6 * 7", mul(6, 7)));

// Live binding demonstration: importing module sees updates to `counter`!
console.log("Initial live counter:", counter);
increment();
console.log("After increment(), live counter:", counter);

// Dynamic import
const { add } = await import("./01-commonjs-math.cjs").then((m) => m.default);
console.log("ESM dynamically imported CJS add(4, 9):", add(4, 9));

// Expected Output:
// [ESM] 6 * 7: 42
// Initial live counter: 0
// After increment(), live counter: 1
// ESM dynamically imported CJS add(4, 9): 13
