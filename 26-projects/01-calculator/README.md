# Project 01: Calculator

## Problem Statement
Build a precision-safe arithmetic calculator supporting addition, subtraction, multiplication, division, percentage, sign toggle, clear, and chained operations, with both a reusable JavaScript engine and an interactive browser UI.

## Requirements
- Support `+`, `-`, `*`, `/` with clear error handling for division by zero.
- Support decimals, chained operations (`12 + 8 * 2` evaluated step-by-step or expression-safe), backspace, and clear (`AC`).
- Prevent multiple leading zeros or multiple decimal points in a single operand.
- Support keyboard input (`0-9`, `+ - * /`, `Enter`, `Backspace`, `Escape`) in the browser UI.

## Concepts Used
- State management via pure reducer-style functions (`Module 5`, `Module 8`, `Module 21`)
- Error handling for division by zero (`Module 18`)
- Event delegation and keyboard events (`Module 14`)
- Unit testing with `node:test` (`Module 25`)

## Folder Structure
```text
01-calculator/
├── README.md
├── calculator.js          # Pure calculator state engine (Node + Browser UMD/CJS)
├── index.html             # Self-contained browser UI
└── tests/
    └── calculator.test.js # Executable unit tests
```

## Explanation of Implementation
`calculator.js` models calculator state as `{ display, previousValue, operator, waitingForOperand }`. Every button press calls a pure transition function (`inputDigit`, `inputDecimal`, `chooseOperator`, `evaluate`, `clear`) that returns updated state. Separating state logic from DOM rendering allows exhaustive Node.js unit testing without a browser.

## Expected Output
- Evaluating `12 + 8` displays `"20"`.
- Evaluating `10 / 0` displays `"Error: Division by 0"` and resets safely on next input.

## Testing Instructions
```bash
node --test 26-projects/01-calculator/tests/calculator.test.js
```
Open `index.html` in any web browser for the interactive UI.

## Possible Improvements
- Add scientific functions (`sqrt`, `pow`, parentheses expression parser).
- Persist calculation history in `localStorage`.
