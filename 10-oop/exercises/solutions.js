// Module 10: Exercise Solutions (Executable)
// Environment: Node.js

"use strict";

// Exercise 1:
class UserAuth {
  #password;
  constructor(username, password) {
    this.username = username;
    this.#password = password;
  }
  checkPassword(input) {
    return input === this.#password;
  }
  updatePassword(oldPass, newPass) {
    if (!this.checkPassword(oldPass)) return false;
    this.#password = newPass;
    return true;
  }
}
const auth = new UserAuth("vivek", "secret1");
console.log("Ex 1 update:", auth.updatePassword("secret1", "secret2"), "| check new:", auth.checkPassword("secret2"));

// Exercise 2:
class Employee {
  constructor(name, baseSalary) {
    this.name = name;
    this.baseSalary = baseSalary;
  }
  getCompensation() {
    return this.baseSalary;
  }
}
class Manager extends Employee {
  constructor(name, baseSalary, bonus) {
    super(name, baseSalary);
    this.bonus = bonus;
  }
  getCompensation() {
    return super.getCompensation() + this.bonus;
  }
}
console.log("Ex 2 compensation:", new Manager("Riya", 80000, 15000).getCompensation());

// Exercise 3:
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }
  static fromJSON(jsonStr) {
    const { name, price } = JSON.parse(jsonStr);
    return new Product(name, price);
  }
}
console.log("Ex 3:", Product.fromJSON('{"name":"Keyboard","price":120}'));

// Exercise 4:
class PercentDiscount {
  constructor(percent) {
    this.percent = percent;
  }
  apply(total) {
    return Number((total * (1 - this.percent / 100)).toFixed(2));
  }
}
class ShoppingCart {
  constructor(discountStrategy = { apply: (t) => t }) {
    this.items = [];
    this.discountStrategy = discountStrategy;
  }
  add(price) {
    this.items.push(price);
  }
  getFinalTotal() {
    const subtotal = this.items.reduce((a, b) => a + b, 0);
    return this.discountStrategy.apply(subtotal);
  }
}
const cart = new ShoppingCart(new PercentDiscount(10));
cart.add(100);
cart.add(50);
console.log("Ex 4 final total:", cart.getFinalTotal());

// Expected Output:
// Ex 1 update: true | check new: true
// Ex 2 compensation: 95000
// Ex 3: Product { name: 'Keyboard', price: 120 }
// Ex 4 final total: 135
