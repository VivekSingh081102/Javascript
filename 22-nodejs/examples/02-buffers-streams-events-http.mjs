// Topic: EventEmitter, Buffer, Streams (Transform + pipeline), and HTTP Server
// Environment: Node.js (.mjs)

import { EventEmitter } from "node:events";
import http from "node:http";
import { Readable, Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

// 1. EventEmitter
const bus = new EventEmitter();
bus.once("boot", (port) => console.log(`EventEmitter: Server booted on port ${port}`));
bus.on("request", (url) => console.log(`EventEmitter: Handled ${url}`));

// 2. Buffer encoding
const buf = Buffer.from("Node.js", "utf8");
console.log("Buffer byte length:", buf.length, "| Hex:", buf.toString("hex"));

// 3. Streams + Transform + pipeline
const chunks = [];
const source = Readable.from(["hello ", "streaming ", "world"]);
const upperTransform = new Transform({
  transform(chunk, _encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});
await pipeline(source, upperTransform, async function (stream) {
  for await (const piece of stream) {
    chunks.push(piece.toString());
  }
});
console.log("Streamed output:", chunks.join(""));

// 4. Built-in HTTP server (ephemeral port 0 for self-contained verification)
const server = http.createServer((req, res) => {
  bus.emit("request", req.url);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ ok: true, path: req.url }));
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
bus.emit("boot", port);

const response = await fetch(`http://127.0.0.1:${port}/health`);
console.log("HTTP GET /health:", await response.json());

await new Promise((resolve) => server.close(resolve));

// Expected Output (ephemeral port varies):
// Buffer byte length: 7 | Hex: 4e6f64652e6a73
// Streamed output: HELLO STREAMING WORLD
// EventEmitter: Server booted on port ...
// EventEmitter: Handled /health
// HTTP GET /health: { ok: true, path: '/health' }
