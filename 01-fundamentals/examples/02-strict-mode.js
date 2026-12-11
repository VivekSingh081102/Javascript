// Topic: Strict Mode ("use strict")
// Environment: Node.js

"use strict";

// 1. Implicit globals throw ReferenceError in strict mode
try {
  // Without let/const/var, JS refuses to create an accidental global variable
  undeclaredVariable = 42;
} catch (err) {
  console.log("1.", err.name + ":", err.message);
}

// 2. Writing to non-writable or frozen properties throws TypeError
const settings = Object.freeze({ theme: "dark" });
try {
  settings.theme = "light";
} catch (err) {
  console.log("2.", err.name + ": Cannot mutate frozen object");
}

// 3. `this` inside a standalone function call is `undefined` (not globalThis)
function showThis() {
  return this;
}
console.log("3. Standalone `this` in strict mode:", showThis());

// 4. Attempting to delete a variable or plain identifier is a SyntaxError at parse time,
// while deleting a non-configurable property throws TypeError at runtime:
try {
  delete Object.prototype;
} catch (err) {
  console.log("4.", err.name + ": Cannot delete non-configurable property");
}

// Expected Output:
// 1. ReferenceError: undeclaredVariable is not defined
// 2. TypeError: Cannot mutate frozen object
// 3. Standalone `this` in strict mode: undefined
// 4. TypeError: Cannot delete non-configurable property
