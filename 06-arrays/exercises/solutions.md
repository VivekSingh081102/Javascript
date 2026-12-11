# Module 6: Solutions

See runnable code and verified outputs in [`solutions.js`](./solutions.js).
1. Use `[...new Set(arr)]`.
2. Accumulate into `{}` keyed by `user.role`.
3. Use `.map(t => t.id === 2 ? { ...t, done: true } : t)`.
4. Use `.toSorted((a, b) => b.score - a.score).slice(0, 2).map(s => s.name)`.
5. Combine `flatMap`, `Set`, and `toSorted()`.
