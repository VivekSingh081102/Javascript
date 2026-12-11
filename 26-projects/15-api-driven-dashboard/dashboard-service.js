// Project 15: Resilient Parallel API Dashboard Service (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DashboardService = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  async function fetchWidget(url, fetchImpl) {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function loadDashboard(endpoints, fetchImpl = fetch) {
    const entries = Object.entries(endpoints);
    const settled = await Promise.allSettled(
      entries.map(([, url]) => fetchWidget(url, fetchImpl))
    );

    const dashboard = {};
    entries.forEach(([key], idx) => {
      const outcome = settled[idx];
      dashboard[key] =
        outcome.status === "fulfilled"
          ? { ok: true, data: outcome.value }
          : { ok: false, error: outcome.reason?.message ?? "Request failed" };
    });
    return dashboard;
  }

  return { loadDashboard };
});
