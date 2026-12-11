# Module 25: Testing and Code Quality

> **Who this is for:** Beginners writing their very first automated tests and engineers establishing production linting, formatting, mocking, and TDD workflows.

## Table of Contents
1. [Why Automated Testing Matters (Unit vs Integration vs E2E)](#1-why-automated-testing-matters)
2. [Assertions & Test-Driven Development (TDD: Red → Green → Refactor)](#2-assertions--tdd)
3. [Node.js Built-in Test Runner (`node:test`) vs Jest / Vitest](#3-nodetest-vs-jest--vitest)
4. [Mocking, Stubbing & Spying (Without Over-Mocking)](#4-mocking-stubbing--spying)
5. [Code Linting (ESLint) & Formatting (Prettier)](#5-eslint--prettier)
6. [Clean Code Principles & Maintainable JavaScript](#6-clean-code-principles)
7. [Common Mistakes & Real-World Use Cases](#7-common-mistakes--real-world-use-cases)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Why Automated Testing Matters

Manual clicking in a browser breaks as soon as an app grows past 5 features—fixing one bug silently breaks three older features (**regressions**). Automated tests run in milliseconds before every commit or merge:
- **Unit Tests:** Test a single function/module in isolation (`calculateDiscountedPrice(200, 15) === 170`). Fast, deterministic, zero network/disk I/O.
- **Integration Tests:** Test multiple real layers together (e.g., `Project 16` spinning up the real HTTP server and calling `POST`/`GET`/`PATCH`/`DELETE` with `fetch`).
- **End-to-End (E2E) Tests:** Drive a real headless browser (Playwright/Cypress) clicking through signup/checkout flows.

---

## 2. Assertions & TDD (Red → Green → Refactor)

### How Assertions Work
An assertion verifies an expectation—if false, it throws `AssertionError` and fails the test:
- `assert.strictEqual(actual, expected)` → checks strict `Object.is` identity for primitives.
- `assert.deepStrictEqual(objA, objB)` → recursively checks nested object/array values and types!
- `assert.throws(() => fn(), RangeError)` → verifies synchronous code throws the expected error.
- `await assert.rejects(() => asyncFn(), /pattern/)` → verifies an async function/Promise rejects!

### Test-Driven Development (TDD) Cycle
1. **Red:** Write a failing test describing the exact desired behavior (including edge cases!).
2. **Green:** Write the minimal clean implementation to make the test pass.
3. **Refactor:** Improve naming, remove duplication, and simplify—knowing the test suite immediately catches any mistake!

---

## 3. `node:test` vs Jest / Vitest

Since Node.js v20+, you no longer *need* external packages to run unit & integration tests—`node:test` + `node:assert/strict` are built directly into Node!

| Feature | `node:test` (Built-in) | Jest / Vitest |
| :--- | :--- | :--- |
| Dependencies | **Zero** | npm devDependencies |
| Grouping | `describe("...", () => { it("...", ...) })` | `describe("...", () => { test/it("...", ...) })` |
| Assertions | `assert.strictEqual`, `assert.deepStrictEqual` | `expect(a).toBe(b)`, `expect(a).toEqual(b)` |
| Spies / Mocks | `t.mock.fn()`, `t.mock.method()` | `vi.fn()` / `jest.fn()`, `vi.spyOn()` |
| Run command | `node --test path/to/*.test.js` | `npx vitest` / `npx jest` |

See runnable module & test suite:
- Source under test: [`examples/01-calculator-module.js`](./examples/01-calculator-module.js)
- Test suite: [`examples/01-calculator.test.js`](./examples/01-calculator.test.js)

Run with:
```bash
node --test 25-testing-and-code-quality/examples/01-calculator.test.js
```

---

## 4. Mocking, Stubbing & Spying

Suppose `submitOrder(order, paymentGateway)` charges a real credit card API. In a unit test, you don't want to charge real money or fail when offline!
- **Spy (`t.mock.fn()`):** Records every call (`mock.callCount()`, `mock.calls[0].arguments`) so you can assert *"paymentGateway.charge was called 0 times when the cart was empty!"*
- **Mock / Stub:** Returns controlled fake data (`async (amt) => ({ id: "rcpt_125" })`) or simulates errors (`async () => { throw new Error("Declined"); }`).
- **Golden Rule:** Prefer **Dependency Injection** (passing `paymentGateway` or `fetchImpl` or `now()` as a parameter) over fragile global monkey-patching!

---

## 5. ESLint & Prettier

- **ESLint (Code Quality & Bug Catcher):** Analyzes your AST statically to catch bugs before runtime:
  - `eqeqeq`: forbids `==`, enforces `===`.
  - `no-unused-vars`: flags forgotten variables/imports.
  - `no-var` & `prefer-const`: enforces modern scoping.
- **Prettier (Code Formatter):** Automatically formats indentation, quotes, semicolons, and line wrapping consistently across the entire team—eliminating nitpicks in code reviews!

---

## 6. Clean Code Principles

1. **Descriptive naming:** `isEligibleForDiscount(user)` beats `check(u)`.
2. **Small single-purpose functions & early returns:** Keep nesting shallow ($\le 2$ levels).
3. **Avoid magic numbers:** Name `const MAX_RETRY_ATTEMPTS = 3;` instead of bare `3`.
4. **Separate pure logic from side effects:** Put business math in testable pure modules (`calculator.js`, `cart.js`) and DOM/`fetch` glue in thin adapters.

---

## 7. Common Mistakes & Real-World Use Cases

1. Testing internal private implementation details instead of public observable behavior (brittle tests break on every refactor).
2. Forgetting `await` on `assert.rejects(...)`—an unawaited `assert.rejects` lets a failing async test pass silently!
3. Writing tests that share mutable global variables so test #2 passes only if test #1 ran first (always create fresh state inside `beforeEach` or inside each `it()`).

---

## 8. Interview Questions

1. **Difference between a Spy, a Stub, and a Mock?**  
   A *Spy* records calls/arguments (often wrapping a real or no-op function); a *Stub* returns canned fake responses; a *Mock* combines fake behavior with assertions verifying how it was called.
2. **Why is `await assert.rejects(...)` required when testing async rejections?**  
   `assert.rejects` returns a Promise; without `await` (or `return`), the test runner finishes the `it()` block before the rejection settles and misses failures.
3. **What is the difference between ESLint and Prettier?**  
   Prettier handles formatting/whitespace style only; ESLint performs AST static analysis for potential bugs, anti-patterns, and language rules (and can also run formatting rules, though pairing ESLint for logic + Prettier for style is standard).
