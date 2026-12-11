# Module 23: Exercises

1. **Reusable API Client:** Write a `createHttpClient({ baseUrl, getToken })` factory returning `.get()`, `.post()`, `.patch()`, `.delete()` methods with automatic `Authorization: Bearer ...` headers and `res.ok` error throwing.
2. **Idempotent Retry on 5xx / 429:** Implement `fetchWithRetry(url, retries)` that retries `GET` requests on `503`/`429` or network errors, but does **not** retry `400`/`404`.
3. **Pagination Fetcher:** Write an `async function* fetchAllPages(fetchPage)` generator that yields items across paginated responses (`{ items, nextPage }`).
