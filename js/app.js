const list = document.querySelector("#list");
// const minMaxText = document.querySelector("#minMaxText")
// const weather = {
//     city: "Birjand",
//     temp: 25 + "°",
//     condition: "rain",
//     humidity: 30,
//     min: 10 + "°",
//     max: 20 + "°",
//     day: "جمعه"
// };

// const weather = [
//     { day: "چهارشنبه", min: 11, max: 18, condition: "rain" },
//     { day: "پنجشنبه", min: 12, max: 22, condition: "cloud" },
//     { day: "جمعه", min: 15, max: 25, condition: "sun" }
// ];

const weather = [
    {
        number: 1,
        day: "شنبه",
        temp: 18,
        min: 12,
        max: 22,
        condition: "rain",
        description: "باران ملایم"
    },
    {
        number: 2,
        day: "یکشنبه",
        temp: 24,
        min: 17,
        max: 28,
        condition: "sun",
        description: "آفتابی"
    },
    {
        number: 3,
        day: "دوشنبه",
        temp: 21,
        min: 15,
        max: 25,
        condition: "cloud",
        description: "نیمه ابری"
    },
    {
        number: 4,
        day: "سه‌شنبه",
        temp: 16,
        min: 10,
        max: 20,
        condition: "rain",
        description: "بارندگی"
    },
    {
        number: 6,
        day: "چهارشنبه",
        temp: 27,
        min: 19,
        max: 31,
        condition: "sun",
        description: "آفتابی و گرم"
    },
    {
        number: 7,
        day: "پنجشنبه",
        temp: 22,
        min: 16,
        max: 26,
        condition: "cloud",
        description: "ابری"
    },
    {
        number: 8,
        day: "جمعه",
        temp: 14,
        min: 9,
        max: 18,
        condition: "cloud-angled-rain",
        description: "باران شدید"
    }
];

// const allowKeys = ["min", "max"];

// const renderCurrent = (label, value) => {
//     const li = document.createElement("li");
//     const hr = document.createElement("hr");
//     li.textContent = `${label} : ${value}`;
//     list.classList.add("list");
//     list.append(li);
//     minMaxText.append(li);
// };

// const renderWeather = (e) => {
//     list.innerHTML = "";
//     for (const [key, value] of Object.entries(e)) {
//         if (!allowKeys.includes(key)) continue;
//         renderCurrent(key, value);
//     }
// };

// renderWeather(weather);

// const handler = {
//     set(target, key, value) {
//         target[key] = value;
//         renderWeather(proxyWeather);
//         return true;
//     }
// };

// const proxyWeather = new Proxy(weather, handler);

// document.querySelector("#btn").addEventListener("click", () => {
//     proxyWeather.temp++
// })

// const filter = weather.map(data => {
//     return {
//         day: data.day,
//         max: data.max
//     }
// })
// console.log(filter);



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
weather.forEach(data => {
    createLi(data);
});

const randomNumber = () => {
    return Math.floor(Math.random() * weather.length);
};



setInterval(() => {
    const number = randomNumber();
    const randomObject = weather[number];
    renderInfo(randomObject);
}, 10000);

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

renderInfo(weather[1]);