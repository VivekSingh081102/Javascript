# Project 07: Stopwatch and Timer

## Problem Statement
Build a drift-free stopwatch (with Start, Pause, Lap, Reset) and countdown timer using monotonic timestamps rather than accumulating `setInterval` ticks.

## Requirements
- Compute elapsed time from `now() - startTime + accumulatedMs` so timer drift is eliminated.
- Support lap recording while running.
- Format milliseconds cleanly as `MM:SS.cc` (centiseconds).
- Countdown timer alerts when remaining time reaches `0`.

## Concepts Used
- Closures & state encapsulation (`Module 5`)
- High-precision timestamps & `requestAnimationFrame` / `setInterval` (`Module 12`, `Module 15`)
- Dependency injection of `now()` clock for deterministic unit testing (`Module 25`)

## Folder Structure
```text
07-stopwatch-and-timer/
├── README.md
├── timer-engine.js
├── index.html
└── tests/
    └── timer.test.js
```

## Expected Output
- `formatElapsed(65430)` -> `"01:05.43"`.

## Testing Instructions
```bash
node --test 26-projects/07-stopwatch-and-timer/tests/timer.test.js
```

## Possible Improvements
- Add Pomodoro preset cycles (25m work / 5m break) and Web Audio API completion chime.
