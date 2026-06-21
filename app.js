// Weather Dashboard
// Uses the free Open-Meteo API (no API key required):
// - Geocoding: https://geocoding-api.open-meteo.com/v1/search
// - Forecast:  https://api.open-meteo.com/v1/forecast

const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const resultEl = document.getElementById("result");
const errorEl = document.getElementById("error");
const loadingEl = document.getElementById("loading");

const WEATHER_CODES = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with hail",
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  showLoading();

  try {
    const { latitude, longitude, name } = await geocodeCity(city);
    const weather = await getWeather(latitude, longitude);
    renderWeather(name, weather);
  } catch (err) {
    showError(err.message);
  }
});

async function geocodeCity(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city
  )}&count=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not reach geocoding service.");
  const data = await res.json();
  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${city}" not found.`);
  }
  const r = data.results[0];
  return {
    latitude: r.latitude,
    longitude: r.longitude,
    name: `${r.name}${r.country ? ", " + r.country : ""}`,
  };
}

async function getWeather(lat, lon) {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not reach weather service.");
  const data = await res.json();
  if (!data.current) throw new Error("No weather data available.");
  return data.current;
}

function renderWeather(cityName, current) {
  document.getElementById("cityName").textContent = cityName;
  document.getElementById("description").textContent =
    WEATHER_CODES[current.weather_code] || "Unknown conditions";
  document.getElementById("temperature").textContent = Math.round(
    current.temperature_2m
  );
  document.getElementById("feelsLike").textContent = Math.round(
    current.apparent_temperature
  );
  document.getElementById("humidity").textContent =
    current.relative_humidity_2m;
  document.getElementById("wind").textContent = Math.round(
    current.wind_speed_10m
  );

  errorEl.classList.add("hidden");
  loadingEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
}

function showLoading() {
  loadingEl.classList.remove("hidden");
  errorEl.classList.add("hidden");
  resultEl.classList.add("hidden");
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
  loadingEl.classList.add("hidden");
  resultEl.classList.add("hidden");
}
