# Module 10: Exercises

1. **Private State Class:** Build a `UserAuth` class with `#passwordHash` and methods `checkPassword(input)` and `updatePassword(oldPass, newPass)`.
2. **Inheritance & Override:** Create `Employee(name, baseSalary)` with `getCompensation()`, and subclass `Manager(name, baseSalary, bonus)` overriding `getCompensation()` via `super.getCompensation() + this.bonus`.
3. **Static Factory:** Add `static fromJSON(jsonString)` to a `Product(name, price)` class.
4. **Polymorphism + Composition:** Create a `ShoppingCart` class that accepts a `discountStrategy` object (e.g., `NoDiscount`, `PercentDiscount(10)`) and computes the final total.
