// Module 23: Exercise Solutions (Executable)
// Environment: Node.js (.mjs)

// Exercise 1:
function createHttpClient({ baseUrl, getToken }) {
  async function request(path, options = {}) {
    const token = getToken?.();
    const res = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.status === 204 ? null : res.json();
  }
  return {
    get: (p) => request(p),
    post: (p, body) => request(p, { method: "POST", body: JSON.stringify(body) }),
    patch: (p, body) => request(p, { method: "PATCH", body: JSON.stringify(body) }),
    delete: (p) => request(p, { method: "DELETE" }),
  };
}
console.log("Ex 1 client methods:", Object.keys(createHttpClient({ baseUrl: "http://localhost" })));

// Exercise 2: Simulated retry logic on status codes
async function fetchWithRetry(fetcher, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const res = await fetcher(attempt);
    if (res.ok) return res.data;
    if (![429, 500, 502, 503].includes(res.status) || attempt === maxRetries) {
      throw new Error(`Non-retryable or exhausted status ${res.status}`);
    }
  }
}
let tries = 0;
const retryResult = await fetchWithRetry(async () => {
  tries++;
  return tries < 3 ? { ok: false, status: 503 } : { ok: true, data: "Recovered!" };
}, 3);
console.log("Ex 2 retry result:", retryResult, "after", tries, "tries");

// Exercise 3: Async pagination generator
async function* fetchAllPages(fetchPage) {
  let page = 1;
  while (page !== null) {
    const { items, nextPage } = await fetchPage(page);
    for (const item of items) yield item;
    page = nextPage;
  }
}
const pages = { 1: { items: ["a", "b"], nextPage: 2 }, 2: { items: ["c"], nextPage: null } };
const collected = [];
for await (const item of fetchAllPages(async (p) => pages[p])) {
  collected.push(item);
}
console.log("Ex 3 paginated items:", collected);

// Expected Output:
// Ex 1 client methods: [ 'get', 'post', 'patch', 'delete' ]
// Ex 2 retry result: Recovered! after 3 tries
// Ex 3 paginated items: [ 'a', 'b', 'c' ]
