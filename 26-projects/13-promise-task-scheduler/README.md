# Project 13: Promise-Based Task Scheduler

## Problem Statement
Build a production-grade asynchronous `TaskScheduler` that limits concurrent Promise execution (e.g., max 2 at a time), prioritizes urgent tasks (`priority`), supports automatic retries on failure, and supports cancellation via `AbortSignal`.

## Requirements
- Enforce maximum `concurrency` across queued tasks.
- Execute higher-priority tasks before lower-priority queued tasks.
- Retry failed tasks up to `retries` times.
- Reject immediately if `signal.aborted` is triggered.

## Concepts Used
- Promises, `async`/`await`, `AbortSignal` (`Module 12`)
- Classes, private fields (`#`), `EventEmitter` (`Module 10`, `Module 22`)
- Concurrency control (`Module 24`)

## Folder Structure
```text
13-promise-task-scheduler/
├── README.md
├── scheduler.js
├── demo.js
└── tests/
    └── scheduler.test.js
```

## Expected Output
- With `concurrency: 2` and 4 tasks, peak active running count never exceeds `2`, and priority `10` runs before priority `1` when queued.

## Testing Instructions
```bash
node 26-projects/13-promise-task-scheduler/demo.js
node --test 26-projects/13-promise-task-scheduler/tests/scheduler.test.js
```

## Possible Improvements
- Add rate-limiting (token bucket: max $N$ tasks per second) and exponential backoff delays.
