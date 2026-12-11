"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { rules, validateForm } = require("../validator.js");

describe("Project 05: Form Validation System", () => {
  const schema = {
    email: [rules.required(), rules.email()],
    password: [rules.required(), rules.minLength(8), rules.strongPassword()],
    confirmPassword: [rules.required(), rules.matches("password")],
  };

  it("passes valid payload", () => {
    const res = validateForm(
      { email: "vivek@dev.io", password: "Password1", confirmPassword: "Password1" },
      schema
    );
    assert.strictEqual(res.valid, true);
    assert.deepStrictEqual(res.errors, {});
  });

  it("returns field-level errors for invalid email and mismatched passwords", () => {
    const res = validateForm(
      { email: "invalid", password: "Password1", confirmPassword: "Other123" },
      schema
    );
    assert.strictEqual(res.valid, false);
    assert.ok(res.errors.email);
    assert.ok(res.errors.confirmPassword);
  });
});
