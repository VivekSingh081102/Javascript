# Module 22: Exercises

1. **CLI Directory Scanner:** Write an async script using `node:fs/promises` and `node:path` that counts `.js` vs `.md` files inside a given directory.
2. **Custom `EventEmitter`:** Build a `DownloadManager` class extending `EventEmitter` that emits `"progress"` and `"done"` events.
3. **Stream Line Counter:** Use `Readable.from(...)` and `for await (const chunk of stream)` to count lines without loading a whole string into one array.
4. **HTTP Router:** Extend `http.createServer` to handle `GET /` (200), `GET /time` (JSON timestamp), and fallback `404 Not Found`.
