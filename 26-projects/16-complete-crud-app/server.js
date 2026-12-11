// Project 16: Full-Stack CRUD REST Server + Static UI (Environment: Node.js)
// SERVER_DAEMON when executed directly (`node server.js`); exportable createCrudServer() for tests
"use strict";

const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    const err = new Error("Invalid JSON body");
    err.statusCode = 400;
    throw err;
  }
}

function createCrudServer(initialItems = []) {
  let items = initialItems.map((i) => ({ ...i }));
  let nextId = items.reduce((m, i) => Math.max(m, i.id), 0) + 1;

  const server = http.createServer(async (req, res) => {
    const sendJson = (status, data) => {
      res.writeHead(status, {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      });
      res.end(data === null ? "" : JSON.stringify(data));
    };

    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,POST,PATCH,DELETE,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      });
      return res.end();
    }

    const url = new URL(req.url, "http://127.0.0.1");

    try {
      if (req.method === "GET" && url.pathname === "/") {
        const html = await fs.readFile(path.join(__dirname, "public", "index.html"), "utf8");
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(html);
      }

      if (req.method === "GET" && url.pathname === "/api/items") {
        const q = (url.searchParams.get("q") || "").trim().toLowerCase();
        const filtered = q ? items.filter((i) => i.title.toLowerCase().includes(q)) : items;
        return sendJson(200, filtered);
      }

      if (req.method === "POST" && url.pathname === "/api/items") {
        const body = await readBody(req);
        const title = String(body.title ?? "").trim();
        if (!title) return sendJson(400, { error: "Title is required" });
        const created = { id: nextId++, title, completed: Boolean(body.completed) };
        items.push(created);
        return sendJson(201, created);
      }

      if (url.pathname.startsWith("/api/items/")) {
        const id = Number(url.pathname.split("/").pop());
        const item = items.find((i) => i.id === id);
        if (!item) return sendJson(404, { error: "Item not found" });

        if (req.method === "PATCH") {
          const body = await readBody(req);
          if (body.title !== undefined) {
            const title = String(body.title).trim();
            if (!title) return sendJson(400, { error: "Title cannot be empty" });
            item.title = title;
          }
          if (body.completed !== undefined) item.completed = Boolean(body.completed);
          return sendJson(200, item);
        }

        if (req.method === "DELETE") {
          items = items.filter((i) => i.id !== id);
          res.writeHead(204);
          return res.end();
        }
      }

      sendJson(404, { error: "Endpoint not found" });
    } catch (err) {
      sendJson(err.statusCode || 500, { error: err.message });
    }
  });

  return server;
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const server = createCrudServer([{ id: 1, title: "Build Full-Stack JS App", completed: false }]);
  server.listen(port, "127.0.0.1", () => {
    console.log(`CRUD App running at http://127.0.0.1:${port}`);
  });
}

module.exports = { createCrudServer };
