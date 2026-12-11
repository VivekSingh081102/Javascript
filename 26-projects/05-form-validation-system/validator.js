// Project 05: Schema-Driven Form Validator (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.FormValidator = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const rules = {
    required: (msg = "This field is required") => (val) =>
      String(val ?? "").trim().length > 0 ? null : msg,
    minLength: (min, msg) => (val) =>
      String(val ?? "").length >= min ? null : msg ?? `Must be at least ${min} characters`,
    email: (msg = "Enter a valid email address") => (val) =>
      /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(String(val ?? "")) ? null : msg,
    strongPassword: (msg = "Must include uppercase, lowercase, and a number") => (val) =>
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/.test(String(val ?? "")) ? null : msg,
    matches: (otherField, msg = "Fields do not match") => (val, allValues) =>
      val === allValues?.[otherField] ? null : msg,
  };

  function validateField(value, fieldRules = [], allValues = {}) {
    for (const rule of fieldRules) {
      const error = rule(value, allValues);
      if (error) return error;
    }
    return null;
  }

  function validateForm(values, schema) {
    const errors = {};
    for (const [field, fieldRules] of Object.entries(schema)) {
      const err = validateField(values[field], fieldRules, values);
      if (err) errors[field] = err;
    }
    return { valid: Object.keys(errors).length === 0, errors };
  }

  return { rules, validateField, validateForm };
});
