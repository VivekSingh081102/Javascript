// Topic: Node.js Architecture Globals, process, path, os, fs/promises
// Environment: Node.js (.mjs)

import os from "node:os";
import path from "node:path";
import fs from "node:fs/promises";

// 1. Process & ESM path metadata
console.log("Node version:", process.version);
console.log("Platform:", os.platform(), "| CPU cores:", os.cpus().length);
console.log("Current module dir:", path.basename(import.meta.dirname));

// 2. Safe cross-platform path joining
const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "js-mastery-"));
const filePath = path.join(tempDir, "notes.json");

// 3. Async non-blocking File System operations (write -> read -> cleanup)
await fs.writeFile(filePath, JSON.stringify({ module: 22, status: "ok" }), "utf8");
const raw = await fs.readFile(filePath, "utf8");
console.log("Read back from temp file:", JSON.parse(raw));

await fs.rm(tempDir, { recursive: true, force: true });
console.log("Cleaned up temp directory.");

// Expected Output (platform/version numbers reflect host):
// Node version: v25.6.1
// Platform: linux | CPU cores: ...
// Current module dir: examples
// Read back from temp file: { module: 22, status: 'ok' }
// Cleaned up temp directory.
