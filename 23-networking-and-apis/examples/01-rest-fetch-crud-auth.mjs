// Topic: Full REST API CRUD + Bearer Auth + Status/Error Handling via fetch()
// Environment: Node.js 18+ (.mjs) — runs an ephemeral local HTTP server for 100% offline verification

import http from "node:http";

const VALID_TOKEN = "demo-secret-token";
const tasks = [{ id: 1, title: "Learn HTTP", done: false }];
let nextId = 2;

const readJsonBody = async (req) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
};

const apiServer = http.createServer(async (req, res) => {
  const send = (status, data) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(data === null ? "" : JSON.stringify(data));
  };

  if (req.headers.authorization !== `Bearer ${VALID_TOKEN}`) {
    return send(401, { error: "Missing or invalid Bearer token" });
  }

  const url = new URL(req.url, "http://127.0.0.1");
  if (req.method === "GET" && url.pathname === "/api/tasks") {
    return send(200, tasks);
  }
  if (req.method === "POST" && url.pathname === "/api/tasks") {
    const body = await readJsonBody(req);
    const created = { id: nextId++, title: body.title, done: false };
    tasks.push(created);
    return send(201, created);
  }
  if (req.method === "PUT" && url.pathname.startsWith("/api/tasks/")) {
    const id = Number(url.pathname.split("/").pop());
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return send(404, { error: "Task not found" });
    const body = await readJsonBody(req);
    tasks[idx] = { id, title: body.title ?? "Untitled", done: Boolean(body.done) };
    return send(200, tasks[idx]);
  }
  if (req.method === "PATCH" && url.pathname.startsWith("/api/tasks/")) {
    const id = Number(url.pathname.split("/").pop());
    const task = tasks.find((t) => t.id === id);
    if (!task) return send(404, { error: "Task not found" });
    Object.assign(task, await readJsonBody(req));
    return send(200, task);
  }
  if (req.method === "DELETE" && url.pathname.startsWith("/api/tasks/")) {
    const id = Number(url.pathname.split("/").pop());
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) return send(404, { error: "Task not found" });
    tasks.splice(idx, 1);
    res.writeHead(204);
    return res.end();
  }
  send(404, { error: "Route not found" });
});

await new Promise((r) => apiServer.listen(0, "127.0.0.1", r));
const baseUrl = `http://127.0.0.1:${apiServer.address().port}`;

// Reusable API Client
async function apiRequest(path, { method = "GET", body, token = VALID_TOKEN } = {}) {
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(3000),
  });

  if (!res.ok) {
    const errPayload = await res.json().catch(() => ({}));
    throw new Error(`HTTP ${res.status}: ${errPayload.error ?? res.statusText}`);
  }
  return res.status === 204 ? null : res.json();
}

// Execute full CRUD lifecycle
const created = await apiRequest("/api/tasks", { method: "POST", body: { title: "Master Fetch" } });
console.log("POST created:", created);

const patched = await apiRequest(`/api/tasks/${created.id}`, { method: "PATCH", body: { done: true } });
console.log("PATCH updated:", patched);

const replaced = await apiRequest(`/api/tasks/${created.id}`, {
  method: "PUT",
  body: { title: "Master Fetch & PUT", done: true },
});
console.log("PUT replaced:", replaced);

const all = await apiRequest("/api/tasks");
console.log("GET all tasks:", all);

await apiRequest(`/api/tasks/${created.id}`, { method: "DELETE" });
console.log("DELETE completed (204 No Content)");

try {
  await apiRequest("/api/tasks", { token: "wrong-token" });
} catch (err) {
  console.log("Auth error handled:", err.message);
}

await new Promise((r) => apiServer.close(r));

// Expected Output:
// POST created: { id: 2, title: 'Master Fetch', done: false }
// PATCH updated: { id: 2, title: 'Master Fetch', done: true }
// PUT replaced: { id: 2, title: 'Master Fetch & PUT', done: true }
// GET all tasks: [
//   { id: 1, title: 'Learn HTTP', done: false },
//   { id: 2, title: 'Master Fetch & PUT', done: true }
// ]
// DELETE completed (204 No Content)
// Auth error handled: HTTP 401: Missing or invalid Bearer token
