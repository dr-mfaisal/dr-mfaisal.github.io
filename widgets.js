/* Homepage widgets. Change CITY or PRAYER here, and keep the HTML options in sync.
   Open-Meteo's no-key endpoint is for personal/non-commercial use (10,000 calls/day,
   no uptime guarantee). https://open-meteo.com/en/docs | https://open-meteo.com/en/pricing
   AlAdhan returns calculated times, not mosque congregation schedules.
   https://aladhan.com/prayer-times-api | https://aladhan.com/calculation-methods */
(() => {
  "use strict";
  const CITY = {
    dhahran: { name: "Dhahran", lat: 26.236, lon: 50.039 },
    khobar: { name: "Al Khobar", lat: 26.218, lon: 50.198 },
    karachi: { name: "Karachi", lat: 24.861, lon: 67.009 }
  };
  const PRAYER = { zone: "Asia/Riyadh", method: "4", school: "0" };
  const PRAYER_NAMES = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const WEATHER_ENDPOINT = "https://api.open-meteo.com/v1/forecast";
  const PRAYER_ENDPOINT = "https://api.aladhan.com/v1/timings/";
  const CONDITION = {
    0: "Clear", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
    45: "Fog", 48: "Freezing fog", 51: "Light drizzle", 53: "Drizzle",
    55: "Heavy drizzle", 56: "Light freezing drizzle", 57: "Freezing drizzle",
    61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Light freezing rain",
    67: "Freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow",
    77: "Snow grains", 80: "Light rain showers", 81: "Rain showers",
    82: "Heavy rain showers", 85: "Light snow showers", 86: "Heavy snow showers",
    95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with heavy hail"
  };
  const dateFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: PRAYER.zone, year: "numeric", month: "2-digit", day: "2-digit"
  });
  const dateLabel = new Intl.DateTimeFormat("en-GB", {
    timeZone: PRAYER.zone, dateStyle: "medium"
  });
  function prayerDate(date) {
    const parts = Object.fromEntries(dateFormat.formatToParts(date).map(({type, value}) => [type, value]));
    return [parts.day, parts.month, parts.year].join("-");
  }
  function query(base, options) {
    const url = new URL(base);
    url.search = new URLSearchParams(options).toString();
    return url;
  }
  function makeSlot() { return { revision: 0, controller: null }; }
  function replace(slot) {
    slot.controller?.abort();
    slot.revision += 1;
    slot.controller = new AbortController();
    return { revision: slot.revision, controller: slot.controller };
  }
  async function getJSON(url, controller) {
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(url, {
        signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer"
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      return await response.json();
    } finally { clearTimeout(timer); }
  }

  const element = (id) => document.getElementById("pu-" + id);
  const tools = element("tools");
  if (!tools) return;

  const weatherCity = element("weather-city");
  const prayerCity = element("prayer-city");
  const weatherRefresh = element("weather-refresh");
  const prayerRefresh = element("prayer-refresh");
  const locationButton = element("weather-location");
  const weatherStatus = element("weather-status");
  const prayerStatus = element("prayer-status");
  const prayerList = element("prayer-times");
  const weatherSlot = makeSlot(), prayerSlot = makeSlot();
  let locationRevision = 0;
  let visitorWeather = null; // Held in memory only, until a city is selected or the page is closed.
  let prayerDay = "";
  tools.hidden = false;

  async function loadWeather(city, prefix = "") {
    const { revision, controller } = replace(weatherSlot);
    weatherStatus.textContent = prefix + "Loading " + city.name + " weather…";
    try {
      const result = await getJSON(query(WEATHER_ENDPOINT, {
        latitude: city.lat, longitude: city.lon, timezone: "auto",
        current: "temperature_2m,apparent_temperature,weather_code"
      }), controller);
      if (weatherSlot.revision !== revision) return;
      const current = result.current;
      if (!current || !Number.isFinite(current.temperature_2m)) throw new Error("Invalid weather response");
      const condition = CONDITION[current.weather_code] || "Current conditions";
      const feels = Number.isFinite(current.apparent_temperature)
        ? " (feels like " + Math.round(current.apparent_temperature) + " °C)" : "";
      weatherStatus.textContent = prefix + city.name + ": " + condition + " · "
        + Math.round(current.temperature_2m) + " °C" + feels + ".";
    } catch {
      if (weatherSlot.revision !== revision) return;
      weatherStatus.textContent = prefix + "Weather for " + city.name + " is unavailable. Try refreshing or select a city.";
    }
  }

  function loadSelectedWeather() {
    visitorWeather = null;
    locationRevision += 1;
    locationButton.disabled = false;
    loadWeather(CITY[weatherCity.value]);
  }

  function requestLocation() {
    const getLocation = navigator.geolocation;
    if (!window.isSecureContext || !getLocation) {
      loadWeather(CITY[weatherCity.value], "Location needs HTTPS or localhost. ");
      return;
    }
    const requesting = ++locationRevision;
    replace(weatherSlot);
    locationButton.disabled = true;
    weatherStatus.textContent = "Waiting for location permission…";
    getLocation.getCurrentPosition(({ coords }) => {
      if (requesting !== locationRevision) return;
      locationButton.disabled = false;
      // Round to approximately 1 km before sending data, and do not persist it.
      visitorWeather = { name: "Near you", lat: coords.latitude.toFixed(2), lon: coords.longitude.toFixed(2) };
      loadWeather(visitorWeather);
    }, (error) => {
      if (requesting !== locationRevision) return;
      locationButton.disabled = false;
      const prefix = error.code === 1 ? "Location was not shared. " : "Could not get your location. ";
      loadWeather(CITY[weatherCity.value], prefix);
    }, { enableHighAccuracy: false, maximumAge: 300000, timeout: 8000 });
  }

  async function loadPrayer() {
    const city = CITY[prayerCity.value];
    const now = new Date();
    prayerDay = prayerDate(now);
    const day = prayerDay;
    const { revision, controller } = replace(prayerSlot);
    prayerList.hidden = true;
    prayerList.replaceChildren();
    prayerStatus.textContent = "Loading " + city.name + " prayer times…";
    try {
      const result = await getJSON(query(PRAYER_ENDPOINT + day, {
        latitude: city.lat, longitude: city.lon, method: PRAYER.method,
        school: PRAYER.school, timezonestring: PRAYER.zone
      }), controller);
      if (prayerSlot.revision !== revision) return;
      if (result?.code !== 200 || result.data?.date?.gregorian?.date !== day) {
        throw new Error("Wrong prayer date");
      }
      const timings = result.data.timings;
      const values = PRAYER_NAMES.map((name) => {
        const time = String(timings?.[name] ?? "").match(/^([01]\d|2[0-3]):[0-5]\d\b/);
        if (!time) throw new Error("Missing prayer time");
        return time[0];
      });
      PRAYER_NAMES.forEach((name, i) => {
        const pair = document.createElement("div");
        const term = document.createElement("dt");
        const value = document.createElement("dd");
        term.textContent = name;
        value.textContent = values[i];
        pair.append(term, value);
        prayerList.append(pair);
      });
      prayerList.hidden = false;
      prayerStatus.textContent = city.name + " · " + dateLabel.format(now) + " · Saudi time (24-hour)";
    } catch {
      if (prayerSlot.revision !== revision) return;
      prayerStatus.textContent = "Prayer times for " + city.name + " are unavailable. Try refreshing or check with your mosque.";
    }
  }
  function checkNewDay() {
    if (!document.hidden && prayerDate(new Date()) !== prayerDay) loadPrayer();
  }

  weatherCity.addEventListener("change", loadSelectedWeather);
  weatherRefresh.addEventListener("click", () => {
    if (visitorWeather) loadWeather(visitorWeather);
    else loadSelectedWeather();
  });
  locationButton.addEventListener("click", requestLocation);
  prayerCity.addEventListener("change", loadPrayer);
  prayerRefresh.addEventListener("click", loadPrayer);
  document.addEventListener("visibilitychange", checkNewDay);
  setInterval(checkNewDay, 60000);
  loadSelectedWeather();
  loadPrayer();
})();
