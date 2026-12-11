// Project 09: Weather Service (Environment: Node.js & Browser, injectable fetch for offline tests)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.WeatherService = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const WMO_CODES = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    61: "Light rain",
    63: "Moderate rain",
    80: "Rain showers",
    95: "Thunderstorm",
  };

  function describeWeatherCode(code) {
    return WMO_CODES[code] ?? `Weather code ${code}`;
  }

  function toFahrenheit(celsius) {
    return Number(((celsius * 9) / 5 + 32).toFixed(1));
  }

  async function fetchCityWeather(city, fetchImpl = fetch) {
    const query = String(city ?? "").trim();
    if (!query) throw new Error("City name is required");

    const geoUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
    geoUrl.searchParams.set("name", query);
    geoUrl.searchParams.set("count", "1");

    const geoRes = await fetchImpl(geoUrl.toString());
    if (!geoRes.ok) throw new Error(`Geocoding failed (HTTP ${geoRes.status})`);
    const geoData = await geoRes.json();
    const place = geoData.results?.[0];
    if (!place) throw new Error(`City not found: "${query}"`);

    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.searchParams.set("latitude", String(place.latitude));
    forecastUrl.searchParams.set("longitude", String(place.longitude));
    forecastUrl.searchParams.set("current", "temperature_2m,wind_speed_10m,weather_code");

    const wxRes = await fetchImpl(forecastUrl.toString());
    if (!wxRes.ok) throw new Error(`Forecast failed (HTTP ${wxRes.status})`);
    const wxData = await wxRes.json();
    const current = wxData.current;

    return {
      city: place.name,
      country: place.country,
      tempC: current.temperature_2m,
      tempF: toFahrenheit(current.temperature_2m),
      windKmh: current.wind_speed_10m,
      condition: describeWeatherCode(current.weather_code),
    };
  }

  return { fetchCityWeather, describeWeatherCode, toFahrenheit };
});
