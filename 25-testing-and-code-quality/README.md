# Module 25: Testing and Code Quality

## Table of Contents
1. [Testing Fundamentals: Unit vs Integration vs E2E](#1-testing-fundamentals)
2. [Assertions & Test-Driven Development (TDD: Red-Green-Refactor)](#2-assertions--tdd)
3. [Node.js Built-in Test Runner (`node:test`) vs Jest / Vitest](#3-nodetest-vs-jest--vitest)
4. [Mocking, Stubbing & Spying](#4-mocking-stubbing--spying)
5. [Code Linting (ESLint) & Formatting (Prettier)](#5-eslint--prettier)
6. [Clean Code Principles & Maintainable JavaScript](#6-clean-code-principles)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. Testing Fundamentals

- **Unit Tests:** Verify a single pure function or module in isolation (fast, deterministic, no real network/DB).
- **Integration Tests:** Verify multiple modules working together (e.g., HTTP route + validation + in-memory repository).
- **End-to-End (E2E) Tests:** Test full browser flows (Playwright/Cypress).

---

## 2. Assertions & TDD (Red → Green → Refactor)

1. **Red:** Write a failing test defining the desired behavior before writing implementation code.
2. **Green:** Write the simplest code that makes the test pass.
3. **Refactor:** Improve structure/readability while keeping all tests green.

- **`node:assert/strict`:** `assert.strictEqual(a, b)` (primitives), `assert.deepStrictEqual(objA, objB)` (objects/arrays), `assert.throws(() => ...)`, `assert.rejects(async () => ...)`.

---

## 3. `node:test` vs Jest / Vitest

Node.js 20+ includes a zero-dependency native test runner (`node --test`) with `describe`, `it`/`test`, `beforeEach`, `afterEach`, and `mock`!
- **Jest / Vitest equivalents:**
  - `node:test`: `import { describe, it, mock } from "node:test"` + `assert.strictEqual(x, 42)`.
  - **Vitest / Jest:** `describe("...", () => { it("...", () => { expect(x).toBe(42); }); })`, `vi.fn()` / `jest.fn()`, `vi.spyOn()` / `jest.spyOn()`.

Run this module's tests directly with:
```bash
node --test 25-testing-and-code-quality/examples/*.test.js
```

---

## 4. Mocking, Stubbing & Spying

- **Spy:** Wraps a function to record how many times and with what arguments it was called (`t.mock.fn(...)`).
- **Stub / Mock:** Replaces an external dependency (clock, email sender, `fetch`) with a controlled fake implementation so unit tests stay fast and offline.

See [`examples/01-calculator-module.js`](./examples/01-calculator-module.js) and [`examples/01-calculator.test.js`](./examples/01-calculator.test.js).

---

## 5. ESLint & Prettier

- **ESLint (Static Analysis / Linting):** Catches bugs and enforces rules (`no-unused-vars`, `eqeqeq`, `no-var`, `prefer-const`).
- **Prettier (Opinionated Formatter):** Enforces consistent indentation, quotes, trailing commas, and line length—ending formatting debates automatically.

Sample flat ESLint config (`eslint.config.js`):
```javascript
export default [
  {
    rules: {
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "error",
    },
  },
];
```

---

## 6. Clean Code Principles

1. Meaningful, intention-revealing names (`isAccountVerified` instead of `flag`).
2. Small, single-responsibility functions with shallow nesting (early returns).
3. Avoid magic numbers (`const MAX_LOGIN_ATTEMPTS = 5;`).
4. Comment *why* (non-obvious invariants/workarounds), not *what*.

---

## 7. Interview Questions

1. **Difference between a unit test and an integration test?**  
   Unit tests isolate one unit (mocking external dependencies); integration tests verify collaboration across real components (e.g., API handler + router + validation).
2. **Difference between `assert.strictEqual` (`toBe`) and `assert.deepStrictEqual` (`toEqual`)?**  
   `strictEqual`/`toBe` checks reference identity (`Object.is`); `deepStrictEqual`/`toEqual` recursively compares values inside objects and arrays.
3. **Why should you avoid mocking everything in tests?**  
   Over-mocking couples tests to internal implementation details instead of behavior, allowing real integration bugs to pass unnoticed.
