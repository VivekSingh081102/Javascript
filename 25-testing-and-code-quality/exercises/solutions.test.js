// Module 25: Exercise Solutions (Run with `node --test`)
"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");

function slugify(text) {
  return String(text).trim().toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
}

function registerUser(email, logger) {
  if (!email.includes("@")) throw new Error("Invalid email");
  logger.info(`Registered: ${email}`);
  return { email };
}

describe("Module 25 Exercises", () => {
  it("Ex 1: slugify handles punctuation and multiple spaces", () => {
    assert.strictEqual(slugify("  Clean Code in JS! "), "clean-code-in-js");
    assert.strictEqual(slugify(""), "");
  });

  it("Ex 2: registerUser logs once via spy", (t) => {
    const logger = { info: t.mock.fn() };
    const user = registerUser("vivek@example.com", logger);
    assert.deepStrictEqual(user, { email: "vivek@example.com" });
    assert.strictEqual(logger.info.mock.callCount(), 1);
    assert.deepStrictEqual(logger.info.mock.calls[0].arguments, ["Registered: vivek@example.com"]);
  });
});
