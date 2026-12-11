// Module 7: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === [...cleaned].reverse().join("");
}
console.log("Ex 1:", isPalindrome("A man, a plan, a canal: Panama"));

// Exercise 2:
function slugify(title) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}
console.log("Ex 2:", slugify("  JavaScript   Mastery: Part 1!  "));

// Exercise 3:
function charFrequency(str) {
  const freq = {};
  for (const ch of str) {
    freq[ch] = (freq[ch] ?? 0) + 1;
  }
  return freq;
}
console.log("Ex 3:", charFrequency("hello🚀"));

// Exercise 4:
function toTitleCase(sentence) {
  return sentence
    .split(/\s+/)
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1).toLowerCase() : ""))
    .join(" ");
}
console.log("Ex 4:", toTitleCase("hello world from javascript"));

// Exercise 5:
function highlight(strings, ...values) {
  return strings.reduce((acc, s, i) => acc + s + (i < values.length ? `**${values[i]}**` : ""), "");
}
const topic = "Tagged Templates";
console.log("Ex 5:", highlight`Learning ${topic} in JS`);

// Expected Output:
// Ex 1: true
// Ex 2: javascript-mastery-part-1
// Ex 3: { h: 1, e: 1, l: 2, o: 1, '🚀': 1 }
// Ex 4: Hello World From Javascript
// Ex 5: Learning **Tagged Templates** in JS
