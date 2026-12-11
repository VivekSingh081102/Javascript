# Module 20: Exercises

1. **Word Frequency with `Map`:** Count word frequencies case-insensitively in `"JS is great and js is fast"` using a `Map`.
2. **Custom `chunk` Generator:** Write `function* chunk(arr, size)` that lazily yields slices of length `size` (`chunk([1,2,3,4,5], 2)` -> `[1,2], [3,4], [5]`).
3. **Tree Traversal with `yield*`:** Write a generator `walkTree(node)` for `{ value, children: [...] }` that yields every `value` depth-first using `yield*`.
4. **LRU / Cycle Guard:** Use a `WeakSet` inside `safeStringifyKeys(obj)` to detect circular references cleanly.
