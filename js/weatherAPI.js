import { createLi as li } from "./createLi.js";
import { renderInfo as info } from "./renderInfo.js";
import { loading } from "./callTags.js";
import { main } from "./callTags.js";
import { errorText } from "./callTags.js";
import { apiController } from "./callTags.js";

export async function weatherAPI(city) {
  errorText.hidden = true;
  loading.classList.remove("loadingBoxHidden");
  main.classList.add("hidden");
  if (apiController) {
    apiController.abort();
  }
  apiController = new AbortController();
  const requestController = apiController;
  try {
    const params = new URLSearchParams({
      latitude: city.latitude,
      longitude: city.longitude,
      current: "temperature_2m,weather_code",
      daily: "temperature_2m_min,temperature_2m_max,weather_code",
      timezone: "auto",
      forecast_days: 7,
    });
    const url = "https://api.open-meteo.com/v1/forecast?" + params;
    const response = await fetch(url, { signal: requestController.signal });
    if (!response.ok) {
      throw new Error("HTTP" + response.status);
    }
    const data = await response.json();
    info(data);
    li(data);
  } catch (error) {
    if (error.name === "AbortError") return;
    errorText.hidden = false;
  } finally {
    if (requestController === apiController) {
      loading.classList.add("loadingBoxHidden");
      main.classList.remove("hidden");
    }
  }
}
