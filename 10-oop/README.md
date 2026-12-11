# Module 10: Object-Oriented Programming (OOP) in JavaScript

> **Who this is for:** Beginners learning OOP from scratch and developers coming from Java/C++/Python who want to understand how JS classes, `#private` fields, `super`, polymorphism, and composition work under the hood.

## Table of Contents
1. [OOP Fundamentals & How ES6 `class` Works Internally](#1-oop-fundamentals--how-es6-class-works)
2. [Constructors, Public Fields, Private Fields (`#`) & Static Members](#2-constructors-public-private--static-members)
3. [Getters, Setters & True Encapsulation](#3-getters-setters--encapsulation)
4. [Inheritance (`extends`, `super`, Method Overriding)](#4-inheritance-extends-super-method-overriding)
5. [The Four Pillars of OOP in JavaScript](#5-the-four-pillars-in-javascript)
6. [Composition vs Inheritance & `instanceof` Internals](#6-composition-vs-inheritance--instanceof)
7. [Common Mistakes & `this` Binding Traps in Classes](#7-common-mistakes--this-traps)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. OOP Fundamentals & How ES6 `class` Works Internally

### Plain-English Mental Model
Object-Oriented Programming models software as **objects** combining **state (data)** and **behavior (methods)** (e.g., a `BankAccount` holding its balance and `deposit`/`withdraw` rules).

**How JS handles `class` internally:** An ES6 `class` is still a **function** (`typeof BankAccount === "function"`) whose methods live on `BankAccount.prototype`. However, `class` adds critical safety guarantees that raw constructor functions lacked:
1. Code inside a `class` automatically runs in `"use strict"` mode.
2. Calling `BankAccount()` without `new` throws `TypeError` immediately.
3. Class methods are **non-enumerable** (they don't leak into `Object.keys` or `for...in`).
4. Class declarations are **not hoisted for early use** (they sit in the Temporal Dead Zone).

---

## 2. Constructors, Public, Private (`#`) & Static Members

- **`constructor(args)`:** Runs automatically on `new ClassName(args)` to set initial instance state. Only one `constructor` is allowed per class.
- **Public Class Fields (`currency = "INR";`):** Assigned directly on each created instance (`this.currency = "INR"`) before the constructor body executes.
- **Private Fields & Methods (`#balance`, `#verifyPin()`):**
  - Enforced by the JavaScript engine (ES2022), **not** just a naming convention!
  - Stored in internal private slots attached per instance—they are **not** properties, cannot be seen by `Object.keys()`, cannot be accessed by subclasses, and attempting `acct.#balance` outside the class throws a **`SyntaxError`**.
- **`static` Properties & Methods:** Attached directly to the **Class constructor itself** (`BankAccount.getStats()`), NOT `BankAccount.prototype`. Instances cannot call `acct.getStats()`. Used for factory helpers (`User.fromJSON`), constants, and cross-instance counters.

See [`examples/01-classes-fields-static-private.js`](./examples/01-classes-fields-static-private.js).

---

## 3. Getters, Setters & True Encapsulation

Combine `#private` fields with `get` / `set` accessors so callers read `acct.balance` cleanly while preventing invalid mutations like `acct.balance = -9999`!

---

## 4. Inheritance (`extends`, `super`, Method Overriding)

### What `extends` Sets Up Internally
When you write `class Teacher extends Person`:
1. `Object.setPrototypeOf(Teacher.prototype, Person.prototype)` → instance method inheritance.
2. `Object.setPrototypeOf(Teacher, Person)` → **static method inheritance** too!

### Why `super()` MUST Come Before `this`
In a base class (`Person`), `new` allocates `this` before the constructor body starts. In a derived class (`Teacher`), **`super(...)` is responsible for calling `Person`'s constructor to create and initialize `this`**! Accessing `this` before `super()` throws `ReferenceError: Must call super constructor in derived class before accessing 'this'`.
*(Note: If a subclass omits `constructor`, JS implicitly generates `constructor(...args) { super(...args); }`.)*

### Method Overriding
A subclass can define a method with the same name (`describe()`) to specialize parent behavior, and call `super.describe()` to reuse the parent's output.

See [`examples/02-inheritance-polymorphism-composition.js`](./examples/02-inheritance-polymorphism-composition.js).

---

## 5. The Four Pillars in JavaScript

1. **Encapsulation:** Keeping internal invariants safe behind `#private` fields and controlled methods (`deposit()`, `withdraw()`).
2. **Abstraction:** Exposing simple high-level methods (`notifier.notify(user, msg)`) while hiding transport mechanics inside private helpers.
3. **Inheritance:** Sharing common interface/behavior (`Teacher extends Person`).
4. **Polymorphism:** Treating different classes uniformly through a shared method signature (`shapes.reduce((sum, s) => sum + s.area(), 0)` works identically for `Circle` and `Rectangle` without `if (shape.type === ...)` switches!).

---

## 6. Composition vs Inheritance & `instanceof`

- **When to use Inheritance ("is-a"):** Small, shallow, stable hierarchies (`HttpError extends Error`, `TaskScheduler extends EventEmitter`).
- **When to use Composition ("has-a"):** Mixing capabilities or swappable strategies (`NotificationService` receives an `emailChannel` or `smsChannel`). Avoid hierarchies deeper than 2–3 levels!
- **`obj instanceof ClassName`:** Walks `Object.getPrototypeOf(obj)` upward checking if `ClassName.prototype` appears anywhere in the chain (`teacher instanceof Person === true`).

---

## 7. Common Mistakes & `this` Traps

1. **Losing `this` when passing a class method as a callback:**
   ```javascript
   // setTimeout(teacher.logMe, 100); // `this` becomes undefined/global!
   setTimeout(() => teacher.logMe(), 100); // Arrow wrapper preserves `teacher`
   // OR bind in constructor / use arrow class field: logMe = () => { ... }
   ```
   *(Trade-off: arrow class fields create a separate function per instance instead of sharing on `.prototype`, so use them only for event callbacks, not thousands of tiny value objects.)*
2. **Accessing `this` before `super()`** in a subclass constructor.
3. **Using `_balance` expecting privacy** instead of `#balance`.

---

## 8. Interview Questions

1. **How does `extends` differ from manual ES5 prototype inheritance?**  
   `extends` links both `Child.prototype -> Parent.prototype` AND `Child -> Parent` (inheriting static methods!), works cleanly with built-ins like `Error` and `Array`, and enforces `super()` before `this`.
2. **Are `#private` fields inherited by subclasses?**  
   No. Private fields are lexically scoped strictly to the declaring class body (`SubClass` cannot read `this.#parentField` directly; expose a protected/public getter if subclasses need it).
3. **What happens if you pass `instance.method` to `addEventListener`?**  
   The browser invokes the callback with `this` set to the DOM element (`currentTarget`), not your class instance! Fix with `.bind(this)` or an arrow wrapper.
