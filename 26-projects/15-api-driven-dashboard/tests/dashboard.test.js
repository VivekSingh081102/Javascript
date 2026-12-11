"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { loadDashboard } = require("../dashboard-service.js");

describe("Project 15: API-Driven Dashboard", () => {
  it("isolates individual widget failures via Promise.allSettled", async () => {
    const mockFetch = async (url) => {
      if (url.includes("/metrics")) return { ok: false, status: 500 };
      if (url.includes("/users")) return { ok: true, json: async () => ({ count: 42 }) };
      return { ok: true, json: async () => (["evt1"]) };
    };

    const result = await loadDashboard(
      { users: "http://x/users", metrics: "http://x/metrics", activity: "http://x/activity" },
      mockFetch
    );

    assert.deepStrictEqual(result.users, { ok: true, data: { count: 42 } });
    assert.strictEqual(result.metrics.ok, false);
    assert.strictEqual(result.metrics.error, "HTTP 500");
    assert.deepStrictEqual(result.activity, { ok: true, data: ["evt1"] });
  });
});
