import { dateTitleShow as weekend } from "./dateTime.js";
import { searchCity } from "./searchCity.js";
import { theme } from "./theme.js";
import { search } from "./callTags.js";
import "./searchBar.js";

weekend();

theme();
setInterval(() => {
  theme();
}, 60000);

const savedCity = localStorage.getItem("city") || "تهران";
search.value = savedCity;
searchCity(savedCity);