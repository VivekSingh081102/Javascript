// Project 02: Number Guessing Game Core Logic (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.GuessingGame = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createGame({ maxAttempts = 10, secret } = {}) {
    const target = secret ?? Math.floor(Math.random() * 100) + 1;
    const guesses = [];
    let finished = false;

    return {
      submitGuess(rawInput) {
        if (finished) return { valid: false, status: "finished", message: "Game already ended. Start a new game." };
        const num = Number(rawInput);
        if (!Number.isInteger(num) || num < 1 || num > 100) {
          return { valid: false, status: "invalid", message: "Enter a whole number between 1 and 100." };
        }
        guesses.push(num);
        const remaining = maxAttempts - guesses.length;

        if (num === target) {
          finished = true;
          return { valid: true, status: "won", message: `Correct! Secret number was ${target}.`, guesses: [...guesses], remaining };
        }
        if (remaining === 0) {
          finished = true;
          return { valid: true, status: "lost", message: `Game Over! Secret number was ${target}.`, guesses: [...guesses], remaining: 0 };
        }
        return {
          valid: true,
          status: "playing",
          message: num < target ? "Too low! Try higher." : "Too high! Try lower.",
          guesses: [...guesses],
          remaining,
        };
      },
      getState() {
        return { guesses: [...guesses], remaining: maxAttempts - guesses.length, finished };
      },
    };
  }

  return { createGame };
});
