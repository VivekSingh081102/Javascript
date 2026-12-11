// Module 22: Exercise Solutions (Executable)
// Environment: Node.js (.mjs)

import fs from "node:fs/promises";
import path from "node:path";
import { EventEmitter } from "node:events";
import { Readable } from "node:stream";
import http from "node:http";

// Exercise 1:
async function countByExt(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const counts = { js: 0, md: 0 };
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name);
    if (ext === ".js" || ext === ".mjs" || ext === ".cjs") counts.js++;
    if (ext === ".md") counts.md++;
  }
  return counts;
}
console.log("Ex 1 counts in 22-nodejs/examples:", await countByExt(path.resolve(import.meta.dirname, "../examples")));

// Exercise 2:
class DownloadManager extends EventEmitter {
  start(file) {
    this.emit("progress", { file, pct: 50 });
    this.emit("done", { file, pct: 100 });
  }
}
const dm = new DownloadManager();
dm.on("progress", (d) => console.log("Ex 2 progress:", d.pct + "%"));
dm.on("done", (d) => console.log("Ex 2 done:", d.file));
dm.start("bundle.zip");

// Exercise 3:
async function countLines(stream) {
  let lines = 0;
  for await (const chunk of stream) {
    lines += chunk.toString().split("\n").length - 1;
  }
  return lines;
}
console.log("Ex 3 newline count:", await countLines(Readable.from(["a\nb\n", "c\n"])));

// Exercise 4:
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ now: new Date().toISOString() }));
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not Found" }));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const { port } = server.address();
const res404 = await fetch(`http://127.0.0.1:${port}/unknown`);
console.log("Ex 4 /unknown status:", res404.status);
await new Promise((r) => server.close(r));

// Expected Output:
// Ex 1 counts in 22-nodejs/examples: { js: 2, md: 0 }
// Ex 2 progress: 50%
// Ex 2 done: bundle.zip
// Ex 3 newline count: 3
// Ex 4 /unknown status: 404
