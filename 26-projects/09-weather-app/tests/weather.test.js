"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { fetchCityWeather, toFahrenheit } = require("../weather-service.js");

describe("Project 09: Weather Service", () => {
  it("fetches and normalizes weather data using mocked fetch", async () => {
    const mockFetch = async (url) => {
      if (url.includes("geocoding-api")) {
        return {
          ok: true,
          json: async () => ({ results: [{ name: "Jaipur", country: "India", latitude: 26.9, longitude: 75.8 }] }),
        };
      }
      return {
        ok: true,
        json: async () => ({ current: { temperature_2m: 30, wind_speed_10m: 12, weather_code: 0 } }),
      };
    };

    const data = await fetchCityWeather("Jaipur", mockFetch);
    assert.deepStrictEqual(data, {
      city: "Jaipur",
      country: "India",
      tempC: 30,
      tempF: toFahrenheit(30),
      windKmh: 12,
      condition: "Clear sky",
    });
  });

  it("throws when city is missing from geocoding response", async () => {
    const emptyFetch = async () => ({ ok: true, json: async () => ({ results: [] }) });
    await assert.rejects(() => fetchCityWeather("NowhereCity", emptyFetch), /City not found/);
  });
});
