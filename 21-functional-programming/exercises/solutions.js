// Module 21: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
const pipeAsync = (...fns) => (initial) =>
  fns.reduce((accPromise, fn) => accPromise.then(fn), Promise.resolve(initial));

// Exercise 2:
const propEq = (key) => (value) => (obj) => obj?.[key] === value;
const users = [
  { name: "Vivek", role: "admin", active: true, email: "vivek@dev.io" },
  { name: "Sam", role: "user", active: false, email: "sam@dev.io" },
  { name: "Riya", role: "admin", active: true, email: "riya@dev.io" },
];
console.log("Ex 2 admins:", users.filter(propEq("role")("admin")).map((u) => u.name));

// Exercise 3:
const activeEmails = users.filter((u) => u.active).map((u) => u.email.toUpperCase());
console.log("Ex 3:", activeEmails);

// Exercise 4:
function setIn(obj, [head, ...tail], value) {
  if (tail.length === 0) return { ...obj, [head]: value };
  return { ...obj, [head]: setIn(obj?.[head] ?? {}, tail, value) };
}
const state = { ui: { theme: "light", sidebar: true } };
const nextState = setIn(state, ["ui", "theme"], "dark");
console.log("Ex 4:", { oldTheme: state.ui.theme, newTheme: nextState.ui.theme });

pipeAsync(
  (n) => n + 2,
  async (n) => n * 5
)(3).then((res) => console.log("Ex 1 pipeAsync:", res));

// Expected Output:
// Ex 2 admins: [ 'Vivek', 'Riya' ]
// Ex 3: [ 'VIVEK@DEV.IO', 'RIYA@DEV.IO' ]
// Ex 4: { oldTheme: 'light', newTheme: 'dark' }
// Ex 1 pipeAsync: 25
