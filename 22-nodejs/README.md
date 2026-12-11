# Module 22: Node.js Fundamentals

> **Environment Note:** All examples in this module use built-in **Node.js** APIs (`node:fs`, `node:path`, `node:os`, `node:events`, `node:http`, `node:stream`, `process`, `Buffer`) and do not run in web browsers.

## Table of Contents
1. [What is Node.js? Architecture (V8 + `libuv`)](#1-what-is-nodejs-architecture)
2. [Event-Driven Architecture & Non-Blocking I/O](#2-event-driven-architecture--non-blocking-io)
3. [Globals, `process`, `process.env` & CJS vs ESM](#3-globals-process-processenv--cjs-vs-esm)
4. [Core Built-in Modules (`fs`, `path`, `os`, `events`, `http`)](#4-core-built-in-modules)
5. [`Buffer` & `Streams`](#5-buffer--streams)
6. [`npm`, `package.json`, `package-lock.json` & Environment Variables](#6-npm-packagejson-package-lockjson--env-vars)
7. [Interview Questions](#7-interview-questions)
8. [Exercises & Solutions](./exercises/problems.md)

---

## 1. What is Node.js? Architecture (V8 + `libuv`)

### Definition & Why It Exists
Node.js is a cross-platform server/CLI JavaScript runtime built on Google's **V8** JS engine and **libuv** (a C library providing the Event Loop, asynchronous I/O, networking, and a worker thread pool for file/DNS/crypto ops).

### How Non-Blocking I/O Works
Instead of spawning one OS thread per incoming HTTP connection (which consumes megabytes of RAM), Node.js runs JS on a single main event-loop thread, offloads I/O operations to OS kernel non-blocking interfaces (`epoll`/`kqueue`/IOCP) or `libuv`'s thread pool, and invokes callbacks/Promises when data arrives.

---

## 2. Globals, `process`, `process.env` & CJS vs ESM

- **`process`:** Global object representing the running Node process (`process.argv`, `process.env`, `process.cwd()`, `process.pid`, `process.exit(code)`, `process.memoryUsage()`).
- **`__dirname` & `__filename`:** Exist in **CommonJS** only! In **ES Modules**, use `import.meta.dirname` and `import.meta.filename` (Node 20.11+) or `fileURLToPath(import.meta.url)`.
- **Environment Variables:** Loaded via `process.env.PORT`; Node 20.6+ even supports native `.env` files with `node --env-file=.env app.js`!

---

## 3. Core Built-in Modules

- **`node:path`:** Cross-platform path joining/parsing (`path.join`, `path.resolve`, `path.basename`, `path.extname`)—never hardcode `/` or `\`!
- **`node:os`:** System info (`os.cpus().length`, `os.platform()`, `os.freemem()`, `os.homedir()`).
- **`node:fs/promises`:** Async file operations (`readFile`, `writeFile`, `mkdir`, `readdir`, `rm`). Always prefer async `fs/promises` over `fs.*Sync` inside servers so you never block the Event Loop!
- **`node:events` (`EventEmitter`):** Pub/sub foundation powering Node streams, HTTP servers, and `process` (`on`, `once`, `emit`, `off`).
- **`node:http`:** Create HTTP servers (`http.createServer((req, res) => ...)`).

See [`examples/01-nodejs-core-modules.mjs`](./examples/01-nodejs-core-modules.mjs) and [`examples/02-buffers-streams-events-http.mjs`](./examples/02-buffers-streams-events-http.mjs).

---

## 4. `Buffer` & `Streams`

- **`Buffer`:** Fixed-size raw binary memory chunk (`Buffer.from("hello", "utf8")`, `.toString("hex")`, `.toString("base64")`).
- **Streams (`Readable`, `Writable`, `Duplex`, `Transform`):** Process huge files or network payloads **chunk by chunk** in constant memory instead of loading a 4GB file into RAM all at once! Use `stream/promises` `pipeline(readable, transform, writable)` for safe automatic backpressure and error cleanup.

---

## 5. `npm`, `package.json` & `package-lock.json`

- **`package.json`:** Project manifest (`name`, `version`, `type`, `scripts`, `dependencies`, `devDependencies`, `engines`).
- **SemVer (`^1.2.3` vs `~1.2.3`):** `MAJOR.MINOR.PATCH`. `^` allows minor + patch updates; `~` allows patch updates only.
- **`package-lock.json`:** Locks the **exact** dependency tree & integrity hashes so every developer and CI server installs identical versions (`npm ci`). Always commit `package-lock.json`!

---

## 6. Interview Questions

1. **If Node.js is single-threaded, how does it handle concurrent I/O?**  
   JS executes on one thread, while `libuv` delegates network/disk I/O to OS async kernel primitives (`epoll`/`kqueue`) and a background thread pool, queueing callbacks to the Event Loop upon completion.
2. **Why should you avoid `fs.readFileSync()` inside an Express/HTTP request handler?**  
   Synchronous I/O blocks the single Event Loop thread—every other user request freezes until the disk read completes.
3. **Why use `stream/promises` `pipeline()` instead of `.pipe()`?**  
   `.pipe()` does not automatically forward errors or destroy upstream/downstream streams on failure, causing memory/file-descriptor leaks; `pipeline()` handles cleanup and returns a Promise.
4. **Difference between `package.json` and `package-lock.json`?**  
   `package.json` declares allowed semver ranges; `package-lock.json` records exact resolved versions and SHA integrity hashes for reproducible installs.
