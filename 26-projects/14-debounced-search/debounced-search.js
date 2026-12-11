// Project 14: Debounced Search Controller with AbortController (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DebouncedSearch = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createDebouncedSearcher(searchFn, { delayMs = 250, onResults, onError } = {}) {
    let timer = null;
    let activeController = null;
    let latestSeq = 0;

    return {
      search(rawQuery) {
        const query = String(rawQuery ?? "").trim();
        clearTimeout(timer);
        activeController?.abort();

        if (!query) {
          latestSeq++;
          onResults?.([], "");
          return;
        }

        timer = setTimeout(async () => {
          const seq = ++latestSeq;
          activeController = new AbortController();
          try {
            const results = await searchFn(query, activeController.signal);
            if (seq === latestSeq) onResults?.(results, query);
          } catch (err) {
            if (err.name !== "AbortError" && seq === latestSeq) {
              onError?.(err);
            }
          }
        }, delayMs);
      },
      cancel() {
        clearTimeout(timer);
        activeController?.abort();
      },
    };
  }

  return { createDebouncedSearcher };
});
