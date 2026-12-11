# Module 15: Exercises

1. **URL Builder:** Write `buildSearchUrl(base, paramsObj)` using `URL` and `URLSearchParams`, skipping `undefined` or `null` values in `paramsObj`.
2. **Storage Wrapper:** Write a `storage` helper with `getJSON(key, fallback)` and `setJSON(key, value)` that gracefully handles corrupt JSON or disabled storage.
3. **Lazy Image Loader:** Sketch an `IntersectionObserver` callback that reads `img.dataset.src`, assigns `img.src`, and calls `observer.unobserve(img)`.
4. **Fetch Error Wrapper:** Write `fetchJSON(url, { timeoutMs })` combining `response.ok` checking and `AbortSignal.timeout(timeoutMs)`.
