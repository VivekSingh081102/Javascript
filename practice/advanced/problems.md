# Advanced Practice Challenges (Modules 17–25)

1. **`createEventEmitter()`**: Implement a minimal `on(evt, fn)`, `once(evt, fn)`, `off(evt, fn)`, `emit(evt, ...args)` emitter.
2. **`rateLimiter(fn, maxCalls, windowMs)`**: Implement a sliding-window rate limiter rejecting calls exceeding `maxCalls` within `windowMs`.
3. **`topologicalSort(dependencies)`**: Resolve module build order from `{ app: ["auth", "ui"], auth: ["db"], ui: [], db: [] }` and detect circular dependencies.
4. **`reactiveState(initial, onChange)`**: Implement a `Proxy`-based reactive state object that triggers `onChange(prop, newVal, oldVal)` only when a value actually changes (`!Object.is`).

Run verified solutions: `node practice/advanced/solutions.js`
