# Project 05: Form Validation System

## Problem Statement
Build a reusable, declarative schema-based form validation library supporting required fields, regex patterns, length constraints, and cross-field rules (e.g., `confirmPassword === password`), paired with an accessible browser signup form.

## Requirements
- Validate fields independently (`validateField`) and across an entire form (`validateForm`).
- Support custom rule functions `(value, allValues) => string | null`.
- Provide live field validation and submit blocking in the browser UI.

## Concepts Used
- Regular Expressions (`Module 19`)
- Higher-order functions & strategy rules (`Module 5`, `Module 24`)
- DOM Form events & `aria-invalid` accessibility (`Module 14`)
- Unit testing (`Module 25`)

## Folder Structure
```text
05-form-validation-system/
├── README.md
├── validator.js
├── index.html
└── tests/
    └── validator.test.js
```

## Expected Output
- Invalid email & mismatched passwords produce `{ valid: false, errors: { email: "...", confirmPassword: "..." } }`.

## Testing Instructions
```bash
node --test 26-projects/05-form-validation-system/tests/validator.test.js
```

## Possible Improvements
- Asynchronous username availability validation with debouncing and `AbortController`.
