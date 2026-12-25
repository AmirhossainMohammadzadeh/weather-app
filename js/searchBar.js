import {
  createOption,
  darkBackground,
  search,
  suggestions,
} from "./createSuggestion.js";
let timer2;
const cities = ["بیرجند", "تهران", "ایلام", "مشهد"];

search.addEventListener("input", () => {
  const searchValue = search.value.trim();
  suggestions.innerHTML = "";
  createOption(searchValue);
  let filteredCities = cities.filter((cityName) => {
    return cityName.includes(searchValue);
  });
  filteredCities.forEach((cityName) => {
    createOption(cityName);
  });
});
search.addEventListener("keypress", () => {});

search.addEventListener("click", () => {
  suggestions.hidden = false;
  darkBackground.hidden = false;
});
const hidden = () => {
  suggestions.hidden = true;
  darkBackground.hidden = true;
};
search.addEventListener("blur", () => {
  clearTimeout(timer2);
  timer2 = setTimeout(hidden, 200);
});
