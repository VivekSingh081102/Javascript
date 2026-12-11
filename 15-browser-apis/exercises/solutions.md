# Module 15: Solutions

Exercise 1 is runnable in Node.js via [`solutions.js`](./solutions.js). Exercises 2–4 target Browser/Fetch APIs:
```javascript
// 2. Storage wrapper
const safeStorage = {
  getJSON(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  },
  setJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
};

// 3. Lazy image loader
const imgObserver = new IntersectionObserver((entries, obs) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const img = entry.target;
    img.src = img.dataset.src;
    obs.unobserve(img);
  }
});

// 4. Fetch wrapper with timeout + HTTP error check
async function fetchJSON(url, { timeoutMs = 5000 } = {}) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
  return response.json();
}
```
