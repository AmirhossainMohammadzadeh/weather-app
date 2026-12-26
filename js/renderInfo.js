import { weatherMap } from "./weatherMap.js";
import { info } from "./callTags.js";

export const renderInfo = (apiObject) => {
  const weatherCode = apiObject.current.weather_code;
  const weather = weatherMap[weatherCode] ?? {
    label: "نامشخص",
    condition: "unknown",
  };
  info.innerHTML = `   
            <img src="./assets/svg/${weather.condition}.svg" alt="${weather.condition} cloud" class="bigIcon">
            <div class="dataBox">
                <div class="conditionAndTempBox">
                    <span class="textWeight temp vert">${apiObject.current.temperature_2m}°</span>
                    <span class="textWeight conditionText vert">${weather.label}</span>
                </div>
                <ul class="minAndMaxList">
                    <li class="textWeight textMin">${apiObject.daily.temperature_2m_min[0]}° حداقل</li>
                    <li class="textWeight">${apiObject.daily.temperature_2m_max[0]}° حداکثر</li>
                </ul>
            </div> `;
};
