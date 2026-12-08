const list = document.querySelector("#list");
const search = document.querySelector("#search");
const suggestions = document.querySelector("#suggestions");
const darkBackground = document.querySelector("#darkBackground");
const cities = [
    {
        name: "تهران",
        today: { day: "شنبه", temp: 18, min: 12, max: 22, condition: "rain", description: "باران ملایم" },
        forecast: [
            { day: "یکشنبه", min: 17, max: 28, condition: "sun" },
            { day: "دوشنبه", min: 15, max: 25, condition: "cloud" },
            { day: "سه‌شنبه", min: 10, max: 20, condition: "rain" },
            { day: "چهارشنبه", min: 19, max: 31, condition: "sun" },
            { day: "پنجشنبه", min: 16, max: 26, condition: "cloud" },
            { day: "جمعه", min: 9, max: 18, condition: "rain" }
        ]
    },
    {
        name: "بیرجند",
        today: { day: "شنبه", temp: 10, min: 9, max: 16, condition: "cloud", description: "ابری" },
        forecast: [
            { day: "یکشنبه", min: 11, max: 12, condition: "cloud" },
            { day: "دوشنبه", min: 12, max: 15, condition: "cloud" },
            { day: "سه‌شنبه", min: 16, max: 20, condition: "sun" },
            { day: "چهارشنبه", min: 10, max: 12, condition: "rain" },
            { day: "پنجشنبه", min: 11, max: 14, condition: "cloud" },
            { day: "جمعه", min: 10, max: 20, condition: "sun" }
        ]
    }
];
const createLi = (e) => {
    const li = document.createElement("li");
    li.classList.add("li");
    li.innerHTML = `
                <div class="boxTemp">
                    <span class="textMin textWeight">${e.min}° حداقل</span>
                    <span class="textWeight">${e.max}° حداکثر</span>
                </div>
                    <img src="./assets/image/${e.condition}.png" alt="${e.condition}" class="conditionImage">
                    <span class="textWeight weekendDay">${e.day}</span>
                        `;
    list.append(li)
};

const showCity = () => {
    const value = search.value.trim();
    list.innerHTML = "";
    if (!value) return;
    cities.forEach(data => {
        if (!data.name.includes(value)) return;
        data.forecast.forEach(future => {
            createLi(future);
        })
        renderInfo(data.today);
    });
};

let timer;
let timer2;
search.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(showCity, 1000);
});

const createOption = (e) => {
    const createLi = document.createElement("li");
    createLi.textContent = e;
    createLi.classList.add("li", "option");
    suggestions.append(createLi);
    createLi.addEventListener("click", () => {
        search.value = "";
        search.value = e;
        showCity(e);
        suggestions.hidden = true;
        darkBackground.hidden = true;
    });
};

search.addEventListener("click", () => {
    suggestions.hidden = false;
    darkBackground.hidden = false;
    suggestions.innerHTML = "";
    cities.forEach(data => {
        createOption(data.name);
    });
});
const hidden = () => {
    suggestions.hidden = true;
    darkBackground.hidden = true;
};
search.addEventListener("blur", () => {
    clearTimeout(timer2);
    timer2 = setTimeout(hidden, 200);
});

const renderInfo = (e) => {
    const info = document.querySelector("#info");
    info.innerHTML = `   
            <img src="./assets/svg/${e.condition}.svg" alt="${e.condition} cloud" class="bigIcon">
            <div class="dataBox">
                <div class="conditionAndTempBox">
                    <span class="textWeight temp vert">${e.temp}°</span>
                    <span class="textWeight conditionText vert">${e.description}</span>
                </div>
                <ul class="minAndMaxList">
                    <li class="textWeight textMin">${e.min}° حداقل</li>
                    <li class="textWeight">${e.max}° حداکثر</li>
                </ul>
            </div> `;
};

showCity();