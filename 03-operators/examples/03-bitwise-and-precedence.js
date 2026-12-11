// Topic: Bitwise Operators, Operator Precedence, and Associativity
// Environment: Node.js

"use strict";

// 1. Bitwise Permission Flags (Real-world RBAC pattern)
const READ = 1 << 0;    // 0001 (1)
const WRITE = 1 << 1;   // 0010 (2)
const EXECUTE = 1 << 2; // 0100 (4)

let permissions = READ | WRITE; // 0011 (3)
console.log("Has READ:", Boolean(permissions & READ));
console.log("Has EXECUTE:", Boolean(permissions & EXECUTE));

// Toggle WRITE off using XOR (^)
permissions ^= WRITE;
console.log("Has WRITE after toggle:", Boolean(permissions & WRITE));

// 2. Bitwise NOT (~) shortcut: ~n === -(n + 1)
console.log("~5:", ~5, "| ~(-1):", ~(-1));

// 3. Precedence & Associativity
console.log("3 + 4 * 5:", 3 + 4 * 5); // * has higher precedence -> 23
console.log("(3 + 4) * 5:", (3 + 4) * 5); // parentheses override -> 35
console.log("2 ** 3 ** 2 (right-associative):", 2 ** 3 ** 2); // 2 ** 9 = 512
console.log("10 - 3 - 2 (left-associative):", 10 - 3 - 2);   // (10 - 3) - 2 = 5

// Expected Output:
// Has READ: true
// Has EXECUTE: false
// Has WRITE after toggle: false
// ~5: -6 | ~(-1): 0
// 3 + 4 * 5: 23
// (3 + 4) * 5: 35
// 2 ** 3 ** 2 (right-associative): 512
// 10 - 3 - 2 (left-associative): 5
