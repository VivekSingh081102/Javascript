# Module 14: Exercises (Browser Events)

1. **Keyboard Shortcut:** Listen for `Ctrl+K` (or `Cmd+K` on Mac via `e.ctrlKey || e.metaKey`) using `e.key`, prevent the browser's default focus behavior, and focus a `#search` input.
2. **One-Time Listener:** Attach a click handler to a button that fires only once using `{ once: true }`.
3. **Accordion Delegation:** Build a `<div id="faq">` with multiple `.question` buttons and toggle `.open` on the clicked item using a single delegated click listener.
4. **Throttle Scroll:** Write `throttle(fn, limitMs)` and attach it to `window` `scroll` events.
