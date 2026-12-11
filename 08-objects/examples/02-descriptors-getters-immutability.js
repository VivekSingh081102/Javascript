// Topic: Property Descriptors, Getters/Setters, freeze/seal/preventExtensions
// Environment: Node.js

"use strict";

// 1. Property Descriptors (Object.defineProperty)
const account = { owner: "Vivek" };
Object.defineProperty(account, "id", {
  value: "ACC-101",
  writable: false,
  enumerable: false, // Hidden from Object.keys and JSON.stringify
  configurable: false,
});

console.log("Direct read account.id:", account.id);
console.log("Descriptor:", Object.getOwnPropertyDescriptor(account, "id"));
console.log("Object.keys(account):", Object.keys(account));
try {
  account.id = "MODIFIED";
} catch (err) {
  console.log("Non-writable error:", err.name);
}

// 2. Getters & Setters
const rectangle = {
  _width: 10,
  _height: 5,
  get area() {
    return this._width * this._height;
  },
  set width(value) {
    if (value <= 0) throw new RangeError("Width must be positive");
    this._width = value;
  },
};
console.log("Initial area:", rectangle.area);
rectangle.width = 20;
console.log("Updated area:", rectangle.area);

// 3. Object.seal vs Object.freeze (and shallow freeze caveat)
const sealed = Object.seal({ count: 1 });
sealed.count = 2; // Allowed in seal
console.log("Sealed modified value:", sealed.count);

const frozen = Object.freeze({
  app: "JS-Mastery",
  meta: { version: 1 }, // Nested object is NOT frozen!
});
try {
  frozen.app = "Changed";
} catch (err) {
  console.log("Frozen top-level error:", err.name);
}
frozen.meta.version = 2; // Mutates nested object!
console.log("Shallow freeze nested mutation:", frozen.meta.version);

const nonExtensible = Object.preventExtensions({ existing: 1 });
nonExtensible.existing = 2; // Allowed
try {
  nonExtensible.added = 3; // Fails
} catch (err) {
  console.log("preventExtensions error:", err.name);
}

// Expected Output:
// Direct read account.id: ACC-101
// Descriptor: {
//   value: 'ACC-101',
//   writable: false,
//   enumerable: false,
//   configurable: false
// }
// Object.keys(account): [ 'owner' ]
// Non-writable error: TypeError
// Initial area: 50
// Updated area: 100
// Sealed modified value: 2
// Frozen top-level error: TypeError
// Shallow freeze nested mutation: 2
// preventExtensions error: TypeError
