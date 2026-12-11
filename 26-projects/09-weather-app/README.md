# Project 09: Weather Application (API-Driven)

## Problem Statement
Build a weather lookup application that queries a public API (Open-Meteo Geocoding + Forecast APIs, requiring no API key), normalizes weather codes into human-readable descriptions, handles network/HTTP/not-found errors gracefully, and supports mocked `fetch` testing offline.

## Requirements
- Validate city input and build URLs safely using `URL` / `URLSearchParams`.
- Handle HTTP errors (`!res.ok`), timeouts (`AbortSignal.timeout`), and missing city results.
- Support temperature unit formatting (`°C` / `°F`).

## Concepts Used
- `async`/`await`, `fetch()`, `URLSearchParams`, `AbortSignal` (`Module 12`, `Module 15`, `Module 23`)
- Dependency injection (`fetchImpl`) for deterministic offline tests (`Module 25`)

## Folder Structure
```text
09-weather-app/
├── README.md
├── weather-service.js
├── index.html
└── tests/
    └── weather.test.js
```

## Expected Output
- `fetchCityWeather("Jaipur")` returns `{ city: "Jaipur", country: "India", tempC, windKmh, condition }`.

## Testing Instructions
```bash
node --test 26-projects/09-weather-app/tests/weather.test.js
```
Open `index.html` in a browser with internet access to query live weather data.

## Possible Improvements
- Cache recent city lookups for 10 minutes and add 7-day forecast cards.
