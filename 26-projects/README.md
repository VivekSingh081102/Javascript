# Module 26: Practical JavaScript Projects

Each project includes a complete problem statement, requirements, concepts used, architecture explanation, executable code, expected output, and automated `node:test` verification (plus browser HTML UIs where applicable).

| # | Project | Key Concepts | Run Tests / Demo |
| :--- | :--- | :--- | :--- |
| 01 | [Calculator](./01-calculator/README.md) | State reducer, precision math, keyboard events | `node --test 26-projects/01-calculator/tests/calculator.test.js` |
| 02 | [Number Guessing Game](./02-number-guessing-game/README.md) | `Math.random`, validation, game state *(upgraded from legacy Project 4)* | `node --test 26-projects/02-number-guessing-game/tests/game.test.js` |
| 03 | [To-Do List](./03-todo-list/README.md) | Immutable arrays, event delegation, `localStorage` | `node --test 26-projects/03-todo-list/tests/todo.test.js` |
| 04 | [Expense Tracker](./04-expense-tracker/README.md) | `reduce()`, category aggregation, validation | `node --test 26-projects/04-expense-tracker/tests/ledger.test.js` |
| 05 | [Form Validation System](./05-form-validation-system/README.md) | Regex, schema rules, cross-field validation, ARIA | `node --test 26-projects/05-form-validation-system/tests/validator.test.js` |
| 06 | [Digital Clock](./06-digital-clock/README.md) | `Date`, `padStart()`, `setInterval` *(upgraded from legacy Project 3)* | `node --test 26-projects/06-digital-clock/tests/clock.test.js` |
| 07 | [Stopwatch & Timer](./07-stopwatch-and-timer/README.md) | Drift-free timestamps, laps, `requestAnimationFrame` | `node --test 26-projects/07-stopwatch-and-timer/tests/timer.test.js` |
| 08 | [Quiz Application](./08-quiz-app/README.md) | State machine, scoring, dynamic DOM | `node --test 26-projects/08-quiz-app/tests/quiz.test.js` |
| 09 | [Weather App (API)](./09-weather-app/README.md) | Open-Meteo `fetch`, `URLSearchParams`, error handling | `node --test 26-projects/09-weather-app/tests/weather.test.js` |
| 10 | [Search & Filter App](./10-search-and-filter/README.md) | Multi-criteria `filter`, `toSorted()`, tags | `node --test 26-projects/10-search-and-filter/tests/filter.test.js` |
| 11 | [Shopping Cart](./11-shopping-cart/README.md) | Cent arithmetic, promos, quantity sync | `node --test 26-projects/11-shopping-cart/tests/cart.test.js` |
| 12 | [Notes App (`localStorage`)](./12-notes-app-localstorage/README.md) | Storage adapter DI, pinning, search | `node --test 26-projects/12-notes-app-localstorage/tests/notes.test.js` |
| 13 | [Promise Task Scheduler](./13-promise-task-scheduler/README.md) | Priority queue, max concurrency, retries, `EventEmitter` | `node --test 26-projects/13-promise-task-scheduler/tests/scheduler.test.js` |
| 14 | [Debounced Search App](./14-debounced-search/README.md) | Debounce, `AbortController`, race-condition guard | `node --test 26-projects/14-debounced-search/tests/search.test.js` |
| 15 | [API-Driven Dashboard](./15-api-driven-dashboard/README.md) | Parallel `Promise.allSettled`, partial failure UI | `node --test 26-projects/15-api-driven-dashboard/tests/dashboard.test.js` |
| 16 | [Complete Full-Stack CRUD App](./16-complete-crud-app/README.md) | Node `http` REST API + Browser SPA + integration tests | `node --test 26-projects/16-complete-crud-app/tests/crud.test.js` |
| Bonus | [DOM Mini-Exercises](./bonus-dom-mini-projects/index.html) | Color switcher, BMI calculator, Key inspector, Unlimited colors *(preserved & modernized from legacy `Projects/Solutions.md`)* | Open `index.html` in a browser |

Run all project tests in one command from repository root:
```bash
node --test 26-projects/**/tests/*.test.js
```
