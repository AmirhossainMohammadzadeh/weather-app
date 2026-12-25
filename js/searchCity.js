import { weatherAPI as api } from "./weatherAPI.js";
import { geoSearch } from "./geoSearch.js";
export const searchCity = async (url) => {
  try {
    const city = await geoSearch(url);
    if (!city) return;
    api(city);
  } catch (error) {
    alert(error.message);
  }
};
