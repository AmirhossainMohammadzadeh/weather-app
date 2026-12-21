const list = document.querySelector("#list");
const search = document.querySelector("#search");
const suggestions = document.querySelector("#suggestions");
const darkBackground = document.querySelector("#darkBackground");
const loading = document.querySelector("#loading");
const main = document.querySelector("#main");
const errorText = document.querySelector("#errorText");
const weekendTitle = document.getElementById("weekendTitle");
let isLoading = false;

const weatherMap = {
  0: { label: "آسمان صاف", condition: "clear" },
  1: { label: "عمدتاً صاف", condition: "clear" },
  2: { label: "نیمه ابری", condition: "cloud" },
  3: { label: "ابری", condition: "cloud" },
  45: { label: "مه", condition: "fog" },
  48: { label: "مه با شبنم یخ‌زده", condition: "fog" },
  51: { label: "نم‌نم باران سبک", condition: "rain" },
  53: { label: "نم‌نم باران متوسط", condition: "rain" },
  55: { label: "نم‌نم باران شدید", condition: "rain" },
  56: { label: "نم‌نم باران یخ‌زده سبک", condition: "rain" },
  57: { label: "نم‌نم باران یخ‌زده شدید", condition: "rain" },
  61: { label: "باران سبک", condition: "rain" },
  63: { label: "باران متوسط", condition: "rain" },
  65: { label: "باران شدید", condition: "rain" },
  66: { label: "باران یخ‌زده سبک", condition: "rain" },
  67: { label: "باران یخ‌زده شدید", condition: "rain" },
  71: { label: "برف سبک", condition: "snow" },
  73: { label: "برف متوسط", condition: "snow" },
  75: { label: "برف شدید", condition: "snow" },
  77: { label: "دانه‌های برف", condition: "snow" },
  80: { label: "رگبار باران سبک", condition: "rain" },
  81: { label: "رگبار باران متوسط", condition: "rain" },
  82: { label: "رگبار باران شدید", condition: "rain" },
  85: { label: "رگبار برف سبک", condition: "snow" },
  86: { label: "رگبار برف شدید", condition: "snow" },
  95: { label: "رعد و برق", condition: "thunder" },
  96: { label: "رعد و برق با تگرگ سبک", condition: "thunder" },
  99: { label: "رعد و برق با تگرگ شدید", condition: "thunder" },
};

const cities = ["بیرجند", "تهران", "ایلام", "مشهد"];

const dateTiteleShow = () => {
  const date = new Date();
  const formatter = new Intl.DateTimeFormat("fa-IR", {
    calender: "persian",
    day: "numeric",
    weekday: "long",
    year: "numeric",
    month: "long",
  });
  let dateTow = formatter.formatToParts(date);
  const dayNumber = dateTow.find((object) => object.type === "day").value;
  const weekDay = dateTow.find((object) => object.type === "weekday").value;
  const monthName = dateTow.find((object) => object.type === "month").value;
  return (weekendTitle.textContent = `${weekDay} ${dayNumber} ${monthName}`);
};
dateTiteleShow();

const createLi = (array) => {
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

let timer2;
search.addEventListener("input", () => {
  const searchValue = search.value.trim();
  suggestions.innerHTML = "";
  let filteredCities = cities.filter((cityName) => {
    return cityName.includes(searchValue);
  });
  filteredCities.forEach((cityName) => {
    createOption(cityName);
  });
});

const createOption = (cityName) => {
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

const renderInfo = (APIObject) => {
  const info = document.querySelector("#info");
  const weatherCode = APIObject.current.weather_code;
  const weather = weatherMap[weatherCode] ?? {
    label: "نامشخص",
    condition: "unknown",
  };
  info.innerHTML = `   
            <img src="./assets/svg/${weather.condition}.svg" alt="${weather.condition} cloud" class="bigIcon">
            <div class="dataBox">
                <div class="conditionAndTempBox">
                    <span class="textWeight temp vert">${APIObject.current.temperature_2m}°</span>
                    <span class="textWeight conditionText vert">${weather.label}</span>
                </div>
                <ul class="minAndMaxList">
                    <li class="textWeight textMin">${APIObject.daily.temperature_2m_min[0]}° حداقل</li>
                    <li class="textWeight">${APIObject.daily.temperature_2m_max[0]}° حداکثر</li>
                </ul>
            </div> `;
};

const dateTime = (hour) => {
  return hour >= 6 && hour < 18 ? "day" : "night";
};
const theme = () => {
  const dateHours = new Date().getHours();
  if (dateTime(dateHours) === "day") {
    document.body.classList.remove("night");
  } else {
    document.body.classList.add("night");
  }
};
theme();
setInterval(() => {
  theme();
}, 60000);

async function createULRCitySearch(cityName) {
  if (!cityName) return;
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=fa`;
  try {
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) return;
    let geoData = await geoResponse.json();

    if (!geoData.results || !geoData.results.length) {
      const geoResponseEnglish = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en`,
      );
      if (!geoResponseEnglish.ok) return;
      geoData = await geoResponseEnglish.json();
    }

    if (!geoData.results || geoData.results.length === 0) {
      console.log("شهر پیدا نشد");
      return;
    }
    const city = geoData.results[0];
    return city;
  } catch (error) {
    console.error(error);
    return;
  }
}

async function weatherAPI(city) {
  if (isLoading) return;
  isLoading = true;
  errorText.hidden = true;
  loading.classList.remove("loadingBoxHidden");
  main.classList.add("hidden");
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
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("HTTP" + response.status);
    }
    const data = await response.json();
    renderInfo(data);
    createLi(data);
  } catch (error) {
    errorText.hidden = false;
  } finally {
    loading.classList.add("loadingBoxHidden");
    main.classList.remove("hidden");
    isLoading = false;
  }
}

const searchCity = async (URL) => {
  const city = await createULRCitySearch(URL);
  if (!city) return;
  weatherAPI(city);
};

const savedCity = localStorage.getItem("city") || "تهران";
search.value = savedCity;
search.placeholder = savedCity;
searchCity(savedCity);
