# Module 22: Node.js Fundamentals

> **Who this is for:** Learners moving JavaScript outside the browser onto servers, CLIs, and automation scripts. Explains how Node.js works internally (`V8 + libuv`), why non-blocking I/O scales, how built-in modules (`fs`, `path`, `os`, `events`, `http`, `Buffer`, `Streams`) work, and how `npm` / `package.json` manage dependencies.  
> **Environment Note:** All examples in this module use **Node.js** built-in APIs (`node:` prefix) and will not run in web browsers.

## Table of Contents
1. [What Is Node.js & How Its Architecture Works (`V8 + libuv`)](#1-what-is-nodejs--architecture)
2. [Event-Driven Architecture & Non-Blocking I/O (Under the Hood)](#2-event-driven-architecture--non-blocking-io)
3. [Node Globals, `process`, `process.env` & CJS vs ESM Paths](#3-globals-process-processenv--cjs-vs-esm)
4. [Core Built-in Modules (`node:path`, `node:os`, `node:fs/promises`, `node:events`, `node:http`)](#4-core-built-in-modules)
5. [`Buffer` & `Streams` (Why Constant-Memory Processing Matters)](#5-buffer--streams)
6. [`npm`, `package.json`, `package-lock.json` & Semantic Versioning](#6-npm-packagejson--package-lockjson)
7. [Common Mistakes & Real-World Use Cases](#7-common-mistakes--real-world-use-cases)
8. [Interview Questions](#8-interview-questions)
9. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What Is Node.js & Architecture

### Plain-English Mental Model
Before 2009, JavaScript could only run inside browsers. Ryan Dahl extracted Chrome's **V8** JavaScript engine and wired it to **`libuv`** (a C library handling OS sockets, files, timers, and threads) so JavaScript could run directly on servers, read files, talk to databases, and serve HTTP traffic.

```text
┌─────────────────────────────────────────┐
│         Your JavaScript App             │
├─────────────────────────────────────────┤
│   Node.js Standard APIs (fs, http...)   │
├───────────────────┬─────────────────────┤
│  V8 Engine (JS)   │   libuv (C/C++)     │
│  Call Stack/Heap  │ Event Loop + I/O    │
│                   │ + Worker ThreadPool │
└───────────────────┴─────────────────────┘
```

---

## 2. Event-Driven Architecture & Non-Blocking I/O

### How Node Handles 10,000 Concurrent Connections on One JS Thread
In traditional thread-per-request servers, 10,000 waiting network requests require 10,000 OS threads (gigabytes of RAM + context-switching overhead).
In Node.js:
1. JavaScript runs on **one main Event Loop thread**.
2. When a handler calls `await fs.readFile(...)` or queries a database, `libuv` hands the wait off to the OS kernel (async sockets via `epoll`/`kqueue`/IOCP) or `libuv`'s small background thread pool (default 4 threads for file I/O, DNS lookup, `crypto`, `zlib`).
3. The main JS thread is **immediately free** to serve the next incoming user!
4. When the OS finishes reading, `libuv` places the callback into the Event Loop queue so JS resumes cleanly.

**Important Limitation:** CPU-heavy loops (calculating 100M primes, resizing huge images synchronously) *will* block that single main thread and freeze all users! Offload heavy CPU work to `node:worker_threads` or external job queues.

---

## 3. Globals, `process`, `process.env` & CJS vs ESM

- **`process`:** Information and control over the running Node process:
  - `process.argv`: CLI arguments (`node app.js --port=3000`).
  - `process.env`: OS environment variables (`PORT`, `DATABASE_URL`, `NODE_ENV`). Never commit `.env` secrets to Git! (Node 20.6+ natively supports `node --env-file=.env server.mjs`.)
  - `process.cwd()`: Directory where the user launched `node` (differs from the script file's folder!).
  - `process.exit(1)`: Terminate process with non-zero failure code.
- **Script Directory Path:**
  - In **CommonJS (`.cjs`)**: `__dirname` and `__filename` are provided automatically.
  - In **ES Modules (`.mjs`)**: `__dirname` does **not** exist—use `import.meta.dirname` / `import.meta.filename` (Node 20.11+) or `path.dirname(fileURLToPath(import.meta.url))`.

---

## 4. Core Built-in Modules

Always use the **`node:`** prefix (`import fs from "node:fs/promises"`) so Node resolves built-ins unambiguously without searching `node_modules`.
- **`node:path`:** Safely builds paths across Windows (`\`) and Linux/macOS (`/`): `path.join(__dirname, "data", "users.json")`, `path.resolve(...)`, `path.basename(...)`, `path.extname(...)`.
- **`node:os`:** Inspect CPU cores (`os.cpus().length`), RAM (`os.freemem()`), temp dir (`os.tmpdir()`).
- **`node:fs/promises`:** Non-blocking `readFile`, `writeFile`, `readdir`, `mkdir`, `rm`. *(Only use `fs.*Sync` at startup before the server begins accepting requests, never inside request handlers!)*
- **`node:events` (`EventEmitter`):** Pub/sub class (`on`, `once`, `emit`, `off`) powering HTTP servers, streams, and `process`.
- **`node:http`:** Low-level HTTP server (`http.createServer((req, res) => ...)`).

See [`examples/01-nodejs-core-modules.mjs`](./examples/01-nodejs-core-modules.mjs).

---

## 5. `Buffer` & `Streams`

- **`Buffer`:** Represents raw binary bytes outside V8's normal string heap (`Buffer.from("Node.js", "utf8")`). Essential for files, images, TCP packets, and cryptography.
- **Streams:** Suppose a user downloads a 2 GB video file:
  - `await fs.readFile("video.mp4")` loads **all 2 GB into RAM** at once (crashes with Out-Of-Memory if 5 users download simultaneously!).
  - `fs.createReadStream("video.mp4")` reads 64 KB chunks one at a time, automatically pausing (**backpressure**) if the client's network is slower than disk speed!
  - Use `pipeline(readable, transform, writable)` from `node:stream/promises` so errors and stream closing are handled automatically.

See [`examples/02-buffers-streams-events-http.mjs`](./examples/02-buffers-streams-events-http.mjs).

---

## 6. `npm`, `package.json` & `package-lock.json`

- **`package.json`:** Declares metadata, `scripts` (`npm test`, `npm run verify`), `"type": "module"`, `dependencies` (runtime), and `devDependencies` (linters/test tools only).
- **SemVer (`MAJOR.MINOR.PATCH`):**
  - `^1.4.2` allows compatible minor + patch updates (`>=1.4.2 <2.0.0`).
  - `~1.4.2` allows patch updates only (`>=1.4.2 <1.5.0`).
- **`package-lock.json`:** Exact deterministic dependency tree + integrity hashes. Run `npm ci` in CI/production so builds match lockfiles exactly.

---

## 7. Common Mistakes & Real-World Use Cases

1. Hardcoding `"data/users.json"` relative to `process.cwd()` instead of `path.join(import.meta.dirname, "data/users.json")` (breaks whenever `node` is invoked from a different directory!).
2. Calling `fs.readFileSync()` inside an HTTP route, stalling the Event Loop for every connected user.
3. Forgetting `res.end()` in an `http.createServer` handler (browser request hangs forever until timeout!).
4. Attaching `emitter.on("error", ...)` is **mandatory** for `EventEmitter`—emitting `"error"` with zero listeners crashes Node.js!

---

## 8. Interview Questions

1. **What happens if an `EventEmitter` emits an `"error"` event with no listener attached?**  
   Node.js treats an unhandled `"error"` event as fatal, prints the stack trace, and crashes the process. Always register `.on("error", handler)`.
2. **What is backpressure in Node.js Streams?**  
   When a fast `Readable` source produces data faster than a slow `Writable` destination can consume it, the writable signals `.write() === false`, pausing the readable until `"drain"` fires—preventing unbounded RAM growth. `stream/promises` `pipeline()` handles this automatically.
3. **Difference between `process.nextTick()` / Microtasks and `setImmediate()`?**  
   `process.nextTick()` and Promise microtasks run immediately after the current operation before the Event Loop proceeds to the next phase; `setImmediate()` runs in the Event Loop's Check phase after I/O callbacks.
