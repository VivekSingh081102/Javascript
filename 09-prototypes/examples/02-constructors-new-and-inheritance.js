// Topic: Constructor Functions, `new` Internals, Prototypal Inheritance, and Composition
// Environment: Node.js

"use strict";

// 1. Constructor function + prototype method
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hello, I am ${this.name}`;
};

function Developer(name, language) {
  Person.call(this, name); // Inherit own properties
  this.language = language;
}
// Link prototype chain properly:
Developer.prototype = Object.create(Person.prototype);
Developer.prototype.constructor = Developer;

Developer.prototype.code = function () {
  return `${this.name} writes ${this.language}`;
};

const dev = new Developer("Vivek", "JavaScript");
console.log(dev.greet());
console.log(dev.code());
console.log("dev instanceof Developer:", dev instanceof Developer);
console.log("dev instanceof Person:", dev instanceof Person);
console.log("getPrototypeOf(dev) === Developer.prototype:", Object.getPrototypeOf(dev) === Developer.prototype);
console.log("Legacy dev.__proto__ === Developer.prototype:", dev.__proto__ === Developer.prototype);

// 2. Simulating the `new` operator from scratch
function myNew(Constructor, ...args) {
  const instance = Object.create(Constructor.prototype);
  const result = Constructor.apply(instance, args);
  return result !== null && (typeof result === "object" || typeof result === "function")
    ? result
    : instance;
}

const simulated = myNew(Developer, "Asha", "TypeScript");
console.log("Simulated new:", simulated.code());

// 3. Object Composition (favor composition over deep inheritance)
const canLog = (state) => ({
  log: (msg) => `[${state.name}] ${msg}`,
});
const canSave = (state) => ({
  save: () => `Saved ${state.name}`,
});

function createService(name) {
  const state = { name };
  return { ...state, ...canLog(state), ...canSave(state) };
}

const authService = createService("AuthService");
console.log(authService.log("Ready"), "|", authService.save());

// Expected Output:
// Hello, I am Vivek
// Vivek writes JavaScript
// dev instanceof Developer: true
// dev instanceof Person: true
// getPrototypeOf(dev) === Developer.prototype: true
// Legacy dev.__proto__ === Developer.prototype: true
// Simulated new: Asha writes TypeScript
// [AuthService] Ready | Saved AuthService
