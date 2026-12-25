import { geoController } from "./callTags.js";

export async function geoSearch(cityName) {
  if (!cityName) throw new Error(`please complete your field`);
  if (geoController) {
    geoController.abort();
  }
  geoController = new AbortController();
  const requestController = geoController;
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=fa`;
  try {
    const geoResponse = await fetch(geoUrl, {
      signal: requestController.signal,
    });
    if (!geoResponse.ok)
      throw new Error(`the request is ${geoResponse.status}`);
    let geoData = await geoResponse.json();

    if (!geoData.results || !geoData.results.length) {
      const geoResponseEnglish = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en`,
        { signal: requestController.signal },
      );
      if (!geoResponseEnglish.ok)
        throw new Error(`the request is ${geoResponseEnglish.status}`);
      geoData = await geoResponseEnglish.json();
    }

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("شهر پیدا نشد");
    }
    if (requestController === geoController) {
      const city = geoData.results[0];
      return city;
    }
  } catch (error) {
    if (error.name === "AbortError") return;
    throw error;
  }
}
