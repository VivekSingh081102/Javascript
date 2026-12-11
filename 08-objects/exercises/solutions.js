// Module 8: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
function deepFreeze(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  Object.freeze(obj);
  for (const key of Reflect.ownKeys(obj)) {
    deepFreeze(obj[key]);
  }
  return obj;
}
const cfg = deepFreeze({ db: { host: "localhost" } });
console.log("Ex 1 isFrozen(cfg.db):", Object.isFrozen(cfg.db));

// Exercise 2:
function invertObject(obj) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [String(v), k]));
}
console.log("Ex 2:", invertObject({ a: "1", b: "2" }));

// Exercise 3:
const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => Object.hasOwn(obj, k)).map((k) => [k, obj[k]]));
const omit = (obj, keys) => {
  const blocked = new Set(keys);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !blocked.has(k)));
};
console.log("Ex 3 pick:", pick({ a: 1, b: 2, c: 3 }, ["a", "c"]));
console.log("Ex 3 omit:", omit({ a: 1, b: 2, c: 3 }, ["b"]));

// Exercise 4:
const temperature = {
  celsius: 0,
  get fahrenheit() {
    return (this.celsius * 9) / 5 + 32;
  },
  set fahrenheit(f) {
    this.celsius = ((f - 32) * 5) / 9;
  },
};
temperature.fahrenheit = 212;
console.log("Ex 4 celsius at 212F:", temperature.celsius);

// Exercise 5:
const user = { name: "Vivek", address: { city: "Jaipur", country: "IN" } };
const movedUser = { ...user, address: { ...user.address, city: "Bengaluru" } };
console.log("Ex 5:", { origCity: user.address.city, newCity: movedUser.address.city });

// Expected Output:
// Ex 1 isFrozen(cfg.db): true
// Ex 2: { '1': 'a', '2': 'b' }
// Ex 3 pick: { a: 1, c: 3 }
// Ex 3 omit: { a: 1, c: 3 }
// Ex 4 celsius at 212F: 100
// Ex 5: { origCity: 'Jaipur', newCity: 'Bengaluru' }
