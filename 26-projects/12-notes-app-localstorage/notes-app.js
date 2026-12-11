// Project 12: Notes Repository with Pluggable Storage Adapter (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.NotesApp = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createMemoryStorage() {
    const map = new Map();
    return {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
    };
  }

  function createNotesRepo(storage = createMemoryStorage(), storageKey = "js_mastery_notes") {
    let notes = [];
    try {
      const raw = storage.getItem(storageKey);
      notes = raw ? JSON.parse(raw) : [];
    } catch {
      notes = [];
    }

    const persist = () => storage.setItem(storageKey, JSON.stringify(notes));

    return {
      create({ title, body }) {
        const t = String(title ?? "").trim();
        if (!t) throw new Error("Note title required");
        const note = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
          title: t,
          body: String(body ?? ""),
          pinned: false,
          updatedAt: Date.now(),
        };
        notes = [note, ...notes];
        persist();
        return note;
      },
      update(id, patch) {
        notes = notes.map((n) =>
          n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n
        );
        persist();
      },
      togglePin(id) {
        notes = notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n));
        persist();
      },
      remove(id) {
        notes = notes.filter((n) => n.id !== id);
        persist();
      },
      list(query = "") {
        const q = query.trim().toLowerCase();
        return notes
          .filter(
            (n) => !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q)
          )
          .toSorted((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt);
      },
    };
  }

  return { createNotesRepo, createMemoryStorage };
});
