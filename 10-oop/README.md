# Module 10: Object-Oriented Programming (OOP) in JavaScript

## Table of Contents
1. [OOP Fundamentals & ES6 Classes](#1-oop-fundamentals--es6-classes)
2. [Constructors, Public Fields, Private Fields (`#`) & Static Members](#2-constructors-public-private--static-members)
3. [Getters, Setters & Encapsulation](#3-getters-setters--encapsulation)
4. [Inheritance (`extends`, `super`, Method Overriding)](#4-inheritance-extends-super-method-overriding)
5. [The Four Pillars: Encapsulation, Abstraction, Inheritance, Polymorphism](#5-the-four-pillars-in-javascript)
6. [Composition vs Inheritance & `instanceof`](#6-composition-vs-inheritance--instanceof)
7. [Common Mistakes & Real-World Applications](#7-common-mistakes--real-world-applications)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. OOP Fundamentals & ES6 Classes

### Definition & How It Works
ES6 `class` syntax provides a clean, standardized way to define blueprints for objects—under the hood it still uses **prototypes**, but with strict-mode enforcement, non-enumerable methods, and mandatory `new` invocation (`User()` without `new` throws `TypeError`).

---

## 2. Constructors, Public, Private (`#`) & Static Members

- **`constructor(...)`:** Runs once when `new ClassName(...)` is invoked; initializes instance state.
- **Public Class Fields (ES2022):** `status = "active";` declared directly on the class body.
- **Private Fields & Methods (`#balance`, `#validate()`):** Enforced at the language level! Attempting `account.#balance` outside the class is a **`SyntaxError`** (true encapsulation, unlike `_balance` convention).
- **`static` Properties & Methods:** Belong to the **class itself** (`User.createGuest()`), not individual instances (`user.createGuest` is `undefined`).

See [`examples/01-classes-fields-static-private.js`](./examples/01-classes-fields-static-private.js).

---

## 3. Inheritance (`extends`, `super`, Method Overriding)

- `class Teacher extends Person` sets up both prototype chain (`Teacher.prototype -> Person.prototype`) and static inheritance (`Teacher -> Person`).
- Inside a subclass constructor, **you must call `super(...)` before accessing `this`** (`ReferenceError` otherwise).
- **Method Overriding:** Subclasses redefine parent methods and can call `super.methodName()` to extend rather than completely replace behavior.

See [`examples/02-inheritance-polymorphism-composition.js`](./examples/02-inheritance-polymorphism-composition.js).

---

## 4. The Four Pillars in JavaScript

1. **Encapsulation:** Bundling data and methods while hiding internal state (`#privateField`).
2. **Abstraction:** Exposing a simple public interface (`payment.charge(100)`) while hiding complex implementation details (`#connectGateway`, `#signPayload`).
3. **Inheritance:** Reusing/extending behavior (`extends` / `super`).
4. **Polymorphism:** Different classes sharing a common method name (`area()`, `send()`) and responding appropriately when called uniformly.

---

## 5. Composition vs Inheritance & `instanceof`

- Prefer **composition** ("has-a") when combining orthogonal behaviors (e.g., `Notifier` having a `transport` strategy like Email or SMS) rather than brittle deep inheritance trees.
- **`obj instanceof ClassName`:** Checks whether `ClassName.prototype` exists anywhere in `obj`'s prototype chain.

---

## 6. Common Mistakes & Real-World Applications

1. Accessing `this` in a subclass constructor before calling `super()`.
2. Calling a class without `new` (`TypeError`).
3. Passing a class method as a callback (`btn.addEventListener('click', user.logMe)`) without `.bind(user)` or an arrow-function field, losing `this`.
4. Using `_prop` expecting real privacy instead of `#prop`.

---

## 7. Interview Questions

1. **Are ES6 classes hoisted like function declarations?**  
   The class binding is hoisted into the **Temporal Dead Zone**—referencing a class before its declaration throws `ReferenceError`.
2. **Why must `super()` be called before `this` in a derived class constructor?**  
   In JS, the parent constructor allocates and initializes `this`; until `super()` finishes, `this` is uninitialized.
3. **Difference between `#private` and `_private`?**  
   `_private` is just a naming convention and remains accessible externally; `#private` is enforced by the JS engine and inaccessible outside the class body.
4. **How do static methods work with inheritance?**  
   Subclasses inherit static methods from parent classes (`SubClass.staticMethod()`), because `Object.getPrototypeOf(SubClass) === SuperClass`.
