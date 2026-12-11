"use strict";
const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { createCrudServer } = require("../server.js");

describe("Project 16: Full-Stack CRUD Integration", () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createCrudServer();
    await new Promise((r) => server.listen(0, "127.0.0.1", r));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await new Promise((r) => server.close(r));
  });

  it("supports Create, Read, Update, Delete lifecycle and validation", async () => {
    // Invalid POST
    const badRes = await fetch(`${baseUrl}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "   " }),
    });
    assert.strictEqual(badRes.status, 400);

    // Create
    const postRes = await fetch(`${baseUrl}/api/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Write integration tests" }),
    });
    assert.strictEqual(postRes.status, 201);
    const created = await postRes.json();
    assert.strictEqual(created.title, "Write integration tests");

    // Read
    const list = await (await fetch(`${baseUrl}/api/items?q=integration`)).json();
    assert.strictEqual(list.length, 1);

    // Update
    const patchRes = await fetch(`${baseUrl}/api/items/${created.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    });
    assert.strictEqual((await patchRes.json()).completed, true);

    // Delete
    const delRes = await fetch(`${baseUrl}/api/items/${created.id}`, { method: "DELETE" });
    assert.strictEqual(delRes.status, 204);

    // Confirm 404 after delete
    const missingRes = await fetch(`${baseUrl}/api/items/${created.id}`, { method: "DELETE" });
    assert.strictEqual(missingRes.status, 404);
  });
});
