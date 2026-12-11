// Module 9: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
function getChainLength(obj) {
  let count = 0;
  let current = Object.getPrototypeOf(obj);
  while (current !== null) {
    count++;
    current = Object.getPrototypeOf(current);
  }
  return count;
}
console.log("Ex 1 {} chain:", getChainLength({}), "| [] chain:", getChainLength([]));

// Exercise 2:
function myInstanceOf(obj, Constructor) {
  if (obj === null || (typeof obj !== "object" && typeof obj !== "function")) return false;
  let proto = Object.getPrototypeOf(obj);
  while (proto !== null) {
    if (proto === Constructor.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}
console.log("Ex 2:", myInstanceOf([], Array), myInstanceOf([], Object), myInstanceOf([], Map));

// Exercise 3:
function Vehicle(speed) {
  this.speed = speed;
}
Vehicle.prototype.move = function () {
  return `Moving at ${this.speed} km/h`;
};
function Car(speed, brand) {
  Vehicle.call(this, speed);
  this.brand = brand;
}
Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;
const civic = new Car(120, "Honda");
console.log("Ex 3:", civic.brand, "-", civic.move());

// Exercise 4:
const withLogger = (state) => ({ log: (msg) => `[${state.name}] ${msg}` });
const withRunner = (state) => ({ run: () => `Running ${state.name}` });
const createTask = (name) => {
  const state = { name };
  return { ...state, ...withLogger(state), ...withRunner(state) };
};
const task = createTask("BackupJob");
console.log("Ex 4:", task.run(), "|", task.log("Done"));

// Expected Output:
// Ex 1 {} chain: 1 | [] chain: 2
// Ex 2: true true false
// Ex 3: Honda - Moving at 120 km/h
// Ex 4: Running BackupJob | [BackupJob] Done
