import { search } from "./callTags.js";
import { suggestions } from "./callTags.js";
import { darkBackground } from "./callTags.js";

export const createOption = (cityName) => {
  const createLi = document.createElement("li");
  createLi.textContent = cityName;
  createLi.classList.add("li", "option");
  suggestions.append(createLi);
  createLi.addEventListener("click", () => {
    search.value = "";
    search.value = cityName;
    localStorage.setItem("city", cityName);
    searchCity(cityName);
    suggestions.hidden = true;
    darkBackground.hidden = true;
  });
};
