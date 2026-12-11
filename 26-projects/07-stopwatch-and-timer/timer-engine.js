// Project 07: Drift-Free Stopwatch & Countdown Engine (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.TimerEngine = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function formatElapsed(ms) {
    const clamped = Math.max(0, Math.floor(ms));
    const totalSeconds = Math.floor(clamped / 1000);
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    const centis = String(Math.floor((clamped % 1000) / 10)).padStart(2, "0");
    return `${mins}:${secs}.${centis}`;
  }

  function createStopwatch(now = () => Date.now()) {
    let running = false;
    let startedAt = 0;
    let accumulated = 0;
    const laps = [];

    const getElapsed = () => (running ? accumulated + (now() - startedAt) : accumulated);

    return {
      start() {
        if (running) return;
        running = true;
        startedAt = now();
      },
      pause() {
        if (!running) return;
        accumulated += now() - startedAt;
        running = false;
      },
      lap() {
        const current = getElapsed();
        laps.push(current);
        return current;
      },
      reset() {
        running = false;
        startedAt = 0;
        accumulated = 0;
        laps.length = 0;
      },
      getElapsed,
      getLaps: () => [...laps],
      isRunning: () => running,
    };
  }

  function createCountdown(durationMs, now = () => Date.now()) {
    let endAt = null;
    let remaining = durationMs;

    return {
      start() {
        if (endAt !== null || remaining <= 0) return;
        endAt = now() + remaining;
      },
      pause() {
        if (endAt === null) return;
        remaining = Math.max(0, endAt - now());
        endAt = null;
      },
      getRemaining() {
        if (endAt === null) return remaining;
        return Math.max(0, endAt - now());
      },
      isDone() {
        return this.getRemaining() === 0;
      },
    };
  }

  return { formatElapsed, createStopwatch, createCountdown };
});
