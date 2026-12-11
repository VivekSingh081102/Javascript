// Module 19: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
const isValidEmail = (str) => /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(str);
console.log("Ex 1:", isValidEmail("vivek@example.com"), isValidEmail("bad@email"));

// Exercise 2:
function extractHashtags(post) {
  return [...post.matchAll(/(?<=#)[A-Za-z0-9_]+/g)].map((m) => m[0]);
}
console.log("Ex 2:", extractHashtags("Learning #JavaScript and #ES2024 today!"));

// Exercise 3:
const maskCard = (card) => card.replace(/\d(?=(?:\D*\d){4})/g, "*");
console.log("Ex 3:", maskCard("4111-2222-3333-4444"));

// Exercise 4:
const toKebab = (str) => str.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
console.log("Ex 4:", toKebab("backgroundColorPrimary"));

// Expected Output:
// Ex 1: true false
// Ex 2: [ 'JavaScript', 'ES2024' ]
// Ex 3: ****-****-****-4444
// Ex 4: background-color-primary
