// Topic: Regex Flags, Groups, Lookahead/Lookbehind, Greedy vs Lazy, matchAll, Validators
// Environment: Node.js

"use strict";

// 1. Greedy vs Lazy matching
const html = "<b>one</b> and <b>two</b>";
console.log("Greedy:", html.match(/<b>.*<\/b>/)[0]);
console.log("Lazy:", html.match(/<b>.*?<\/b>/g));

// 2. Named capturing groups + matchAll()
const logLine = "2026-04-01 ERROR User=42 | 2026-04-02 WARN User=99";
const logPattern = /(?<date>\d{4}-\d{2}-\d{2})\s+(?<level>ERROR|WARN)\s+User=(?<userId>\d+)/g;
const parsedLogs = [...logLine.matchAll(logPattern)].map((m) => m.groups);
console.log("Parsed logs via matchAll:", parsedLogs);

// 3. Lookbehind & Lookahead
const prices = "Items: $45, €30, $120";
console.log("USD amounts only:", prices.match(/(?<=\$)\d+/g));

// 4. `/g` lastIndex trap with .test()
const statefulRegex = /\d+/g;
console.log("Trap call 1:", statefulRegex.test("123"));
console.log("Trap call 2 (same string!):", statefulRegex.test("123")); // false because lastIndex === 3!

// 5. RegExp.exec(), String.search(), String.split(), Non-capturing group (?:...)
const protocolRe = /^(?:http|https):\/\/([^/]+)/;
const execMatch = protocolRe.exec("https://developer.mozilla.org/en-US/");
console.log("exec host (group 1):", execMatch[1]);
console.log("search digits index:", "abc42xyz".search(/\d+/));
console.log("split CSV with spaces:", "js , ts,  node".split(/\s*,\s*/));

// 6. Practical Password Strength Validator (8+ chars, upper, lower, digit, special)
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
console.log("Strong password 'Pass@123':", strongPasswordRegex.test("Pass@123"));
console.log("Weak password 'password':", strongPasswordRegex.test("password"));

// Expected Output:
// Greedy: <b>one</b> and <b>two</b>
// Lazy: [ '<b>one</b>', '<b>two</b>' ]
// Parsed logs via matchAll: [
//   [Object: null prototype] {
//     date: '2026-04-01',
//     level: 'ERROR',
//     userId: '42'
//   },
//   [Object: null prototype] {
//     date: '2026-04-02',
//     level: 'WARN',
//     userId: '99'
//   }
// ]
// USD amounts only: [ '45', '120' ]
// Trap call 1: true
// Trap call 2 (same string!): false
// exec host (group 1): developer.mozilla.org
// search digits index: 3
// split CSV with spaces: [ 'js', 'ts', 'node' ]
// Strong password 'Pass@123': true
// Weak password 'password': false
