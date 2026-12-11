# Project 06: Digital Clock

*(Preserves and upgrades Project 3 from the original `Projects/Solutions.md`.)*

## Problem Statement
Build an accurate digital clock displaying local or UTC time with 12-hour / 24-hour format switching and full date formatting.

## Requirements
- Format hours, minutes, and seconds with leading zeros (`padStart(2, "0")`).
- Support toggling between 12-hour (AM/PM) and 24-hour display.
- Update smoothly every second via `setInterval` in the browser.

## Concepts Used
- `Date` object methods (`Module 2`)
- `String.prototype.padStart()` (`Module 7`)
- `setInterval()` & timers (`Module 12`)
- DOM updates (`Module 13`)

## Folder Structure
```text
06-digital-clock/
├── README.md
├── clock.js
├── index.html
└── tests/
    └── clock.test.js
```

## Expected Output
- `formatClock(new Date(2026, 0, 1, 14, 5, 9), { hour12: true })` -> `{ time: "02:05:09 PM", date: "Thu, Jan 1, 2026" }`.

## Testing Instructions
```bash
node --test 26-projects/06-digital-clock/tests/clock.test.js
```

## Possible Improvements
- World clock mode comparing multiple IANA timezones (`Asia/Kolkata`, `America/New_York`, `UTC`) via `Intl.DateTimeFormat`.
