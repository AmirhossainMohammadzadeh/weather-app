import { weatherMap } from "./weatherMap.js";
import { list } from "./callTags.js";
export const createLi = (array) => {
  const weatherCode = array.daily.weather_code;
  list.innerHTML = "";
  weatherCode.forEach((element, index) => {
    if (index === 0) return;
    const dateStr = array.daily.time[index];
    const date = new Date(dateStr + "T12:00:00");
    const weather = weatherMap[element] ?? {
      label: "نامشخص",
      condition: "unknown",
    };
    const li = document.createElement("li");
    li.classList.add("li");
    li.innerHTML = `
                <div class="boxTemp">
                    <span class="textMin textWeight">${array.daily.temperature_2m_min[index]}° حداقل</span>
                    <span class="textWeight">${array.daily.temperature_2m_max[index]}° حداکثر</span>
                </div>
                    <img src="./assets/image/${weather.condition}.png" alt="${weather.condition}" class="conditionImage">
                    <span class="textWeight weekendDay">${date.toLocaleDateString("fa-IR", { weekday: "long" })}</span>
                   `;
    list.append(li);
  });
};
