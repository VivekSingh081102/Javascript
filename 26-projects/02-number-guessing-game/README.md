# Project 02: Number Guessing Game

*(Preserves and upgrades Project 4 from the original `Projects/Solutions.md` into a full testable application.)*

## Problem Statement
Build an interactive number guessing game where the computer chooses a secret integer between `1` and `100`, giving the player 10 attempts with "Too Low" / "Too High" feedback, guess history, validation, and replay support.

## Requirements
- Generate a random integer in `[1, 100]`.
- Validate input: reject non-integers or numbers outside `[1, 100]` without consuming an attempt.
- Track previous guesses and remaining attempts (max 10).
- End the game on correct guess or after 10 wrong guesses, and allow starting a fresh game cleanly.

## Concepts Used
- `Math.random()` & `Math.floor()` (`Module 2`)
- Conditionals & validation (`Module 4`, `Module 18`)
- Closure / encapsulated game state (`Module 5`, `Module 8`)
- DOM form handling & events (`Module 13`, `Module 14`)

## Folder Structure
```text
02-number-guessing-game/
├── README.md
├── game.js
├── index.html
└── tests/
    └── game.test.js
```

## Expected Output
- Validating `"abc"` returns `{ valid: false, message: "Enter a whole number between 1 and 100." }`.
- Guessing the secret number returns `{ status: "won", remaining: ... }`.

## Testing Instructions
```bash
node --test 26-projects/02-number-guessing-game/tests/game.test.js
```
Open `index.html` in a browser to play interactively.

## Possible Improvements
- Add difficulty tiers (Easy: 1–50, Hard: 1–500) and persist best score in `localStorage`.
