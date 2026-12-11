// Topic: ES6 Classes, Constructors, Public/Private (#) Fields, Static Members, Getters/Setters
// Environment: Node.js
// Preserves & expands legacy 02_Basics_2/18_Prototypes_Classes.js (class section)

"use strict";

class BankAccount {
  // Public field
  currency = "INR";

  // Private fields (enforced by JS engine)
  #balance = 0;
  #pin;

  // Static property
  static totalAccountsCreated = 0;

  constructor(owner, initialBalance, pin) {
    this.owner = owner;
    this.#balance = initialBalance;
    this.#pin = pin;
    BankAccount.totalAccountsCreated++;
  }

  // Private helper method
  #verifyPin(pin) {
    return this.#pin === pin;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new RangeError("Deposit must be positive");
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount, pin) {
    if (!this.#verifyPin(pin)) throw new Error("Invalid PIN");
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    return this.#balance;
  }

  static getStats() {
    return `Total accounts created: ${BankAccount.totalAccountsCreated}`;
  }
}

const acct = new BankAccount("Vivek", 1000, "4321");
acct.deposit(500);
acct.withdraw(200, "4321");
console.log("Owner:", acct.owner, "| Balance:", acct.balance, acct.currency);
console.log(BankAccount.getStats());
// acct.#balance -> SyntaxError if uncommented!

// Expected Output:
// Owner: Vivek | Balance: 1300 INR
// Total accounts created: 1
