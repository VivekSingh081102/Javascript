// Practice — Beginner Solutions (Modules 1–7)
// Environment: Node.js
"use strict";

function fizzBuzzRange(start, end) {
  const res = [];
  for (let i = start; i <= end; i++) {
    if (i % 15 === 0) res.push("FizzBuzz");
    else if (i % 3 === 0) res.push("Fizz");
    else if (i % 5 === 0) res.push("Buzz");
    else res.push(i);
  }
  return res;
}

function countVowels(str) {
  return (str.match(/[aeiou]/gi) ?? []).length;
}

function secondLargest(nums) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of nums) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n > second && n < first) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}

function reverseWords(sentence) {
  return sentence.trim().split(/\s+/).reverse().join(" ");
}

function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

console.log("1. fizzBuzzRange:", fizzBuzzRange(1, 5));
console.log("2. countVowels:", countVowels("JavaScript Mastery"));
console.log("3. secondLargest:", secondLargest([10, 5, 20, 20, 8]));
console.log("4. reverseWords:", reverseWords("Learn JS Fast"));
console.log("5. chunkArray:", chunkArray([1, 2, 3, 4, 5], 2));

// Expected Output:
// 1. fizzBuzzRange: [ 1, 2, 'Fizz', 4, 'Buzz' ]
// 2. countVowels: 6
// 3. secondLargest: 10
// 4. reverseWords: Fast JS Learn
// 5. chunkArray: [ [ 1, 2 ], [ 3, 4 ], [ 5 ] ]
