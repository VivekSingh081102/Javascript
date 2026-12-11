// Project 10: Pure Search & Filter Engine (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.FilterEngine = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function filterCatalog(items, { query = "", category = "all", maxPrice = Infinity, sortBy = "default" } = {}) {
    const q = query.trim().toLowerCase();
    const filtered = items.filter((item) => {
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.tags ?? []).some((tag) => tag.toLowerCase().includes(q));
      const matchesCat = category === "all" || item.category === category;
      const matchesPrice = item.price <= maxPrice;
      return matchesQuery && matchesCat && matchesPrice;
    });

    if (sortBy === "price-asc") return filtered.toSorted((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return filtered.toSorted((a, b) => b.price - a.price);
    if (sortBy === "title") return filtered.toSorted((a, b) => a.title.localeCompare(b.title));
    return filtered;
  }

  return { filterCatalog };
});
