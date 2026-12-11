// Topic: Prototype Chain, Property Lookup, Object.create(), Object.getPrototypeOf()
// Environment: Node.js
// Preserves & modernizes legacy 02_Basics_2/18_Prototypes_Classes.js (prototype section)

"use strict";

// 1. Prototypal Inheritance via Object.create() (preferred over legacy __proto__)
const userBase = {
  role: "student",
  describe() {
    return `${this.name} (${this.role})`;
  },
};

const teacher = Object.create(userBase);
teacher.role = "instructor";
teacher.makeVideo = true;

const vivek = Object.create(teacher);
vivek.name = "Vivek";

console.log("vivek.describe():", vivek.describe()); // Found `describe` 2 hops up on userBase
console.log("vivek.makeVideo:", vivek.makeVideo);   // Found on teacher
console.log("Own property 'name':", Object.hasOwn(vivek, "name"));
console.log("Own property 'makeVideo':", Object.hasOwn(vivek, "makeVideo"));

// 2. Inspecting prototype chain
console.log("Prototype of vivek === teacher:", Object.getPrototypeOf(vivek) === teacher);
console.log("Prototype of teacher === userBase:", Object.getPrototypeOf(teacher) === userBase);
console.log("Root of Object.prototype:", Object.getPrototypeOf(Object.prototype)); // null

// 3. Preserving the `trueLength` exercise safely WITHOUT polluting Object.prototype/String.prototype
function trueLength(str) {
  return str.trim().length;
}
console.log('trueLength("Vivek     "):', trueLength("Vivek     "));

// Expected Output:
// vivek.describe(): Vivek (instructor)
// vivek.makeVideo: true
// Own property 'name': true
// Own property 'makeVideo': false
// Prototype of vivek === teacher: true
// Prototype of teacher === userBase: true
// Root of Object.prototype: null
// trueLength("Vivek     "): 5
