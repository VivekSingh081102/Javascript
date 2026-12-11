// Module 5: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
const makeItem = (id, name) => ({ id, name });
console.log("Ex 1:", makeItem(1, "Item"));

// Exercise 2:
function once(fn) {
  let called = false;
  let cachedResult;
  return function (...args) {
    if (!called) {
      called = true;
      cachedResult = fn.apply(this, args);
    }
    return cachedResult;
  };
}
const initOnce = once((env) => `Initialized:${env}`);
console.log("Ex 2:", initOnce("prod"), "|", initOnce("dev"));

// Exercise 3:
function createBankAccount(initialBalance = 0) {
  let balance = initialBalance;
  return {
    deposit(amount) {
      if (amount <= 0) throw new RangeError("Deposit must be positive");
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount <= 0) throw new RangeError("Withdrawal must be positive");
      if (amount > balance) throw new Error("Insufficient funds");
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}
const acct = createBankAccount(100);
acct.deposit(50);
acct.withdraw(30);
console.log("Ex 3 balance:", acct.getBalance());

// Exercise 4:
function sumNested(arr) {
  let sum = 0;
  for (const el of arr) {
    sum += Array.isArray(el) ? sumNested(el) : el;
  }
  return sum;
}
console.log("Ex 4:", sumNested([1, [2, [3, 4]], 5]));

// Exercise 5 (Pure):
function addItemPure(items, item) {
  return [...items, item];
}
const original = ["a", "b"];
const updated = addItemPure(original, "c");
console.log("Ex 5:", { original, updated });

// Expected Output:
// Ex 1: { id: 1, name: 'Item' }
// Ex 2: Initialized:prod | Initialized:prod
// Ex 3 balance: 120
// Ex 4: 15
// Ex 5: { original: [ 'a', 'b' ], updated: [ 'a', 'b', 'c' ] }
